<?php
/**
 * 404 — not found.
 */
get_header(); ?>

<section class="mkt-section" style="text-align:center; padding-top: 120px; padding-bottom: 120px;">
    <span class="eyebrow"><?php esc_html_e( 'Erro 404', 'tradingplan' ); ?></span>
    <h1 style="font-family: var(--font-display); font-size: clamp(72px, 12vw, 160px); line-height: 1; letter-spacing: -0.03em; margin: 12px 0 8px;">
        <span class="bear">4</span><span style="color:var(--ink)">0</span><span class="bull">4</span>
    </h1>
    <p class="mkt-section__lead" style="margin: 0 auto 32px; max-width: 540px;">
        <?php esc_html_e( 'Stopado. A página que você procura não existe — ou foi liquidada.', 'tradingplan' ); ?>
    </p>
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn btn--primary btn--lg"><?php esc_html_e( 'Voltar pra home', 'tradingplan' ); ?></a>
</section>

<?php get_footer();
