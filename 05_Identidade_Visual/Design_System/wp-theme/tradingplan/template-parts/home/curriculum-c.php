<?php
/**
 * Curriculum — numbered module grid (Variation C).
 */
$modules = apply_filters( 'tp_default_modules', array(
    array( 'num' => '01', 'title' => 'Introdução ao mercado',     'items' => array( 'O que é um trade', 'Tipos de mercado', 'Regulação no Brasil' ) ),
    array( 'num' => '02', 'title' => 'Leitura do gráfico',              'items' => array( 'Anatomia do candle', 'Tempo gráfico', 'Volume & tape' ) ),
    array( 'num' => '03', 'title' => 'Estrutura de preço',              'items' => array( 'Tendência & lateralidade', 'Suportes e resistências', 'Pernas e ciclos' ) ),
    array( 'num' => '04', 'title' => 'Padrões de candlestick',          'items' => array( 'Reversão', 'Continuação', 'Pin bar & engolfo' ) ),
    array( 'num' => '05', 'title' => 'Setups operacionais',                  'items' => array( '9.1 & 9.2 (Larry)', 'Pullback no FECH', 'Rompimento de range' ) ),
    array( 'num' => '06', 'title' => 'Gestão de risco',                 'items' => array( 'Stop loss & alvo', 'Sizing & alavancagem', 'R:R e taxa de acerto' ) ),
    array( 'num' => '07', 'title' => 'Plano operacional',                    'items' => array( 'Plano escrito', 'Checklist de entrada', 'Diário de trade' ) ),
    array( 'num' => '08', 'title' => 'Psicotrading',                         'items' => array( 'Vieses cognitivos', 'Sequências perdedoras', 'Disciplina & rotina' ) ),
    array( 'num' => '09', 'title' => 'Day trade em índice',             'items' => array( 'Mini índice & mini dólar', 'Janelas do pregão', 'Eventos macro' ) ),
    array( 'num' => '10', 'title' => 'Swing trade',                          'items' => array( 'Ações brasileiras', 'BDRs & ETFs', 'Dividendos & balanços' ) ),
    array( 'num' => '11', 'title' => 'Cripto & forex',                       'items' => array( 'Pares principais', 'Funding rate', 'Sessões e liquidez' ) ),
    array( 'num' => '12', 'title' => 'Operando ao vivo',                     'items' => array( 'Primeiro trade real', 'Revisão da semana', 'Caminho do aluno SST' ) ),
) );
?>
<section id="cursos" class="c-curriculum">
    <div class="c-curriculum__head">
        <div>
            <span class="eyebrow"><?php esc_html_e( 'Currículo · Mapa do Trade', 'tradingplan' ); ?></span>
            <h2><?php esc_html_e( '12 módulos, do candle ao plano.', 'tradingplan' ); ?></h2>
        </div>
        <p>
            <?php esc_html_e( 'Uma trilha pensada pra quem está começando do zero e quer chegar ao primeiro trade real com método. Cada módulo abre a próxima camada — sem pular etapa, sem inventar atalho. Você opera quando tiver plano, não quando tiver pressa.', 'tradingplan' ); ?>
        </p>
    </div>
    <div class="c-modules">
        <?php foreach ( $modules as $m ) : ?>
            <div class="c-module">
                <span class="c-module__num">
                    <span class="label">Módulo</span>
                    <?php echo esc_html( $m['num'] ); ?>
                </span>
                <h3><?php echo esc_html( $m['title'] ); ?></h3>
                <ul>
                    <?php foreach ( $m['items'] as $item ) : ?>
                        <li><?php echo esc_html( $item ); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endforeach; ?>
    </div>
</section>
