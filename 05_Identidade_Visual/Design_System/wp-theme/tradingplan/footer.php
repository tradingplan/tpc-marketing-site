<?php
/**
 * Footer — bottom of every page.
 */
?>
</main><!-- /#content -->

<footer class="mkt-footer">
    <div class="mkt-footer__inner">
        <div class="mkt-footer__brand">
            <img src="<?php echo esc_url( TP_THEME_URI . '/assets/images/tp-logo-300x71-white.png' ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>" />
            <p><?php echo wp_kses_post( get_theme_mod( 'tp_footer_blurb', 'Trading Plan Club produz, compila e disponibiliza cursos online, mentorias, aplicativos, e-books, folhas de cola, calendários, wallpapers e demais material educativo para traders sérios e aspirantes.' ) ); ?></p>
        </div>

        <div class="mkt-footer__cols">
            <div>
                <h5><?php esc_html_e( 'Cursos', 'tradingplan' ); ?></h5>
                <?php tp_footer_menu( 'footer-courses', array(
                    'Mapa do Trade'           => '#',
                    'Padrões de Candlestick'  => '#',
                    'Price Action'            => '#',
                    'Robôs para Trade'        => '#',
                ) ); ?>
            </div>
            <div>
                <h5><?php esc_html_e( 'Recursos', 'tradingplan' ); ?></h5>
                <?php tp_footer_menu( 'footer-resources', array(
                    'Calculadora R/R'      => '#',
                    'Calendário Econômico' => '#',
                    'E-books'              => '#',
                    'Blog'                 => '#',
                ) ); ?>
            </div>
            <div>
                <h5><?php esc_html_e( 'Comunidade', 'tradingplan' ); ?></h5>
                <?php tp_footer_menu( 'footer-community', array(
                    'SST · Discord'  => '#',
                    'SST · Telegram' => '#',
                    'OgroFlix'       => '#',
                    'Quem Somos'     => '#',
                ) ); ?>
            </div>
        </div>
    </div>

    <div class="mkt-footer__base">
        <span><?php echo esc_html( get_theme_mod( 'tp_footer_copy', '© ' . date( 'Y' ) . ' Trading Plan Club — tradingplan.com.br' ) ); ?></span>
        <span class="mono"><?php echo esc_html( get_theme_mod( 'tp_footer_legal', 'CNPJ 00.000.000/0000-00 · Brasília, DF' ) ); ?></span>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
