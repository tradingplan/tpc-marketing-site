<?php
/**
 * Blog teaser — editorial grid: 1 lead + 2 secondary (Variation B).
 */
$q = new WP_Query( array( 'posts_per_page' => 3, 'post_status' => 'publish', 'ignore_sticky_posts' => true ) );
if ( ! $q->have_posts() ) { return; }
$i = 0;
?>
<section id="blog" class="b-blog">
    <div class="b-blog__inner">
        <div class="b-blog__head">
            <div>
                <span class="eyebrow">Do blog</span>
                <h2><?php esc_html_e( 'Leituras recentes', 'tradingplan' ); ?></h2>
            </div>
            <a class="link" href="<?php echo esc_url( get_post_type_archive_link( 'post' ) ); ?>">Ver todos os artigos →</a>
        </div>
        <div class="b-blog__grid">
            <?php while ( $q->have_posts() ) : $q->the_post(); $i++; ?>
                <article class="<?php echo $i === 1 ? 'b-blog__lead' : 'b-blog__item'; ?>">
                    <a href="<?php the_permalink(); ?>" style="text-decoration:none;color:inherit;display:contents;">
                        <div class="cover">
                            <?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'tp-card' ); else : tp_candle_svg(); endif; ?>
                        </div>
                        <div class="b-blog__meta">
                            <?php $cats = get_the_category(); if ( ! empty( $cats ) ) : ?>
                                <span class="tag"><?php echo esc_html( $cats[0]->name ); ?></span>
                            <?php endif; ?>
                            <span><?php echo esc_html( tp_reading_time() ); ?> · <?php echo esc_html( get_the_date() ); ?></span>
                        </div>
                        <h3><?php the_title(); ?></h3>
                        <?php if ( $i === 1 ) : ?>
                            <p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 28 ) ); ?></p>
                        <?php endif; ?>
                    </a>
                </article>
            <?php endwhile; wp_reset_postdata(); ?>
        </div>
    </div>
</section>
