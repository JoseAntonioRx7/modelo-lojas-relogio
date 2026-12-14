import { Link } from 'react-router-dom'
import { listProducts, getProductById } from '../../services/catalog'
import { editorialImages } from '../../data/editorial'
import { ProductFeature } from '../collection/ProductFeature'
import { SpecList } from '../product/SpecList'
import { Picture } from '../ui/Picture'
import { SectionHeading } from '../ui/SectionHeading'
import { ArrowRight } from '../ui/Icons'

export function CollectionShowcase() {
  const items = listProducts()
  return (
    <section className="showcase section" aria-labelledby="showcase-title">
      <div className="container">
        <div className="showcase__head">
          <SectionHeading num="09" label="Collection" title={<span id="showcase-title">A coleção.</span>}>
            <p className="t-body">Três modelos demonstrativos que mostram como o template apresenta linhas diferentes.</p>
          </SectionHeading>
          <Link to="/colecao" className="link-line showcase__all">
            Ver catálogo completo
            <ArrowRight />
          </Link>
        </div>
        <div className="showcase__list">
          {items.map((p, i) => (
            <ProductFeature key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function SpecsSection() {
  const product = getProductById('model-01')
  if (!product) return null
  return (
    <section className="specs section" aria-labelledby="specs-title">
      <div className="container specs__grid">
        <div className="specs__intro">
          <SectionHeading num="10" label="Technical Specifications" title={<span id="specs-title">Ficha técnica.</span>}>
            <p className="t-body">
              Os dados vêm do cadastro de cada produto. Os valores abaixo são exemplos e devem ser substituídos pelas
              informações oficiais.
            </p>
          </SectionHeading>
          <span className="demo-tag">Valores ilustrativos</span>
        </div>
        <div className="specs__sheet" data-reveal>
          <p className="specs__model t-h3">
            {product.name} <span className="t-italic">— {product.line}</span>
          </p>
          <SpecList items={product.specs} />
          <Link to={`/colecao/${product.slug}`} className="link-line">
            Página completa do modelo
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function MaisonTeaser() {
  return (
    <section className="maison-teaser section" aria-labelledby="maison-teaser-title">
      <div className="container maison-teaser__grid">
        <figure className="maison-teaser__media" data-reveal="mask">
          <Picture image={editorialImages.skeletonNight} sizes="(max-width: 767px) 100vw, 50vw" ratio="4 / 5" />
          <figcaption className="media__caption">
            <span>Imagem demonstrativa</span>
          </figcaption>
        </figure>
        <div className="maison-teaser__content">
          <SectionHeading
            num="11"
            label="The Maison"
            title={
              <span id="maison-teaser-title" className="t-upper">
                More than time.
              </span>
            }
            size="display"
          >
            <p className="t-body">
              Espaço institucional para a filosofia, o design e a trajetória da loja. Este conteúdo é um modelo — cada
              relojoaria conta a própria história, com fatos reais.
            </p>
          </SectionHeading>
          <div className="btn-row" data-reveal>
            <Link to="/maison" className="btn">
              Conhecer a Maison
              <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaSection() {
  return (
    <section className="cta section" aria-labelledby="cta-title">
      <div className="container cta__inner">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__num">12</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          Atendimento
        </p>
        <h2 id="cta-title" className="t-display" data-reveal>
          Escolha com calma.
          <br />
          <em className="t-italic">Atendimento dedicado.</em>
        </h2>
        <p className="t-lead" data-reveal>
          Agende uma visita, peça informações sobre um modelo ou solicite um orçamento.
        </p>
        <div className="btn-row" data-reveal>
          <Link to="/contato" className="btn btn--solid">
            Falar com a boutique
            <ArrowRight />
          </Link>
          <Link to="/colecao" className="link-line">
            Explorar a coleção
          </Link>
        </div>
      </div>
    </section>
  )
}
