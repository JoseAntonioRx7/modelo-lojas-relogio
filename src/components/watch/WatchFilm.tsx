import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../../animations/gsap/setup'
import { buildFilmTimeline, createFilmState } from '../../animations/scroll/filmTimeline'
import { scrollToY } from '../../animations/scroll/smoothScroll'
import { filmChapters, filmHero } from '../../data/film'
import { detectQuality, hasWebGL } from '../../utils/device'
import { useInView, useIsMobile, useReducedMotion } from '../../utils/hooks'
import { asset } from '../../utils/asset'
import { ArrowRight } from '../ui/Icons'
import { FilmFallback } from './FilmFallback'

const FilmScene = lazy(() => import('../../three/scenes/FilmScene'))

/**
 * Filme da página inicial: seção alta com um palco "sticky".
 * O scroll alimenta uma timeline GSAP (ScrollTrigger, scrub) que anima um objeto de estado;
 * a cena 3D lê esse estado a cada frame. Totalmente reversível.
 */
export function WatchFilm() {
  const reduced = useReducedMotion()
  const [webgl] = useState(() => hasWebGL())
  if (!webgl || reduced) return <FilmFallback reason={!webgl ? 'no-webgl' : 'reduced-motion'} />
  return <WatchFilm3D />
}

function WatchFilm3D() {
  const isMobile = useIsMobile()
  const layout = isMobile ? 'mobile' : 'desktop'
  const [quality] = useState(detectQuality)
  const state = useMemo(() => createFilmState(layout), [layout])
  const section = useRef<HTMLElement>(null)
  const hero = useRef<HTMLDivElement>(null)
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const pointer = useRef({ x: 0, y: 0 })
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)
  const visible = useInView(section, '100px')

  // Timeline controlada pelo scroll
  useLayoutEffect(() => {
    const sec = section.current
    if (!sec || !hero.current) return
    const tl = buildFilmTimeline({ state, layout, hero: hero.current, panels: panels.current.filter(Boolean) as Element[] })
    const total = tl.duration()
    const st = ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      animation: tl,
      onUpdate: (self) => {
        const t = self.progress * total
        const idx = t < 0.5 ? 0 : Math.min(filmChapters.length, Math.floor(t + 0.5))
        setActive((prev) => (prev === idx ? prev : idx))
      },
    })
    return () => {
      st.kill()
      tl.kill()
    }
  }, [state, layout])

  // Entrada cinematográfica (independente do scroll)
  useEffect(() => {
    if (!ready) return
    const tw = gsap.to(state, { intro: 1, duration: 2.6, ease: 'power3.out', delay: 0.15 })
    return () => {
      tw.kill()
    }
  }, [ready, state])

  // Parallax sutil do ponteiro (somente mouse)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const goToChapter = (i: number) => {
    const sec = section.current
    if (!sec) return
    const st = ScrollTrigger.getAll().find((s) => s.trigger === sec)
    if (!st) return
    const total = filmChapters.length + 0.5
    const t = i === 0 ? 0 : (i - 1 + 0.98) / total
    scrollToY(st.start + (st.end - st.start) * t)
  }

  return (
    <section ref={section} className={`film ${ready ? 'is-ready' : ''}`} aria-label="Apresentação do Modelo 01">
      <div className="film__stage">
        {/* Pôster leve exibido enquanto a cena 3D carrega */}
        <img
          className="film__poster"
          src={asset('/assets/watches/model-01/hero/hero-1600.webp')}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
        <Suspense fallback={null}>
          <FilmScene
            state={state}
            variant="model-01"
            quality={quality}
            active={visible}
            pointer={pointer}
            onReady={() => setReady(true)}
          />
        </Suspense>
        {!ready && (
          <div className="film__loading" role="status">
            <span className="spinner" aria-hidden="true" />
            <span className="sr-only">Carregando experiência 3D</span>
          </div>
        )}

        <div className="film__overlay">
          <div ref={hero} className="film__hero container">
            <p className="eyebrow film__in" style={{ '--d': '200ms' } as React.CSSProperties}>
              <span className="eyebrow__rule" aria-hidden="true" />
              {filmHero.eyebrow}
            </p>
            <h1 className="t-hero t-upper film__title">
              {filmHero.title.map((line, i) => (
                <span key={line} className="film__line">
                  <span className="film__in" style={{ '--d': `${350 + i * 140}ms` } as React.CSSProperties}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="t-lead film__in" style={{ '--d': '750ms' } as React.CSSProperties}>
              {filmHero.subtitle}
            </p>
            <div className="btn-row film__in" style={{ '--d': '900ms' } as React.CSSProperties}>
              <Link to={filmHero.cta.to} className="btn">
                {filmHero.cta.label}
                <ArrowRight />
              </Link>
            </div>
          </div>

          {filmChapters.map((c, i) => (
            <div
              key={c.num}
              ref={(el) => {
                panels.current[i] = el
              }}
              className={`film__panel film__panel--${c.align}`}
              aria-hidden={active !== i + 1}
            >
              <div className="film__panel-inner">
                <p className="eyebrow">
                  <span className="eyebrow__num">{c.num}</span>
                  <span className="eyebrow__rule" aria-hidden="true" />
                  {c.title}
                </p>
                <h2 className="t-h1">{c.heading}</h2>
                <p className="t-body">{c.text}</p>
                {i === filmChapters.length - 1 && (
                  <div className="btn-row">
                    <Link to="/colecao/modelo-01-automatic" className="btn btn--solid" tabIndex={active === i + 1 ? 0 : -1}>
                      Conhecer o modelo
                      <ArrowRight />
                    </Link>
                    <Link to="/colecao" className="link-line" tabIndex={active === i + 1 ? 0 : -1}>
                      Ver toda a coleção
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}

          <nav className="film__rail" aria-label="Capítulos da apresentação">
            <ol>
              {filmChapters.map((c, i) => (
                <li key={c.num}>
                  <button
                    type="button"
                    className={`film__tick ${active === i + 1 ? 'is-active' : ''} ${active > i + 1 ? 'is-past' : ''}`}
                    onClick={() => goToChapter(i + 1)}
                    aria-current={active === i + 1 ? 'step' : undefined}
                  >
                    <span className="film__tick-num">{c.num}</span>
                    <span className="film__tick-label">{c.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className={`film__scroll ${active > 0 ? 'is-hidden' : ''}`} aria-hidden="true">
            <span>Role para explorar</span>
            <span className="film__scroll-line" />
          </div>
          <p className="film__note">Renderização 3D em tempo real · relógio ilustrativo</p>
        </div>
      </div>
    </section>
  )
}
