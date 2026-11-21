<?php
/**
 * Quotes — dark band with 3 trader pull-quotes (shared by A and B).
 */
$quotes = apply_filters( 'tp_default_quotes', array(
    array( 'q' => 'Em uma sequência perdedora, instintivamente opero menor e às vezes dou um tempo. É um bom hábito começar tudo de novo.', 'who' => 'Brian Gelber' ),
    array( 'q' => 'Alguns dos traders mais notáveis e interessantes operam visando mais do que lucro. Eles, possivelmente, o fazem também por diversão.', 'who' => 'Ed Seykota' ),
    array( 'q' => 'Não personalize o mercado. Ele é totalmente impessoal e não se importa se você ganha dinheiro ou não.', 'who' => 'Bruce Kovner' ),
) );
?>
<section class="mkt-quotes">
    <div class="mkt-quotes__inner">
        <span class="eyebrow eyebrow--inv">Magos do Mercado</span>
        <div class="mkt-quotes__grid">
            <?php foreach ( $quotes as $q ) : ?>
                <figure class="quote">
                    <blockquote>"<?php echo esc_html( $q['q'] ); ?>"</blockquote>
                    <figcaption>— <?php echo esc_html( $q['who'] ); ?></figcaption>
                </figure>
            <?php endforeach; ?>
        </div>
    </div>
</section>
