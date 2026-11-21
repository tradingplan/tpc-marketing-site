<?php
/**
 * Blog card — used in archive / search / index grids.
 */
?>
<article id="post-<?php the_ID(); ?>" <?php post_class( 'blog-card' ); ?>>
    <a href="<?php the_permalink(); ?>" class="blog-card__link">
        <div class="cover">
            <?php if ( has_post_thumbnail() ) : ?>
                <?php the_post_thumbnail( 'tp-card', array( 'loading' => 'lazy' ) ); ?>
            <?php else : ?>
                <?php tp_candle_svg(); ?>
            <?php endif; ?>
        </div>
    </a>
    <div class="blog-card__body">
        <div class="blog-card__meta">
            <?php
            $cats = get_the_category();
            if ( ! empty( $cats ) ) {
                echo '<span class="tag">' . esc_html( $cats[0]->name ) . '</span>';
            }
            ?>
            <span class="mono"><?php echo esc_html( tp_reading_time() ); ?></span>
        </div>
        <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
        <p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 22 ) ); ?></p>
    </div>
</article>
