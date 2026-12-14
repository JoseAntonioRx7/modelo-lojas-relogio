import { Link } from 'react-router-dom'
import { footerNav } from '../../data/navigation'
import { isConfigured, site } from '../../config/site'

export function Footer() {
  const socials = site.social.filter((s) => isConfigured(s.url))
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__wordmark" aria-hidden="true">
              {site.brand.wordmark}
            </p>
            <p className="t-small footer__tagline">{site.brand.tagline}</p>
          </div>
          <div className="footer__cols">
            {footerNav.map((col) => (
              <nav key={col.title} aria-label={col.title} className="footer__col">
                <p className="footer__title">{col.title}</p>
                <ul>
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="footer__link">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="footer__col">
              <p className="footer__title">Redes</p>
              {socials.length ? (
                <ul>
                  {socials.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} className="footer__link" target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="t-small">Redes sociais a configurar.</p>
              )}
            </div>
          </div>
        </div>

        <hr className="rule" />

        <div className="footer__bottom">
          {site.demo && (
            <p className="footer__demo">
              <span className="demo-tag">Website modelo — Loja de relógios</span>
              <span>
                Website modelo demonstrativo para lojas de relógios. Produtos, preços, identidade e informações são
                ilustrativos.
              </span>
            </p>
          )}
          <div className="footer__legal">
            <span>
              © {year} {site.brand.name}
              {site.demo ? ' · marca demonstrativa' : ''}
            </span>
            <span>
              Desenvolvido por{' '}
              {isConfigured(site.credits.developerUrl) ? (
                <a href={site.credits.developerUrl} target="_blank" rel="noopener noreferrer" className="footer__credit">
                  {site.credits.developer}
                </a>
              ) : (
                <span className="footer__credit">{site.credits.developer}</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
