import { useState } from 'react'
import type { ProductImage } from '../../types/catalog'
import { asset, srcSet } from '../../utils/asset'

interface Props {
  image: Pick<ProductImage, 'src' | 'alt' | 'width' | 'height'> & Partial<Pick<ProductImage, 'kind'>>
  sizes?: string
  className?: string
  /** Use `eager` apenas para a imagem principal acima da dobra. */
  loading?: 'lazy' | 'eager'
  fit?: 'cover' | 'contain'
  ratio?: string
}

/** Imagem responsiva (WebP 800/1600) com espaço reservado e estado de erro. */
export function Picture({ image, sizes = '100vw', className = '', loading = 'lazy', fit = 'cover', ratio }: Props) {
  const [failed, setFailed] = useState(false)
  const style = { aspectRatio: ratio ?? `${image.width} / ${image.height}` }
  if (failed) {
    return (
      <div className={`media media--missing ${className}`} style={style} role="img" aria-label={image.alt}>
        <span>Imagem indisponível</span>
      </div>
    )
  }
  return (
    <div className={`media ${fit === 'contain' ? 'media--contain' : ''} ${className}`} style={style}>
      <img
        src={asset(`${image.src}-1600.webp`)}
        srcSet={srcSet(image.src)}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : undefined}
        onError={() => setFailed(true)}
      />
    </div>
  )
}
