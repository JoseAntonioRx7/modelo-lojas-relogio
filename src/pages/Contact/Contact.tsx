import { useSearchParams } from 'react-router-dom'
import { ContactForm } from '../../components/contact/ContactForm'
import { isConfigured, site } from '../../config/site'
import { getProductById } from '../../services/catalog'
import { useSeo } from '../../utils/seo'

function Channel({ label, value, href }: { label: string; value: string; href?: string }) {
  const ok = isConfigured(value)
  return (
    <div className="channel">
      <dt>{label}</dt>
      <dd>
        {ok ? (
          href ? (
            <a href={href} className="channel__link" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {value}
            </a>
          ) : (
            value
          )
        ) : (
          <span className="channel__empty">A configurar</span>
        )}
      </dd>
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const productId = params.get('modelo') ?? ''
  const product = getProductById(productId)
  const c = site.contact
  const address = [c.address.line1, c.address.line2, c.address.city].filter(isConfigured).join(' · ')
  const socials = site.social.filter((s) => isConfigured(s.url))
  useSeo({ title: 'Contato', description: 'Canais de atendimento configuráveis e formulário de contato do website modelo.' })

  return (
    <div className="page contact">
      <header className="page-hero container">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__rule" aria-hidden="true" />
          Boutique & atendimento
        </p>
        <h1 className="t-display" data-reveal>
          Fale com a boutique.
        </h1>
        <p className="t-lead" data-reveal>
          {product
            ? `Você está pedindo informações sobre o ${product.name} ${product.line}.`
            : 'Informações sobre modelos, orçamentos, visitas e pós-venda.'}
        </p>
      </header>

      <div className="container contact__grid">
        <aside className="contact__channels" aria-labelledby="channels-title">
          <h2 id="channels-title" className="t-h3">
            Canais
          </h2>
          <dl>
            <Channel label="E-mail" value={c.email} href={`mailto:${c.email}`} />
            <Channel label="WhatsApp" value={c.whatsapp} href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}`} />
            <Channel label="Telefone" value={c.phone} href={`tel:${c.phone.replace(/\D/g, '')}`} />
            <Channel label="Endereço" value={address} href={isConfigured(c.address.mapUrl) ? c.address.mapUrl : undefined} />
            <div className="channel">
              <dt>Horários</dt>
              <dd>
                {c.hours.length ? (
                  <ul>
                    {c.hours.map((h) => (
                      <li key={h.label}>
                        {h.label}: {h.value}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="channel__empty">A configurar</span>
                )}
              </dd>
            </div>
            <div className="channel">
              <dt>Redes sociais</dt>
              <dd>
                {socials.length ? (
                  <ul>
                    {socials.map((s) => (
                      <li key={s.id}>
                        <a href={s.url} className="channel__link" target="_blank" rel="noopener noreferrer">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="channel__empty">A configurar</span>
                )}
              </dd>
            </div>
          </dl>
          {site.demo && (
            <p className="t-small contact__demo">
              Website modelo: nenhum dado de contato real foi cadastrado. Preencha os campos em{' '}
              <code>src/config/site.ts</code>.
            </p>
          )}
        </aside>

        <section className="contact__form" aria-labelledby="form-title">
          <h2 id="form-title" className="t-h3">
            Envie uma mensagem
          </h2>
          <ContactForm initialProduct={product?.id ?? ''} />
        </section>
      </div>
    </div>
  )
}
