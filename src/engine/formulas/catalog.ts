import { type Formula, type FormulaVar, readKnown } from '../formula.ts'
import { formatNumber } from '../units.ts'

function vars(list: FormulaVar[]): FormulaVar[] {
  return list
}

function finish(
  partial: Omit<Formula, 'solve'> & {
    compute: (unknown: string, known: Record<string, number>) => number | null
  },
): Formula {
  const { compute, ...rest } = partial
  return {
    ...rest,
    solve: (unknown, known) => {
      const value = compute(unknown, known)
      if (value === null || !Number.isFinite(value)) return null
      const lines = rest.variables
        .filter((item) => item.id !== unknown && known[item.id] !== undefined)
        .map((item) => `${item.symbol} = ${formatNumber(known[item.id] ?? 0, 4)} ${item.unit}`)
      const found = rest.variables.find((item) => item.id === unknown)
      lines.push(
        `${found?.symbol ?? unknown} = ${formatNumber(value, 4)} ${found?.unit ?? ''}`.trim(),
      )
      return { value, steps: lines }
    },
  }
}

const ohm = finish({
  id: 'ohm',
  title: 'Ley de Ohm',
  block: 'continua',
  tex: 'V = I \\, R',
  source: 'Ley de Ohm. Docencia de circuitos.',
  variables: vars([
    { id: 'V', symbol: 'V', name: 'Tensión', unit: 'V' },
    { id: 'I', symbol: 'I', name: 'Corriente', unit: 'A' },
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
  ]),
  sample: { V: 230, I: 10, R: 23 },
  compute: (unknown, known) => {
    if (unknown === 'V') {
      const row = readKnown(known, ['I', 'R'])
      return row ? (row.I ?? 0) * (row.R ?? 0) : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['V', 'R'])
      return row && row.R !== 0 ? (row.V ?? 0) / (row.R ?? 1) : null
    }
    if (unknown === 'R') {
      const row = readKnown(known, ['V', 'I'])
      return row && row.I !== 0 ? (row.V ?? 0) / (row.I ?? 1) : null
    }
    return null
  },
})

const powerVi = finish({
  id: 'potencia-vi',
  title: 'Potencia en continua',
  block: 'continua',
  tex: 'P = V \\, I',
  source: 'Potencia eléctrica. Docencia de circuitos.',
  variables: vars([
    { id: 'P', symbol: 'P', name: 'Potencia', unit: 'W' },
    { id: 'V', symbol: 'V', name: 'Tensión', unit: 'V' },
    { id: 'I', symbol: 'I', name: 'Corriente', unit: 'A' },
  ]),
  sample: { P: 2300, V: 230, I: 10 },
  compute: (unknown, known) => {
    if (unknown === 'P') {
      const row = readKnown(known, ['V', 'I'])
      return row ? (row.V ?? 0) * (row.I ?? 0) : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['P', 'I'])
      return row && row.I !== 0 ? (row.P ?? 0) / (row.I ?? 1) : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['P', 'V'])
      return row && row.V !== 0 ? (row.P ?? 0) / (row.V ?? 1) : null
    }
    return null
  },
})

const series = finish({
  id: 'serie',
  title: 'Resistencias en serie',
  block: 'continua',
  tex: 'R = R_1 + R_2',
  source: 'Asociación de resistencias. Docencia de circuitos.',
  variables: vars([
    { id: 'R', symbol: 'R', name: 'Equivalente', unit: 'Ω' },
    { id: 'R1', symbol: 'R1', name: 'Primera', unit: 'Ω' },
    { id: 'R2', symbol: 'R2', name: 'Segunda', unit: 'Ω' },
  ]),
  sample: { R: 25, R1: 10, R2: 15 },
  compute: (unknown, known) => {
    if (unknown === 'R') {
      const row = readKnown(known, ['R1', 'R2'])
      return row ? (row.R1 ?? 0) + (row.R2 ?? 0) : null
    }
    if (unknown === 'R1') {
      const row = readKnown(known, ['R', 'R2'])
      return row ? (row.R ?? 0) - (row.R2 ?? 0) : null
    }
    if (unknown === 'R2') {
      const row = readKnown(known, ['R', 'R1'])
      return row ? (row.R ?? 0) - (row.R1 ?? 0) : null
    }
    return null
  },
})

const parallel = finish({
  id: 'paralelo',
  title: 'Dos resistencias en paralelo',
  block: 'continua',
  tex: 'R = \\dfrac{R_1 R_2}{R_1 + R_2}',
  source: 'Asociación de resistencias. Docencia de circuitos.',
  variables: vars([
    { id: 'R', symbol: 'R', name: 'Equivalente', unit: 'Ω' },
    { id: 'R1', symbol: 'R1', name: 'Primera', unit: 'Ω' },
    { id: 'R2', symbol: 'R2', name: 'Segunda', unit: 'Ω' },
  ]),
  sample: { R: 5, R1: 10, R2: 10 },
  compute: (unknown, known) => {
    if (unknown === 'R') {
      const row = readKnown(known, ['R1', 'R2'])
      if (!row) return null
      const sum = (row.R1 ?? 0) + (row.R2 ?? 0)
      return sum === 0 ? null : ((row.R1 ?? 0) * (row.R2 ?? 0)) / sum
    }
    if (unknown === 'R1' || unknown === 'R2') {
      const other = unknown === 'R1' ? 'R2' : 'R1'
      const row = readKnown(known, ['R', other])
      if (!row) return null
      const r = row.R ?? 0
      const b = row[other] ?? 0
      const den = b - r
      return den === 0 ? null : (r * b) / den
    }
    return null
  },
})

const xl = finish({
  id: 'xl',
  title: 'Reactancia inductiva',
  block: 'alterna',
  tex: 'X_L = 2 \\pi f L',
  source: 'Reactancia de una bobina ideal. Docencia de alterna.',
  variables: vars([
    { id: 'XL', symbol: 'XL', name: 'Reactancia', unit: 'Ω' },
    { id: 'f', symbol: 'f', name: 'Frecuencia', unit: 'Hz' },
    { id: 'L', symbol: 'L', name: 'Inductancia', unit: 'H' },
  ]),
  sample: { XL: 2 * Math.PI * 50 * 0.1, f: 50, L: 0.1 },
  compute: (unknown, known) => {
    if (unknown === 'XL') {
      const row = readKnown(known, ['f', 'L'])
      return row ? 2 * Math.PI * (row.f ?? 0) * (row.L ?? 0) : null
    }
    if (unknown === 'f') {
      const row = readKnown(known, ['XL', 'L'])
      const den = 2 * Math.PI * (row?.L ?? 0)
      return row && den !== 0 ? (row.XL ?? 0) / den : null
    }
    if (unknown === 'L') {
      const row = readKnown(known, ['XL', 'f'])
      const den = 2 * Math.PI * (row?.f ?? 0)
      return row && den !== 0 ? (row.XL ?? 0) / den : null
    }
    return null
  },
})

const xc = finish({
  id: 'xc',
  title: 'Reactancia capacitiva',
  block: 'alterna',
  tex: 'X_C = \\dfrac{1}{2 \\pi f C}',
  source: 'Reactancia de un condensador ideal. Docencia de alterna.',
  variables: vars([
    { id: 'XC', symbol: 'XC', name: 'Reactancia', unit: 'Ω' },
    { id: 'f', symbol: 'f', name: 'Frecuencia', unit: 'Hz' },
    { id: 'C', symbol: 'C', name: 'Capacidad', unit: 'F' },
  ]),
  sample: { XC: 1 / (2 * Math.PI * 50 * 0.0001), f: 50, C: 0.0001 },
  compute: (unknown, known) => {
    if (unknown === 'XC') {
      const row = readKnown(known, ['f', 'C'])
      const den = 2 * Math.PI * (row?.f ?? 0) * (row?.C ?? 0)
      return row && den !== 0 ? 1 / den : null
    }
    if (unknown === 'f') {
      const row = readKnown(known, ['XC', 'C'])
      const den = 2 * Math.PI * (row?.XC ?? 0) * (row?.C ?? 0)
      return row && den !== 0 ? 1 / den : null
    }
    if (unknown === 'C') {
      const row = readKnown(known, ['XC', 'f'])
      const den = 2 * Math.PI * (row?.XC ?? 0) * (row?.f ?? 0)
      return row && den !== 0 ? 1 / den : null
    }
    return null
  },
})

const impedance = finish({
  id: 'impedancia',
  title: 'Impedancia serie R L C',
  block: 'alterna',
  tex: 'Z = \\sqrt{R^2 + X^2}',
  source: 'Impedancia serie. X es la reactancia neta, XL menos XC. Docencia de alterna.',
  variables: vars([
    { id: 'Z', symbol: 'Z', name: 'Impedancia', unit: 'Ω' },
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
    { id: 'X', symbol: 'X', name: 'Reactancia neta', unit: 'Ω' },
  ]),
  sample: { Z: Math.sqrt(30 ** 2 + 30 ** 2), R: 30, X: 30 },
  compute: (unknown, known) => {
    if (unknown === 'Z') {
      const row = readKnown(known, ['R', 'X'])
      return row ? Math.sqrt((row.R ?? 0) ** 2 + (row.X ?? 0) ** 2) : null
    }
    if (unknown === 'R') {
      const row = readKnown(known, ['Z', 'X'])
      if (!row) return null
      const inside = (row.Z ?? 0) ** 2 - (row.X ?? 0) ** 2
      return inside < 0 ? null : Math.sqrt(inside)
    }
    if (unknown === 'X') {
      const row = readKnown(known, ['Z', 'R'])
      if (!row) return null
      const inside = (row.Z ?? 0) ** 2 - (row.R ?? 0) ** 2
      return inside < 0 ? null : Math.sqrt(inside)
    }
    return null
  },
})

const active = finish({
  id: 'potencia-activa',
  title: 'Potencia activa monofásica',
  block: 'alterna',
  tex: 'P = V \\, I \\, \\cos\\varphi',
  source: 'Potencia activa en alterna monofásica. Docencia.',
  variables: vars([
    { id: 'P', symbol: 'P', name: 'Potencia activa', unit: 'W' },
    { id: 'V', symbol: 'V', name: 'Tensión', unit: 'V' },
    { id: 'I', symbol: 'I', name: 'Corriente', unit: 'A' },
    { id: 'cos', symbol: 'cos φ', name: 'Factor de potencia', unit: '' },
  ]),
  sample: { P: 3200, V: 400, I: 10, cos: 0.8 },
  compute: (unknown, known) => {
    if (unknown === 'P') {
      const row = readKnown(known, ['V', 'I', 'cos'])
      return row ? (row.V ?? 0) * (row.I ?? 0) * (row.cos ?? 0) : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['P', 'V', 'cos'])
      const den = (row?.V ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['P', 'I', 'cos'])
      const den = (row?.I ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'cos') {
      const row = readKnown(known, ['P', 'V', 'I'])
      const den = (row?.V ?? 0) * (row?.I ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    return null
  },
})

const apparent = finish({
  id: 'potencia-aparente',
  title: 'Potencia aparente',
  block: 'alterna',
  tex: 'S = V \\, I',
  source: 'Potencia aparente. Docencia de alterna.',
  variables: vars([
    { id: 'S', symbol: 'S', name: 'Potencia aparente', unit: 'VA' },
    { id: 'V', symbol: 'V', name: 'Tensión', unit: 'V' },
    { id: 'I', symbol: 'I', name: 'Corriente', unit: 'A' },
  ]),
  sample: { S: 4000, V: 400, I: 10 },
  compute: (unknown, known) => {
    if (unknown === 'S') {
      const row = readKnown(known, ['V', 'I'])
      return row ? (row.V ?? 0) * (row.I ?? 0) : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['S', 'I'])
      return row && row.I !== 0 ? (row.S ?? 0) / (row.I ?? 1) : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['S', 'V'])
      return row && row.V !== 0 ? (row.S ?? 0) / (row.V ?? 1) : null
    }
    return null
  },
})

const three = finish({
  id: 'potencia-trifasica',
  title: 'Potencia activa trifásica',
  block: 'trifasica',
  tex: 'P = \\sqrt{3} \\, V_L \\, I_L \\, \\cos\\varphi',
  source: 'Potencia en un sistema trifásico equilibrado. Docencia.',
  variables: vars([
    { id: 'P', symbol: 'P', name: 'Potencia activa', unit: 'W' },
    { id: 'V', symbol: 'VL', name: 'Tensión de línea', unit: 'V' },
    { id: 'I', symbol: 'IL', name: 'Corriente de línea', unit: 'A' },
    { id: 'cos', symbol: 'cos φ', name: 'Factor de potencia', unit: '' },
  ]),
  sample: { P: Math.sqrt(3) * 400 * 10 * 0.9, V: 400, I: 10, cos: 0.9 },
  compute: (unknown, known) => {
    const root = Math.sqrt(3)
    if (unknown === 'P') {
      const row = readKnown(known, ['V', 'I', 'cos'])
      return row ? root * (row.V ?? 0) * (row.I ?? 0) * (row.cos ?? 0) : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['P', 'V', 'cos'])
      const den = root * (row?.V ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['P', 'I', 'cos'])
      const den = root * (row?.I ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'cos') {
      const row = readKnown(known, ['P', 'V', 'I'])
      const den = root * (row?.V ?? 0) * (row?.I ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    return null
  },
})

function tanFromCos(cos: number): number | null {
  if (cos <= 0 || cos > 1) return null
  return Math.sqrt(1 - cos * cos) / cos
}

function cosFromTan(tan: number): number | null {
  if (tan < 0) return null
  return 1 / Math.sqrt(1 + tan * tan)
}

const qcSampleCos1 = 0.8
const qcSampleCos2 = 0.95
const qcSampleP = 10000
const qcSample = qcSampleP * ((tanFromCos(qcSampleCos1) ?? 0) - (tanFromCos(qcSampleCos2) ?? 0))

const reactive = finish({
  id: 'compensacion',
  title: 'Potencia del condensador',
  block: 'reactiva',
  tex: 'Q_c = P \\, (\\tan\\varphi_1 - \\tan\\varphi_2)',
  source: 'Compensación de energía reactiva. Docencia. El ángulo sale del factor de potencia.',
  variables: vars([
    { id: 'Qc', symbol: 'Qc', name: 'Reactiva a compensar', unit: 'var' },
    { id: 'P', symbol: 'P', name: 'Potencia activa', unit: 'W' },
    { id: 'cos1', symbol: 'cos φ1', name: 'Factor inicial', unit: '' },
    { id: 'cos2', symbol: 'cos φ2', name: 'Factor deseado', unit: '' },
  ]),
  sample: { Qc: qcSample, P: qcSampleP, cos1: qcSampleCos1, cos2: qcSampleCos2 },
  compute: (unknown, known) => {
    if (unknown === 'Qc') {
      const row = readKnown(known, ['P', 'cos1', 'cos2'])
      if (!row) return null
      const t1 = tanFromCos(row.cos1 ?? 0)
      const t2 = tanFromCos(row.cos2 ?? 0)
      return t1 === null || t2 === null ? null : (row.P ?? 0) * (t1 - t2)
    }
    if (unknown === 'P') {
      const row = readKnown(known, ['Qc', 'cos1', 'cos2'])
      if (!row) return null
      const t1 = tanFromCos(row.cos1 ?? 0)
      const t2 = tanFromCos(row.cos2 ?? 0)
      if (t1 === null || t2 === null || t1 === t2) return null
      return (row.Qc ?? 0) / (t1 - t2)
    }
    if (unknown === 'cos2') {
      const row = readKnown(known, ['Qc', 'P', 'cos1'])
      if (!row || row.P === 0) return null
      const t1 = tanFromCos(row.cos1 ?? 0)
      if (t1 === null) return null
      return cosFromTan(t1 - (row.Qc ?? 0) / (row.P ?? 1))
    }
    if (unknown === 'cos1') {
      const row = readKnown(known, ['Qc', 'P', 'cos2'])
      if (!row || row.P === 0) return null
      const t2 = tanFromCos(row.cos2 ?? 0)
      if (t2 === null) return null
      return cosFromTan(t2 + (row.Qc ?? 0) / (row.P ?? 1))
    }
    return null
  },
})

const capSampleQc = 1000
const capSampleF = 50
const capSampleV = 230
const capSampleC = capSampleQc / (2 * Math.PI * capSampleF * capSampleV ** 2)

const capacitor = finish({
  id: 'condensador',
  title: 'Capacidad del condensador monofásico',
  block: 'reactiva',
  tex: 'C = \\dfrac{Q_c}{2 \\pi f V^2}',
  source: 'Condensador en paralelo, monofásico. Docencia.',
  variables: vars([
    { id: 'C', symbol: 'C', name: 'Capacidad', unit: 'F' },
    { id: 'Qc', symbol: 'Qc', name: 'Reactiva', unit: 'var' },
    { id: 'f', symbol: 'f', name: 'Frecuencia', unit: 'Hz' },
    { id: 'V', symbol: 'V', name: 'Tensión', unit: 'V' },
  ]),
  sample: { C: capSampleC, Qc: capSampleQc, f: capSampleF, V: capSampleV },
  compute: (unknown, known) => {
    if (unknown === 'C') {
      const row = readKnown(known, ['Qc', 'f', 'V'])
      const den = 2 * Math.PI * (row?.f ?? 0) * (row?.V ?? 0) ** 2
      return row && den !== 0 ? (row.Qc ?? 0) / den : null
    }
    if (unknown === 'Qc') {
      const row = readKnown(known, ['C', 'f', 'V'])
      return row ? (row.C ?? 0) * 2 * Math.PI * (row.f ?? 0) * (row.V ?? 0) ** 2 : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['C', 'Qc', 'f'])
      if (!row || row.C === 0 || row.f === 0) return null
      const inside = (row.Qc ?? 0) / (2 * Math.PI * (row.f ?? 1) * (row.C ?? 1))
      return inside < 0 ? null : Math.sqrt(inside)
    }
    if (unknown === 'f') {
      const row = readKnown(known, ['C', 'Qc', 'V'])
      const den = 2 * Math.PI * (row?.C ?? 0) * (row?.V ?? 0) ** 2
      return row && den !== 0 ? (row.Qc ?? 0) / den : null
    }
    return null
  },
})

const drop = finish({
  id: 'seccion-caida',
  title: 'Sección por caída, monofásica',
  block: 'caida',
  tex: 'S = \\dfrac{2 \\, L \\, I \\, \\cos\\varphi}{\\gamma \\, e}',
  source:
    'Caída resistiva monofásica. γ es la conductividad de la Guía-BT, anexo 2. La e admisible sale del límite del REBT en voltios.',
  variables: vars([
    { id: 'S', symbol: 'S', name: 'Sección', unit: 'mm²' },
    { id: 'L', symbol: 'L', name: 'Longitud de ida', unit: 'm' },
    { id: 'I', symbol: 'I', name: 'Corriente', unit: 'A' },
    { id: 'cos', symbol: 'cos φ', name: 'Factor de potencia', unit: '' },
    { id: 'gamma', symbol: 'γ', name: 'Conductividad', unit: 'm/(Ω·mm²)' },
    { id: 'e', symbol: 'e', name: 'Caída admisible', unit: 'V' },
  ]),
  sample: { S: (2 * 20 * 16 * 1) / (48 * 6.9), L: 20, I: 16, cos: 1, gamma: 48, e: 6.9 },
  compute: (unknown, known) => {
    const num = (row: Record<string, number>) => 2 * (row.L ?? 0) * (row.I ?? 0) * (row.cos ?? 0)
    if (unknown === 'S') {
      const row = readKnown(known, ['L', 'I', 'cos', 'gamma', 'e'])
      const den = (row?.gamma ?? 0) * (row?.e ?? 0)
      return row && den !== 0 ? num(row) / den : null
    }
    if (unknown === 'e') {
      const row = readKnown(known, ['S', 'L', 'I', 'cos', 'gamma'])
      const den = (row?.S ?? 0) * (row?.gamma ?? 0)
      return row && den !== 0 ? num(row) / den : null
    }
    if (unknown === 'I') {
      const row = readKnown(known, ['S', 'L', 'cos', 'gamma', 'e'])
      const den = 2 * (row?.L ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? ((row.S ?? 0) * (row.gamma ?? 0) * (row.e ?? 0)) / den : null
    }
    if (unknown === 'L') {
      const row = readKnown(known, ['S', 'I', 'cos', 'gamma', 'e'])
      const den = 2 * (row?.I ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? ((row.S ?? 0) * (row.gamma ?? 0) * (row.e ?? 0)) / den : null
    }
    if (unknown === 'cos') {
      const row = readKnown(known, ['S', 'L', 'I', 'gamma', 'e'])
      const den = 2 * (row?.L ?? 0) * (row?.I ?? 0)
      return row && den !== 0 ? ((row.S ?? 0) * (row.gamma ?? 0) * (row.e ?? 0)) / den : null
    }
    if (unknown === 'gamma') {
      const row = readKnown(known, ['S', 'L', 'I', 'cos', 'e'])
      const den = (row?.S ?? 0) * (row?.e ?? 0)
      return row && den !== 0 ? (2 * (row.L ?? 0) * (row.I ?? 0) * (row.cos ?? 0)) / den : null
    }
    return null
  },
})

const ratio = finish({
  id: 'transformador',
  title: 'Transformador ideal',
  block: 'transformador',
  tex: '\\dfrac{V_1}{V_2} = \\dfrac{N_1}{N_2} = \\dfrac{I_2}{I_1}',
  source: 'Transformador ideal. Docencia de máquinas.',
  variables: vars([
    { id: 'V1', symbol: 'V1', name: 'Tensión primaria', unit: 'V' },
    { id: 'V2', symbol: 'V2', name: 'Tensión secundaria', unit: 'V' },
    { id: 'I1', symbol: 'I1', name: 'Corriente primaria', unit: 'A' },
    { id: 'I2', symbol: 'I2', name: 'Corriente secundaria', unit: 'A' },
  ]),
  sample: { V1: 400, V2: 230, I1: 11.5, I2: 20 },
  compute: (unknown, known) => {
    if (unknown === 'V2') {
      const row = readKnown(known, ['V1', 'I1', 'I2'])
      return row && row.I2 !== 0 ? ((row.V1 ?? 0) * (row.I1 ?? 0)) / (row.I2 ?? 1) : null
    }
    if (unknown === 'V1') {
      const row = readKnown(known, ['V2', 'I1', 'I2'])
      return row && row.I1 !== 0 ? ((row.V2 ?? 0) * (row.I2 ?? 0)) / (row.I1 ?? 1) : null
    }
    if (unknown === 'I2') {
      const row = readKnown(known, ['V1', 'V2', 'I1'])
      return row && row.V2 !== 0 ? ((row.V1 ?? 0) * (row.I1 ?? 0)) / (row.V2 ?? 1) : null
    }
    if (unknown === 'I1') {
      const row = readKnown(known, ['V1', 'V2', 'I2'])
      return row && row.V1 !== 0 ? ((row.V2 ?? 0) * (row.I2 ?? 0)) / (row.V1 ?? 1) : null
    }
    return null
  },
})

const sync = finish({
  id: 'sincronismo',
  title: 'Velocidad de sincronismo',
  block: 'motor',
  tex: 'n_s = \\dfrac{60 \\, f}{p}',
  source: 'Velocidad de sincronismo de una máquina de corriente alterna. p son pares de polos.',
  variables: vars([
    { id: 'ns', symbol: 'ns', name: 'Velocidad de sincronismo', unit: 'rpm' },
    { id: 'f', symbol: 'f', name: 'Frecuencia', unit: 'Hz' },
    { id: 'p', symbol: 'p', name: 'Pares de polos', unit: '' },
  ]),
  sample: { ns: 1500, f: 50, p: 2 },
  compute: (unknown, known) => {
    if (unknown === 'ns') {
      const row = readKnown(known, ['f', 'p'])
      return row && row.p !== 0 ? (60 * (row.f ?? 0)) / (row.p ?? 1) : null
    }
    if (unknown === 'f') {
      const row = readKnown(known, ['ns', 'p'])
      return row ? ((row.ns ?? 0) * (row.p ?? 0)) / 60 : null
    }
    if (unknown === 'p') {
      const row = readKnown(known, ['ns', 'f'])
      return row && row.ns !== 0 ? (60 * (row.f ?? 0)) / (row.ns ?? 1) : null
    }
    return null
  },
})

const slip = finish({
  id: 'deslizamiento',
  title: 'Deslizamiento',
  block: 'motor',
  tex: 's = \\dfrac{n_s - n}{n_s}',
  source: 'Deslizamiento del motor asíncrono. Docencia de máquinas.',
  variables: vars([
    { id: 's', symbol: 's', name: 'Deslizamiento', unit: '' },
    { id: 'ns', symbol: 'ns', name: 'Sincronismo', unit: 'rpm' },
    { id: 'n', symbol: 'n', name: 'Velocidad real', unit: 'rpm' },
  ]),
  sample: { s: (1500 - 1450) / 1500, ns: 1500, n: 1450 },
  compute: (unknown, known) => {
    if (unknown === 's') {
      const row = readKnown(known, ['ns', 'n'])
      return row && row.ns !== 0 ? ((row.ns ?? 0) - (row.n ?? 0)) / (row.ns ?? 1) : null
    }
    if (unknown === 'n') {
      const row = readKnown(known, ['s', 'ns'])
      return row ? (row.ns ?? 0) * (1 - (row.s ?? 0)) : null
    }
    if (unknown === 'ns') {
      const row = readKnown(known, ['s', 'n'])
      const den = 1 - (row?.s ?? 1)
      return row && den !== 0 ? (row.n ?? 0) / den : null
    }
    return null
  },
})

const motorI = finish({
  id: 'corriente-motor',
  title: 'Corriente de un motor trifásico',
  block: 'motor',
  tex: 'I = \\dfrac{P}{\\sqrt{3} \\, V \\, \\cos\\varphi \\, \\eta}',
  source:
    'Corriente de línea a partir de la potencia útil, el factor de potencia y el rendimiento.',
  variables: vars([
    { id: 'I', symbol: 'I', name: 'Corriente de línea', unit: 'A' },
    { id: 'P', symbol: 'P', name: 'Potencia útil', unit: 'W' },
    { id: 'V', symbol: 'V', name: 'Tensión de línea', unit: 'V' },
    { id: 'cos', symbol: 'cos φ', name: 'Factor de potencia', unit: '' },
    { id: 'eta', symbol: 'η', name: 'Rendimiento', unit: '' },
  ]),
  sample: { I: 5000 / (Math.sqrt(3) * 400 * 0.85 * 0.9), P: 5000, V: 400, cos: 0.85, eta: 0.9 },
  compute: (unknown, known) => {
    const denOf = (row: Record<string, number>) =>
      Math.sqrt(3) * (row.V ?? 0) * (row.cos ?? 0) * (row.eta ?? 0)
    if (unknown === 'I') {
      const row = readKnown(known, ['P', 'V', 'cos', 'eta'])
      const den = row ? denOf(row) : 0
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'P') {
      const row = readKnown(known, ['I', 'V', 'cos', 'eta'])
      return row ? (row.I ?? 0) * denOf(row) : null
    }
    if (unknown === 'eta') {
      const row = readKnown(known, ['I', 'P', 'V', 'cos'])
      const den = Math.sqrt(3) * (row?.I ?? 0) * (row?.V ?? 0) * (row?.cos ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'cos') {
      const row = readKnown(known, ['I', 'P', 'V', 'eta'])
      const den = Math.sqrt(3) * (row?.I ?? 0) * (row?.V ?? 0) * (row?.eta ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    if (unknown === 'V') {
      const row = readKnown(known, ['I', 'P', 'cos', 'eta'])
      const den = Math.sqrt(3) * (row?.I ?? 0) * (row?.cos ?? 0) * (row?.eta ?? 0)
      return row && den !== 0 ? (row.P ?? 0) / den : null
    }
    return null
  },
})

const divider = finish({
  id: 'divisor',
  title: 'Divisor de tensión',
  block: 'electronica',
  tex: 'V_o = V_i \\, \\dfrac{R_2}{R_1 + R_2}',
  source: 'Divisor de tensión sin carga. Docencia de electrónica.',
  variables: vars([
    { id: 'Vo', symbol: 'Vo', name: 'Tensión de salida', unit: 'V' },
    { id: 'Vi', symbol: 'Vi', name: 'Tensión de entrada', unit: 'V' },
    { id: 'R1', symbol: 'R1', name: 'Resistencia alta', unit: 'Ω' },
    { id: 'R2', symbol: 'R2', name: 'Resistencia baja', unit: 'Ω' },
  ]),
  sample: { Vo: 4, Vi: 12, R1: 20, R2: 10 },
  compute: (unknown, known) => {
    if (unknown === 'Vo') {
      const row = readKnown(known, ['Vi', 'R1', 'R2'])
      const den = (row?.R1 ?? 0) + (row?.R2 ?? 0)
      return row && den !== 0 ? ((row.Vi ?? 0) * (row.R2 ?? 0)) / den : null
    }
    if (unknown === 'Vi') {
      const row = readKnown(known, ['Vo', 'R1', 'R2'])
      return row && row.R2 !== 0
        ? ((row.Vo ?? 0) * ((row.R1 ?? 0) + (row.R2 ?? 0))) / (row.R2 ?? 1)
        : null
    }
    if (unknown === 'R2') {
      const row = readKnown(known, ['Vo', 'Vi', 'R1'])
      if (!row || row.Vi === row.Vo) return null
      return ((row.Vo ?? 0) * (row.R1 ?? 0)) / ((row.Vi ?? 0) - (row.Vo ?? 0))
    }
    if (unknown === 'R1') {
      const row = readKnown(known, ['Vo', 'Vi', 'R2'])
      if (!row || row.Vo === 0) return null
      return (row.R2 ?? 0) * ((row.Vi ?? 0) / (row.Vo ?? 1) - 1)
    }
    return null
  },
})

const tau = finish({
  id: 'tau',
  title: 'Constante de tiempo RC',
  block: 'electronica',
  tex: '\\tau = R \\, C',
  source: 'Constante de tiempo de un circuito RC. Docencia.',
  variables: vars([
    { id: 'tau', symbol: 'τ', name: 'Constante de tiempo', unit: 's' },
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
    { id: 'C', symbol: 'C', name: 'Capacidad', unit: 'F' },
  ]),
  sample: { tau: 0.01, R: 1000, C: 0.00001 },
  compute: (unknown, known) => {
    if (unknown === 'tau') {
      const row = readKnown(known, ['R', 'C'])
      return row ? (row.R ?? 0) * (row.C ?? 0) : null
    }
    if (unknown === 'R') {
      const row = readKnown(known, ['tau', 'C'])
      return row && row.C !== 0 ? (row.tau ?? 0) / (row.C ?? 1) : null
    }
    if (unknown === 'C') {
      const row = readKnown(known, ['tau', 'R'])
      return row && row.R !== 0 ? (row.tau ?? 0) / (row.R ?? 1) : null
    }
    return null
  },
})

const lumens = finish({
  id: 'lumenes',
  title: 'Número de luminarias',
  block: 'iluminacion',
  tex: 'N = \\dfrac{E \\, S}{\\phi \\, C_u \\, f_m}',
  source:
    'Método de los lúmenes, fórmula de proyecto. E, el factor de utilización y el de mantenimiento los da el local y el fabricante, no un mínimo fijo del reglamento.',
  variables: vars([
    { id: 'N', symbol: 'N', name: 'Número de luminarias', unit: '' },
    { id: 'E', symbol: 'E', name: 'Iluminancia de proyecto', unit: 'lx' },
    { id: 'S', symbol: 'S', name: 'Superficie', unit: 'm²' },
    { id: 'phi', symbol: 'φ', name: 'Flujo de una luminaria', unit: 'lm' },
    { id: 'cu', symbol: 'Cu', name: 'Factor de utilización', unit: '' },
    { id: 'fm', symbol: 'fm', name: 'Factor de mantenimiento', unit: '' },
  ]),
  sample: { N: (300 * 20) / (2000 * 0.6 * 0.8), E: 300, S: 20, phi: 2000, cu: 0.6, fm: 0.8 },
  compute: (unknown, known) => {
    if (unknown === 'N') {
      const row = readKnown(known, ['E', 'S', 'phi', 'cu', 'fm'])
      const den = (row?.phi ?? 0) * (row?.cu ?? 0) * (row?.fm ?? 0)
      return row && den !== 0 ? ((row.E ?? 0) * (row.S ?? 0)) / den : null
    }
    if (unknown === 'E') {
      const row = readKnown(known, ['N', 'S', 'phi', 'cu', 'fm'])
      return row && row.S !== 0
        ? ((row.N ?? 0) * (row.phi ?? 0) * (row.cu ?? 0) * (row.fm ?? 0)) / (row.S ?? 1)
        : null
    }
    if (unknown === 'phi') {
      const row = readKnown(known, ['N', 'E', 'S', 'cu', 'fm'])
      const den = (row?.N ?? 0) * (row?.cu ?? 0) * (row?.fm ?? 0)
      return row && den !== 0 ? ((row.E ?? 0) * (row.S ?? 0)) / den : null
    }
    if (unknown === 'S') {
      const row = readKnown(known, ['N', 'E', 'phi', 'cu', 'fm'])
      return row && row.E !== 0
        ? ((row.N ?? 0) * (row.phi ?? 0) * (row.cu ?? 0) * (row.fm ?? 0)) / (row.E ?? 1)
        : null
    }
    if (unknown === 'cu') {
      const row = readKnown(known, ['N', 'E', 'S', 'phi', 'fm'])
      const den = (row?.N ?? 0) * (row?.phi ?? 0) * (row?.fm ?? 0)
      return row && den !== 0 ? ((row.E ?? 0) * (row.S ?? 0)) / den : null
    }
    if (unknown === 'fm') {
      const row = readKnown(known, ['N', 'E', 'S', 'phi', 'cu'])
      const den = (row?.N ?? 0) * (row?.phi ?? 0) * (row?.cu ?? 0)
      return row && den !== 0 ? ((row.E ?? 0) * (row.S ?? 0)) / den : null
    }
    return null
  },
})

const rod = finish({
  id: 'pica',
  title: 'Resistencia aproximada de una pica',
  block: 'tierra',
  tex: 'R \\approx \\dfrac{\\rho}{L}',
  source:
    'Aproximación de clase para una pica vertical: orden de magnitud, no un valor obligatorio del REBT. ρ es la resistividad del terreno.',
  variables: vars([
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
    { id: 'rho', symbol: 'ρ', name: 'Resistividad', unit: 'Ω·m' },
    { id: 'L', symbol: 'L', name: 'Longitud de la pica', unit: 'm' },
  ]),
  sample: { R: 50, rho: 100, L: 2 },
  compute: (unknown, known) => {
    if (unknown === 'R') {
      const row = readKnown(known, ['rho', 'L'])
      return row && row.L !== 0 ? (row.rho ?? 0) / (row.L ?? 1) : null
    }
    if (unknown === 'rho') {
      const row = readKnown(known, ['R', 'L'])
      return row ? (row.R ?? 0) * (row.L ?? 0) : null
    }
    if (unknown === 'L') {
      const row = readKnown(known, ['R', 'rho'])
      return row && row.R !== 0 ? (row.rho ?? 0) / (row.R ?? 1) : null
    }
    return null
  },
})

const plate = finish({
  id: 'placa',
  title: 'Resistencia aproximada de una placa',
  block: 'tierra',
  tex: 'R \\approx \\dfrac{\\rho}{4 \\sqrt{A}}',
  source: 'Aproximación de una placa superficial. No sustituye la medida de la puesta a tierra.',
  variables: vars([
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
    { id: 'rho', symbol: 'ρ', name: 'Resistividad', unit: 'Ω·m' },
    { id: 'A', symbol: 'A', name: 'Área de la placa', unit: 'm²' },
  ]),
  sample: { R: 100 / (4 * Math.sqrt(1)), rho: 100, A: 1 },
  compute: (unknown, known) => {
    if (unknown === 'R') {
      const row = readKnown(known, ['rho', 'A'])
      return row && row.A !== undefined && row.A > 0
        ? (row.rho ?? 0) / (4 * Math.sqrt(row.A))
        : null
    }
    if (unknown === 'rho') {
      const row = readKnown(known, ['R', 'A'])
      return row && row.A !== undefined && row.A > 0 ? (row.R ?? 0) * 4 * Math.sqrt(row.A) : null
    }
    if (unknown === 'A') {
      const row = readKnown(known, ['R', 'rho'])
      return row && row.R !== 0 ? ((row.rho ?? 0) / (4 * (row.R ?? 1))) ** 2 : null
    }
    return null
  },
})

const buried = finish({
  id: 'conductor-tierra',
  title: 'Resistencia aproximada de un conductor enterrado',
  block: 'tierra',
  tex: 'R \\approx \\dfrac{2 \\rho}{L}',
  source: 'Aproximación de clase para un conductor horizontal. La medida real manda.',
  variables: vars([
    { id: 'R', symbol: 'R', name: 'Resistencia', unit: 'Ω' },
    { id: 'rho', symbol: 'ρ', name: 'Resistividad', unit: 'Ω·m' },
    { id: 'L', symbol: 'L', name: 'Longitud enterrada', unit: 'm' },
  ]),
  sample: { R: 10, rho: 100, L: 20 },
  compute: (unknown, known) => {
    if (unknown === 'R') {
      const row = readKnown(known, ['rho', 'L'])
      return row && row.L !== 0 ? (2 * (row.rho ?? 0)) / (row.L ?? 1) : null
    }
    if (unknown === 'rho') {
      const row = readKnown(known, ['R', 'L'])
      return row ? ((row.R ?? 0) * (row.L ?? 0)) / 2 : null
    }
    if (unknown === 'L') {
      const row = readKnown(known, ['R', 'rho'])
      return row && row.R !== 0 ? (2 * (row.rho ?? 0)) / (row.R ?? 1) : null
    }
    return null
  },
})

const tt = finish({
  id: 'esquema-tt',
  title: 'Condición del esquema TT',
  block: 'tierra',
  tex: 'R_A \\le \\dfrac{U_L}{I_a}',
  source:
    'ITC-BT-24. En el esquema TT, la resistencia de tierra de las masas por la corriente que asegura la desconexión no puede pasar de la tensión de contacto límite: 50 V en general y 24 V en locales especiales.',
  variables: vars([
    { id: 'Ra', symbol: 'RA', name: 'Resistencia máxima', unit: 'Ω' },
    { id: 'UL', symbol: 'UL', name: 'Tensión límite', unit: 'V' },
    { id: 'Ia', symbol: 'Ia', name: 'Corriente de disparo', unit: 'A' },
  ]),
  sample: { Ra: 50 / 0.03, UL: 50, Ia: 0.03 },
  compute: (unknown, known) => {
    if (unknown === 'Ra') {
      const row = readKnown(known, ['UL', 'Ia'])
      return row && row.Ia !== 0 ? (row.UL ?? 0) / (row.Ia ?? 1) : null
    }
    if (unknown === 'UL') {
      const row = readKnown(known, ['Ra', 'Ia'])
      return row ? (row.Ra ?? 0) * (row.Ia ?? 0) : null
    }
    if (unknown === 'Ia') {
      const row = readKnown(known, ['Ra', 'UL'])
      return row && row.Ra !== 0 ? (row.UL ?? 0) / (row.Ra ?? 1) : null
    }
    return null
  },
})

const icc = finish({
  id: 'icc-min',
  title: 'Cortocircuito mínimo aproximado',
  block: 'cortocircuito',
  tex: 'I_{cc} = \\dfrac{0{,}8 \\, U \\, \\gamma \\, S}{1{,}5 \\, 2 \\, L}',
  source:
    'Guía-BT, anexo 3, método simplificado de la intensidad de cortocircuito mínima en el extremo de una línea monofásica. γ es la conductividad.',
  variables: vars([
    { id: 'I', symbol: 'Icc', name: 'Corriente de cortocircuito', unit: 'A' },
    { id: 'U', symbol: 'U', name: 'Tensión', unit: 'V' },
    { id: 'gamma', symbol: 'γ', name: 'Conductividad', unit: 'm/(Ω·mm²)' },
    { id: 'S', symbol: 'S', name: 'Sección', unit: 'mm²' },
    { id: 'L', symbol: 'L', name: 'Longitud de ida', unit: 'm' },
  ]),
  sample: { I: (0.8 * 230 * 56 * 6) / (1.5 * 2 * 20), U: 230, gamma: 56, S: 6, L: 20 },
  compute: (unknown, known) => {
    if (unknown === 'I') {
      const row = readKnown(known, ['U', 'gamma', 'S', 'L'])
      return row && row.L !== 0
        ? (0.8 * (row.U ?? 0) * (row.gamma ?? 0) * (row.S ?? 0)) / (1.5 * 2 * (row.L ?? 1))
        : null
    }
    if (unknown === 'S') {
      const row = readKnown(known, ['I', 'U', 'gamma', 'L'])
      const den = 0.8 * (row?.U ?? 0) * (row?.gamma ?? 0)
      return row && den !== 0 ? ((row.I ?? 0) * 1.5 * 2 * (row.L ?? 0)) / den : null
    }
    if (unknown === 'L') {
      const row = readKnown(known, ['I', 'U', 'gamma', 'S'])
      return row && row.I !== 0
        ? (0.8 * (row.U ?? 0) * (row.gamma ?? 0) * (row.S ?? 0)) / (1.5 * 2 * (row.I ?? 1))
        : null
    }
    if (unknown === 'U') {
      const row = readKnown(known, ['I', 'gamma', 'S', 'L'])
      const den = 0.8 * (row?.gamma ?? 0) * (row?.S ?? 0)
      return row && den !== 0 ? ((row.I ?? 0) * 1.5 * 2 * (row.L ?? 0)) / den : null
    }
    if (unknown === 'gamma') {
      const row = readKnown(known, ['I', 'U', 'S', 'L'])
      const den = 0.8 * (row?.U ?? 0) * (row?.S ?? 0)
      return row && den !== 0 ? ((row.I ?? 0) * 1.5 * 2 * (row.L ?? 0)) / den : null
    }
    return null
  },
})

const db = finish({
  id: 'decibelios',
  title: 'Ganancia en decibelios',
  block: 'telecom',
  tex: 'G = 10 \\, \\log_{10} \\dfrac{P_2}{P_1}',
  source: 'Relación de potencias en decibelios. Docencia de telecomunicaciones.',
  variables: vars([
    { id: 'G', symbol: 'G', name: 'Ganancia', unit: 'dB' },
    { id: 'P2', symbol: 'P2', name: 'Potencia de salida', unit: 'W' },
    { id: 'P1', symbol: 'P1', name: 'Potencia de entrada', unit: 'W' },
  ]),
  sample: { G: 10 * Math.log10(10), P2: 10, P1: 1 },
  compute: (unknown, known) => {
    if (unknown === 'G') {
      const row = readKnown(known, ['P2', 'P1'])
      return row && (row.P1 ?? 0) > 0 && (row.P2 ?? 0) > 0
        ? 10 * Math.log10((row.P2 ?? 1) / (row.P1 ?? 1))
        : null
    }
    if (unknown === 'P2') {
      const row = readKnown(known, ['G', 'P1'])
      return row ? (row.P1 ?? 0) * 10 ** ((row.G ?? 0) / 10) : null
    }
    if (unknown === 'P1') {
      const row = readKnown(known, ['G', 'P2'])
      const factor = 10 ** ((row?.G ?? 0) / 10)
      return row && factor !== 0 ? (row.P2 ?? 0) / factor : null
    }
    return null
  },
})

const pv = finish({
  id: 'fotovoltaica',
  title: 'Potencia de un campo fotovoltaico',
  block: 'fotovoltaica',
  tex: 'P = N \\, P_{mod}',
  source:
    'Suma de la potencia pico de los módulos. El diseño real aplica después pérdidas y orientación.',
  variables: vars([
    { id: 'P', symbol: 'P', name: 'Potencia pico del campo', unit: 'W' },
    { id: 'N', symbol: 'N', name: 'Número de módulos', unit: '' },
    { id: 'Pm', symbol: 'Pmod', name: 'Potencia de un módulo', unit: 'W' },
  ]),
  sample: { P: 8000, N: 20, Pm: 400 },
  compute: (unknown, known) => {
    if (unknown === 'P') {
      const row = readKnown(known, ['N', 'Pm'])
      return row ? (row.N ?? 0) * (row.Pm ?? 0) : null
    }
    if (unknown === 'N') {
      const row = readKnown(known, ['P', 'Pm'])
      return row && row.Pm !== 0 ? (row.P ?? 0) / (row.Pm ?? 1) : null
    }
    if (unknown === 'Pm') {
      const row = readKnown(known, ['P', 'N'])
      return row && row.N !== 0 ? (row.P ?? 0) / (row.N ?? 1) : null
    }
    return null
  },
})

export const FORMULAS: Formula[] = [
  ohm,
  powerVi,
  series,
  parallel,
  xl,
  xc,
  impedance,
  active,
  apparent,
  three,
  reactive,
  capacitor,
  drop,
  ratio,
  sync,
  slip,
  motorI,
  divider,
  tau,
  lumens,
  rod,
  plate,
  buried,
  tt,
  icc,
  db,
  pv,
]

export function formulaById(id: string): Formula | undefined {
  return FORMULAS.find((item) => item.id === id)
}
