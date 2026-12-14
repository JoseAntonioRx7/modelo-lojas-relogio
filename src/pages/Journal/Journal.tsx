import { Link } from 'react-router-dom'
import { listArticles } from '../../services/catalog'
import { Picture } from '../../components/ui/Picture'
import { useSeo } from '../../utils/seo'

export default function Journal() {
  useSeo({ title: 'Journal', description: 'Artigos demonstrativos sobre relojoaria: mecânica, materiais, cuidados e design.' })
  const [featured, ...rest] = listArticles()
  return (
    <div className="page journal">
      <header className="page-hero container">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__rule" aria-hidden="true" />
          Journal
        </p>
        <h1 className="t-display" data-reveal>
          Notas sobre o tempo.
        </h1>
        <p className="t-lead" data-reveal>
          Área editorial com artigos demonstrativos. Datas e textos são ilustrativos.
        </p>
      </header>

      <div className="container">
        <Link to={`/journal/${featured.slug}`} className="journal__featured" data-reveal>
          <Picture image={featured.cover} sizes="(max-width: 767px) 100vw, 60vw" ratio="16 / 10" loading="eager" />
          <div className="journal__featured-body">
            <p className="eyebrow">
              <span className="eyebrow__num">{featured.category}</span>
              <span className="eyebrow__rule" aria-hidden="true" />
              {featured.readingTime}
            </p>
            <h2 className="t-h1">{featured.title}</h2>
            <p className="t-body">{featured.excerpt}</p>
            <span className="journal__date">{featured.dateLabel}</span>
          </div>
        </Link>

        <ul className="journal__list">
          {rest.map((a, i) => (
            <li key={a.slug} data-reveal style={{ '--reveal-delay': `${(i % 2) * 100}ms` } as React.CSSProperties}>
              <Link to={`/journal/${a.slug}`} className="journal__item">
                <Picture image={a.cover} sizes="(max-width: 767px) 100vw, 45vw" ratio="4 / 3" />
                <p className="eyebrow">
                  <span className="eyebrow__num">{a.category}</span>
                  <span className="eyebrow__rule" aria-hidden="true" />
                  {a.readingTime}
                </p>
                <h2 className="t-h3">{a.title}</h2>
                <p className="t-small">{a.excerpt}</p>
                <span className="journal__date">{a.dateLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
