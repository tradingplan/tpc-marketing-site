<?php
/**
 * Customizer — Aparência → Personalizar → "Trading Plan"
 *
 * Lets the site owner switch home variation (A/B/C), edit hero copy, set CTA
 * targets and toggle the ticker, without touching code.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'customize_register', 'tp_customize_register' );
function tp_customize_register( $wp_customize ) {

    /* -----------------------------------------------------------
       Panel: Trading Plan
       ----------------------------------------------------------- */
    $wp_customize->add_panel( 'tp_panel', array(
        'title'    => __( 'Trading Plan', 'tradingplan' ),
        'priority' => 30,
    ) );

    /* -----------------------------------------------------------
       Section: Home / Variação
       ----------------------------------------------------------- */
    $wp_customize->add_section( 'tp_home', array(
        'title' => __( 'Home — variação', 'tradingplan' ),
        'panel' => 'tp_panel',
    ) );

    $wp_customize->add_setting( 'tp_home_variant', array(
        'default'           => 'a',
        'sanitize_callback' => 'tp_sanitize_variant',
        'transport'         => 'refresh',
    ) );
    $wp_customize->add_control( 'tp_home_variant', array(
        'label'   => __( 'Variação da home', 'tradingplan' ),
        'section' => 'tp_home',
        'type'    => 'radio',
        'choices' => array(
            'a' => __( 'A — Chalkboard (hero escuro + gráfico)', 'tradingplan' ),
            'b' => __( 'B — Editorial (papel creme + tipo grande)', 'tradingplan' ),
            'c' => __( 'C — Curriculum-led (split + módulos numerados)', 'tradingplan' ),
        ),
    ) );

    /* -----------------------------------------------------------
       Section: Hero
       ----------------------------------------------------------- */
    $wp_customize->add_section( 'tp_hero', array(
        'title' => __( 'Home — textos do hero', 'tradingplan' ),
        'panel' => 'tp_panel',
    ) );

    $hero_fields = array(
        'tp_hero_eyebrow' => array( 'label' => 'Eyebrow',        'default' => 'Trading Plan Club · desde 2018' ),
        'tp_hero_title'   => array( 'label' => 'Título (HTML permitido — use <em> para destaque)', 'default' => 'Para <em>trader sério.</em><br/>Para quem quer <em>ficar entre os 10%.</em>' ),
        'tp_hero_lead'    => array( 'label' => 'Subtítulo',      'default' => 'Não é possível vencer como operador individual nos mercados financeiros sem conhecimento, sem disciplina e sem aceitar perdas com gestão de risco. Tudo isso deve estar no seu Trading Plan — e é por isso que ele é essencial.' ),
        'tp_hero_cta1'    => array( 'label' => 'CTA primário · texto', 'default' => 'Ver cursos' ),
        'tp_hero_cta1_url'=> array( 'label' => 'CTA primário · link',  'default' => '#cursos' ),
        'tp_hero_cta2'    => array( 'label' => 'CTA secundário · texto','default' => 'Baixar e-book grátis' ),
        'tp_hero_cta2_url'=> array( 'label' => 'CTA secundário · link', 'default' => '#ebooks' ),
    );

    foreach ( $hero_fields as $id => $cfg ) {
        $wp_customize->add_setting( $id, array(
            'default'           => $cfg['default'],
            'sanitize_callback' => 'wp_kses_post',
            'transport'         => 'refresh',
        ) );
        $wp_customize->add_control( $id, array(
            'label'   => $cfg['label'],
            'section' => 'tp_hero',
            'type'    => 'textarea',
        ) );
    }

    /* -----------------------------------------------------------
       Section: Hero stats (A and C use these)
       ----------------------------------------------------------- */
    $wp_customize->add_section( 'tp_stats', array(
        'title' => __( 'Home — estatísticas do hero', 'tradingplan' ),
        'panel' => 'tp_panel',
    ) );

    $stats = array(
        '1' => array( '300 mil+', 'Traders na comunidade' ),
        '2' => array( '40+',      'Aulas gratuitas' ),
        '3' => array( '6 anos',   'Formando profissionais' ),
    );
    foreach ( $stats as $i => $defaults ) {
        $wp_customize->add_setting( "tp_stat{$i}_n", array( 'default' => $defaults[0], 'sanitize_callback' => 'sanitize_text_field' ) );
        $wp_customize->add_setting( "tp_stat{$i}_l", array( 'default' => $defaults[1], 'sanitize_callback' => 'sanitize_text_field' ) );
        $wp_customize->add_control( "tp_stat{$i}_n", array( 'label' => "Estat. {$i} · número", 'section' => 'tp_stats', 'type' => 'text' ) );
        $wp_customize->add_control( "tp_stat{$i}_l", array( 'label' => "Estat. {$i} · rótulo", 'section' => 'tp_stats', 'type' => 'text' ) );
    }

    /* -----------------------------------------------------------
       Section: Ticker
       ----------------------------------------------------------- */
    $wp_customize->add_section( 'tp_ticker', array(
        'title' => __( 'Ticker do header', 'tradingplan' ),
        'panel' => 'tp_panel',
    ) );

    $wp_customize->add_setting( 'tp_ticker_enabled', array(
        'default'           => true,
        'sanitize_callback' => 'rest_sanitize_boolean',
    ) );
    $wp_customize->add_control( 'tp_ticker_enabled', array(
        'label'   => __( 'Mostrar ticker abaixo do menu', 'tradingplan' ),
        'section' => 'tp_ticker',
        'type'    => 'checkbox',
    ) );

    /* -----------------------------------------------------------
       Section: Footer
       ----------------------------------------------------------- */
    $wp_customize->add_section( 'tp_footer', array(
        'title' => __( 'Rodapé', 'tradingplan' ),
        'panel' => 'tp_panel',
    ) );

    $wp_customize->add_setting( 'tp_footer_blurb', array(
        'default' => 'Trading Plan Club produz, compila e disponibiliza cursos online, mentorias, aplicativos, e-books, folhas de cola, calendários, wallpapers e demais material educativo para traders sérios e aspirantes.',
        'sanitize_callback' => 'wp_kses_post',
    ) );
    $wp_customize->add_control( 'tp_footer_blurb', array(
        'label'   => __( 'Texto institucional', 'tradingplan' ),
        'section' => 'tp_footer',
        'type'    => 'textarea',
    ) );

    $wp_customize->add_setting( 'tp_footer_legal', array(
        'default' => 'CNPJ 00.000.000/0000-00 · Brasília, DF',
        'sanitize_callback' => 'sanitize_text_field',
    ) );
    $wp_customize->add_control( 'tp_footer_legal', array(
        'label'   => __( 'Linha legal (CNPJ, endereço)', 'tradingplan' ),
        'section' => 'tp_footer',
        'type'    => 'text',
    ) );

    $wp_customize->add_setting( 'tp_footer_copy', array(
        'default' => '© ' . date( 'Y' ) . ' Trading Plan Club — tradingplan.com.br',
        'sanitize_callback' => 'sanitize_text_field',
    ) );
    $wp_customize->add_control( 'tp_footer_copy', array(
        'label'   => __( 'Copyright', 'tradingplan' ),
        'section' => 'tp_footer',
        'type'    => 'text',
    ) );
}

/* Sanitization callbacks */
function tp_sanitize_variant( $v ) {
    return in_array( $v, array( 'a', 'b', 'c' ), true ) ? $v : 'a';
}
