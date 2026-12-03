import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { TitleBlock } from '../../components/TitleBlock.tsx'

const LABS = [
  { id: 'senoide', title: 'Senoide' },
  { id: 'triangulo', title: 'Triángulo de potencias' },
  { id: 'rlc', title: 'Circuito RLC' },
  { id: 'estrella', title: 'Estrella y triángulo' },
  { id: 'motor', title: 'Motor asíncrono' },
  { id: 'marcha', title: 'Marcha y paro' },
]

export function LabsPage() {
  const { id } = useParams()
  const current = LABS.find((item) => item.id === id) ?? LABS[0]
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      <TitleBlock
        code="LAB"
        kicker="Taller"
        title="Laboratorios"
        text="Mueve el dato y mira qué cambia. No sustituyen una medida."
      />
      <div className="flex flex-wrap gap-2">
        {LABS.map((item) => (
          <Link
            key={item.id}
            to={`/aula/laboratorio/${item.id}`}
            className={`inline-flex min-h-12 items-center border px-3 ${item.id === current?.id ? 'bg-copper-deep' : 'border-line'}`}
          >
            {item.title}
          </Link>
        ))}
      </div>
      {current?.id === 'senoide' ? <Sine /> : null}
      {current?.id === 'triangulo' ? <Triangle /> : null}
      {current?.id === 'rlc' ? <Rlc /> : null}
      {current?.id === 'estrella' ? <StarDelta /> : null}
      {current?.id === 'motor' ? <Motor /> : null}
      {current?.id === 'marcha' ? <StartStop /> : null}
    </div>
  )
}

function Sine() {
  const [v, setV] = useState(230)
  const peak = v * Math.SQRT2
  const path = useMemo(() => {
    let d = ''
    for (let i = 0; i <= 120; i += 1) {
      const x = i * 3
      const y = 60 - Math.sin((i / 120) * Math.PI * 2) * 40
      d += `${i === 0 ? 'M' : 'L'}${x} ${y} `
    }
    return d
  }, [])
  return (
    <section className="plate p-4">
      <label>
        Tensión eficaz: {v} V
        <input
          className="mt-2 w-full"
          type="range"
          min={12}
          max={400}
          value={v}
          onChange={(event) => setV(Number(event.target.value))}
        />
      </label>
      <svg viewBox="0 0 360 120" className="mt-3 w-full" role="img" aria-label="Senoide">
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="8" y="16" fill="currentColor" fontSize="12">
          Pico {peak.toFixed(0)} V
        </text>
      </svg>
      <p className="text-muted">
        El pico es el eficaz por raíz de 2. La red se nombra por el eficaz.
      </p>
    </section>
  )
}

function Triangle() {
  const [cos, setCos] = useState(0.8)
  const angle = (Math.acos(cos) * 180) / Math.PI
  const p = 200 * cos
  const q = 200 * Math.sin(Math.acos(cos))
  return (
    <section className="plate p-4">
      <label>
        cos φ {cos.toFixed(2)}
        <input
          className="mt-2 w-full"
          type="range"
          min={0.2}
          max={1}
          step={0.01}
          value={cos}
          onChange={(event) => setCos(Number(event.target.value))}
        />
      </label>
      <svg
        viewBox="0 0 240 160"
        className="mt-3 w-full"
        role="img"
        aria-label="Triángulo de potencias"
      >
        <polygon
          points={`20,120 ${20 + p},120 20,${120 - q}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text x="24" y="140" fill="currentColor" fontSize="12">
          P
        </text>
        <text x="8" y="70" fill="currentColor" fontSize="12">
          Q
        </text>
      </svg>
      <p className="text-muted">
        El ángulo es {angle.toFixed(0)}°. Si el coseno sube, la reactiva baja.
      </p>
    </section>
  )
}

function Rlc() {
  const [l, setL] = useState(0.1)
  const c = 0.0001
  const f = 1 / (2 * Math.PI * Math.sqrt(l * c))
  const xl = 2 * Math.PI * 50 * l
  const xc = 1 / (2 * Math.PI * 50 * c)
  return (
    <section className="plate p-4">
      <label>
        Bobina {l.toFixed(3)} H
        <input
          className="mt-2 w-full"
          type="range"
          min={0.02}
          max={0.4}
          step={0.001}
          value={l}
          onChange={(event) => setL(Number(event.target.value))}
        />
      </label>
      <p className="mono mt-3">
        XL {xl.toFixed(1)} Ω · XC {xc.toFixed(1)} Ω · resonancia {f.toFixed(0)} Hz
      </p>
      <p className="text-muted">
        En resonancia las dos reactancias se igualan. La red está en 50 Hz, no tiene por qué
        coincidir.
      </p>
    </section>
  )
}

function StarDelta() {
  const [star, setStar] = useState(true)
  return (
    <section className="plate p-4">
      <button
        type="button"
        className="min-h-12 bg-copper-deep px-4 font-semibold"
        onClick={() => setStar((value) => !value)}
      >
        {star ? 'Ver triángulo' : 'Ver estrella'}
      </button>
      <svg
        viewBox="0 0 220 160"
        className="mt-3 w-full"
        role="img"
        aria-label={star ? 'Estrella' : 'Triángulo'}
      >
        {star ? (
          <path
            d="M110 20 L110 80 M40 140 L110 80 M180 140 L110 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        ) : (
          <polygon
            points="110,20 40,140 180,140"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        )}
      </svg>
      <p className="text-muted">
        {star
          ? 'En estrella cada bobina ve la tensión de fase, 230 V si la línea es de 400 V.'
          : 'En triángulo cada bobina ve la tensión de línea, 400 V.'}
      </p>
    </section>
  )
}

function Motor() {
  const [pairs, setPairs] = useState(2)
  const [rpm, setRpm] = useState(1450)
  const ns = (60 * 50) / pairs
  const slip = (ns - rpm) / ns
  return (
    <section className="plate p-4">
      <label>
        Pares de polos {pairs}
        <input
          className="mt-2 w-full"
          type="range"
          min={1}
          max={4}
          value={pairs}
          onChange={(event) => setPairs(Number(event.target.value))}
        />
      </label>
      <label className="mt-3 block">
        Velocidad real {rpm} rpm
        <input
          className="mt-2 w-full"
          type="range"
          min={0}
          max={3000}
          value={rpm}
          onChange={(event) => setRpm(Number(event.target.value))}
        />
      </label>
      <p className="mono mt-3">
        ns {ns.toFixed(0)} rpm · s {(slip * 100).toFixed(1)} %
      </p>
    </section>
  )
}

function StartStop() {
  const [run, setRun] = useState(false)
  const [seal, setSeal] = useState(true)
  return (
    <section className="plate p-4">
      <label className="flex min-h-12 items-center gap-2">
        <input type="checkbox" checked={seal} onChange={(event) => setSeal(event.target.checked)} />
        Contacto de enclavamiento cableado
      </label>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className="min-h-12 bg-copper-deep px-4 font-semibold"
          onClick={() => setRun(true)}
        >
          Marcha
        </button>
        <button
          type="button"
          className="min-h-12 border border-line px-4"
          onClick={() => setRun(false)}
        >
          Paro
        </button>
      </div>
      <p className="mt-3 font-semibold">{run && seal ? 'Motor en marcha' : 'Motor parado'}</p>
      <p className="text-muted">
        {seal
          ? 'Al soltar marcha, el contacto del contactor mantiene la bobina. Paro abre el circuito.'
          : 'Sin enclavamiento, marcha solo dura mientras el botón está pulsado. Aquí, al hacer clic, se suelta.'}
      </p>
    </section>
  )
}
