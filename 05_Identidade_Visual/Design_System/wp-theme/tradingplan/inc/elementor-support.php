<?php
/**
 * Elementor compatibility hooks.
 *
 * - Registers a "Blank canvas" page template usable by Elementor (no header/footer chrome).
 * - Adds a header + footer hook so Elementor Pro's Theme Builder can replace them.
 * - Loads our Google Fonts inside the Elementor editor so designs match the front.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/* Page template: Blank canvas (header & footer suppressed) — perfect for full Elementor builds. */
add_filter( 'theme_page_templates', 'tp_register_blank_template' );
function tp_register_blank_template( $templates ) {
    $templates['page-templates/blank.php'] = __( 'Trading Plan — Tela cheia (Elementor)', 'tradingplan' );
    return $templates;
}

/* Provide a header hook for Elementor Pro Theme Builder. */
function tp_do_header() {
    if ( function_exists( 'elementor_theme_do_location' ) && elementor_theme_do_location( 'header' ) ) {
        return; // Pro built a custom header.
    }
    get_template_part( 'template-parts/site/header' );
}

/* Provide a footer hook for Elementor Pro Theme Builder. */
function tp_do_footer() {
    if ( function_exists( 'elementor_theme_do_location' ) && elementor_theme_do_location( 'footer' ) ) {
        return; // Pro built a custom footer.
    }
    get_template_part( 'template-parts/site/footer' );
}

/* Allow Elementor Pro Theme Builder to replace the post archive / single layouts. */
add_action( 'after_setup_theme', function() {
    if ( function_exists( 'elementor_pro_load_plugin' ) ) {
        add_action( 'elementor/theme/register_locations', function( $manager ) {
            $manager->register_all_core_location();
        } );
    }
} );

/* Editor-side: load the same fonts the front uses. */
add_action( 'elementor/editor/after_enqueue_styles', function() {
    wp_enqueue_style(
        'tp-editor-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Open+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap',
        array(), null
    );
    wp_enqueue_style(
        'tp-editor-tokens',
        TP_THEME_URI . '/assets/css/colors_and_type.css',
        array( 'tp-editor-fonts' ),
        TP_THEME_VERSION
    );
} );

/* Register kit colors and fonts in Elementor's global system (when active). */
add_action( 'elementor/kit/register_tabs', 'tp_register_elementor_kit', 10 );
function tp_register_elementor_kit( $kit ) {
    // No-op placeholder — Elementor's kit API varies by version. Theme tokens
    // are already exposed via CSS variables (var(--ink), var(--bull), var(--bear) …),
    // which Elementor users can drop into the "Custom CSS" of any widget.
}
