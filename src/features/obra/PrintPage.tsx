import { Link } from 'react-router'
import { CONDUCTOR_COLORS } from '../../data/colors.ts'
import { HOUSING_CIRCUITS } from '../../data/itcBt25.ts'

const GOLDEN = [
  'Desconectar.',
  'Bloquear y señalizar para que nadie reconecte.',
  'Comprobar ausencia de tensión.',
  'Poner a tierra y en cortocircuito cuando proceda.',
  'Delimitar la zona de trabajo.',
]

export function PrintPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <div className="no-print flex gap-3">
        <Link to="/obra/consultar" className="inline-flex min-h-12 items-center text-copper">
          Volver
        </Link>
        <button
          type="button"
          className="min-h-12 bg-copper-deep px-4 font-semibold"
          onClick={() => window.print()}
        >
          Imprimir
        </button>
      </div>
      <header>
        <p className="mono text-xs">CODE & COPPER · OBRA</p>
        <h1 className="text-3xl font-bold">Hoja de bolsillo</h1>
      </header>
      <section>
        <h2 className="text-xl font-semibold">Colores</h2>
        <ul>
          {CONDUCTOR_COLORS.map((item) => (
            <li key={item.id}>
              <strong>{item.name}. </strong>
              {item.rule}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Circuitos de vivienda</h2>
        <ul>
          {HOUSING_CIRCUITS.map((item) => (
            <li key={item.id}>
              <strong>
                {item.id}. {item.name}.{' '}
              </strong>
              Mínimo {String(item.sectionMm2).replace('.', ',')} mm²
              {item.breakerA ? `, automático de ${item.breakerA} A` : ''}.
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold">Sin tensión</h2>
        <ol className="list-decimal pl-5">
          {GOLDEN.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}
