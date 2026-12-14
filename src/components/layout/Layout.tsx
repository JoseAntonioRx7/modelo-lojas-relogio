import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../navigation/Header'
import { Footer } from './Footer'
import { startSmoothScroll, stopSmoothScroll, scrollToY } from '../../animations/scroll/smoothScroll'
import { ScrollTrigger } from '../../animations/gsap/setup'
import { useReducedMotion } from '../../utils/hooks'

/** Observa elementos [data-reveal] (inclusive os inseridos depois) e os revela ao entrar na tela. */
function useRevealObserver(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-revealed')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const scan = () => el.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((n) => io.observe(n))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(el, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [root])
}

export function Layout() {
  const main = useRef<HTMLElement>(null)
  const { pathname, search } = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    startSmoothScroll()
    return () => stopSmoothScroll()
  }, [reduced])

  // Volta ao topo a cada navegação e recalcula as posições do ScrollTrigger
  useEffect(() => {
    scrollToY(0, true)
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => window.clearTimeout(id)
  }, [pathname])

  useEffect(() => {
    // Filtros alteram a altura da página
    ScrollTrigger.refresh()
  }, [search])

  useRevealObserver(main)

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
