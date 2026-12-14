export interface NavItem {
  label: string
  to: string
}

export const primaryNav: NavItem[] = [
  { label: 'Coleção', to: '/colecao' },
  { label: 'Maison', to: '/maison' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contato', to: '/contato' },
]

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Coleção',
    items: [
      { label: 'Todos os modelos', to: '/colecao' },
      { label: 'Automáticos', to: '/colecao?categoria=automatic' },
      { label: 'Clássicos', to: '/colecao?categoria=classic' },
      { label: 'Cronógrafos', to: '/colecao?categoria=chronograph' },
    ],
  },
  {
    title: 'Maison',
    items: [
      { label: 'Filosofia', to: '/maison' },
      { label: 'Journal', to: '/journal' },
      { label: 'Atendimento', to: '/contato' },
    ],
  },
]
