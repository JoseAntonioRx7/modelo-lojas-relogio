import type { ReactNode } from 'react'

interface Props {
  num?: string
  label: string
  title: ReactNode
  as?: 'h1' | 'h2'
  size?: 'h1' | 'h2' | 'display'
  children?: ReactNode
  className?: string
}

/** Cabeçalho editorial: rótulo numerado + título serifado + texto opcional. */
export function SectionHeading({ num, label, title, as: Tag = 'h2', size = 'h2', children, className = '' }: Props) {
  return (
    <header className={`section-heading ${className}`}>
      <p className="eyebrow" data-reveal>
        {num && <span className="eyebrow__num">{num}</span>}
        <span className="eyebrow__rule" aria-hidden="true" />
        {label}
      </p>
      <Tag className={`t-${size}`} data-reveal style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
        {title}
      </Tag>
      {children && (
        <div className="section-heading__body" data-reveal style={{ '--reveal-delay': '160ms' } as React.CSSProperties}>
          {children}
        </div>
      )}
    </header>
  )
}
