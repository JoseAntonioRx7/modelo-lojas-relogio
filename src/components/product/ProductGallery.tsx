import { lazy, Suspense, useState } from 'react'
import type { Product } from '../../types/catalog'
import { Picture } from '../ui/Picture'
import { AlertIcon, RotateIcon } from '../ui/Icons'
import { ErrorBoundary } from '../ui/ErrorBoundary'
import { detectQuality, hasWebGL } from '../../utils/device'
import { useReducedMotion } from '../../utils/hooks'

const ViewerScene = lazy(() => import('../../three/scenes/ViewerScene'))

/**
 * Galeria do produto: imagem principal, miniaturas (setas do teclado navegam)
 * e modo 3D interativo carregado sob demanda.
 */
export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState<'image' | '3d'>('image')
  const [viewerReady, setViewerReady] = useState(false)
  const [webgl] = useState(() => hasWebGL())
  const [quality] = useState(detectQuality)
  const reduced = useReducedMotion()
  const images = product.images
  const current = images[index]

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length)
    if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length)
  }

  return (
    <div className="gallery">
      <div className="gallery__stage" aria-live="polite">
        {mode === 'image' ? (
          <Picture key={current.src} image={current} fit="contain" loading={index === 0 ? 'eager' : 'lazy'} sizes="(max-width: 1023px) 100vw, 58vw" ratio="1 / 1" className="gallery__main" />
        ) : (
          <div className="gallery__viewer">
            <ErrorBoundary
              fallback={
                <div className="notice notice--error gallery__notice" role="alert">
                  <AlertIcon />
                  <p>
                    <strong>Não foi possível iniciar o visualizador 3D.</strong>
                    As imagens do modelo continuam disponíveis.
                  </p>
                </div>
              }
            >
              <Suspense fallback={null}>
                <ViewerScene variant={product.variant} quality={quality} reducedMotion={reduced} onReady={() => setViewerReady(true)} />
              </Suspense>
            </ErrorBoundary>
            {!viewerReady && (
              <div className="gallery__loading" role="status">
                <span className="spinner" aria-hidden="true" />
                <span>Carregando modelo 3D</span>
              </div>
            )}
            <p className="gallery__hint">Arraste para girar · role para aproximar</p>
          </div>
        )}
        <p className="gallery__caption">
          <span>{mode === '3d' ? 'Modelo 3D interativo' : current.caption}</span>
          <span>{current.kind === 'render' || mode === '3d' ? 'Renderização ilustrativa' : 'Imagem demonstrativa'}</span>
        </p>
      </div>

      <div className="gallery__controls">
        <div className="gallery__thumbs" role="tablist" aria-label="Imagens do produto" onKeyDown={onKeyDown}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={mode === 'image' && i === index}
              aria-label={img.caption ?? img.alt}
              tabIndex={i === index ? 0 : -1}
              className={`gallery__thumb ${mode === 'image' && i === index ? 'is-active' : ''}`}
              onClick={() => {
                setIndex(i)
                setMode('image')
              }}
            >
              <Picture image={img} fit="contain" sizes="96px" ratio="1 / 1" />
            </button>
          ))}
        </div>
        {webgl && (
          <button
            type="button"
            className={`gallery__3d ${mode === '3d' ? 'is-active' : ''}`}
            aria-pressed={mode === '3d'}
            onClick={() => setMode((m) => (m === '3d' ? 'image' : '3d'))}
          >
            <RotateIcon />
            {mode === '3d' ? 'Ver imagens' : 'Ver em 3D'}
          </button>
        )}
      </div>
    </div>
  )
}
