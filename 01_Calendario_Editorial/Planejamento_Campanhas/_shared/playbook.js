/* ==========================================================================
   TradingPlan Club — Playbook Interativo (Shared JS)
   Funcionalidades:
   - Copiar texto em 1 clique (copyText / copyHex)
   - Navegação por abas (initTabs)
   - Checklists persistentes em localStorage (initChecklists)
   - Modo Revisor: Editar Textos (contenteditable) + localStorage + Baixar HTML + Restaurar
   - Alternância de Tema Claro/Escuro (data-theme="dark")
   - Modais (openModal / closeModal)
   ========================================================================== */

(function () {
  const PAGE_KEY = 'tpc_playbook_' + (document.body.dataset.campaignId || 'central');
  const THEME_KEY = 'tpc_playbook_theme';

  // ---- Tema Claro / Escuro ----
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? 'Tema Claro' : 'Tema Escuro';
    }
  }

  window.toggleTpcTheme = function () {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  };

  // ---- Copiar Texto / HEX ----
  window.copyTextFrom = function (btn, targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const text = el.innerText.trim();
    copyToClipboard(text, btn, 'Copiado');
  };

  window.copyRawText = function (btn, text) {
    copyToClipboard(text, btn, 'Copiado');
  };

  window.copyHex = function (btn, hex) {
    copyToClipboard(hex, btn, hex + ' OK');
  };

  function copyToClipboard(text, btn, labelDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => flashBtn(btn, labelDone));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      flashBtn(btn, labelDone);
    }
  }

  function flashBtn(btn, labelDone) {
    if (!btn) return;
    const orig = btn.dataset.origText || btn.textContent;
    btn.dataset.origText = orig;
    btn.textContent = labelDone;
    btn.classList.add('is-copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('is-copied');
    }, 1400);
  }

  // ---- Abas ----
  function initTabs() {
    const buttons = document.querySelectorAll('[data-tab-target]');
    if (!buttons.length) return;
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        const group = btn.closest('[data-tab-group]') || document;
        group.querySelectorAll('[data-tab-target]').forEach((b) => b.classList.remove('is-active'));
        group.querySelectorAll('.tpc-tab-panel').forEach((p) => p.classList.remove('is-active'));
        btn.classList.add('is-active');
        const panel = document.getElementById(target);
        if (panel) panel.classList.add('is-active');
      });
    });
  }

  // ---- Checklists Persistentes ----
  function initChecklists() {
    const items = document.querySelectorAll('.tpc-check-item input[type="checkbox"]');
    if (!items.length) return;
    const saved = JSON.parse(localStorage.getItem(PAGE_KEY + '_checks') || '{}');

    items.forEach((cb, idx) => {
      const id = cb.dataset.checkId || ('chk_' + idx);
      cb.dataset.checkId = id;
      if (saved[id]) {
        cb.checked = true;
        cb.closest('.tpc-check-item').classList.add('is-done');
      }
      cb.addEventListener('change', () => {
        const state = JSON.parse(localStorage.getItem(PAGE_KEY + '_checks') || '{}');
        state[id] = cb.checked;
        localStorage.setItem(PAGE_KEY + '_checks', JSON.stringify(state));
        cb.closest('.tpc-check-item').classList.toggle('is-done', cb.checked);
        updateCheckProgress();
      });
    });
    updateCheckProgress();
  }

  function updateCheckProgress() {
    const counter = document.getElementById('tpcCheckProgress');
    if (!counter) return;
    const all = document.querySelectorAll('.tpc-check-item input[type="checkbox"]');
    const done = document.querySelectorAll('.tpc-check-item input[type="checkbox"]:checked');
    counter.textContent = done.length + ' / ' + all.length + ' concluídos';
  }

  // ---- Modo Revisor (Editar Textos + localStorage + Baixar HTML) ----
  let isEditing = false;

  function loadSavedEdits() {
    const saved = JSON.parse(localStorage.getItem(PAGE_KEY + '_edits') || '{}');
    document.querySelectorAll('[data-editable]').forEach((el) => {
      const key = el.getAttribute('data-editable');
      if (saved[key] !== undefined) {
        el.innerHTML = saved[key];
        const box = el.closest('.tpc-copy-box');
        if (box) box.classList.add('is-modified');
      }
    });
  }

  window.toggleEditMode = function () {
    isEditing = !isEditing;
    document.body.classList.toggle('is-editing', isEditing);
    const btn = document.getElementById('btnEditToggle');
    if (btn) {
      btn.classList.toggle('is-active', isEditing);
      btn.textContent = isEditing ? 'Concluir Edição' : 'Editar Textos';
    }
    document.querySelectorAll('[data-editable]').forEach((el) => {
      el.setAttribute('contenteditable', isEditing ? 'true' : 'false');
    });
  };

  function bindEditableListeners() {
    document.querySelectorAll('[data-editable]').forEach((el) => {
      el.addEventListener('input', () => {
        const key = el.getAttribute('data-editable');
        const saved = JSON.parse(localStorage.getItem(PAGE_KEY + '_edits') || '{}');
        saved[key] = el.innerHTML;
        localStorage.setItem(PAGE_KEY + '_edits', JSON.stringify(saved));
        const box = el.closest('.tpc-copy-box');
        if (box) box.classList.add('is-modified');
      });
    });
  }

  window.resetEdits = function () {
    if (!confirm('Restaurar todos os textos desta página para o original? As alterações locais serão removidas.')) {
      return;
    }
    localStorage.removeItem(PAGE_KEY + '_edits');
    location.reload();
  };

  window.downloadEditedHtml = function () {
    const html = buildCleanHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  function buildCleanHtml() {
    const wasEditing = isEditing;
    if (wasEditing) window.toggleEditMode();

    const clone = document.documentElement.cloneNode(true);
    clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
    clone.querySelectorAll('body').forEach((b) => b.classList.remove('is-editing'));

    const html = '<!DOCTYPE html>\n' + clone.outerHTML;
    if (wasEditing) window.toggleEditMode();
    return html;
  }

  // ---- Publicação no Servidor PHP (Hostinger / salvar.php) ----
  window.publishToServer = async function (btn) {
    const campaignId = document.body.dataset.campaignId;
    if (!campaignId || campaignId === 'central' || campaignId === 'template') return;

    const endpoint = '../../../salvar.php';
    const campaignFolder = 'cp-' + campaignId;

    try {
      const pingRes = await fetch(endpoint + '?action=ping', { credentials: 'same-origin' });
      const pingData = await pingRes.json();

      if (!pingData.authenticated) {
        const pin = prompt('Digite a senha do editor (padrão: tpc2026) para publicar no servidor:');
        if (!pin) return;
        const loginRes = await fetch(endpoint, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'login', pin: pin })
        });
        const loginData = await loginRes.json();
        if (!loginData.ok) {
          alert(loginData.error || 'Senha incorreta.');
          return;
        }
      }

      const html = buildCleanHtml();
      const saveRes = await fetch(endpoint, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_html', campaign: campaignFolder, html: html })
      });
      const saveData = await saveRes.json();
      if (saveData.ok) {
        flashBtn(btn, 'Publicado');
      } else {
        alert(saveData.error || 'Erro ao publicar no servidor.');
      }
    } catch (err) {
      alert('Servidor PHP indisponível neste ambiente. Use "Baixar HTML" para salvar localmente.');
    }
  };

  function initServerPublishButton() {
    const campaignId = document.body.dataset.campaignId;
    if (!campaignId || campaignId === 'central' || campaignId === 'template') return;
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;

    const actions = document.querySelector('.tpc-topbar-actions');
    if (!actions) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnPublishServer';
    btn.className = 'tpc-btn tpc-btn-dark';
    btn.textContent = 'Publicar';
    btn.title = 'Salvar alterações diretamente no servidor via salvar.php';
    btn.onclick = () => window.publishToServer(btn);

    const downloadBtn = actions.querySelector('[onclick*="downloadEditedHtml"]');
    if (downloadBtn) {
      actions.insertBefore(btn, downloadBtn);
    } else {
      actions.appendChild(btn);
    }
  }

  // ---- Modais ----
  window.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('is-open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  };

  // ---- Lightbox de Referências Visuais ----
  function ensureLightboxModal() {
    let backdrop = document.getElementById('tpcRefLightbox');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = 'tpcRefLightbox';
    backdrop.className = 'tpc-modal-backdrop';
    backdrop.innerHTML = `
      <div class="tpc-modal" style="max-width:920px;">
        <div class="tpc-modal-head">
          <strong id="tpcRefLightboxTitle">Referência Visual</strong>
          <button type="button" class="tpc-btn tpc-btn-sm tpc-btn-dark" onclick="closeModal('tpcRefLightbox')">Fechar</button>
        </div>
        <div class="tpc-modal-body" style="text-align:center;">
          <img id="tpcRefLightboxImg" class="tpc-lightbox-img" src="" alt="Referência visual" />
          <p id="tpcRefLightboxNote" style="margin:12px 0 0;font-size:12.5px;color:var(--fg-3);"></p>
        </div>
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('is-open');
    });
    document.body.appendChild(backdrop);
    return backdrop;
  }

  window.openRefLightbox = function (src, title, note) {
    const modal = ensureLightboxModal();
    document.getElementById('tpcRefLightboxImg').src = src;
    document.getElementById('tpcRefLightboxTitle').textContent = title || 'Referência Visual';
    document.getElementById('tpcRefLightboxNote').textContent = note || 'Referência visual de apoio — não utilizar como arte final sem validação do Design System.';
    modal.classList.add('is-open');
  };

  function initRefGallery() {
    document.querySelectorAll('.tpc-ref-thumb').forEach((img) => {
      img.addEventListener('click', () => {
        const card = img.closest('.tpc-ref-card');
        const title = img.dataset.refTitle || card?.querySelector('strong')?.textContent || img.alt || 'Referência Visual';
        const note = img.dataset.refNote || card?.querySelector('span')?.textContent || '';
        window.openRefLightbox(img.src, title, note);
      });
    });
  }

  // ---- Link do Canva por Campanha ----
  function getCanvaStorageKey() {
    return `tpc_canva_url_${document.body.dataset.campaignId || 'default'}`;
  }

  function ensureCanvaModal() {
    let backdrop = document.getElementById('tpcCanvaModal');
    if (backdrop) return backdrop;

    backdrop = document.createElement('div');
    backdrop.id = 'tpcCanvaModal';
    backdrop.className = 'tpc-modal-backdrop';
    backdrop.innerHTML = `
      <div class="tpc-modal" style="max-width:520px;">
        <div class="tpc-modal-head">
          <strong>Configurar Link do Canva</strong>
          <button type="button" class="tpc-btn tpc-btn-sm tpc-btn-dark" onclick="closeModal('tpcCanvaModal')">Fechar</button>
        </div>
        <div class="tpc-modal-body">
          <p style="margin-top:0;">Cole a URL da pasta ou do design oficial desta campanha no Canva. O link fica salvo no navegador e também é gravado ao usar <strong>Baixar HTML</strong> ou <strong>Publicar</strong>.</p>
          <input type="url" id="tpcCanvaUrlInput" class="tpc-input" style="width:100%;margin-bottom:12px;" placeholder="https://www.canva.com/design/..." />
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="tpc-btn tpc-btn-sm" id="tpcCanvaClearBtn">Limpar</button>
            <button type="button" class="tpc-btn tpc-btn-sm tpc-btn-primary" id="tpcCanvaSaveBtn">Salvar Link</button>
          </div>
        </div>
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('is-open');
    });
    document.body.appendChild(backdrop);

    document.getElementById('tpcCanvaSaveBtn').addEventListener('click', () => {
      const val = (document.getElementById('tpcCanvaUrlInput').value || '').trim();
      const btn = document.querySelector('[data-canva-btn]');
      if (val) {
        localStorage.setItem(getCanvaStorageKey(), val);
        if (btn) {
          btn.dataset.canvaUrl = val;
          btn.setAttribute('data-canva-url', val);
        }
      }
      updateCanvaButtonState();
      window.closeModal('tpcCanvaModal');
    });

    document.getElementById('tpcCanvaClearBtn').addEventListener('click', () => {
      localStorage.removeItem(getCanvaStorageKey());
      const btn = document.querySelector('[data-canva-btn]');
      if (btn) {
        btn.dataset.canvaUrl = '';
        btn.setAttribute('data-canva-url', '');
      }
      document.getElementById('tpcCanvaUrlInput').value = '';
      updateCanvaButtonState();
      window.closeModal('tpcCanvaModal');
    });

    return backdrop;
  }

  function getActiveCanvaUrl() {
    const btn = document.querySelector('[data-canva-btn]');
    const saved = localStorage.getItem(getCanvaStorageKey());
    return (saved || btn?.dataset.canvaUrl || '').trim();
  }

  function updateCanvaButtonState() {
    const btn = document.querySelector('[data-canva-btn]');
    if (!btn) return;
    const url = getActiveCanvaUrl();
    if (url) {
      btn.textContent = 'Canva ↗';
      btn.title = `Abrir no Canva (${url}) — Shift+Clique para editar`;
    } else {
      btn.textContent = 'Vincular Canva';
      btn.title = 'Configurar link do Canva para esta campanha';
    }
  }

  window.openCanvaLink = function (e) {
    const url = getActiveCanvaUrl();
    if (url && !(e && e.shiftKey)) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    const modal = ensureCanvaModal();
    document.getElementById('tpcCanvaUrlInput').value = url;
    modal.classList.add('is-open');
  };

  // ---- Inicialização ----
  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    applyTheme(savedTheme);
    initTabs();
    initChecklists();
    loadSavedEdits();
    bindEditableListeners();
    initServerPublishButton();
    initRefGallery();
    updateCanvaButtonState();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.tpc-modal-backdrop.is-open').forEach((m) => m.classList.remove('is-open'));
      }
    });

    document.querySelectorAll('.tpc-modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('is-open');
      });
    });
  });
})();
