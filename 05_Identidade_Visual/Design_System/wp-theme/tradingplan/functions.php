<?php
/**
 * Trading Plan — functions.php
 *
 * Entry point for the theme. Loads modular files from /inc/ and sets up
 * WP basics (menus, post thumbnails, custom logo, Elementor hooks).
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'TP_THEME_VERSION', '1.0.0' );
define( 'TP_THEME_DIR', get_template_directory() );
define( 'TP_THEME_URI', get_template_directory_uri() );

require TP_THEME_DIR . '/inc/theme-setup.php';
require TP_THEME_DIR . '/inc/enqueue.php';
require TP_THEME_DIR . '/inc/customizer.php';
require TP_THEME_DIR . '/inc/template-tags.php';
require TP_THEME_DIR . '/inc/elementor-support.php';
require TP_THEME_DIR . '/inc/widgets.php';

/**
 * Convenience: render a ticker strip with default symbols if no widget area is used.
 * Called from header.php.
 */
function tp_default_tickers() {
    return apply_filters( 'tp_default_tickers', array(
        array( 'sym' => 'DOLFUT', 'px' => '5.182,50', 'd' => '+0,42%', 'dir' => 'up' ),
        array( 'sym' => 'WINFUT', 'px' => '137.420',  'd' => '-1,18%', 'dir' => 'dn' ),
        array( 'sym' => 'IBOV',   'px' => '128.940',  'd' => '+0,21%', 'dir' => 'up' ),
        array( 'sym' => 'PETR4',  'px' => '38,21',    'd' => '+0,08%', 'dir' => 'up' ),
        array( 'sym' => 'VALE3',  'px' => '62,77',    'd' => '-0,55%', 'dir' => 'dn' ),
        array( 'sym' => 'BTC',    'px' => '97.420',   'd' => '+2,11%', 'dir' => 'up' ),
        array( 'sym' => 'EURUSD', 'px' => '1,0842',   'd' => '-0,04%', 'dir' => 'dn' ),
    ) );
}
