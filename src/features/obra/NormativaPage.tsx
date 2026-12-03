import { TitleBlock } from '../../components/TitleBlock.tsx'
import {
  BOE_REBT,
  CANARIAS,
  DATA_VERIFIED_AT,
  IN_FORCE,
  PENDING_RULES,
} from '../../data/normativa.ts'

export function NormativaPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock
        code="NORMA"
        kicker={DATA_VERIFIED_AT}
        title="Qué está en vigor"
        text="El reglamento de baja tensión que se aplica en una vivienda sigue siendo el de 2002. Lo demás se anota con su fuente."
      />
      <section className="plate p-4">
        <h2 className="cota">En vigor</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {IN_FORCE.map((item) => (
            <li key={item.name}>
              <strong>{item.name}. </strong>
              {item.detail}
            </li>
          ))}
        </ul>
        <a className="mt-3 inline-flex min-h-12 items-center text-copper" href={BOE_REBT}>
          Texto consolidado del REBT
        </a>
      </section>
      <section className="plate p-4">
        <h2 className="cota">Todavía no obliga</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {PENDING_RULES.map((item) => (
            <li key={item.name}>
              <strong>{item.name}. </strong>
              {item.detail}
            </li>
          ))}
        </ul>
      </section>
      <section className="plate p-4">
        <h2 className="cota">Canarias</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {CANARIAS.map((item) => (
            <li key={item.name}>
              <strong>{item.name}. </strong>
              {item.detail}{' '}
              {'href' in item ? (
                <a className="text-copper" href={item.href}>
                  Trámite
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
