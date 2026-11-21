<?php
/**
 * Template Name: Trading Plan — Tela cheia (Elementor)
 *
 * Use este template em Atributos da Página quando quiser construir a página
 * inteira com Elementor (ou com blocos), sem header e footer do tema.
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="icon" href="<?php echo esc_url( TP_THEME_URI . '/assets/images/favicon.ico' ); ?>" />
<?php wp_head(); ?>
</head>
<body <?php body_class( 'tp-blank' ); ?>>
<?php wp_body_open(); ?>

<main id="content" class="tp-main tp-main--blank">
    <?php while ( have_posts() ) : the_post(); ?>
        <?php the_content(); ?>
    <?php endwhile; ?>
</main>

<?php wp_footer(); ?>
</body>
</html>
