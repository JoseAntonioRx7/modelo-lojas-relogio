import { Link } from 'react-router-dom'
import { filmChapters, filmHero } from '../../data/film'
import { Picture } from '../ui/Picture'
import { ArrowRight, InfoIcon } from '../ui/Icons'

/**
 * Versão estática do filme: usada quando o WebGL não está disponível
 * ou quando o usuário prefere movimento reduzido. Mesmo conteúdo, sem animação de scroll.
 * As imagens são renderizações do mesmo modelo 3D (não são fotografias).
 */
export function FilmFallback({ reason }: { reason: 'no-webgl' | 'reduced-motion' }) {
  return (
    <section className="film-static" aria-label="Apresentação do Modelo 01">
      <div className="film-static__hero container">
        <div className="film-static__copy">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            {filmHero.eyebrow}
          </p>
          <h1 className="t-hero t-upper">
            {filmHero.title.map((l) => (
              <span key={l} style={{ display: 'block' }}>
                {l}
              </span>
            ))}
          </h1>
          <p className="t-lead">{filmHero.subtitle}</p>
          <div className="btn-row">
            <Link to={filmHero.cta.to} className="btn">
              {filmHero.cta.label}
              <ArrowRight />
            </Link>
          </div>
          {reason === 'no-webgl' && (
            <div className="notice notice--info" role="note">
              <InfoIcon />
              <p>
                <strong>Experiência 3D indisponível neste navegador.</strong>
                Exibindo imagens renderizadas do modelo.
              </p>
            </div>
          )}
        </div>
        <Picture
          image={{ src: '/assets/watches/model-01/hero/hero', alt: 'Modelo 01 em perspectiva de três quartos', width: 1600, height: 1600 }}
          loading="eager"
          fit="contain"
          sizes="(max-width: 767px) 100vw, 55vw"
          className="film-static__media"
        />
      </div>

      <ol className="film-static__chapters container">
        {filmChapters.map((c, i) => (
          <li key={c.num} className={`film-static__chapter ${i % 2 ? 'is-reverse' : ''}`}>
            <Picture
              image={{ ...c.fallback, width: 1600, height: 1600 }}
              fit="contain"
              sizes="(max-width: 767px) 100vw, 50vw"
              className="film-static__media"
            />
            <div className="film-static__text" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow__num">{c.num}</span>
                <span className="eyebrow__rule" aria-hidden="true" />
                {c.title}
              </p>
              <h2 className="t-h1">{c.heading}</h2>
              <p className="t-body">{c.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
