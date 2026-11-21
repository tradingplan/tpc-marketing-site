<?php
/**
 * Catalogue — mini grid of 3 secondary courses (Variation B).
 */
$courses = apply_filters( 'tp_default_courses_mini', array(
    array( 'kind' => 'Curso',      'title' => 'Padrões de Candlestick',          'by' => 'Marcos Moore',     'meta' => 'Análise técnica · 18 aulas', 'badge' => 'Popular' ),
    array( 'kind' => 'Comunidade', 'title' => 'Comunidade SST · Special Squad',  'by' => 'Trading Plan',     'meta' => 'Gratuito · Discord + Telegram',        'badge' => 'Novo'    ),
    array( 'kind' => 'Mentoria',   'title' => 'OgroFlix — Projeto os 10%',       'by' => 'André Machado','meta' => 'Sala ao vivo · Morning Call',         'badge' => null      ),
) );
?>
<section class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Catálogo', 'tradingplan' ); ?></span>
        <h2><?php esc_html_e( 'Outros cursos & treinamentos', 'tradingplan' ); ?></h2>
    </header>
    <div class="course-grid">
        <?php foreach ( $courses as $c ) : ?>
            <article class="course-card">
                <?php if ( ! empty( $c['badge'] ) ) : ?>
                    <span class="badge <?php echo ( $c['badge'] === 'Novo' ) ? 'badge--tape' : 'badge--ink'; ?>"><?php echo esc_html( $c['badge'] ); ?></span>
                <?php endif; ?>
                <span class="eyebrow"><?php echo esc_html( $c['kind'] ); ?></span>
                <h3 class="course-card__title"><?php echo esc_html( $c['title'] ); ?></h3>
                <div class="course-card__by"><span class="course-card__avatar"></span><span><?php echo esc_html( $c['by'] ); ?></span></div>
                <div class="course-card__meta"><?php echo esc_html( $c['meta'] ); ?></div>
                <div class="course-card__cta"><a class="link" href="#">Ver detalhes →</a></div>
            </article>
        <?php endforeach; ?>
    </div>
</section>
