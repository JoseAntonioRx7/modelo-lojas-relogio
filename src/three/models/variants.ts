/**
 * Variantes visuais do relógio procedural.
 * Cada produto aponta para uma variante. Para usar um modelo oficial (GLB/GLTF),
 * substitua o componente <ProceduralWatch> por um loader mantendo os mesmos nomes de partes
 * (ver PART_NAMES em ProceduralWatch.tsx) — a timeline de scroll continua funcionando.
 */
export type WatchVariantId = 'model-01' | 'model-02' | 'model-03'

export interface WatchVariant {
  id: WatchVariantId
  caseColor: string
  caseRoughness: number
  dial: {
    style: 'sunburst' | 'cream' | 'chrono'
    base: string
    center: string
    print: string
    accent: string
    brand: string
    caption: string
    date: boolean
  }
  indices: 'baton' | 'slim' | 'short'
  indexColor: string
  hands: { color: string; lume: boolean; style: 'sword' | 'leaf' }
  secondHandColor: string
  bezel: 'polished' | 'thin' | 'tachymeter'
  strap: 'bracelet' | 'leather'
  strapColor: string
  pushers: boolean
}

export const WATCH_VARIANTS: Record<WatchVariantId, WatchVariant> = {
  'model-01': {
    id: 'model-01',
    caseColor: '#d7d9db',
    caseRoughness: 0.16,
    dial: {
      style: 'sunburst',
      base: '#0b0d10',
      center: '#2a2f36',
      print: '#e9e6df',
      accent: '#c5a46d',
      brand: 'MODELO',
      caption: 'AUTOMATIC',
      date: true,
    },
    indices: 'baton',
    indexColor: '#e4e6e8',
    hands: { color: '#e4e6e8', lume: true, style: 'sword' },
    secondHandColor: '#c5a46d',
    bezel: 'polished',
    strap: 'bracelet',
    strapColor: '#cfd1d3',
    pushers: false,
  },
  'model-02': {
    id: 'model-02',
    caseColor: '#dcdcd8',
    caseRoughness: 0.12,
    dial: {
      style: 'cream',
      base: '#ece5d6',
      center: '#f6f1e6',
      print: '#1a1a1a',
      accent: '#8a6a3a',
      brand: 'MODELO',
      caption: 'CLASSIC',
      date: false,
    },
    indices: 'slim',
    indexColor: '#3a3a3a',
    hands: { color: '#1d2a44', lume: false, style: 'leaf' },
    secondHandColor: '#1d2a44',
    bezel: 'thin',
    strap: 'leather',
    strapColor: '#3b2418',
    pushers: false,
  },
  'model-03': {
    id: 'model-03',
    caseColor: '#c9cbce',
    caseRoughness: 0.22,
    dial: {
      style: 'chrono',
      base: '#121418',
      center: '#1d2127',
      print: '#e6e3dc',
      accent: '#c5a46d',
      brand: 'MODELO',
      caption: 'CHRONOGRAPH',
      date: false,
    },
    indices: 'short',
    indexColor: '#e0e2e4',
    hands: { color: '#e0e2e4', lume: true, style: 'sword' },
    secondHandColor: '#c5a46d',
    bezel: 'tachymeter',
    strap: 'bracelet',
    strapColor: '#c3c5c8',
    pushers: true,
  },
}
