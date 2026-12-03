import { useMemo, useState } from 'react'
import { formulaById } from '../engine/formulas/catalog.ts'
import { parseDecimal } from '../engine/units.ts'
import { MathText } from './Math.tsx'

export function FormulaCard({ id }: { id: string }) {
  const formula = formulaById(id)
  const [unknown, setUnknown] = useState(formula?.variables[0]?.id ?? '')
  const [texts, setTexts] = useState<Record<string, string>>({})
  const solved = useMemo(() => {
    if (!formula) return null
    const known: Record<string, number> = {}
    for (const variable of formula.variables) {
      if (variable.id === unknown) continue
      const value = parseDecimal(texts[variable.id] ?? '')
      if (value === null) return null
      known[variable.id] = value
    }
    return formula.solve(unknown, known)
  }, [formula, texts, unknown])

  if (!formula) return null
  return (
    <article className="plate p-4">
      <p className="mono text-xs text-copper">{formula.id}</p>
      <h3 className="text-lg font-semibold">{formula.title}</h3>
      <MathText tex={formula.tex} />
      <p className="mt-2 text-sm text-muted">{formula.source}</p>
      <label className="mt-3 block text-sm">
        Quiero despejar
        <select
          className="mt-1 min-h-12 w-full rounded-sm border border-line px-2"
          value={unknown}
          onChange={(event) => setUnknown(event.target.value)}
        >
          {formula.variables.map((variable) => (
            <option key={variable.id} value={variable.id}>
              {variable.symbol}. {variable.name}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {formula.variables
          .filter((variable) => variable.id !== unknown)
          .map((variable) => (
            <label key={variable.id} className="text-sm">
              {variable.symbol} ({variable.unit || 'sin unidad'})
              <input
                inputMode="decimal"
                className="mt-1 min-h-12 w-full rounded-sm border border-line px-2"
                value={texts[variable.id] ?? ''}
                onChange={(event) =>
                  setTexts((current) => ({ ...current, [variable.id]: event.target.value }))
                }
              />
            </label>
          ))}
      </div>
      {solved ? (
        <div className="mt-3">
          <p className="text-xl font-semibold">
            {formatSolved(
              formula.variables.find((item) => item.id === unknown)?.symbol ?? unknown,
              solved.value,
            )}
          </p>
          <ol className="mt-2 list-decimal pl-5 text-sm text-muted">
            {solved.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted">Rellena el resto de variables.</p>
      )}
    </article>
  )
}

function formatSolved(symbol: string, value: number): string {
  return `${symbol} = ${new Intl.NumberFormat('es-ES', { maximumFractionDigits: 4 }).format(value)}`
}
