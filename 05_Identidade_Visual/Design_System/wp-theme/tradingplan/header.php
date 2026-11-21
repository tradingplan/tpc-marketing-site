<?php
/**
 * Header — top of every page.
 *
 * Output the <head>, the brand header with menu and ticker.
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="icon" href="<?php echo esc_url( TP_THEME_URI . '/assets/images/favicon.ico' ); ?>" />
<link rel="profile" href="https://gmpg.org/xfn/11" />
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="mkt-header">
    <div class="mkt-header__inner">
        <?php tp_brand_logo(); ?>

        <?php tp_primary_nav(); ?>

        <div class="mkt-header__cta">
            <a href="<?php echo esc_url( wp_login_url() ); ?>" class="link"><?php esc_html_e( 'Entrar', 'tradingplan' ); ?></a>
            <a href="<?php echo esc_url( home_url( '/aliste-se' ) ); ?>" class="btn btn--primary"><?php esc_html_e( 'Aliste-se', 'tradingplan' ); ?></a>
        </div>

        <button class="mkt-header__burger" aria-label="<?php esc_attr_e( 'Menu', 'tradingplan' ); ?>">
            <i data-lucide="menu"></i>
        </button>
    </div>

    <?php tp_render_ticker(); ?>
</header>

<main id="content" class="tp-main">
