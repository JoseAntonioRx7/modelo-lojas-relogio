import { Link } from 'react-router-dom'
import { editorialImages, illustrativeTimeline, maisonPillars } from '../../data/editorial'
import { Picture } from '../../components/ui/Picture'
import { ArrowRight } from '../../components/ui/Icons'
import { useSeo } from '../../utils/seo'

export default function Maison() {
  useSeo({ title: 'Maison', description: 'Página institucional demonstrativa: filosofia, design, engenharia e história ilustrativa.' })
  return (
    <div className="page maison">
      <header className="page-hero container">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__rule" aria-hidden="true" />
          The Maison
        </p>
        <h1 className="t-display t-upper" data-reveal>
          More than time.
        </h1>
        <p className="t-lead" data-reveal>
          Modelo de página institucional. Os textos abaixo indicam o que cada seção deve conter — substitua pela
          história real da sua loja ou marca.
        </p>
      </header>

      <figure className="maison__banner" data-reveal="mask">
        <Picture image={editorialImages.caseProfile} sizes="100vw" ratio="21 / 9" loading="eager" />
        <figcaption className="container media__caption">
          <span>Imagem demonstrativa</span>
        </figcaption>
      </figure>

      <section className="section container" aria-labelledby="pillars-title">
        <h2 id="pillars-title" className="sr-only">
          Pilares
        </h2>
        <ol className="pillars">
          {maisonPillars.map((p, i) => (
            <li key={p.num} className="pillar" data-reveal style={{ '--reveal-delay': `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <span className="eyebrow__num">{p.num}</span>
              <h3 className="t-h3">{p.title}</h3>
              <p className="t-small">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section maison__history" aria-labelledby="history-title">
        <div className="container maison__history-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__rule" aria-hidden="true" />
              História
            </p>
            <h2 id="history-title" className="t-h1">
              Uma trajetória <em className="t-italic">a escrever.</em>
            </h2>
            <span className="demo-tag">Conteúdo demonstrativo</span>
          </div>
          <ol className="timeline">
            {illustrativeTimeline.map((t) => (
              <li key={t.year} className="timeline__item" data-reveal>
                <span className="timeline__year">{t.year}</span>
                <div>
                  <h3 className="t-h3">{t.title}</h3>
                  <p className="t-small">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container maison__closing">
        <h2 className="t-h2" data-reveal>
          Conheça a coleção e fale com a boutique.
        </h2>
        <div className="btn-row" data-reveal>
          <Link to="/colecao" className="btn">
            Ver coleção
            <ArrowRight />
          </Link>
          <Link to="/contato" className="link-line">
            Atendimento
          </Link>
        </div>
      </section>
    </div>
  )
}
