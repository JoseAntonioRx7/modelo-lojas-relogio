import type { Product, ProductCategory, ProductImage } from '../types/catalog'

/**
 * CATÁLOGO DEMONSTRATIVO
 * Todos os nomes, descrições e especificações abaixo são EXEMPLOS para demonstrar o template.
 * Substitua pelos dados oficiais do fabricante antes de publicar.
 * Imagens: renderizações do modelo 3D procedural (geradas por scripts/render-watches.mjs).
 */

const render = (model: string, folder: string, name: string, alt: string, caption?: string): ProductImage => ({
  src: `/assets/watches/${model}/${folder}/${name}`,
  alt,
  width: 1600,
  height: 1600,
  caption,
  kind: 'render',
})

export const CATEGORY_LABEL: Record<ProductCategory, string> = {
  automatic: 'Automático',
  classic: 'Clássico',
  chronograph: 'Cronógrafo',
}

export const products: Product[] = [
  {
    id: 'model-01',
    slug: 'modelo-01-automatic',
    order: 1,
    name: 'Modelo 01',
    line: 'Automatic',
    category: 'automatic',
    shortDescription: 'Caixa polida, mostrador raiado escuro e pulseira metálica. O exemplo principal do template.',
    description: [
      'O Modelo 01 é o relógio de demonstração usado na experiência 3D da página inicial. Ele mostra como uma peça automática pode ser apresentada com luz de estúdio, fundo de safira e vista explodida.',
      'Os textos desta página são ilustrativos: descrevem a estrutura de conteúdo que cada loja poderá preencher com as informações oficiais do fabricante.',
    ],
    highlights: ['Mostrador raiado (sunburst)', 'Janela de data às 3 horas', 'Fundo transparente', 'Ponteiros com material luminescente'],
    materials: [
      { label: 'Caixa', value: 'Aço inoxidável polido (exemplo)' },
      { label: 'Cristal', value: 'Safira (exemplo)' },
      { label: 'Mostrador', value: 'Raiado escuro, índices aplicados (exemplo)' },
      { label: 'Pulseira', value: 'Aço inoxidável, elos escovados e polidos (exemplo)' },
    ],
    movement: [
      { label: 'Tipo', value: 'Automático (exemplo)' },
      { label: 'Funções', value: 'Horas, minutos, segundos e data (exemplo)' },
      { label: 'Visibilidade', value: 'Fundo de safira (exemplo)' },
    ],
    specs: [
      { label: 'Modelo', value: 'Modelo 01 — Automatic' },
      { label: 'Movimento', value: 'Automático' },
      { label: 'Material da caixa', value: 'Aço inoxidável' },
      { label: 'Diâmetro', value: '40 mm' },
      { label: 'Espessura', value: '11 mm' },
      { label: 'Tipo de cristal', value: 'Safira' },
      { label: 'Material da pulseira', value: 'Aço inoxidável' },
      { label: 'Resistência à água', value: '100 m' },
      { label: 'Reserva de marcha', value: '— a informar —' },
      { label: 'Peso', value: '— a informar —' },
      { label: 'Acabamento', value: 'Polido e escovado' },
    ],
    price: null,
    images: [
      render('model-01', 'hero', 'hero', 'Modelo 01 em perspectiva de três quartos, mostrador escuro', 'Perspectiva'),
      render('model-01', 'components', 'front', 'Modelo 01 visto de frente', 'Mostrador'),
      render('model-01', 'components', 'side', 'Detalhe da coroa e da lateral da caixa do Modelo 01', 'Coroa e caixa'),
      render('model-01', 'components', 'back', 'Fundo de safira do Modelo 01 mostrando o movimento', 'Fundo de safira'),
      render('model-01', 'exploded', 'exploded', 'Vista explodida dos componentes do Modelo 01', 'Vista explodida'),
    ],
    variant: 'model-01',
    related: ['model-02', 'model-03'],
  },
  {
    id: 'model-02',
    slug: 'modelo-02-classic',
    order: 2,
    name: 'Modelo 02',
    line: 'Classic',
    category: 'classic',
    shortDescription: 'Mostrador creme minimalista, ponteiros azulados e pulseira de couro.',
    description: [
      'O Modelo 02 representa a linha clássica: proporções discretas, luneta fina e leitura limpa. A pulseira de couro mostra como o template trata materiais além do metal.',
      'Conteúdo ilustrativo — substitua por descrição, história do modelo e dados técnicos oficiais.',
    ],
    highlights: ['Mostrador creme minimalista', 'Ponteiros em tom azulado', 'Luneta fina polida', 'Pulseira de couro'],
    materials: [
      { label: 'Caixa', value: 'Aço inoxidável polido (exemplo)' },
      { label: 'Cristal', value: 'Safira (exemplo)' },
      { label: 'Mostrador', value: 'Creme com índices finos (exemplo)' },
      { label: 'Pulseira', value: 'Couro (exemplo)' },
    ],
    movement: [
      { label: 'Tipo', value: 'Automático (exemplo)' },
      { label: 'Funções', value: 'Horas, minutos e segundos (exemplo)' },
    ],
    specs: [
      { label: 'Modelo', value: 'Modelo 02 — Classic' },
      { label: 'Movimento', value: 'Automático' },
      { label: 'Material da caixa', value: 'Aço inoxidável' },
      { label: 'Diâmetro', value: '39 mm' },
      { label: 'Espessura', value: '10 mm' },
      { label: 'Tipo de cristal', value: 'Safira' },
      { label: 'Material da pulseira', value: 'Couro' },
      { label: 'Resistência à água', value: '50 m' },
      { label: 'Reserva de marcha', value: '— a informar —' },
      { label: 'Peso', value: '— a informar —' },
      { label: 'Acabamento', value: 'Polido' },
    ],
    price: null,
    images: [
      render('model-02', 'hero', 'hero', 'Modelo 02 com mostrador creme em perspectiva de três quartos', 'Perspectiva'),
      render('model-02', 'components', 'front', 'Modelo 02 visto de frente', 'Mostrador'),
      render('model-02', 'components', 'side', 'Detalhe da coroa do Modelo 02', 'Coroa e caixa'),
      render('model-02', 'components', 'back', 'Fundo de safira do Modelo 02', 'Fundo de safira'),
    ],
    variant: 'model-02',
    related: ['model-01', 'model-03'],
  },
  {
    id: 'model-03',
    slug: 'modelo-03-chronograph',
    order: 3,
    name: 'Modelo 03',
    line: 'Chronograph',
    category: 'chronograph',
    shortDescription: 'Mostrador cronográfico com três subdiais e luneta taquimétrica.',
    description: [
      'O Modelo 03 demonstra a apresentação de um cronógrafo: subdiais, botões de acionamento e escala taquimétrica na luneta.',
      'Especificações ilustrativas — cada loja deve inserir os dados oficiais do modelo comercializado.',
    ],
    highlights: ['Três subdiais', 'Luneta taquimétrica', 'Botões de cronógrafo', 'Pulseira metálica'],
    materials: [
      { label: 'Caixa', value: 'Aço inoxidável (exemplo)' },
      { label: 'Cristal', value: 'Safira (exemplo)' },
      { label: 'Mostrador', value: 'Escuro com subdiais (exemplo)' },
      { label: 'Luneta', value: 'Inserto taquimétrico (exemplo)' },
      { label: 'Pulseira', value: 'Aço inoxidável (exemplo)' },
    ],
    movement: [
      { label: 'Tipo', value: 'Cronógrafo automático (exemplo)' },
      { label: 'Funções', value: 'Horas, minutos, pequenos segundos e cronógrafo (exemplo)' },
    ],
    specs: [
      { label: 'Modelo', value: 'Modelo 03 — Chronograph' },
      { label: 'Movimento', value: 'Cronógrafo automático' },
      { label: 'Material da caixa', value: 'Aço inoxidável' },
      { label: 'Diâmetro', value: '41 mm' },
      { label: 'Espessura', value: '13 mm' },
      { label: 'Tipo de cristal', value: 'Safira' },
      { label: 'Material da pulseira', value: 'Aço inoxidável' },
      { label: 'Resistência à água', value: '100 m' },
      { label: 'Reserva de marcha', value: '— a informar —' },
      { label: 'Peso', value: '— a informar —' },
      { label: 'Acabamento', value: 'Escovado e polido' },
    ],
    price: null,
    images: [
      render('model-03', 'hero', 'hero', 'Modelo 03 cronógrafo em perspectiva de três quartos', 'Perspectiva'),
      render('model-03', 'components', 'front', 'Modelo 03 visto de frente com subdiais', 'Mostrador'),
      render('model-03', 'components', 'side', 'Botões do cronógrafo e coroa do Modelo 03', 'Botões e coroa'),
      render('model-03', 'components', 'back', 'Fundo de safira do Modelo 03', 'Fundo de safira'),
    ],
    variant: 'model-03',
    related: ['model-01', 'model-02'],
  },
]
