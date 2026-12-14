import { craftsmanship, editorialImages } from '../../data/editorial'
import { Picture } from '../ui/Picture'
import { SectionHeading } from '../ui/SectionHeading'

/** Materiais e acabamentos em composição assimétrica: imagem grande + lista numerada. */
export function Craftsmanship() {
  return (
    <section className="craft section" aria-labelledby="craft-title">
      <div className="container craft__grid">
        <div className="craft__visuals">
          <figure className="craft__main" data-reveal="mask">
            <Picture image={editorialImages.caseProfile} sizes="(max-width: 767px) 100vw, 58vw" ratio="4 / 3" />
            <figcaption className="media__caption">
              <span>Acabamento da caixa</span>
              <span>Imagem demonstrativa</span>
            </figcaption>
          </figure>
          <figure className="craft__inset" data-reveal="mask" style={{ '--reveal-delay': '200ms' } as React.CSSProperties}>
            <Picture image={editorialImages.anatomy} sizes="(max-width: 767px) 60vw, 24vw" ratio="1 / 1" />
            <figcaption className="media__caption">
              <span>Anatomia</span>
            </figcaption>
          </figure>
        </div>

        <div className="craft__content">
          <SectionHeading
            num="08"
            label="Craftsmanship"
            title={
              <span id="craft-title">
                Materiais que <em className="t-italic">envelhecem</em> bem.
              </span>
            }
          >
            <p className="t-body">
              Estrutura editorial para apresentar materiais e acabamentos. Cada item pode receber texto, imagem e dados
              oficiais do fabricante.
            </p>
          </SectionHeading>
          <ol className="craft__list">
            {craftsmanship.map((c, i) => (
              <li key={c.title} className="craft__item" data-reveal style={{ '--reveal-delay': `${i * 60}ms` } as React.CSSProperties}>
                <span className="craft__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="craft__title">{c.title}</h3>
                  <p className="t-small">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
