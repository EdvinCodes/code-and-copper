import type { QuizQuestion } from '../model.ts'

type Seed = Omit<QuizQuestion, 'id'>

export function six(rows: Seed[]): Seed[] {
  if (rows.length < 6) throw new Error('Cada tema necesita al menos 6 preguntas')
  return rows
}
