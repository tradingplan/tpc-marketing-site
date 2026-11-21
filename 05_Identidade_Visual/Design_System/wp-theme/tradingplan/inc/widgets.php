<?php
/**
 * Register widget areas (sidebars).
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'widgets_init', 'tp_register_sidebars' );
function tp_register_sidebars() {

    register_sidebar( array(
        'name'          => __( 'Blog — barra lateral', 'tradingplan' ),
        'id'            => 'blog-sidebar',
        'description'   => __( 'Widgets exibidos ao lado dos posts do blog.', 'tradingplan' ),
        'before_widget' => '<div id="%1$s" class="tp-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h5 class="tp-widget__title">',
        'after_title'   => '</h5>',
    ) );

    register_sidebar( array(
        'name'          => __( 'Rodapé — coluna extra', 'tradingplan' ),
        'id'            => 'footer-extra',
        'description'   => __( 'Widgets opcionais para uma coluna extra no rodapé.', 'tradingplan' ),
        'before_widget' => '<div id="%1$s" class="tp-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h5>',
        'after_title'   => '</h5>',
    ) );
}
