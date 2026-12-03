import { Link, useParams } from 'react-router'
import { FormulaCard } from '../../components/FormulaCard.tsx'
import { TitleBlock } from '../../components/TitleBlock.tsx'
import { formulaById } from '../../engine/formulas/catalog.ts'

export function FormulaPage() {
  const { id } = useParams()
  const formula = id ? formulaById(id) : undefined
  if (!formula) return <p>Esa fórmula no está.</p>
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <TitleBlock code={formula.id} kicker="Obra" title={formula.title} text={formula.source} />
      <FormulaCard id={formula.id} />
      <Link to="/obra" className="inline-flex min-h-12 items-center text-copper">
        Volver a calcular
      </Link>
    </div>
  )
}
