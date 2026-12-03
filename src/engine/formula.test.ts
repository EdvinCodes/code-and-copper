import { describe, expect, it } from 'vitest'
import { FORMULAS } from './formulas/catalog.ts'

describe('fórmulas', () => {
  it('despeja cada variable y vuelve al ejemplo', () => {
    for (const formula of FORMULAS) {
      for (const variable of formula.variables) {
        const known = { ...formula.sample }
        delete known[variable.id]
        const solved = formula.solve(variable.id, known)
        const expected = formula.sample[variable.id]
        if (solved === null || expected === undefined) {
          throw new Error(`${formula.id} no despeja ${variable.id}`)
        }
        expect(solved.value).toBeCloseTo(expected, 4)
        expect(solved.steps.length).toBeGreaterThan(0)
      }
    }
  })

  it('no repite identificadores', () => {
    const ids = FORMULAS.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
