<?php
/**
 * Single blog post.
 */
get_header(); ?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'tp-single mkt-section' ); ?>>
    <header class="tp-single__header">
        <div class="tp-single__meta">
            <?php
            $cats = get_the_category();
            if ( ! empty( $cats ) ) :
                echo '<span class="tag">' . esc_html( $cats[0]->name ) . '</span>';
            endif;
            ?>
            <span><?php echo esc_html( get_the_date() ); ?></span>
            <span class="dot"></span>
            <span class="mono"><?php echo esc_html( tp_reading_time() ); ?></span>
        </div>

        <h1 class="tp-single__title"><?php the_title(); ?></h1>

        <?php if ( get_the_excerpt() ) : ?>
            <p class="tp-single__excerpt"><?php echo esc_html( get_the_excerpt() ); ?></p>
        <?php endif; ?>

        <?php if ( has_post_thumbnail() ) : ?>
            <div class="tp-single__cover"><?php the_post_thumbnail( 'tp-cover' ); ?></div>
        <?php else : ?>
            <div class="tp-single__cover tp-single__cover--candles" aria-hidden="true">
                <?php tp_candle_svg(); ?>
            </div>
        <?php endif; ?>
    </header>

    <div class="tp-single__body">
        <?php while ( have_posts() ) : the_post(); ?>
            <?php the_content(); ?>
            <?php
            wp_link_pages( array(
                'before' => '<nav class="tp-page__pagination">' . esc_html__( 'Páginas:', 'tradingplan' ),
                'after'  => '</nav>',
            ) );
            ?>
        <?php endwhile; ?>
    </div>

    <footer class="tp-single__footer">
        <?php the_tags( '<div class="tp-single__tags"><span class="eyebrow">Tags</span>', '', '</div>' ); ?>
    </footer>

    <?php if ( comments_open() || get_comments_number() ) : ?>
        <?php comments_template(); ?>
    <?php endif; ?>
</article>

<nav class="mkt-section tp-post-nav">
    <?php
    $prev = get_previous_post_link( '<div class="tp-post-nav__item tp-post-nav__item--prev"><span class="eyebrow">← Anterior</span>%link</div>', '%title' );
    $next = get_next_post_link( '<div class="tp-post-nav__item tp-post-nav__item--next"><span class="eyebrow">Próximo →</span>%link</div>', '%title' );
    echo $prev . $next; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
    ?>
</nav>

<?php get_footer();
