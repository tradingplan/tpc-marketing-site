<?php
/**
 * Archive — category, tag, author, date.
 */
get_header(); ?>

<section class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Arquivo', 'tradingplan' ); ?></span>
        <h2><?php the_archive_title(); ?></h2>
        <?php the_archive_description( '<p class="mkt-section__lead">', '</p>' ); ?>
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
        <p><?php esc_html_e( 'Nada encontrado neste arquivo.', 'tradingplan' ); ?></p>
    <?php endif; ?>
</section>

<?php get_footer();
