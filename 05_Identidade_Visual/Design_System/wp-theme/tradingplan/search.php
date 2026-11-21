<?php
/**
 * Search results.
 */
get_header(); ?>

<section class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Resultados da busca', 'tradingplan' ); ?></span>
        <h2><?php printf( esc_html__( 'Você buscou por: “%s”', 'tradingplan' ), esc_html( get_search_query() ) ); ?></h2>
    </header>

    <?php get_search_form(); ?>

    <?php if ( have_posts() ) : ?>
        <div class="tp-post-grid">
            <?php while ( have_posts() ) : the_post(); ?>
                <?php get_template_part( 'template-parts/content/content' ); ?>
            <?php endwhile; ?>
        </div>
        <?php the_posts_pagination(); ?>
    <?php else : ?>
        <p><?php esc_html_e( 'Nada encontrado. Tente outras palavras-chave.', 'tradingplan' ); ?></p>
    <?php endif; ?>
</section>

<?php get_footer();
