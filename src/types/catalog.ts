import type { WatchVariantId } from '../three/models/variants'

export type ProductCategory = 'automatic' | 'classic' | 'chronograph'

export interface ProductImage {
  /** Caminho base sem sufixo de largura. Ex.: /assets/watches/model-01/hero/hero → hero-1600.webp / hero-800.webp */
  src: string
  alt: string
  width: number
  height: number
  /** Legenda opcional exibida na galeria. */
  caption?: string
  /** Indica imagem gerada por renderização 3D (não é fotografia oficial). */
  kind: 'render' | 'photo'
}

export interface SpecItem {
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  /** Ordem de exibição. */
  order: number
  name: string
  line: string
  category: ProductCategory
  shortDescription: string
  description: string[]
  highlights: string[]
  materials: SpecItem[]
  movement: SpecItem[]
  specs: SpecItem[]
  /** `null` → "Valor sob consulta". Valores sempre exibidos como ilustrativos enquanto `site.demo` for true. */
  price: number | null
  images: ProductImage[]
  /** Variante do modelo 3D procedural usada nos renders e no visualizador. */
  variant: WatchVariantId
  related: string[]
}

export interface JournalBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'image'
  text?: string
  image?: Omit<ProductImage, 'kind'> & { kind?: ProductImage['kind'] }
}

export interface JournalArticle {
  slug: string
  title: string
  excerpt: string
  category: string
  /** Data claramente demonstrativa. */
  dateLabel: string
  readingTime: string
  cover: ProductImage
  body: JournalBlock[]
}
