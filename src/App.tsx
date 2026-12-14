import { lazy, Suspense } from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider, type RouteObject } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home/Home'

// Páginas internas carregadas sob demanda (code-splitting)
const Collection = lazy(() => import('./pages/Collection/Collection'))
const Product = lazy(() => import('./pages/Product/Product'))
const Maison = lazy(() => import('./pages/Maison/Maison'))
const Journal = lazy(() => import('./pages/Journal/Journal'))
const Article = lazy(() => import('./pages/Journal/Article'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <span className="spinner" aria-hidden="true" />
      <span className="sr-only">Carregando página</span>
    </div>
  )
}

const withSuspense = (el: React.ReactNode) => <Suspense fallback={<PageLoader />}>{el}</Suspense>

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/colecao', element: withSuspense(<Collection />) },
      { path: '/colecao/:slug', element: withSuspense(<Product />) },
      { path: '/maison', element: withSuspense(<Maison />) },
      { path: '/journal', element: withSuspense(<Journal />) },
      { path: '/journal/:slug', element: withSuspense(<Article />) },
      { path: '/contato', element: withSuspense(<Contact />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
]

// Estúdio de renderização disponível apenas em desenvolvimento
if (import.meta.env.DEV) {
  const RenderStudio = lazy(() => import('./pages/RenderStudio/RenderStudio'))
  routes.unshift({ path: '/__render', element: withSuspense(<RenderStudio />) })
}

/**
 * VITE_ROUTER_MODE=hash → URLs com # (hospedagem estática sem reescrita de rotas).
 * Padrão → URLs limpas (configure o servidor para responder index.html em qualquer rota).
 */
const router = import.meta.env.VITE_ROUTER_MODE === 'hash' ? createHashRouter(routes) : createBrowserRouter(routes)

export default function App() {
  return <RouterProvider router={router} />
}
