import { Link, useParams } from 'react-router-dom'
import { getProductBySlug, getRelatedProducts } from '../../services/catalog'
import { CATEGORY_LABEL } from '../../data/products'
import { ProductGallery } from '../../components/product/ProductGallery'
import { SpecList } from '../../components/product/SpecList'
import { Picture } from '../../components/ui/Picture'
import { ArrowLeft, ArrowRight } from '../../components/ui/Icons'
import { formatPrice } from '../../utils/format'
import { useSeo } from '../../utils/seo'
import { whatsappLink } from '../../services/contact'
import NotFound from '../NotFound/NotFound'

export default function Product() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  useSeo({
    title: product ? `${product.name} ${product.line}` : 'Modelo não encontrado',
    description: product?.shortDescription,
    image: product ? `${product.images[0].src}-1600.webp` : undefined,
    type: 'product',
  })
  if (!product) return <NotFound />
  const related = getRelatedProducts(product)
  const wa = whatsappLink(`Olá! Tenho interesse no ${product.name} ${product.line}.`)

  return (
    <div className="page product">
      <div className="container">
        <nav className="breadcrumb" aria-label="Trilha">
          <Link to="/colecao" className="breadcrumb__back">
            <ArrowLeft />
            Coleção
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">
            {product.name} {product.line}
          </span>
        </nav>

        <div className="product__top">
          <ProductGallery product={product} />

          <aside className="product__summary">
            <p className="eyebrow">
              <span className="eyebrow__num">{CATEGORY_LABEL[product.category]}</span>
              <span className="eyebrow__rule" aria-hidden="true" />
              Produto demonstrativo
            </p>
            <h1 className="t-h1">
              {product.name}
              <span className="product__line t-italic">{product.line}</span>
            </h1>
            <p className="t-lead">{product.shortDescription}</p>
            <ul className="product__highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="product__price">{formatPrice(product.price)}</p>
            <div className="product__actions">
              <Link to={`/contato?modelo=${product.id}`} className="btn btn--solid">
                Solicitar atendimento
                <ArrowRight />
              </Link>
              {wa ? (
                <a href={wa} className="btn" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              ) : (
                <p className="t-small product__note">
                  Compra online e WhatsApp não configurados neste modelo. O atendimento acontece pelo formulário de
                  contato.
                </p>
              )}
            </div>
            <span className="demo-tag">Dados ilustrativos</span>
          </aside>
        </div>
      </div>

      <section className="product__section container" aria-labelledby="desc-title">
        <div className="product__cols">
          <h2 id="desc-title" className="eyebrow">
            <span className="eyebrow__num">01</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            Descrição
          </h2>
          <div className="product__prose" data-reveal>
            {product.description.map((p) => (
              <p key={p} className="t-lead">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="product__section container" aria-labelledby="mat-title">
        <div className="product__cols">
          <h2 id="mat-title" className="eyebrow">
            <span className="eyebrow__num">02</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            Materiais e mecanismo
          </h2>
          <div className="product__two" data-reveal>
            <div>
              <h3 className="t-h3">Materiais</h3>
              <SpecList items={product.materials} />
            </div>
            <div>
              <h3 className="t-h3">Mecanismo</h3>
              <SpecList items={product.movement} />
            </div>
          </div>
        </div>
      </section>

      <section className="product__section container" aria-labelledby="spec-title">
        <div className="product__cols">
          <h2 id="spec-title" className="eyebrow">
            <span className="eyebrow__num">03</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            Especificações técnicas
          </h2>
          <div data-reveal>
            <SpecList items={product.specs} columns={2} />
            <p className="t-small product__disclaimer">
              Valores de exemplo para demonstração do template. Substitua pelos dados oficiais do fabricante.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related section" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="t-h2" data-reveal>
              Outros modelos
            </h2>
            <ul className="related__list">
              {related.map((r) => (
                <li key={r.id} data-reveal>
                  <Link to={`/colecao/${r.slug}`} className="related__item">
                    <Picture image={r.images[0]} fit="contain" ratio="1 / 1" sizes="(max-width: 767px) 100vw, 40vw" />
                    <span className="related__meta">
                      <span className="t-h3">
                        {r.name} <span className="t-italic">{r.line}</span>
                      </span>
                      <span className="eyebrow">{CATEGORY_LABEL[r.category]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}
