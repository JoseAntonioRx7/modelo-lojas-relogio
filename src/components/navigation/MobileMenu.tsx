import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { primaryNav } from '../../data/navigation'
import { lockScroll } from '../../animations/scroll/smoothScroll'
import { site } from '../../config/site'

/** Menu em tela cheia para mobile/tablet com foco preso, Esc para fechar e scroll bloqueado. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const el = ref.current
    const focusables = () =>
      Array.from(el?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const list = focusables()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={ref}
      className={`mobile-menu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
    >
      <nav className="mobile-menu__nav container" aria-label="Menu mobile">
        <ol>
          <li style={{ '--i': 0 } as React.CSSProperties}>
            <NavLink to="/" end className="mobile-menu__link" onClick={onClose}>
              <span className="mobile-menu__num">00</span>Início
            </NavLink>
          </li>
          {primaryNav.map((item, i) => (
            <li key={item.to} style={{ '--i': i + 1 } as React.CSSProperties}>
              <NavLink to={item.to} className="mobile-menu__link" onClick={onClose}>
                <span className="mobile-menu__num">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ol>
        <p className="mobile-menu__foot">{site.demo ? 'Website modelo — loja de relógios' : site.brand.tagline}</p>
      </nav>
    </div>
  )
}
