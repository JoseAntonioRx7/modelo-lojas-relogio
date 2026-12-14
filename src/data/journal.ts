import type { JournalArticle } from '../types/catalog'
import { editorialImages } from './editorial'

/**
 * ARTIGOS DEMONSTRATIVOS
 * Textos de caráter geral sobre relojoaria, escritos para demonstrar o layout editorial.
 * As datas são ilustrativas. Revise e adapte antes de publicar.
 */
export const articles: JournalArticle[] = [
  {
    slug: 'como-funciona-um-relogio-automatico',
    title: 'Como funciona um relógio automático?',
    excerpt: 'Do rotor à mola principal: o caminho da energia dentro de um movimento de corda automática.',
    category: 'Mecânica',
    dateLabel: 'Data ilustrativa',
    readingTime: '4 min',
    cover: {
      src: '/assets/watches/model-01/components/back',
      alt: 'Renderização do fundo de safira mostrando rotor, engrenagens e balanço',
      width: 1600,
      height: 1600,
      kind: 'render',
    },
    body: [
      { type: 'paragraph', text: 'Um relógio automático é um relógio mecânico que se dá corda sozinho. A energia vem do movimento do pulso, não de uma bateria.' },
      { type: 'heading', text: 'O rotor' },
      { type: 'paragraph', text: 'Na parte de trás do movimento há um peso em forma de meia-lua, o rotor. Ele gira livremente com os movimentos do braço e, por meio de um conjunto de engrenagens, tensiona a mola principal.' },
      { type: 'heading', text: 'A mola principal e o tambor' },
      { type: 'paragraph', text: 'A mola principal fica enrolada dentro do tambor. Ao se desenrolar lentamente, ela libera energia para o trem de engrenagens, que reduz e distribui essa força até os ponteiros.' },
      { type: 'quote', text: 'O escapamento e o balanço transformam uma força contínua em batidas regulares — é daí que vem a precisão.' },
      { type: 'heading', text: 'Escapamento e balanço' },
      { type: 'paragraph', text: 'O escapamento libera a energia em pequenos impulsos. O balanço, com sua espiral, oscila em uma frequência constante e controla o ritmo dessa liberação. Cada oscilação avança os ponteiros em um passo exato.' },
      { type: 'paragraph', text: 'Se o relógio ficar parado por tempo suficiente, a mola descarrega e ele para. Basta dar corda pela coroa ou usá-lo novamente para que volte a funcionar.' },
    ],
  },
  {
    slug: 'a-importancia-dos-materiais',
    title: 'A importância dos materiais na fabricação de relógios',
    excerpt: 'Aço, safira, couro: como cada material influencia durabilidade, conforto e aparência.',
    category: 'Materiais',
    dateLabel: 'Data ilustrativa',
    readingTime: '3 min',
    cover: editorialImages.anatomy,
    body: [
      { type: 'paragraph', text: 'A escolha dos materiais define como um relógio envelhece. Ela afeta peso, resistência, conforto no pulso e o modo como a peça reflete a luz.' },
      { type: 'heading', text: 'Aço inoxidável' },
      { type: 'paragraph', text: 'É o material mais comum em caixas e pulseiras por resistir bem à corrosão. A combinação de superfícies polidas e escovadas cria contraste e esconde marcas de uso.' },
      { type: 'image', image: editorialImages.caseProfile },
      { type: 'heading', text: 'Cristal de safira' },
      { type: 'paragraph', text: 'A safira sintética é muito resistente a riscos. Tratamentos antirreflexo melhoram a leitura do mostrador sob luz direta.' },
      { type: 'heading', text: 'Pulseiras' },
      { type: 'paragraph', text: 'Pulseiras metálicas pedem atenção ao acabamento dos elos e ao fecho. Couro e borracha mudam o caráter do relógio e exigem cuidados diferentes.' },
    ],
  },
  {
    slug: 'entendendo-os-mecanismos',
    title: 'Entendendo os mecanismos mecânicos',
    excerpt: 'Pontes, rubis e engrenagens: um guia visual para ler um movimento pelo fundo transparente.',
    category: 'Mecânica',
    dateLabel: 'Data ilustrativa',
    readingTime: '5 min',
    cover: editorialImages.movementMacro,
    body: [
      { type: 'paragraph', text: 'Um movimento mecânico reúne dezenas de peças em poucos milímetros. Saber identificar as principais ajuda a apreciar o trabalho envolvido.' },
      { type: 'heading', text: 'Platina e pontes' },
      { type: 'paragraph', text: 'A platina é a base do movimento. As pontes são as peças que, parafusadas sobre ela, mantêm as engrenagens no lugar. Muitas recebem decorações como listras e perlage.' },
      { type: 'heading', text: 'Rubis' },
      { type: 'paragraph', text: 'Os pequenos pontos vermelhos são rubis sintéticos usados como mancais. Eles reduzem o atrito nos eixos das engrenagens e prolongam a vida útil do movimento.' },
      { type: 'image', image: editorialImages.lume },
      { type: 'heading', text: 'O balanço' },
      { type: 'paragraph', text: 'O anel que oscila de um lado para o outro é o balanço — o "coração" do relógio. Sua regularidade determina a precisão da marcação.' },
    ],
  },
  {
    slug: 'cuidados-e-conservacao',
    title: 'Cuidados e conservação de relógios',
    excerpt: 'Hábitos simples que preservam a precisão e o acabamento ao longo dos anos.',
    category: 'Cuidados',
    dateLabel: 'Data ilustrativa',
    readingTime: '3 min',
    cover: editorialImages.caseProfile,
    body: [
      { type: 'paragraph', text: 'Um relógio mecânico bem cuidado pode durar gerações. Alguns cuidados básicos fazem grande diferença.' },
      { type: 'heading', text: 'No dia a dia' },
      { type: 'paragraph', text: 'Evite impactos fortes e campos magnéticos intensos. Confira se a coroa está totalmente fechada antes de qualquer contato com água, respeitando a resistência indicada pelo fabricante.' },
      { type: 'heading', text: 'Limpeza' },
      { type: 'paragraph', text: 'Use um pano macio e seco. Pulseiras metálicas podem ser limpas com cuidado, enquanto o couro deve ficar longe da umidade sempre que possível.' },
      { type: 'heading', text: 'Revisão' },
      { type: 'paragraph', text: 'Lubrificantes envelhecem com o tempo. Siga o intervalo de revisão recomendado pelo fabricante e procure assistência técnica autorizada.' },
    ],
  },
  {
    slug: 'a-evolucao-do-design-relojoeiro',
    title: 'A evolução do design relojoeiro',
    excerpt: 'Dos mostradores clássicos às caixas esqueletizadas: como a forma acompanha a função.',
    category: 'Design',
    dateLabel: 'Data ilustrativa',
    readingTime: '4 min',
    cover: editorialImages.skeletonNight,
    body: [
      { type: 'paragraph', text: 'O design de relógios sempre equilibrou leitura, robustez e expressão. Cada época deixou sua marca nas proporções e nos materiais.' },
      { type: 'heading', text: 'Leitura em primeiro lugar' },
      { type: 'paragraph', text: 'Índices, ponteiros e contraste do mostrador existem para tornar a hora clara em qualquer luz. Mostradores minimalistas levam essa ideia ao extremo.' },
      { type: 'heading', text: 'O mecanismo como estética' },
      { type: 'paragraph', text: 'Mostradores esqueletizados e fundos de safira transformaram o movimento em elemento visual — engenharia exposta como parte do design.' },
      { type: 'quote', text: 'Bom design relojoeiro é aquele que continua fazendo sentido décadas depois.' },
    ],
  },
]
