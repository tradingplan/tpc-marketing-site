<?php
/**
 * Blog teaser — 3 cards (Variation A).
 * Pulls 3 most-recent posts; renders nothing if there are none.
 */
$q = new WP_Query( array( 'posts_per_page' => 3, 'post_status' => 'publish', 'ignore_sticky_posts' => true ) );
if ( ! $q->have_posts() ) { return; }
?>
<section id="blog" class="blog-strip" style="background:var(--paper-pure); border-top: 1px solid var(--graphite-4); border-bottom: 1px solid var(--graphite-4);">
    <div class="mkt-section">
        <header class="mkt-section__head">
            <span class="eyebrow">Do Blog</span>
            <h2><?php esc_html_e( 'Últimas leituras', 'tradingplan' ); ?></h2>
        </header>
        <div class="blog-grid" style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
            <?php while ( $q->have_posts() ) : $q->the_post(); ?>
                <?php get_template_part( 'template-parts/content/content' ); ?>
            <?php endwhile; wp_reset_postdata(); ?>
        </div>
    </div>
</section>
