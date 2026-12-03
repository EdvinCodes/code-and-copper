import { Link } from 'react-router'
import { currentHref } from '../../app/legacy.ts'
import { topicById } from '../../content/aula/index.ts'
import { MODULES } from '../../content/curriculum.ts'
import { useAula } from '../../stores/aula.ts'
import { useHistory } from '../../stores/history.ts'

export function GatePage() {
  const lastTopic = useAula((state) => state.lastTopic)
  const topic = lastTopic ? topicById(lastTopic) : undefined
  const entries = useHistory((state) => state.entries).slice(0, 3)
  const first = MODULES.find((item) => item.course === 1 && item.kind === 'tecnico')
  return (
    <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-2">
      <Link to="/aula" className="plate block min-h-56 p-5">
        <p className="mono text-xs text-copper">01 · ESTUDIO</p>
        <h1 className="mt-3 text-4xl font-bold">Aula</h1>
        <p className="mt-3 text-muted">
          El ciclo superior de Sistemas Electrotécnicos y Automatizados, con las horas de Canarias.
          Fórmulas, definiciones y pruebas.
        </p>
      </Link>
      <Link to="/obra" className="plate block min-h-56 p-5">
        <p className="mono text-xs text-copper">02 · TRABAJO</p>
        <h1 className="mt-3 text-4xl font-bold">Obra</h1>
        <p className="mt-3 text-muted">
          La chuleta del día: una sección, una tierra, un color, una avería. Sin temario de por
          medio.
        </p>
      </Link>
      <section className="plate p-4 lg:col-span-2">
        <h2 className="cota">Sigue donde lo dejaste</h2>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {topic ? (
            <Link
              to={`/aula/tema/${topic.id}`}
              className="block min-h-12 border border-line px-3 py-2"
            >
              <span className="mono text-xs text-copper">Tema</span>
              <span className="block font-semibold">{topic.title}</span>
            </Link>
          ) : first ? (
            <Link
              to={`/aula/modulo/${first.code}`}
              className="block min-h-12 border border-line px-3 py-2"
            >
              <span className="mono text-xs text-copper">Empieza por 1º</span>
              <span className="block font-semibold">{first.title}</span>
            </Link>
          ) : null}
          {entries.map((entry) => (
            <Link
              key={entry.id}
              to={currentHref(entry.href)}
              className="block min-h-12 border border-line px-3 py-2"
            >
              <span className="mono text-xs text-copper">Cálculo</span>
              <span className="block font-semibold">{entry.title}</span>
              <span className="block text-sm text-muted">{entry.summary}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
