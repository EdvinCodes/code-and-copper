import { ArrowRight, Flame, Lightbulb, Plug } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Quiz } from '../../components/Quiz.tsx'
import { SafetyBanner } from '../../components/SafetyBanner.tsx'
import { formatNumber } from '../../engine/units.ts'
import { useHistory } from '../../stores/history.ts'

const scenes = [
  {
    id: 'luz',
    name: 'Bombilla',
    icon: Lightbulb,
    watts: 60,
    line: '60 W entre 230 V son muy pocos amperios. Por eso en un circuito de luces caben muchos puntos.',
  },
  {
    id: 'horno',
    name: 'Horno',
    icon: Flame,
    watts: 2000,
    line: '2000 W entre 230 V son unos 8,7 A. Un automático de 10 A llega. El de la cocina grande va más sobrado.',
  },
  {
    id: 'enchufe',
    name: 'Enchufe a tope',
    icon: Plug,
    watts: 3680,
    line: '230 V por 16 A son 3680 W. Ese es el tope de un enchufe normal de casa. Más carga, y el automático corta.',
  },
] as const

const path = [
  {
    n: '1',
    to: '/calc/ohm',
    title: 'Qué son los voltios, los amperios y los vatios',
    text: 'Con dos números salen los otros dos. Es la base de todo lo demás.',
  },
  {
    n: '2',
    to: '/calc/seccion',
    title: 'Qué cable y qué automático poner',
    text: 'Eliges si son las luces, los enchufes o la cocina, y te dice el grosor y la protección.',
  },
  {
    n: '3',
    to: '/cuadro',
    title: 'Qué hay en el cuadro de casa',
    text: 'Cada aparato del carril, para qué sirve y cómo se cablea.',
  },
]

const tools = [
  {
    to: '/chuletas',
    title: 'Tablas',
    text: 'Colores de los cables, circuitos de una vivienda y gases.',
  },
  {
    to: '/diagnostico',
    title: 'Si algo falla',
    text: 'Preguntas cortas para un diferencial, un automático o un split.',
  },
  {
    to: '/calc/clima',
    title: 'Aire y frío',
    text: 'Qué equipo cabe en una habitación y si el split está rindiendo.',
  },
  {
    to: '/arsenal',
    title: 'Qué comprar',
    text: 'La lista del banco de casa, el maletín y el equipo de frío.',
  },
]

export function HomePage() {
  const entries = useHistory((state) => state.entries).slice(0, 5)
  const [sceneId, setSceneId] = useState<(typeof scenes)[number]['id']>('enchufe')
  const scene = scenes.find((item) => item.id === sceneId) ?? scenes[0]
  if (!scene) return null
  const volts = 230
  const amps = scene.watts / volts
  const fill = Math.min(amps / 16, 1)
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Pulsa y mira la cuenta</h1>
        <p className="mt-2 text-muted">
          Un piso en España empuja a 230 V. Elige un aparato y salen los amperios y los vatios.
        </p>
      </header>
      <section className="panel p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2">
          {scenes.map((item) => {
            const Icon = item.icon
            const active = item.id === scene.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                className={`flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl border px-2 text-sm font-semibold ${
                  active ? 'border-copper bg-copper-deep' : 'border-line bg-surface-2'
                }`}
                onClick={() => setSceneId(item.id)}
              >
                <Icon aria-hidden="true" className="size-5" />
                {item.name}
              </button>
            )
          })}
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-surface-2 p-3">
            <dt className="text-xs text-muted">Voltio</dt>
            <dd className="text-2xl font-bold">{volts}</dd>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3">
            <dt className="text-xs text-muted">Amperio</dt>
            <dd className="text-2xl font-bold">{formatNumber(amps, 2)}</dd>
          </div>
          <div className="rounded-2xl bg-surface-2 p-3">
            <dt className="text-xs text-muted">Vatio</dt>
            <dd className="text-2xl font-bold">{formatNumber(scene.watts, 0)}</dd>
          </div>
        </dl>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-muted">
            <span>De un enchufe de 16 A</span>
            <span>{formatNumber(fill * 100, 0)} %</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-copper-deep"
              style={{ width: `${fill * 100}%` }}
            />
          </div>
        </div>
        <p className="mt-4 text-base">{scene.line}</p>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Un orden para estudiar</h2>
        {path.map((item) => (
          <Link key={item.to} to={item.to} className="panel flex min-h-24 items-center gap-4 p-4">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-copper-deep font-semibold text-white">
              {item.n}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-copper" />
          </Link>
        ))}
      </section>
      <section>
        <h2 className="text-lg font-semibold">Cuando ya tengas el mapa</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {tools.map((item) => (
            <Link key={item.to} to={item.to} className="panel min-h-24 p-4">
              <span className="block font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-lg font-semibold">Lo último que calculaste</h2>
        {entries.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Todavía no hay nada guardado en este móvil.</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {entries.map((entry) => (
              <li key={entry.id}>
                <Link to={entry.href} className="panel block px-4 py-3">
                  <span className="font-medium">{entry.title}</span>
                  <span className="mt-1 block text-sm text-muted">{entry.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <Quiz topic="units" />
      <SafetyBanner />
    </div>
  )
}
