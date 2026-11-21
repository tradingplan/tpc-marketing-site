<?php
/**
 * Front Page — the home.
 *
 * Renders one of three variations based on the Customizer setting
 * "tp_home_variant" (a / b / c). Each variation lives under
 * /template-parts/home/.
 *
 * To override copy without touching code:
 *   Aparência → Personalizar → Trading Plan
 */

get_header();

$variant = get_theme_mod( 'tp_home_variant', 'a' );

if ( ! in_array( $variant, array( 'a', 'b', 'c' ), true ) ) {
    $variant = 'a';
}

switch ( $variant ) {
    case 'b':
        get_template_part( 'template-parts/home/hero',        'b' );
        get_template_part( 'template-parts/home/manifesto',   'b' );
        get_template_part( 'template-parts/home/feature',     'b' );
        get_template_part( 'template-parts/home/catalogue',   'mini' );
        get_template_part( 'template-parts/home/blog',        'b' );
        get_template_part( 'template-parts/home/tools',       'b' );
        get_template_part( 'template-parts/home/quotes' );
        break;

    case 'c':
        get_template_part( 'template-parts/home/hero',         'c' );
        get_template_part( 'template-parts/home/mentor',       'c' );
        get_template_part( 'template-parts/home/curriculum',   'c' );
        get_template_part( 'template-parts/home/testimonials', 'c' );
        get_template_part( 'template-parts/home/tools',        'a' );
        break;

    case 'a':
    default:
        get_template_part( 'template-parts/home/hero',      'a' );
        get_template_part( 'template-parts/home/catalogue', 'full' );
        get_template_part( 'template-parts/home/ebooks' );
        get_template_part( 'template-parts/home/tools',     'a' );
        get_template_part( 'template-parts/home/blog',      'a' );
        get_template_part( 'template-parts/home/quotes' );
        break;
}

get_footer();
