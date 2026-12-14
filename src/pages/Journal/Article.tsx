import { Link, useParams } from 'react-router-dom'
import { getArticleBySlug, listArticles } from '../../services/catalog'
import { Picture } from '../../components/ui/Picture'
import { ArrowLeft, ArrowRight } from '../../components/ui/Icons'
import { useSeo } from '../../utils/seo'
import NotFound from '../NotFound/NotFound'

export default function Article() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)
  useSeo({
    title: article?.title ?? 'Artigo não encontrado',
    description: article?.excerpt,
    image: article ? `${article.cover.src}-1600.webp` : undefined,
    type: 'article',
  })
  if (!article) return <NotFound />
  const all = listArticles()
  const next = all[(all.findIndex((a) => a.slug === article.slug) + 1) % all.length]

  return (
    <article className="page article">
      <header className="article__head container">
        <Link to="/journal" className="breadcrumb__back">
          <ArrowLeft />
          Journal
        </Link>
        <p className="eyebrow">
          <span className="eyebrow__num">{article.category}</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          {article.readingTime} de leitura · {article.dateLabel}
        </p>
        <h1 className="t-h1">{article.title}</h1>
        <p className="t-lead">{article.excerpt}</p>
      </header>

      <figure className="article__cover container">
        <Picture image={article.cover} sizes="(max-width: 1440px) 100vw, 1300px" ratio="16 / 9" loading="eager" />
        <figcaption className="media__caption">
          <span>{article.cover.kind === 'render' ? 'Renderização ilustrativa' : 'Imagem demonstrativa'}</span>
        </figcaption>
      </figure>

      <div className="article__body container">
        {article.body.map((b, i) => {
          if (b.type === 'heading')
            return (
              <h2 key={i} className="t-h3">
                {b.text}
              </h2>
            )
          if (b.type === 'quote')
            return (
              <blockquote key={i} className="article__quote t-h2 t-italic">
                {b.text}
              </blockquote>
            )
          if (b.type === 'image' && b.image)
            return (
              <figure key={i} className="article__figure">
                <Picture image={b.image} sizes="(max-width: 767px) 100vw, 760px" />
              </figure>
            )
          return <p key={i}>{b.text}</p>
        })}
        <p className="t-small article__disclaimer">
          Texto demonstrativo de caráter geral. Para informações específicas de um modelo, consulte o fabricante.
        </p>
      </div>

      <nav className="article__next container" aria-label="Próximo artigo">
        <span className="eyebrow">Próximo artigo</span>
        <Link to={`/journal/${next.slug}`} className="article__next-link t-h2">
          {next.title}
          <ArrowRight />
        </Link>
      </nav>
    </article>
  )
}
