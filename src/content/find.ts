import { FORMULAS } from '../engine/formulas/catalog.ts'
import { matchesQuery } from '../engine/search.ts'
import { TOPICS } from './aula/index.ts'
import { MODULES } from './curriculum.ts'
import { EXTRA_TERMS } from './glossaryData.ts'
import { OBRA_TOOLS } from './obraTools.ts'

export type Hit = { title: string; text: string; href: string; zone: 'aula' | 'obra' }

export function searchAll(query: string): Hit[] {
  const hits: Hit[] = [
    ...MODULES.map((item) => ({
      title: `${item.code}. ${item.title}`,
      text: item.summary,
      href: `/aula/modulo/${item.code}`,
      zone: 'aula' as const,
    })),
    ...TOPICS.map((item) => ({
      title: item.title,
      text: item.idea,
      href: `/aula/tema/${item.id}`,
      zone: 'aula' as const,
    })),
    ...EXTRA_TERMS.map((item) => ({
      title: item.term,
      text: item.text,
      href: `/aula/glosario?q=${encodeURIComponent(item.term)}`,
      zone: 'aula' as const,
    })),
    ...FORMULAS.map((item) => ({
      title: item.title,
      text: item.source,
      href: `/obra/formula/${item.id}`,
      zone: 'obra' as const,
    })),
    ...OBRA_TOOLS.map((item) => ({
      title: item.title,
      text: item.text,
      href: item.href,
      zone: 'obra' as const,
    })),
  ]
  return hits.filter((item) => matchesQuery(query, item.title, item.text)).slice(0, 12)
}

export function glossaryEntries() {
  const map = new Map<string, { term: string; text: string }>()
  for (const item of EXTRA_TERMS) map.set(item.term.toLocaleLowerCase('es'), item)
  for (const topic of TOPICS) {
    for (const definition of topic.definitions) {
      const key = definition.term.toLocaleLowerCase('es')
      if (!map.has(key)) map.set(key, definition)
    }
  }
  return [...map.values()].sort((a, b) => a.term.localeCompare(b.term, 'es'))
}
