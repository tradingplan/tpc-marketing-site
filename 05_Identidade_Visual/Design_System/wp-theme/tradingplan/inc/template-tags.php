<?php
/**
 * Template tags — reusable rendering helpers.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Render the brand logo (custom logo from Customizer, or fallback PNG).
 * $light = use white logo variant on dark backgrounds (footer, dark hero).
 */
function tp_brand_logo( $light = false ) {
    if ( has_custom_logo() && ! $light ) {
        the_custom_logo();
        return;
    }
    $fallback = $light ? 'tp-logo-300x71-white.png' : 'tp-logo-300x71.png';
    $url      = TP_THEME_URI . '/assets/images/' . $fallback;
    printf(
        '<a href="%1$s" class="mkt-header__logo" rel="home"><img src="%2$s" alt="%3$s" /></a>',
        esc_url( home_url( '/' ) ),
        esc_url( $url ),
        esc_attr( get_bloginfo( 'name' ) )
    );
}

/**
 * Render the primary nav. Falls back to a default menu if none assigned.
 */
function tp_primary_nav() {
    if ( has_nav_menu( 'primary' ) ) {
        wp_nav_menu( array(
            'theme_location' => 'primary',
            'container'      => false,
            'menu_class'     => 'mkt-nav',
            'depth'          => 1,
            'fallback_cb'    => false,
            'items_wrap'     => '<nav class="mkt-nav">%3$s</nav>',
        ) );
    } else {
        echo '<nav class="mkt-nav">';
        $defaults = array(
            __( 'Cursos & Treinamentos', 'tradingplan' ) => '#cursos',
            __( 'E-books', 'tradingplan' )                => '#ebooks',
            __( 'Ferramentas', 'tradingplan' )            => '#ferramentas',
            __( 'Blog', 'tradingplan' )                   => '#blog',
            __( 'Quem Somos', 'tradingplan' )             => '#sobre',
        );
        foreach ( $defaults as $label => $url ) {
            printf( '<a href="%s">%s</a>', esc_url( $url ), esc_html( $label ) );
        }
        echo '</nav>';
    }
}

/**
 * Render a footer menu by location, with a fallback definition.
 */
function tp_footer_menu( $location, $defaults = array() ) {
    if ( has_nav_menu( $location ) ) {
        wp_nav_menu( array(
            'theme_location' => $location,
            'container'      => false,
            'depth'          => 1,
            'items_wrap'     => '%3$s',
        ) );
    } else {
        foreach ( $defaults as $label => $url ) {
            printf( '<a href="%s">%s</a>', esc_url( $url ), esc_html( $label ) );
        }
    }
}

/**
 * Render the ticker strip. Always called from header.php when enabled.
 */
function tp_render_ticker() {
    if ( ! get_theme_mod( 'tp_ticker_enabled', true ) ) { return; }
    $items = tp_default_tickers();
    // Duplicate for seamless scroll.
    $items = array_merge( $items, $items );
    ?>
    <div class="ticker-strip">
        <div class="ticker-strip__inner">
            <?php foreach ( $items as $t ) :
                $cls = ( $t['dir'] === 'up' ) ? 'bull' : 'bear';
                $sym = ( $t['dir'] === 'up' ) ? '▲' : '▼'; ?>
                <span class="ticker-item">
                    <span class="ticker-item__sym"><?php echo esc_html( $t['sym'] ); ?></span>
                    <span><?php echo esc_html( $t['px'] ); ?></span>
                    <span class="ticker-item__d <?php echo esc_attr( $cls ); ?>"><?php echo esc_html( $sym . ' ' . $t['d'] ); ?></span>
                </span>
            <?php endforeach; ?>
        </div>
    </div>
    <?php
}

/**
 * Reading-time estimate for blog posts.
 */
function tp_reading_time( $post = null ) {
    $content = get_post_field( 'post_content', $post ? $post->ID : get_the_ID() );
    $words   = str_word_count( wp_strip_all_tags( $content ) );
    $minutes = max( 1, (int) ceil( $words / 220 ) );
    return sprintf( _n( '%d min', '%d min', $minutes, 'tradingplan' ), $minutes );
}

/**
 * Output a candlestick SVG (used as default blog cover when no featured image).
 */
function tp_candle_svg( $args = array() ) {
    $defaults = array( 'width' => 200, 'height' => 120 );
    $a = wp_parse_args( $args, $defaults );
    ?>
    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g stroke="#F7F5F0" stroke-width="3" stroke-linecap="square">
            <line x1="40" y1="30" x2="40" y2="100"/><rect x="32" y="50" width="16" height="40" fill="#1FA938"/>
            <line x1="80" y1="20" x2="80" y2="110"/><rect x="72" y="40" width="16" height="55" fill="#E22A22"/>
            <line x1="120" y1="40" x2="120" y2="90"/><rect x="112" y="55" width="16" height="25" fill="#1FA938"/>
            <line x1="160" y1="15" x2="160" y2="85"/><rect x="152" y="30" width="16" height="40" fill="#1FA938"/>
        </g>
    </svg>
    <?php
}

/**
 * Get a customizer text mod, allowing safe HTML.
 */
function tp_mod_html( $key, $default = '' ) {
    return wp_kses_post( get_theme_mod( $key, $default ) );
}
function tp_mod_text( $key, $default = '' ) {
    return esc_html( get_theme_mod( $key, $default ) );
}
function tp_mod_url( $key, $default = '#' ) {
    return esc_url( get_theme_mod( $key, $default ) );
}
