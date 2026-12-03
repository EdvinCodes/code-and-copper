import { useState } from 'react'
import { Link } from 'react-router'
import { currentHref } from '../../app/legacy.ts'
import { TitleBlock } from '../../components/TitleBlock.tsx'
import { OBRA_TOOLS } from '../../content/obraTools.ts'
import { matchesQuery } from '../../engine/search.ts'
import { useAula } from '../../stores/aula.ts'
import { useHistory } from '../../stores/history.ts'

export function ObraHome() {
  const [query, setQuery] = useState('')
  const favorites = useAula((state) => state.favorites)
  const toggle = useAula((state) => state.toggleFavorite)
  const entries = useHistory((state) => state.entries).slice(0, 4)
  const tools = OBRA_TOOLS.filter(
    (item) => item.group === 'calcular' && matchesQuery(query, item.title, item.text),
  )
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      <TitleBlock
        code="OBRA"
        kicker="Chuleta"
        title="¿Qué necesitas?"
        text="Una cuenta o un dato. El temario está en el Aula."
      />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Motor, tierra, sección, lúmenes…"
        aria-label="Buscar en la obra"
        className="min-h-12 border border-line px-3"
      />
      <div className="grid gap-2 md:grid-cols-2">
        {tools.map((item) => (
          <article key={item.id} className="plate flex min-h-24 flex-col p-3">
            <Link to={item.href} className="font-semibold">
              {item.title}
            </Link>
            <p className="text-sm text-muted">{item.text}</p>
            <button
              type="button"
              className="mono mt-auto min-h-12 text-left text-xs text-copper"
              onClick={() => toggle(item.id)}
            >
              {favorites.includes(item.id) ? 'Quitar de favoritos' : 'Guardar'}
            </button>
          </article>
        ))}
      </div>
      {favorites.length > 0 ? (
        <section>
          <h2 className="cota">Favoritos</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {OBRA_TOOLS.filter((item) => favorites.includes(item.id)).map((item) => (
              <li key={item.id}>
                <Link to={item.href} className="inline-flex min-h-12 items-center">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {entries.length > 0 ? (
        <section>
          <h2 className="cota">Últimos cálculos</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {entries.map((entry) => (
              <li key={entry.id}>
                <Link
                  to={currentHref(entry.href)}
                  className="block min-h-12 border border-line px-3 py-2"
                >
                  <span className="font-semibold">{entry.title}</span>
                  <span className="block text-sm text-muted">{entry.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
