<?php
/**
 * Catalogue — full course grid (Variation A).
 *
 * Pulls from custom post type 'tp_course' if available; otherwise renders
 * a curated default set so the install looks complete out of the box.
 *
 * To customize: create a 'tp_course' CPT (or hook into the 'tp_default_courses'
 * filter) and supply 'kind', 'by', 'meta', 'badge', 'permalink' meta.
 */
$courses = apply_filters( 'tp_default_courses', array(
    array( 'kind' => 'Curso',      'title' => 'Mapa do Trade',                  'by' => 'Equipe TP',      'meta' => '12 módulos · 38 aulas',          'badge' => null,      'url' => '#' ),
    array( 'kind' => 'Curso',      'title' => 'Padrões de Candlestick',    'by' => 'Marcos Moore',   'meta' => 'Análise técnica · 18 aulas','badge' => 'Popular', 'url' => '#' ),
    array( 'kind' => 'Comunidade', 'title' => 'Comunidade SST · Special Squad','by' => 'Trading Plan','meta' => 'Gratuito · Discord + Telegram',  'badge' => 'Novo',   'url' => '#' ),
    array( 'kind' => 'Mentoria',   'title' => 'OgroFlix — Projeto os 10%', 'by' => 'André Machado','meta' => 'Sala ao vivo · Morning Call', 'badge' => null,     'url' => '#' ),
    array( 'kind' => 'Curso',      'title' => 'Price Action — fundamentos','by' => 'Eduardo Becker', 'meta' => 'Gratuito · 12 aulas',         'badge' => null,     'url' => '#' ),
    array( 'kind' => 'Curso',      'title' => 'Robôs para Trade',          'by' => 'Caio Sasaki',    'meta' => 'Automação · 9 aulas','badge' => null,     'url' => '#' ),
) );
?>
<section id="cursos" class="mkt-section">
    <header class="mkt-section__head">
        <span class="eyebrow"><?php esc_html_e( 'Catálogo', 'tradingplan' ); ?></span>
        <h2><?php esc_html_e( 'Cursos & Treinamentos', 'tradingplan' ); ?></h2>
        <p class="mkt-section__lead">
            <?php esc_html_e( 'Livros, manuais, guias de estratégia e demais literatura para a formação e aperfeiçoamento de traders iniciantes e veteranos.', 'tradingplan' ); ?>
        </p>
    </header>

    <div class="mkt-section__filters">
        <?php foreach ( array( 'Todos', 'Day trade', 'Swing', 'Scalp', 'Price action', 'Cripto', 'Forex' ) as $i => $label ) : ?>
            <span class="chip <?php echo $i === 0 ? 'chip--active' : ''; ?>"><?php echo esc_html( $label ); ?></span>
        <?php endforeach; ?>
    </div>

    <div class="course-grid">
        <?php foreach ( $courses as $c ) : ?>
            <article class="course-card">
                <?php if ( ! empty( $c['badge'] ) ) : ?>
                    <span class="badge <?php echo ( $c['badge'] === 'Novo' ) ? 'badge--tape' : 'badge--ink'; ?>"><?php echo esc_html( $c['badge'] ); ?></span>
                <?php endif; ?>
                <span class="eyebrow"><?php echo esc_html( $c['kind'] ); ?></span>
                <h3 class="course-card__title"><?php echo esc_html( $c['title'] ); ?></h3>
                <div class="course-card__by">
                    <span class="course-card__avatar"></span>
                    <span><?php echo esc_html( $c['by'] ); ?></span>
                </div>
                <div class="course-card__meta"><?php echo esc_html( $c['meta'] ); ?></div>
                <div class="course-card__cta">
                    <a class="link" href="<?php echo esc_url( $c['url'] ); ?>">Ver detalhes →</a>
                </div>
            </article>
        <?php endforeach; ?>
    </div>
</section>
