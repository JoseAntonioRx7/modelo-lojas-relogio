import { editorialImages } from '../../data/editorial'
import { Picture } from '../ui/Picture'
import { SectionHeading } from '../ui/SectionHeading'

const details = [
  { label: 'Engrenagens', text: 'Transmitem e reduzem a energia da mola até os ponteiros.' },
  { label: 'Balanço', text: 'Oscila em ritmo constante e regula a marcha do relógio.' },
  { label: 'Rubis', text: 'Mancais sintéticos que reduzem o atrito nos eixos.' },
  { label: 'Parafusos e pontes', text: 'Mantêm o conjunto alinhado — e recebem acabamento decorativo.' },
]

/** Seção "The Movement": macrofotografia ampla e textos curtos. Sem atribuir dados técnicos a produtos. */
export function MovementSection() {
  return (
    <section className="movement section" aria-labelledby="movement-title">
      <div className="container">
        <SectionHeading
          num="07"
          label="The Movement"
          title={
            <span id="movement-title" className="t-upper">
              Engineered
              <br />
              to perfection.
            </span>
          }
          size="display"
        >
          <p className="t-lead">A precisão de um relógio está nos detalhes que nem sempre são vistos.</p>
        </SectionHeading>
      </div>

      <figure className="movement__figure" data-reveal="mask">
        <Picture image={editorialImages.movementMacro} sizes="100vw" ratio="21 / 9" className="movement__media" />
        <figcaption className="container media__caption">
          <span>Macrofotografia de movimento mecânico</span>
          <span>Imagem demonstrativa</span>
        </figcaption>
      </figure>

      <div className="container">
        <dl className="movement__details">
          {details.map((d, i) => (
            <div key={d.label} className="movement__detail" data-reveal style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}>
              <dt>
                <span className="eyebrow__num">{String(i + 1).padStart(2, '0')}</span> {d.label}
              </dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
