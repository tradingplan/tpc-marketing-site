<?php
/**
 * Singular page (static pages — Quem Somos, Contato, etc.).
 */
get_header(); ?>

<section class="mkt-section">
    <?php while ( have_posts() ) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class( 'tp-page' ); ?>>
            <header class="mkt-section__head">
                <span class="eyebrow"><?php esc_html_e( 'Página', 'tradingplan' ); ?></span>
                <h1><?php the_title(); ?></h1>
            </header>

            <?php if ( has_post_thumbnail() ) : ?>
                <div class="tp-page__cover"><?php the_post_thumbnail( 'tp-hero' ); ?></div>
            <?php endif; ?>

            <div class="tp-page__body">
                <?php the_content(); ?>
                <?php
                wp_link_pages( array(
                    'before' => '<nav class="tp-page__pagination">' . esc_html__( 'Páginas:', 'tradingplan' ),
                    'after'  => '</nav>',
                ) );
                ?>
            </div>

            <?php if ( comments_open() || get_comments_number() ) : ?>
                <?php comments_template(); ?>
            <?php endif; ?>
        </article>
    <?php endwhile; ?>
</section>

<?php get_footer();
