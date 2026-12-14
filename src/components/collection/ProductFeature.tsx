import { Link } from 'react-router-dom'
import type { Product } from '../../types/catalog'
import { CATEGORY_LABEL } from '../../data/products'
import { Picture } from '../ui/Picture'
import { ArrowRight } from '../ui/Icons'
import { formatPrice } from '../../utils/format'

/**
 * Linha editorial de produto (não é card): render amplo + texto com bastante respiro.
 * Alterna o lado da imagem conforme o índice.
 */
export function ProductFeature({ product, index, headingLevel = 'h3' }: { product: Product; index: number; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  const to = `/colecao/${product.slug}`
  const keySpecs = product.specs.filter((s) => ['Movimento', 'Diâmetro', 'Material da caixa'].includes(s.label))
  return (
    <article className={`feature ${index % 2 ? 'is-reverse' : ''}`}>
      <Link to={to} className="feature__media" tabIndex={-1} aria-hidden="true">
        <Picture image={product.images[0]} fit="contain" sizes="(max-width: 767px) 100vw, 55vw" ratio="1 / 1" />
        <span className="feature__index">{String(index + 1).padStart(2, '0')}</span>
      </Link>
      <div className="feature__body" data-reveal>
        <p className="eyebrow">
          <span className="eyebrow__num">{CATEGORY_LABEL[product.category]}</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          Exemplo
        </p>
        <H className="t-h1 feature__title">
          <Link to={to}>
            {product.name}
            <span className="feature__line">{product.line}</span>
          </Link>
        </H>
        <p className="t-body">{product.shortDescription}</p>
        <dl className="feature__specs">
          {keySpecs.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="feature__price">{formatPrice(product.price)}</p>
        <Link to={to} className="link-line">
          Conhecer o modelo
          <ArrowRight />
        </Link>
      </div>
    </article>
  )
}
