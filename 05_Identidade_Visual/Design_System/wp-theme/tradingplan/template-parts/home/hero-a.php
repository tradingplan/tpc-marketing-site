<?php
/**
 * Hero — Variation A (chalkboard, dark, with candle chart).
 */
?>
<section class="mkt-hero">
    <div class="mkt-hero__inner">
        <div class="mkt-hero__left">
            <span class="eyebrow eyebrow--inv"><?php echo tp_mod_text( 'tp_hero_eyebrow', 'Trading Plan Club · desde 2018' ); ?></span>
            <h1 class="mkt-hero__title">
                <?php echo tp_mod_html( 'tp_hero_title', 'Para <em>trader sério.</em><br/>Para quem quer <em>ficar entre os 10%.</em>' ); ?>
            </h1>
            <p class="mkt-hero__lead">
                <?php echo tp_mod_html( 'tp_hero_lead', 'Não é possível vencer como operador individual nos mercados financeiros sem conhecimento, sem disciplina e sem aceitar perdas com gestão de risco. Tudo isso deve estar no seu Trading Plan — e é por isso que ele é essencial.' ); ?>
            </p>
            <div class="mkt-hero__ctas">
                <a href="<?php echo tp_mod_url( 'tp_hero_cta1_url', '#cursos' ); ?>" class="btn btn--primary btn--lg">
                    <i data-lucide="graduation-cap" style="width:18px;height:18px"></i>
                    <?php echo tp_mod_text( 'tp_hero_cta1', 'Ver cursos' ); ?>
                </a>
                <a href="<?php echo tp_mod_url( 'tp_hero_cta2_url', '#ebooks' ); ?>" class="btn btn--ghost-inv btn--lg">
                    <i data-lucide="download" style="width:18px;height:18px"></i>
                    <?php echo tp_mod_text( 'tp_hero_cta2', 'Baixar e-book grátis' ); ?>
                </a>
            </div>
            <div class="mkt-hero__stats">
                <?php for ( $i = 1; $i <= 3; $i++ ) : ?>
                    <div class="stat">
                        <span class="stat__n"><?php echo esc_html( get_theme_mod( "tp_stat{$i}_n", '' ) ); ?></span>
                        <span class="stat__l"><?php echo esc_html( get_theme_mod( "tp_stat{$i}_l", '' ) ); ?></span>
                    </div>
                <?php endfor; ?>
            </div>
        </div>
        <div class="mkt-hero__chart" aria-hidden="true">
            <svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg">
                <g stroke="rgba(247,245,240,0.18)" stroke-width="1" stroke-dasharray="2 4">
                    <line x1="0" y1="60" x2="480" y2="60"/>
                    <line x1="0" y1="140" x2="480" y2="140"/>
                    <line x1="0" y1="220" x2="480" y2="220"/>
                </g>
                <g stroke="#F7F5F0" stroke-width="2" stroke-linecap="square">
                    <line x1="40" y1="56" x2="40" y2="226"/><rect x="28" y="100" width="24" height="100" fill="#1FA938"/>
                    <line x1="92" y1="36" x2="92" y2="236"/><rect x="80" y="80" width="24" height="130" fill="#E22A22"/>
                    <line x1="144" y1="86" x2="144" y2="216"/><rect x="132" y="118" width="24" height="64" fill="#1FA938"/>
                    <line x1="196" y1="70" x2="196" y2="200"/><rect x="184" y="128" width="24" height="30" fill="#E22A22"/>
                    <line x1="248" y1="44" x2="248" y2="226"/><rect x="236" y="60" width="24" height="124" fill="#1FA938"/>
                    <line x1="300" y1="70" x2="300" y2="180"/><rect x="288" y="86" width="24" height="58" fill="#E22A22"/>
                    <line x1="352" y1="30" x2="352" y2="170"/><rect x="340" y="44" width="24" height="94" fill="#1FA938"/>
                    <line x1="404" y1="14" x2="404" y2="130"/><rect x="392" y="26" width="24" height="76" fill="#1FA938"/>
                    <line x1="456" y1="28" x2="456" y2="112"/><rect x="444" y="40" width="24" height="44" fill="#E22A22"/>
                </g>
            </svg>
        </div>
    </div>
</section>
