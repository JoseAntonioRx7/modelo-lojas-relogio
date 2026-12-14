/** Resolve caminhos de /public respeitando o `base` do Vite (necessário no build estático). */
export function asset(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

export function srcSet(basePath: string) {
  return `${asset(`${basePath}-800.webp`)} 800w, ${asset(`${basePath}-1600.webp`)} 1600w`
}
