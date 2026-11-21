<?php
/**
 * Search form.
 */
?>
<form role="search" method="get" class="tp-search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
    <label for="s" class="screen-reader-text"><?php esc_html_e( 'Buscar', 'tradingplan' ); ?></label>
    <input type="search" id="s" name="s" value="<?php echo esc_attr( get_search_query() ); ?>" placeholder="<?php esc_attr_e( 'Buscar por candle, setup, gestão de risco…', 'tradingplan' ); ?>" />
    <button type="submit" class="btn btn--primary"><?php esc_html_e( 'Buscar', 'tradingplan' ); ?></button>
</form>
