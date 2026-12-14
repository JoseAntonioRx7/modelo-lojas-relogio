import type { SpecItem } from '../../types/catalog'

/** Lista rótulo/valor das especificações — sempre alimentada pelos dados do produto. */
export function SpecList({ items, columns = 1 }: { items: SpecItem[]; columns?: 1 | 2 }) {
  return (
    <dl className={`spec-list ${columns === 2 ? 'spec-list--2' : ''}`}>
      {items.map((s) => (
        <div key={s.label} className="spec-list__row">
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
