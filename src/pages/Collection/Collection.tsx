import { useSearchParams } from 'react-router-dom'
import { listProducts } from '../../services/catalog'
import { CATEGORY_LABEL } from '../../data/products'
import { ProductFeature } from '../../components/collection/ProductFeature'
import { useSeo } from '../../utils/seo'
import type { ProductCategory } from '../../types/catalog'

const FILTERS: (ProductCategory | null)[] = [null, 'automatic', 'classic', 'chronograph']

export default function Collection() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('categoria')
  const category = (FILTERS.includes(raw as ProductCategory) ? raw : null) as ProductCategory | null
  const items = listProducts(category)
  useSeo({ title: 'Coleção', description: 'Catálogo demonstrativo de relógios: Modelo 01 Automatic, Modelo 02 Classic e Modelo 03 Chronograph.' })

  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__rule" aria-hidden="true" />
          Catálogo demonstrativo
        </p>
        <h1 className="t-display" data-reveal>
          A coleção
        </h1>
        <p className="t-lead" data-reveal>
          Modelos fictícios para demonstrar a apresentação editorial do catálogo. Cada loja cadastra seus próprios
          produtos em <code>src/data/products.ts</code> ou via CMS.
        </p>
      </header>

      <div className="container">
        <div className="filters" role="group" aria-label="Filtrar por categoria">
          {FILTERS.map((f) => {
            const activeF = f === category
            return (
              <button
                key={f ?? 'all'}
                type="button"
                className={`filter ${activeF ? 'is-active' : ''}`}
                aria-pressed={activeF}
                onClick={() => setParams(f ? { categoria: f } : {}, { replace: true })}
              >
                {f ? CATEGORY_LABEL[f] : 'Todos'}
                <span className="filter__count">{listProducts(f).length}</span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {items.length} {items.length === 1 ? 'modelo' : 'modelos'}
        </p>

        {items.length ? (
          <div className="collection__list">
            {items.map((p, i) => (
              <ProductFeature key={p.id} product={p} index={i} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="t-h3">Nenhum modelo nesta categoria.</p>
            <button type="button" className="link-line" onClick={() => setParams({}, { replace: true })}>
              Ver todos os modelos
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
