<?php
/**
 * Hero — Variation C (split-screen, course-led).
 */
?>
<section class="c-hero">
    <div class="c-hero__inner">
        <div class="c-hero__left">
            <span class="eyebrow"><?php echo tp_mod_text( 'tp_hero_eyebrow', 'Trading Plan Club · desde 2018' ); ?></span>
            <h1 class="c-hero__title">
                Aprenda a operar<br/>
                como um <span class="bull">profissional</span>.
            </h1>
            <p class="c-hero__lead">
                <?php echo tp_mod_html( 'tp_hero_lead', 'Um currículo objetivo, sem hype: leitura de preço, gestão de risco, plano operacional, psicotrading e uma comunidade séria pra trocar figurinha no after-hours.' ); ?>
            </p>
            <div class="c-hero__ctas">
                <a href="<?php echo tp_mod_url( 'tp_hero_cta1_url', '#cursos' ); ?>" class="btn btn--primary btn--lg">
                    <i data-lucide="graduation-cap" style="width:18px;height:18px"></i>
                    <?php echo tp_mod_text( 'tp_hero_cta1', 'Começar agora' ); ?>
                </a>
                <a href="#ogroflix" class="btn btn--lg">
                    <i data-lucide="radio" style="width:18px;height:18px"></i>
                    Sala ao vivo
                </a>
            </div>
            <div class="c-hero__trust">
                <?php for ( $i = 1; $i <= 3; $i++ ) : ?>
                    <div class="row">
                        <span class="v"><?php echo esc_html( get_theme_mod( "tp_stat{$i}_n", '' ) ); ?></span>
                        <span class="k"><?php echo esc_html( get_theme_mod( "tp_stat{$i}_l", '' ) ); ?></span>
                    </div>
                <?php endfor; ?>
            </div>
        </div>

        <aside class="c-course-card">
            <span class="c-course-card__ribbon">★ Mais vendido</span>
            <div class="c-course-card__player">
                <svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
                    <rect width="320" height="180" fill="#161616"/>
                    <g stroke="#F7F5F0" stroke-width="2" stroke-linecap="square">
                        <line x1="40" y1="40" x2="40" y2="150"/><rect x="32" y="60" width="16" height="70" fill="#1FA938"/>
                        <line x1="80" y1="30" x2="80" y2="155"/><rect x="72" y="50" width="16" height="80" fill="#E22A22"/>
                        <line x1="120" y1="55" x2="120" y2="140"/><rect x="112" y="70" width="16" height="55" fill="#1FA938"/>
                        <line x1="160" y1="40" x2="160" y2="130"/><rect x="152" y="55" width="16" height="55" fill="#E22A22"/>
                        <line x1="200" y1="25" x2="200" y2="150"/><rect x="192" y="40" width="16" height="80" fill="#1FA938"/>
                        <line x1="240" y1="15" x2="240" y2="120"/><rect x="232" y="30" width="16" height="70" fill="#1FA938"/>
                        <line x1="280" y1="20" x2="280" y2="100"/><rect x="272" y="35" width="16" height="50" fill="#1FA938"/>
                    </g>
                </svg>
                <div class="c-course-card__play"><span>▶</span></div>
            </div>
            <span class="eyebrow eyebrow--inv">Curso completo</span>
            <h3 class="c-course-card__title">Mapa do Trade</h3>
            <div class="c-course-card__meta">
                <span>12 módulos</span><span class="dot"></span>
                <span>38 aulas</span><span class="dot"></span>
                <span>~14h</span>
            </div>
            <div class="c-course-card__price">
                <span class="now">R$ 597</span>
                <span class="was">R$ 1.197</span>
                <span class="save">-50%</span>
            </div>
        </aside>
    </div>
</section>
