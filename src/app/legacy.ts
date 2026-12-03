const MAP: Record<string, string> = {
  '/calc/seccion': '/obra/seccion',
  '/calc/ohm': '/obra/ohm',
  '/calc/clima': '/obra/clima',
  '/chuletas': '/obra/consultar',
  '/cuadro': '/obra/cuadro',
  '/diagnostico': '/obra/averias',
  '/arsenal': '/obra/material',
}

export function currentHref(href: string): string {
  const [path, query] = href.split('?')
  const base = path ?? href
  if (base.startsWith('/diagnostico/')) {
    const next = `/obra/averias/${base.slice('/diagnostico/'.length)}`
    return query ? `${next}?${query}` : next
  }
  const mapped = MAP[base] ?? base
  return query ? `${mapped}?${query}` : mapped
}
