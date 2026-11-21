<?php
/**
 * E-books — horizontal row list (Variation A).
 */
$ebooks = apply_filters( 'tp_default_ebooks', array(
    array( 'title' => 'Trading in the Zone (edição BR)', 'author' => 'Mark Douglas',      'size' => 'PDF · 4,2 MB', 'price' => 'R$ 49,90' ),
    array( 'title' => 'Padrões de Candlestick',                'author' => 'Equipe TP',          'size' => 'PDF · 2,8 MB', 'price' => 'Grátis' ),
    array( 'title' => 'Magos do Mercado',                           'author' => 'Jack D. Schwager',   'size' => 'PDF · 6,1 MB', 'price' => 'R$ 39,90' ),
) );
?>
<section id="ebooks" class="mkt-section mkt-section--paper">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Biblioteca', 'tradingplan' ); ?></span>
        <h2><?php esc_html_e( 'E-books & literatura', 'tradingplan' ); ?></h2>
    </header>
    <div class="ebook-list">
        <?php foreach ( $ebooks as $b ) : ?>
            <article class="ebook-row">
                <div class="ebook-row__cover"><i data-lucide="book-open"></i></div>
                <div class="ebook-row__body">
                    <h4><?php echo esc_html( $b['title'] ); ?></h4>
                    <div class="ebook-row__meta">
                        <span><?php echo esc_html( $b['author'] ); ?></span>
                        <span class="dot"></span>
                        <span class="mono"><?php echo esc_html( $b['size'] ); ?></span>
                    </div>
                </div>
                <div class="ebook-row__price"><?php echo esc_html( $b['price'] ); ?></div>
                <a href="#" class="btn btn--primary btn--sm">
                    <i data-lucide="download" style="width:14px;height:14px"></i>
                    <?php esc_html_e( 'Baixar', 'tradingplan' ); ?>
                </a>
            </article>
        <?php endforeach; ?>
    </div>
</section>
