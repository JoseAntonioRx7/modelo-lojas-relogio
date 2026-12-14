import { site } from '../config/site'

/** Preço formatado; sempre marcado como ilustrativo em modo demonstrativo. */
export function formatPrice(price: number | null) {
  if (price === null || !site.commerce.showPrices) return 'Valor sob consulta'
  const value = new Intl.NumberFormat(site.brand.locale, { style: 'currency', currency: site.brand.currency }).format(price)
  return site.demo ? `${value} — valor ilustrativo` : value
}
