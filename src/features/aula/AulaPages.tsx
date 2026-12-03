import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { FormulaCard } from '../../components/FormulaCard.tsx'
import { TitleBlock } from '../../components/TitleBlock.tsx'
import { allQuiz, topicById, topicsByIds } from '../../content/aula/index.ts'
import { MODULES } from '../../content/curriculum.ts'
import { glossaryEntries } from '../../content/find.ts'
import type { QuizQuestion } from '../../content/model.ts'
import { BLOCK_LABEL } from '../../engine/formula.ts'
import { FORMULAS } from '../../engine/formulas/catalog.ts'
import { isDue } from '../../engine/review.ts'
import { matchesQuery } from '../../engine/search.ts'
import { useAula } from '../../stores/aula.ts'

export function AulaHome() {
  const read = useAula((state) => state.read)
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4">
      <TitleBlock
        code="AULA"
        kicker="Ciclo superior"
        title="Sistemas electrotécnicos y automatizados"
        text="Dos cursos, 2000 horas, currículo de Canarias. Abre un módulo y entra por el primer tema."
      />
      {[1, 2].map((course) => (
        <section key={course}>
          <h2 className="cota">{course}º curso</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {MODULES.filter((item) => item.course === course).map((item) => {
              const done = item.topicIds.filter((id) => read[id]).length
              return (
                <Link
                  key={item.code}
                  to={`/aula/modulo/${item.code}`}
                  className="plate block min-h-28 p-4"
                >
                  <p className="mono text-xs text-copper">
                    {item.code} · {item.hours} h
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.summary}</p>
                  <p className="mono mt-3 text-xs">
                    {done}/{item.topicIds.length} temas vistos
                  </p>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

export function ModulePage() {
  const { code } = useParams()
  const module = MODULES.find((item) => item.code === code)
  const read = useAula((state) => state.read)
  if (!module) return <p>Ese módulo no está en el currículo.</p>
  const topics = topicsByIds(module.topicIds)
  const done = topics.filter((item) => read[item.id]).length
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock
        code={module.code}
        meta={`${module.course}º · ${module.hours} h`}
        kicker={module.kind}
        title={module.title}
        text={module.summary}
        progress={topics.length ? done / topics.length : 0}
      />
      <ol className="flex flex-col gap-2">
        {topics.map((item, index) => (
          <li key={item.id}>
            <Link
              to={`/aula/tema/${item.id}`}
              className="plate flex min-h-16 items-center gap-3 px-3"
            >
              <span className="mono w-8 text-copper">{String(index + 1).padStart(2, '0')}</span>
              <span className="font-semibold">{item.title}</span>
              {read[item.id] ? <span className="mono ml-auto text-xs text-ok">visto</span> : null}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function TopicPage() {
  const { id } = useParams()
  const topic = id ? topicById(id) : undefined
  const markRead = useAula((state) => state.markRead)
  const answer = useAula((state) => state.answer)
  const answers = useAula((state) => state.answers)
  const [picked, setPicked] = useState<Record<string, number>>({})
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (topic) markRead(topic.id)
  }, [markRead, topic])
  if (!topic) return <p>Ese tema no está.</p>
  const score = topic.quiz.filter((item) => picked[item.id] === item.correct).length
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock code={topic.id} kicker="Tema" title={topic.title} text={topic.idea} />
      <section className="plate p-4">
        <h2 className="cota">Definiciones</h2>
        <dl className="mt-3 flex flex-col gap-3">
          {topic.definitions.map((item) => (
            <div key={item.term}>
              <dt className="font-semibold">{item.term}</dt>
              <dd className="text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      {topic.formulaIds.map((formulaId) => (
        <FormulaCard key={formulaId} id={formulaId} />
      ))}
      <section className="plate p-4">
        <h2 className="cota">Ejemplo</h2>
        <p className="mt-3">{topic.example.prompt}</p>
        <ol className="mt-2 list-decimal pl-5 text-muted">
          {topic.example.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-2 font-semibold">{topic.example.result}</p>
      </section>
      <section className="plate p-4">
        <h2 className="cota">Errores típicos</h2>
        <ul className="mt-3 list-disc pl-5">
          {topic.mistakes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="plate p-4">
        <h2 className="cota">Prueba</h2>
        <div className="mt-3 flex flex-col gap-4">
          {topic.quiz.map((item) => (
            <fieldset key={item.id}>
              <legend className="font-semibold">{item.question}</legend>
              <div className="mt-2 flex flex-col gap-2">
                {item.options.map((option, index) => (
                  <label
                    key={option}
                    className="flex min-h-12 items-center gap-2 border border-line px-3"
                  >
                    <input
                      type="radio"
                      name={item.id}
                      checked={picked[item.id] === index}
                      onChange={() => setPicked((current) => ({ ...current, [item.id]: index }))}
                    />
                    {option}
                  </label>
                ))}
              </div>
              {show ? <p className="mt-2 text-sm text-muted">{item.why}</p> : null}
            </fieldset>
          ))}
        </div>
        <button
          type="button"
          className="mt-4 min-h-12 bg-copper-deep px-4 font-semibold"
          onClick={() => {
            setShow(true)
            for (const item of topic.quiz) {
              if (picked[item.id] === undefined) continue
              answer(item.id, picked[item.id] === item.correct)
            }
          }}
        >
          Corregir
        </button>
        {show ? (
          <p className="mt-3 font-semibold">
            {score} de {topic.quiz.length}. Lo fallado pasa al repaso.
          </p>
        ) : null}
        {show
          ? topic.quiz.map((item) =>
              answers[item.id] ? (
                <span key={item.id} className="sr-only">
                  {answers[item.id]?.box}
                </span>
              ) : null,
            )
          : null}
      </section>
    </article>
  )
}

export function FormulaIndexPage() {
  const [query, setQuery] = useState('')
  const blocks = [...new Set(FORMULAS.map((item) => item.block))]
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      <TitleBlock
        code="FORM"
        kicker="Formulario"
        title="Todas las fórmulas"
        text="Despeja la letra que te falte."
      />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-h-12 border border-line px-3"
        placeholder="Buscar: ohm, motor, tierra…"
        aria-label="Buscar fórmula"
      />
      {blocks.map((block) => {
        const items = FORMULAS.filter(
          (item) => item.block === block && matchesQuery(query, item.title, item.source),
        )
        if (!items.length) return null
        return (
          <section key={block}>
            <h2 className="cota">{BLOCK_LABEL[block]}</h2>
            <div className="mt-3 flex flex-col gap-3">
              {items.map((item) => (
                <FormulaCard key={item.id} id={item.id} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function GlossaryPage() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const entries = useMemo(() => glossaryEntries(), [])
  const visible = entries.filter((item) => matchesQuery(query, item.term, item.text))
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      <TitleBlock
        code="GLOS"
        kicker={`${entries.length} términos`}
        title="Glosario"
        text="Una frase por palabra. Si el término sale en un tema, aquí también está."
      />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-h-12 border border-line px-3"
        aria-label="Buscar término"
      />
      {visible.map((item) => (
        <article key={item.term} className="plate p-3">
          <h2 className="font-semibold">{item.term}</h2>
          <p className="text-muted">{item.text}</p>
        </article>
      ))}
    </div>
  )
}

export function ReviewPage() {
  const answers = useAula((state) => state.answers)
  const answer = useAula((state) => state.answer)
  const now = Date.now()
  const due = allQuiz().filter((item) => {
    const saved = answers[item.id]
    if (!saved) return false
    return isDue(saved.box, saved.at, now)
  })
  const [picked, setPicked] = useState<Record<string, number>>({})
  const [shown, setShown] = useState<Record<string, boolean>>({})
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      <TitleBlock
        code="REP"
        kicker="Cajas"
        title="Repaso"
        text="Las preguntas falladas vuelven aquí. La caja 1 sale siempre. Si la aciertas, espera un día. Si la aciertas otra vez, espera una semana."
      />
      {due.length === 0 ? <p>No hay fichas pendientes. Haz una prueba en un tema.</p> : null}
      {due.map((item) => (
        <article key={item.id} className="plate p-3">
          <p className="mono text-xs text-copper">Caja {answers[item.id]?.box}</p>
          <p className="font-semibold">{item.question}</p>
          {item.options.map((option, index) => (
            <label
              key={option}
              className="mt-2 flex min-h-12 items-center gap-2 border border-line px-3"
            >
              <input
                type="radio"
                name={item.id}
                checked={picked[item.id] === index}
                onChange={() => setPicked((current) => ({ ...current, [item.id]: index }))}
              />
              {option}
            </label>
          ))}
          <button
            type="button"
            className="mt-3 min-h-12 bg-copper-deep px-4 font-semibold"
            onClick={() => {
              if (picked[item.id] === undefined) return
              answer(item.id, picked[item.id] === item.correct)
              setShown((current) => ({ ...current, [item.id]: true }))
            }}
          >
            Comprobar
          </button>
          {shown[item.id] ? <p className="mt-2 text-muted">{item.why}</p> : null}
          <Link
            to={`/aula/tema/${item.topicId}`}
            className="mt-2 inline-flex min-h-12 items-center text-copper"
          >
            Volver al tema
          </Link>
        </article>
      ))}
    </div>
  )
}

export function ExamPage() {
  const [code, setCode] = useState(MODULES[0]?.code ?? '0520')
  const [timed, setTimed] = useState(false)
  const [left, setLeft] = useState(0)
  const [paper, setPaper] = useState<Array<QuizQuestion & { topicId: string }>>([])
  const [picked, setPicked] = useState<Record<string, number>>({})
  const [done, setDone] = useState(false)
  const module = MODULES.find((item) => item.code === code)
  useEffect(() => {
    if (!timed || done || paper.length === 0) return
    const timer = window.setInterval(() => {
      setLeft((current) => {
        if (current <= 1) {
          setDone(true)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [done, paper.length, timed])
  const score = paper.filter((item) => picked[item.id] === item.correct).length
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock
        code="EX"
        kicker="Simulacro"
        title="Examen"
        text="Preguntas de un módulo o de un curso entero, en otro orden. No son de una convocatoria oficial."
      />
      <label className="text-sm">
        Alcance
        <select
          className="mt-1 min-h-12 w-full border border-line px-2"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        >
          <option value="curso-1">1º curso completo</option>
          <option value="curso-2">2º curso completo</option>
          {MODULES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code}. {item.title}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-h-12 items-center gap-2">
        <input
          type="checkbox"
          checked={timed}
          onChange={(event) => setTimed(event.target.checked)}
        />
        Con tiempo, {code.startsWith('curso') ? '20' : '10'} minutos
      </label>
      <button
        type="button"
        className="min-h-12 bg-copper-deep px-4 font-semibold"
        onClick={() => {
          const ids = code.startsWith('curso')
            ? [
                ...new Set(
                  MODULES.filter((item) => item.course === (code === 'curso-1' ? 1 : 2)).flatMap(
                    (item) => item.topicIds,
                  ),
                ),
              ]
            : (module?.topicIds ?? [])
          const questions = topicsByIds(ids).flatMap((item) =>
            item.quiz.map((question) => ({ ...question, topicId: item.id })),
          )
          const count = code.startsWith('curso') ? 20 : 10
          const next = [...questions].sort(() => Math.random() - 0.5).slice(0, count)
          setPaper(next)
          setPicked({})
          setDone(false)
          setLeft((code.startsWith('curso') ? 20 : 10) * 60)
        }}
      >
        Empezar
      </button>
      {timed && paper.length > 0 ? <p className="mono">Quedan {left} s</p> : null}
      {paper.map((item) => (
        <fieldset key={item.id} disabled={done}>
          <legend className="font-semibold">{item.question}</legend>
          {item.options.map((option, index) => (
            <label
              key={option}
              className="mt-2 flex min-h-12 items-center gap-2 border border-line px-3"
            >
              <input
                type="radio"
                name={item.id}
                checked={picked[item.id] === index}
                onChange={() => setPicked((current) => ({ ...current, [item.id]: index }))}
              />
              {option}
            </label>
          ))}
          {done ? <p className="mt-2 text-sm text-muted">{item.why}</p> : null}
        </fieldset>
      ))}
      {paper.length > 0 && !done ? (
        <button
          type="button"
          className="min-h-12 border border-line px-4"
          onClick={() => setDone(true)}
        >
          Entregar
        </button>
      ) : null}
      {done ? (
        <p className="text-xl font-semibold">
          {score} de {paper.length}
        </p>
      ) : null}
    </div>
  )
}
