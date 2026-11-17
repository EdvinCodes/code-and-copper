import { type ReactNode, useState } from 'react'

export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: ReactNode
}) {
  return (
    <header>
      <p className="text-sm font-semibold text-copper">{kicker}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{title}</h1>
      <div className="mt-2 max-w-2xl space-y-2 text-base text-muted">{children}</div>
    </header>
  )
}

export function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="panel min-w-0 p-4">
      <h2 className="flex items-center gap-3 text-lg font-semibold">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-copper-deep text-sm text-white">
          {n}
        </span>
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </section>
  )
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-muted">{children}</p>
}

export function UnitCards() {
  const units = [
    {
      symbol: 'V',
      name: 'Voltio',
      text: 'La presión de la red. En un piso de España son 230 V.',
    },
    {
      symbol: 'A',
      name: 'Amperio',
      text: 'Lo que circula. Si te pasas del número del automático, corta.',
    },
    {
      symbol: 'W',
      name: 'Vatio',
      text: 'Lo que hace el aparato. Sale en la pegatina. 1000 W son 1 kW.',
    },
  ]
  const [open, setOpen] = useState(units[0]?.symbol ?? 'V')
  const selected = units.find((unit) => unit.symbol === open) ?? units[0]
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {units.map((unit) => {
          const active = unit.symbol === open
          return (
            <button
              key={unit.symbol}
              type="button"
              aria-pressed={active}
              className={`min-h-16 rounded-2xl border px-2 text-center ${
                active ? 'border-copper bg-copper-deep' : 'border-line bg-surface-2'
              }`}
              onClick={() => setOpen(unit.symbol)}
            >
              <span className="block text-lg font-bold">{unit.symbol}</span>
              <span className="block text-xs">{unit.name}</span>
            </button>
          )
        })}
      </div>
      {selected ? <p className="mt-3 text-base text-muted">{selected.text}</p> : null}
    </div>
  )
}
