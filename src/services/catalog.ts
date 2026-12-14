import { products } from '../data/products'
import { articles } from '../data/journal'
import type { Product, ProductCategory } from '../types/catalog'

/**
 * Camada de acesso ao catálogo.
 * Hoje lê dados locais; para integrar um CMS/API (Django, FastAPI, headless CMS),
 * troque a implementação destas funções mantendo as assinaturas.
 */
export function listProducts(category?: ProductCategory | null): Product[] {
  const sorted = [...products].sort((a, b) => a.order - b.order)
  return category ? sorted.filter((p) => p.category === category) : sorted
}

export function getProductBySlug(slug: string | undefined) {
  return products.find((p) => p.slug === slug) ?? null
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id) ?? null
}

export function getRelatedProducts(product: Product) {
  return product.related.map(getProductById).filter((p): p is Product => p !== null)
}

export function listArticles() {
  return articles
}

export function getArticleBySlug(slug: string | undefined) {
  return articles.find((a) => a.slug === slug) ?? null
}
