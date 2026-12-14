import { useEffect } from 'react'
import { site } from '../config/site'
import { asset } from './asset'

interface SeoInput {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article' | 'product'
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

/** Título, descrição e Open Graph por página. */
export function useSeo({ title, description, image, type = 'website' }: SeoInput) {
  useEffect(() => {
    const fullTitle = title ? site.seo.titleTemplate.replace('%s', title) : site.seo.defaultTitle
    const desc = description ?? site.seo.description
    const img = new URL(asset(image ?? site.seo.ogImage), window.location.href).href
    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', window.location.href)
  }, [title, description, image, type])
}
