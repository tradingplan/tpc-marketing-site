<?php
/**
 * Comments — clean, minimal layout matching the brand.
 */
if ( post_password_required() ) { return; }
?>
<section id="comments" class="tp-comments mkt-section">
    <?php if ( have_comments() ) : ?>
        <header class="mkt-section__head">
            <span class="eyebrow"><?php esc_html_e( 'Discussão', 'tradingplan' ); ?></span>
            <h3><?php
                $count = get_comments_number();
                printf(
                    _n( '%s comentário', '%s comentários', $count, 'tradingplan' ),
                    number_format_i18n( $count )
                );
            ?></h3>
        </header>
        <ol class="tp-comment-list">
            <?php wp_list_comments( array(
                'style'      => 'ol',
                'short_ping' => true,
                'avatar_size'=> 36,
            ) ); ?>
        </ol>
        <?php the_comments_pagination(); ?>
    <?php endif; ?>

    <?php comment_form( array(
        'title_reply' => '<span class="eyebrow">' . esc_html__( 'Deixe seu comentário', 'tradingplan' ) . '</span><span class="h3">' . esc_html__( 'Sua análise', 'tradingplan' ) . '</span>',
        'class_submit'=> 'btn btn--primary',
    ) ); ?>
</section>
