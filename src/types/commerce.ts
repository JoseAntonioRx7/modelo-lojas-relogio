/**
 * Contratos preparados para módulos comerciais futuros (sacola, favoritos, checkout, estoque).
 * Nenhum desses módulos está ativo nesta versão — ver `site.commerce` em config/site.ts.
 * Não há pagamentos simulados no template.
 */
export interface CartLine {
  productId: string
  quantity: number
  /** Preço unitário em centavos, vindo do backend — nunca calculado no cliente. */
  unitPriceCents: number
}

export interface StockInfo {
  productId: string
  available: boolean
  quantity?: number
}

export interface CommerceProvider {
  getStock(productId: string): Promise<StockInfo>
  addToCart(line: CartLine): Promise<void>
  /** Retorna a URL de checkout do provedor (ex.: plataforma de pagamento). */
  createCheckout(lines: CartLine[]): Promise<{ url: string }>
}
