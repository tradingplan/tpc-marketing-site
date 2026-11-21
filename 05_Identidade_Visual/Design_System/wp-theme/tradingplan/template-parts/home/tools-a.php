<?php
/**
 * Tools — 4-up grid (Variation A & C).
 */
$tools = apply_filters( 'tp_default_tools', array(
    array( 'name' => 'Calculadora Risco / Retorno', 'desc' => 'Avaliação abrangente de proporções e taxa de acerto.', 'icon' => 'calculator' ),
    array( 'name' => 'Calculadora de Pip',           'desc' => 'Valor em dólares do pip por par e tamanho de lote.',                   'icon' => 'ruler' ),
    array( 'name' => 'Calendário Econômico','desc' => 'Eventos do mercado financeiro mundial em tempo real.',                     'icon' => 'calendar-clock' ),
    array( 'name' => 'Conversor de Moedas',          'desc' => 'Câmbio de moedas e criptomoedas em tempo real.',                       'icon' => 'refresh-ccw' ),
) );
?>
<section id="ferramentas" class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Ferramentas', 'tradingplan' ); ?></span>
        <h2><?php esc_html_e( 'Calculadoras & utilidades', 'tradingplan' ); ?></h2>
    </header>
    <div class="tools-grid">
        <?php foreach ( $tools as $t ) : ?>
            <div class="tool-card">
                <div class="tool-card__icon"><i data-lucide="<?php echo esc_attr( $t['icon'] ); ?>"></i></div>
                <h4><?php echo esc_html( $t['name'] ); ?></h4>
                <p><?php echo esc_html( $t['desc'] ); ?></p>
                <a class="link" href="#">Abrir ferramenta →</a>
            </div>
        <?php endforeach; ?>
    </div>
</section>
