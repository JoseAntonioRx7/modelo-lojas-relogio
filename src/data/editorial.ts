import type { ProductImage } from '../types/catalog'

/** Imagens editoriais fornecidas para o projeto (otimizadas em /public/assets/editorial). */
export const editorialImages = {
  movementMacro: {
    src: '/assets/editorial/movement-macro',
    alt: 'Macrofotografia de um movimento mecânico com engrenagens, pontes e rubis',
    width: 1200,
    height: 675,
    kind: 'photo',
  },
  caseProfile: {
    src: '/assets/editorial/case-profile',
    alt: 'Perfil lateral de uma caixa de aço polida com coroa, em fundo preto',
    width: 1600,
    height: 1067,
    kind: 'photo',
  },
  anatomy: {
    src: '/assets/editorial/anatomy-exploded',
    alt: 'Componentes de um relógio separados: cristal, mostrador, luneta, caixa, fundo e elos',
    width: 1000,
    height: 1000,
    kind: 'photo',
  },
  skeletonNight: {
    src: '/assets/editorial/skeleton-night',
    alt: 'Relógio esqueletizado escuro sobre pedra, com mecanismo aparente',
    width: 1600,
    height: 1600,
    kind: 'photo',
  },
  lume: {
    src: '/assets/editorial/lume-detail',
    alt: 'Detalhe de mostrador esqueletizado com material luminescente aceso',
    width: 900,
    height: 900,
    kind: 'photo',
  },
} satisfies Record<string, ProductImage>

/** Seção Craftsmanship — conteúdo demonstrativo de materiais e acabamentos. */
export const craftsmanship = [
  { title: 'Cristal de safira', text: 'Transparência e resistência a riscos. Espaço para descrever tratamento antirreflexo e formato do cristal.' },
  { title: 'Aço inoxidável', text: 'Base da caixa e da pulseira. Indique a liga e os acabamentos utilizados em cada superfície.' },
  { title: 'Mostrador', text: 'Acabamento, cor e índices. Raiado, granulado ou laqueado — cada textura reage à luz de um jeito.' },
  { title: 'Ponteiros', text: 'Formato, polimento e material luminescente. A leitura das horas começa aqui.' },
  { title: 'Pulseiras', text: 'Elos metálicos, couro ou borracha. Descreva fecho, ajuste e conforto.' },
  { title: 'Acabamento da caixa', text: 'Transições entre polido e escovado definem o caráter do relógio sob a luz.' },
  { title: 'Detalhes mecânicos', text: 'Rubis, parafusos e pontes decoradas — visíveis pelo fundo transparente quando houver.' },
]

/** Página Maison — blocos de conteúdo personalizável. */
export const maisonPillars = [
  { num: '01', title: 'Filosofia', text: 'Defina aqui o que a loja acredita sobre relojoaria: curadoria, atendimento, longevidade das peças.' },
  { num: '02', title: 'Precisão', text: 'Como a loja seleciona, revisa e entrega cada relógio. Processos, garantia e pós-venda.' },
  { num: '03', title: 'Design', text: 'A linguagem visual das coleções apresentadas — clássica, contemporânea, esportiva.' },
  { num: '04', title: 'Engenharia', text: 'Espaço para explicar movimentos, materiais e certificações reais dos produtos comercializados.' },
  { num: '05', title: 'Tradição', text: 'A trajetória da loja ou da marca, contada com fatos verificáveis.' },
  { num: '06', title: 'Identidade', text: 'Tom de voz, paleta e tipografia. Tudo centralizado em tokens para troca rápida.' },
]

/** História ilustrativa — NÃO representa uma empresa real. */
export const illustrativeTimeline = [
  { year: 'Ano 00', title: 'Fundação (exemplo)', text: 'Descreva quando e por que a loja ou marca começou.' },
  { year: 'Ano 05', title: 'Primeira coleção (exemplo)', text: 'Registre um marco relevante e verificável da trajetória.' },
  { year: 'Ano 10', title: 'Nova boutique (exemplo)', text: 'Inaugurações, parcerias ou conquistas — sempre com informações reais.' },
  { year: 'Hoje', title: 'Presente (exemplo)', text: 'O que a loja oferece agora e como atende seus clientes.' },
]
