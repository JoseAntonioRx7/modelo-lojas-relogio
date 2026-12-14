import { useSearchParams } from 'react-router-dom'
import RenderScene, { type RenderView } from '../../three/scenes/RenderScene'
import type { WatchVariantId } from '../../three/models/variants'

/**
 * Estúdio de renderização (somente em desenvolvimento).
 * Usado por `scripts/render-watches.mjs` para gerar as imagens do catálogo a partir do modelo 3D.
 * Ex.: /__render?model=model-02&view=hero&size=1600
 */
export default function RenderStudio() {
  const [params] = useSearchParams()
  const variant = (params.get('model') ?? 'model-01') as WatchVariantId
  const view = (params.get('view') ?? 'hero') as RenderView
  const size = Number(params.get('size') ?? 1200)
  const w = Number(params.get('w') ?? size)
  const h = Number(params.get('h') ?? size)
  return (
    <div id="render-target" style={{ width: w, height: h, background: params.get('bg') ?? 'transparent' }}>
      <RenderScene variant={variant} view={view} />
    </div>
  )
}
