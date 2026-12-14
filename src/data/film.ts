/** Capítulos do filme da página inicial (textos editáveis). */
export const filmHero = {
  eyebrow: 'Website modelo · Loja de relógios',
  title: ['The art', 'of time.'],
  subtitle: 'Precisão, elegância e engenharia em cada detalhe.',
  cta: { label: 'Explorar a coleção', to: '/colecao' },
}

export interface FilmChapter {
  num: string
  title: string
  heading: string
  text: string
  /** Lado do texto no desktop, oposto ao relógio. */
  align: 'left' | 'right' | 'bottom'
  /** Render usado na versão estática (sem WebGL / movimento reduzido). */
  fallback: { src: string; alt: string }
}

export const filmChapters: FilmChapter[] = [
  {
    num: '01',
    title: 'The Watch',
    heading: 'Um objeto inteiro.',
    text: 'Caixa, luneta, mostrador e pulseira lidos como uma única peça. Cada superfície responde à luz conforme o relógio gira.',
    align: 'right',
    fallback: { src: '/assets/watches/model-01/components/front', alt: 'Modelo 01 visto de frente' },
  },
  {
    num: '02',
    title: 'The Details',
    heading: 'Onde o olhar demora.',
    text: 'Coroa canelada, luneta polida e a transição entre superfícies escovadas e espelhadas.',
    align: 'left',
    fallback: { src: '/assets/watches/model-01/components/side', alt: 'Detalhe da coroa e da caixa' },
  },
  {
    num: '03',
    title: 'The Movement',
    heading: 'O mecanismo, à vista.',
    text: 'Pelo fundo de safira: rotor, balanço, trem de engrenagens e rubis. Representação ilustrativa de um movimento automático.',
    align: 'left',
    fallback: { src: '/assets/watches/model-01/components/back', alt: 'Fundo de safira com o movimento' },
  },
  {
    num: '04',
    title: 'Exploded View',
    heading: 'Peça por peça.',
    text: 'Cristal, luneta, ponteiros, mostrador, caixa, movimento e fundo se separam ao longo do mesmo eixo.',
    align: 'left',
    fallback: { src: '/assets/watches/model-01/exploded/exploded', alt: 'Vista explodida dos componentes' },
  },
  {
    num: '05',
    title: 'Reconstruction',
    heading: 'De volta ao lugar.',
    text: 'Os componentes retornam à posição original. Role para cima e o processo se inverte.',
    align: 'right',
    fallback: { src: '/assets/watches/model-01/hero/hero', alt: 'Modelo 01 montado' },
  },
  {
    num: '06',
    title: 'Final Presentation',
    heading: 'Modelo 01 — Automatic',
    text: 'Relógio demonstrativo. Substitua pelo produto principal da sua coleção.',
    align: 'right',
    fallback: { src: '/assets/watches/model-01/hero/hero', alt: 'Modelo 01 em perspectiva' },
  },
]
