import { useState } from 'react'
import { TitleBlock } from '../../components/TitleBlock.tsx'
import { VOLTAGE } from '../../data/constants.ts'
import { ELECTRIFICATION } from '../../data/itcBt25.ts'

export function PrevisionPage() {
  const [grade, setGrade] = useState<'basica' | 'elevada'>('basica')
  const row = ELECTRIFICATION[grade]
  const current = row.powerW / VOLTAGE.mono
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock
        code="ITC-BT-10"
        kicker="Una vivienda"
        title="Previsión de potencia"
        text="Para un solo suministro, la potencia mínima del grado de electrificación está en la ITC-BT-25, que desarrolla la previsión de la ITC-BT-10. Un edificio con muchas viviendas usa además la tabla de simultaneidad: esta pantalla no se la inventa."
      />
      <div className="flex gap-2">
        <button
          type="button"
          className={`min-h-12 px-4 ${grade === 'basica' ? 'bg-copper-deep' : 'border border-line'}`}
          onClick={() => setGrade('basica')}
        >
          Básica
        </button>
        <button
          type="button"
          className={`min-h-12 px-4 ${grade === 'elevada' ? 'bg-copper-deep' : 'border border-line'}`}
          onClick={() => setGrade('elevada')}
        >
          Elevada
        </button>
      </div>
      <dl className="plate grid grid-cols-3 gap-2 p-4 text-center">
        <div>
          <dt className="text-xs text-muted">Potencia</dt>
          <dd className="mono text-2xl">{row.powerW} W</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">IGA mínimo</dt>
          <dd className="mono text-2xl">{row.igaA} A</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">P / 230 V</dt>
          <dd className="mono text-2xl">{current.toFixed(1)} A</dd>
        </div>
      </dl>
      <p className="text-muted">{row.circuits}</p>
    </div>
  )
}
