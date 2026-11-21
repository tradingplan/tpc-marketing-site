<?php
/**
 * Hero — Variation B (editorial, cream paper, big italic display type).
 */
?>
<section class="b-hero">
    <div class="b-hero__inner">
        <span class="b-hero__eyebrow">
            <span class="pip"></span><span class="pip bear"></span>
            <?php echo tp_mod_text( 'tp_hero_eyebrow', 'Trading Plan Club · desde 2018' ); ?>
        </span>
        <h1>
            Pra trader <span class="bull">sério.</span><br/>
            Pra quem quer ficar<br/>
            entre os <span class="bear">10%</span>.
        </h1>
        <div class="b-hero__split">
            <p class="b-hero__lead">
                <?php echo tp_mod_html( 'tp_hero_lead', 'Sem fórmula mágica. Sem promessa milagrosa. O único caminho é o <em>conhecimento</em>, a <em>disciplina</em> e um <em>plano</em> que você escreve, executa e revisa — todo santo pregão.' ); ?>
            </p>
            <div class="b-hero__meta">
                <div class="row"><span>Cat.</span><span class="v">Cursos · Mentorias · E-books</span></div>
                <div class="row"><span>Comunidade</span><span class="v">300 mil+ traders</span></div>
                <div class="row"><span>Sede</span><span class="v">Brasília, DF · Brasil</span></div>
                <div class="row"><span>Edição</span><span class="v">vol. 06 · <?php echo esc_html( date( 'Y' ) ); ?></span></div>
            </div>
        </div>
        <div class="b-hero__ctas">
            <a href="<?php echo tp_mod_url( 'tp_hero_cta1_url', '#cursos' ); ?>" class="btn btn--primary btn--lg">
                <i data-lucide="graduation-cap" style="width:18px;height:18px"></i>
                <?php echo tp_mod_text( 'tp_hero_cta1', 'Ver cursos' ); ?>
            </a>
            <a href="<?php echo tp_mod_url( 'tp_hero_cta2_url', '#ebooks' ); ?>" class="btn btn--lg">
                <i data-lucide="download" style="width:18px;height:18px"></i>
                <?php echo tp_mod_text( 'tp_hero_cta2', 'Baixar e-book grátis' ); ?>
            </a>
        </div>
    </div>
</section>
