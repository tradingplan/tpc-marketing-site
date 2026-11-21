<?php
/**
 * Blog index — used when "Posts page" is set in Settings → Reading.
 * Mirrors index.php but always renders the blog (never a static front).
 */
get_header(); ?>

<section class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Do blog', 'tradingplan' ); ?></span>
        <h2><?php single_post_title(); ?></h2>
        <p class="mkt-section__lead">
            <?php esc_html_e( 'Análises, setups, leituras e revisões de pregão — sem hype.', 'tradingplan' ); ?>
        </p>
    </header>

    <?php if ( have_posts() ) : ?>
        <div class="tp-post-grid">
            <?php while ( have_posts() ) : the_post(); ?>
                <?php get_template_part( 'template-parts/content/content' ); ?>
            <?php endwhile; ?>
        </div>

        <?php
        the_posts_pagination( array(
            'prev_text' => '← ' . __( 'Anteriores', 'tradingplan' ),
            'next_text' => __( 'Próximos', 'tradingplan' ) . ' →',
        ) );
        ?>
    <?php else : ?>
        <p><?php esc_html_e( 'Nenhum post por aqui ainda.', 'tradingplan' ); ?></p>
    <?php endif; ?>
</section>

<?php get_footer();
