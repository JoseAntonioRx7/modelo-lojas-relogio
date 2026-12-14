import { Link } from 'react-router-dom'
import { useSeo } from '../../utils/seo'

export default function NotFound() {
  useSeo({ title: 'Página não encontrada' })
  return (
    <div className="page not-found container">
      <p className="eyebrow">
        <span className="eyebrow__num">404</span>
        <span className="eyebrow__rule" aria-hidden="true" />
        Fora de hora
      </p>
      <h1 className="t-display">Esta página não existe.</h1>
      <p className="t-lead">O endereço pode ter mudado. Volte ao início ou explore a coleção.</p>
      <div className="btn-row">
        <Link to="/" className="btn">
          Ir para o início
        </Link>
        <Link to="/colecao" className="link-line">
          Ver coleção
        </Link>
      </div>
    </div>
  )
}
