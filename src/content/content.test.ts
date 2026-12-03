import { describe, expect, it } from 'vitest'
import { formulaById } from '../engine/formulas/catalog.ts'
import { TOPICS, topicById } from './aula/index.ts'
import { MODULES, OFFICIAL_RA } from './curriculum.ts'
import { glossaryEntries } from './find.ts'

describe('currículo y temas', () => {
  it('tiene los 16 módulos y mil horas por curso', () => {
    expect(MODULES).toHaveLength(16)
    for (const course of [1, 2] as const) {
      const hours = MODULES.filter((item) => item.course === course).reduce(
        (sum, item) => sum + item.hours,
        0,
      )
      expect(hours).toBe(1000)
    }
  })

  it('cada resultado de aprendizaje tiene su tema', () => {
    for (const module of MODULES) {
      for (const id of module.topicIds) expect(topicById(id), id).toBeDefined()
      const official = OFFICIAL_RA[module.code]
      if (!official) continue
      expect(module.topicIds).toHaveLength(official.length)
      module.topicIds.forEach((id, index) => {
        const ra = official[index] ?? ''
        if (/prevención/i.test(ra)) {
          expect(id).toBe('seguridad')
          return
        }
        expect(topicById(id)?.title).toBe(ra)
      })
    }
  })

  it('las preguntas, las fórmulas y los ejemplos cuadran', () => {
    const ids = TOPICS.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
    const questionIds = new Set<string>()
    for (const item of TOPICS) {
      expect(item.quiz.length).toBeGreaterThanOrEqual(6)
      expect(item.quiz.length).toBeLessThanOrEqual(10)
      for (const question of item.quiz) {
        expect(questionIds.has(question.id)).toBe(false)
        questionIds.add(question.id)
        expect(question.options).toHaveLength(4)
        expect([0, 1, 2, 3]).toContain(question.correct)
        expect(question.why.trim().length).toBeGreaterThan(0)
        const answer = question.options[question.correct]
        expect(answer?.trim().length).toBeGreaterThan(0)
      }
      for (const formulaId of item.formulaIds)
        expect(formulaById(formulaId), formulaId).toBeDefined()
      expect(item.example.prompt.startsWith('Aplica la idea')).toBe(false)
      expect(item.example.steps.length).toBeGreaterThanOrEqual(2)
      const check = item.example.check
      if (!check) continue
      const solved = formulaById(check.formulaId)?.solve(check.unknown, check.known)
      expect(solved?.value).toBeCloseTo(check.expected, 3)
    }
  })

  it('el glosario reúne los términos', () => {
    const entries = glossaryEntries()
    const keys = entries.map((item) => item.term.toLocaleLowerCase('es'))
    expect(new Set(keys).size).toBe(keys.length)
    expect(entries.length).toBeGreaterThanOrEqual(250)
  })
})
