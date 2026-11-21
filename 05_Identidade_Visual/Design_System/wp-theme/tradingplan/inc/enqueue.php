<?php
/**
 * Enqueue styles and scripts.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'wp_enqueue_scripts', 'tp_enqueue_assets' );
function tp_enqueue_assets() {

    // Google Fonts — Open Sans (body), JetBrains Mono (numeric), Montserrat (fallback for ITC Eras).
    wp_enqueue_style(
        'tp-google-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Open+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap',
        array(),
        null
    );

    // Brand: ITC Eras (loaded via @font-face inside colors_and_type.css) + tokens.
    wp_enqueue_style(
        'tp-tokens',
        TP_THEME_URI . '/assets/css/colors_and_type.css',
        array( 'tp-google-fonts' ),
        TP_THEME_VERSION
    );

    // Marketing components (header, hero, course-card, footer, etc).
    wp_enqueue_style(
        'tp-marketing',
        TP_THEME_URI . '/assets/css/marketing.css',
        array( 'tp-tokens' ),
        TP_THEME_VERSION
    );

    // Home-page variation styles (B and C). Always loaded — small CSS, no JS.
    wp_enqueue_style(
        'tp-home-variations',
        TP_THEME_URI . '/assets/css/home-variations.css',
        array( 'tp-marketing' ),
        TP_THEME_VERSION
    );

    // Theme glue (WP-specific overrides — e.g. wp-block-* selectors).
    wp_enqueue_style(
        'tp-wp',
        TP_THEME_URI . '/assets/css/wp.css',
        array( 'tp-marketing' ),
        TP_THEME_VERSION
    );

    // Required style for the theme header (style.css). Keeps WP happy.
    wp_enqueue_style(
        'tp-style',
        get_stylesheet_uri(),
        array( 'tp-wp' ),
        TP_THEME_VERSION
    );

    // Lucide icons (used by header/tools/buttons). Tiny, deferred init.
    wp_enqueue_script(
        'lucide',
        'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js',
        array(),
        '0.460.0',
        true
    );

    // Init Lucide after DOM ready.
    wp_add_inline_script(
        'lucide',
        'document.addEventListener("DOMContentLoaded",function(){if(window.lucide){lucide.createIcons();}});'
    );

    // Comments threading on single posts.
    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}

/**
 * Add a class to <body> reflecting the active home variation, for CSS scoping.
 */
add_filter( 'body_class', 'tp_body_variant_class' );
function tp_body_variant_class( $classes ) {
    if ( is_front_page() ) {
        $variant = get_theme_mod( 'tp_home_variant', 'a' );
        $classes[] = 'v-' . sanitize_html_class( $variant );
    }
    return $classes;
}
