<?php
/**
 * Theme setup — declares supported features and registers menus.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'after_setup_theme', 'tp_theme_setup' );
function tp_theme_setup() {

    // Translation-ready (pt-BR by default; LangCH).
    load_theme_textdomain( 'tradingplan', TP_THEME_DIR . '/languages' );

    // Core WP features.
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'script', 'style' ) );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'editor-styles' );
    add_theme_support( 'wp-block-styles' );
    add_editor_style( 'assets/css/editor.css' );

    // Custom logo — used in header.php when set in Customizer.
    add_theme_support( 'custom-logo', array(
        'height'      => 71,
        'width'       => 300,
        'flex-height' => true,
        'flex-width'  => true,
    ) );

    // Image sizes used across the theme.
    add_image_size( 'tp-card',  720, 450, true );  // course / blog card
    add_image_size( 'tp-hero',  1920, 960, true ); // hero photography (if used)
    add_image_size( 'tp-cover', 1200, 750, true ); // featured post cover

    // Nav menus.
    register_nav_menus( array(
        'primary' => __( 'Menu principal (header)', 'tradingplan' ),
        'footer-courses'   => __( 'Rodapé — Cursos', 'tradingplan' ),
        'footer-resources' => __( 'Rodapé — Recursos', 'tradingplan' ),
        'footer-community' => __( 'Rodapé — Comunidade', 'tradingplan' ),
    ) );

    // Content width (for embedded media).
    if ( ! isset( $GLOBALS['content_width'] ) ) {
        $GLOBALS['content_width'] = 1200;
    }
}

/**
 * Pingback header for single posts.
 */
add_action( 'wp_head', function() {
    if ( is_singular() && pings_open() ) {
        printf( '<link rel="pingback" href="%s">', esc_url( get_bloginfo( 'pingback_url' ) ) );
    }
} );
