import { formatNumber } from './units.ts'

export type FormulaVar = {
  id: string
  symbol: string
  name: string
  unit: string
}

export type FormulaBlock =
  | 'continua'
  | 'alterna'
  | 'trifasica'
  | 'reactiva'
  | 'caida'
  | 'transformador'
  | 'motor'
  | 'electronica'
  | 'iluminacion'
  | 'tierra'
  | 'cortocircuito'
  | 'telecom'
  | 'fotovoltaica'

export type Formula = {
  id: string
  title: string
  block: FormulaBlock
  tex: string
  variables: FormulaVar[]
  sample: Record<string, number>
  source: string
  solve: (
    unknown: string,
    known: Record<string, number>,
  ) => { value: number; steps: string[] } | null
}

export const BLOCK_LABEL: Record<FormulaBlock, string> = {
  continua: 'Corriente continua',
  alterna: 'Corriente alterna',
  trifasica: 'Trifásica',
  reactiva: 'Compensación de reactiva',
  caida: 'Caída de tensión',
  transformador: 'Transformador',
  motor: 'Motor',
  electronica: 'Electrónica',
  iluminacion: 'Iluminación',
  tierra: 'Tierras',
  cortocircuito: 'Cortocircuito',
  telecom: 'Telecomunicaciones',
  fotovoltaica: 'Fotovoltaica',
}

export function readKnown(
  known: Record<string, number>,
  ids: string[],
): Record<string, number> | null {
  const out: Record<string, number> = {}
  for (const id of ids) {
    const value = known[id]
    if (value === undefined || !Number.isFinite(value)) return null
    out[id] = value
  }
  return out
}

export function stepLine(symbol: string, value: number, unit: string): string {
  return `${symbol} = ${formatNumber(value, 4)} ${unit}`.trim()
}
