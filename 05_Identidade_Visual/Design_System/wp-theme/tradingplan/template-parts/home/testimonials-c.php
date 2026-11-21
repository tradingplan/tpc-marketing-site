<?php
/**
 * Testimonials — 3 cards (Variation C). 1 featured + 2 normal.
 */
$tx = apply_filters( 'tp_default_testimonials', array(
    array(
        'featured' => true,
        'quote'    => 'Cinco anos perdendo dinheiro com "guru". No Trading Plan eu finalmente entendi que o problema nunca foi o setup — era a falta de plano e de gestão. Hoje opero pequeno, com método, e durmo tranquilo.',
        'name'     => 'Roberto Almeida, 41',
        'role'     => 'Day trader · DOLFUT',
        'pnl'      => array( 'P&L 90d:' => '+R$ 18.420', 'Taxa de acerto:' => '61%' ),
    ),
    array(
        'featured' => false,
        'quote'    => 'O Mapa do Trade é o curso mais honesto que já fiz. Sem promessa milagrosa. Só método, repetição e diário de trade.',
        'name'     => 'Camila Souza, 29',
        'role'     => 'Swing trader · ações BR',
        'pnl'      => array( 'Tempo na comunidade:' => '14 meses' ),
    ),
    array(
        'featured' => false,
        'quote'    => 'A sala ao vivo da OgroFlix mudou meu jogo. Ver um trader sênior pensando alto durante o pregão vale por dez livros.',
        'name'     => 'Felipe Brandão, 35',
        'role'     => 'Scalp · WINFUT',
        'pnl'      => array( 'Trades / semana:' => '~9' ),
    ),
) );
?>
<section class="c-testimonials">
    <div class="c-testimonials__inner">
        <div class="c-testimonials__head">
            <div>
                <span class="eyebrow">Quem já passou por aqui</span>
                <h2>Depoimentos de alunos</h2>
            </div>
            <a class="link" href="#">Ver mais depoimentos →</a>
        </div>
        <div class="c-testimonials__grid">
            <?php foreach ( $tx as $t ) : ?>
                <figure class="c-testimonial<?php echo ! empty( $t['featured'] ) ? ' featured' : ''; ?>">
                    <p class="c-testimonial__quote">"<?php echo esc_html( $t['quote'] ); ?>"</p>
                    <?php if ( ! empty( $t['pnl'] ) ) : ?>
                        <div class="c-testimonial__pnl">
                            <?php $first = true; foreach ( $t['pnl'] as $k => $v ) : ?>
                                <span class="k"<?php echo ! $first ? ' style="margin-left:auto"' : ''; ?>><?php echo esc_html( $k ); ?></span>
                                <span class="v"><?php echo esc_html( $v ); ?></span>
                            <?php $first = false; endforeach; ?>
                        </div>
                    <?php endif; ?>
                    <div class="c-testimonial__who">
                        <span class="avatar"></span>
                        <span>
                            <strong><?php echo esc_html( $t['name'] ); ?></strong><br/>
                            <?php echo esc_html( $t['role'] ); ?>
                        </span>
                    </div>
                </figure>
            <?php endforeach; ?>
        </div>
    </div>
</section>
