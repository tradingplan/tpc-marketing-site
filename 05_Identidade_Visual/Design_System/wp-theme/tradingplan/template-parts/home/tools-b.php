<?php
/**
 * Tools — inline editorial list (Variation B).
 */
$tools = apply_filters( 'tp_default_tools', array(
    array( 'name' => 'Calculadora Risco / Retorno', 'desc' => 'Avaliação abrangente de proporções, taxa de acerto e expectativa matemática por setup.' ),
    array( 'name' => 'Calculadora de Pip',           'desc' => 'Valor em dólares do pip por par cambial e tamanho de lote — micro, mini e standard.' ),
    array( 'name' => 'Calendário Econômico','desc' => 'Eventos do mercado financeiro mundial em tempo real, com impacto estimado e histórico.' ),
    array( 'name' => 'Conversor de Moedas',          'desc' => 'Câmbio de moedas e criptomoedas em tempo real, com histórico de 24h e variação.' ),
) );
?>
<section id="ferramentas" class="b-tools">
    <div class="b-tools__head">
        <div>
            <span class="eyebrow"><?php esc_html_e( 'Ferramentas', 'tradingplan' ); ?></span>
            <h2><?php esc_html_e( 'Calculadoras & utilidades', 'tradingplan' ); ?></h2>
        </div>
        <a class="link" href="#">Ver todas →</a>
    </div>
    <div class="b-tools__list">
        <?php $n = 1; foreach ( $tools as $t ) : ?>
            <div class="b-tool">
                <span class="b-tool__num"><?php printf( '%02d', $n ); ?></span>
                <span class="b-tool__name"><?php echo esc_html( $t['name'] ); ?></span>
                <span class="b-tool__desc"><?php echo esc_html( $t['desc'] ); ?></span>
                <span class="b-tool__cta"><a href="#"><i data-lucide="arrow-up-right" style="width:14px;height:14px"></i> Abrir</a></span>
            </div>
        <?php $n++; endforeach; ?>
    </div>
</section>
