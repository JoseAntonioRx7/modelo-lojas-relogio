/**
 * Configuração central do template.
 * Para personalizar para uma loja real, edite APENAS este arquivo e a pasta `src/data`.
 * Campos vazios ('') são tratados como "não configurados" e exibem um estado informativo
 * — nenhum botão finge funcionar sem uma integração real.
 */
export const site = {
  /** `true` exibe as marcações de website modelo/demonstrativo em todo o site. */
  demo: true,

  brand: {
    name: 'Modelo Relógios',
    /** Wordmark do cabeçalho (texto). Troque por um SVG em components/navigation/Logo.tsx se houver logotipo. */
    wordmark: 'MODELO',
    wordmarkSub: 'RELÓGIOS',
    tagline: 'The art of time.',
    locale: 'pt-BR',
    currency: 'BRL',
  },

  seo: {
    titleTemplate: '%s · Modelo Relógios',
    defaultTitle: 'Modelo Relógios — Website modelo para relojoarias',
    description:
      'Website modelo demonstrativo para lojas de relógios: apresentação cinematográfica, catálogo editorial e experiência 3D. Produtos e informações ilustrativos.',
    ogImage: '/assets/og/og-default.jpg',
    /** Habilite somente quando houver dados reais de produtos e empresa. */
    structuredData: false,
  },

  contact: {
    /** Ex.: 'contato@sualoja.com.br' */
    email: '',
    /** Somente dígitos, com DDI e DDD. Ex.: '5585999999999' */
    whatsapp: '',
    phone: '',
    address: {
      line1: '',
      line2: '',
      city: '',
      mapUrl: '',
    },
    hours: [] as { label: string; value: string }[],
    /**
     * Endpoint que recebe o formulário via POST (JSON).
     * Ex.: Formspree, um endpoint FastAPI/Django próprio, etc.
     */
    formEndpoint: '',
  },

  social: [
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
  ],

  /** Módulos comerciais preparados para integrações futuras. */
  commerce: {
    cart: false,
    checkout: false,
    wishlist: false,
    showPrices: false,
  },

  credits: {
    developer: 'TIentrega',
    developerUrl: '',
  },
} as const

export type SiteConfig = typeof site

export const isConfigured = (value: string | undefined | null): value is string =>
  typeof value === 'string' && value.trim().length > 0
