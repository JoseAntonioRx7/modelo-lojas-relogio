import { Link } from 'react-router-dom'
import { site } from '../../config/site'

/** Wordmark textual. Para usar um logotipo em SVG, substitua o conteúdo do <Link>. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="logo" aria-label={`${site.brand.name} — página inicial`} onClick={onClick}>
      <span className="logo__mark">{site.brand.wordmark}</span>
      <span className="logo__sub">{site.brand.wordmarkSub}</span>
    </Link>
  )
}
