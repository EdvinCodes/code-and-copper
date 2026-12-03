export type QuizQuestion = {
  id: string
  question: string
  options: [string, string, string, string]
  correct: 0 | 1 | 2 | 3
  why: string
}

export type WorkedExample = {
  prompt: string
  steps: string[]
  result: string
  check?: {
    formulaId: string
    known: Record<string, number>
    unknown: string
    expected: number
  }
}

export type Topic = {
  id: string
  title: string
  idea: string
  definitions: { term: string; text: string }[]
  formulaIds: string[]
  example: WorkedExample
  mistakes: string[]
  quiz: QuizQuestion[]
}

export type Course = 1 | 2

export type ModuleKind = 'tecnico' | 'transversal' | 'proyecto' | 'optativo'

export type ModuleInfo = {
  code: string
  title: string
  course: Course
  hours: number
  kind: ModuleKind
  summary: string
  topicIds: string[]
}

type QuizSeed = {
  question: string
  options: [string, string, string, string]
  correct: 0 | 1 | 2 | 3
  why: string
}

export function topic(input: Omit<Topic, 'quiz'> & { quiz: QuizSeed[] }): Topic {
  return {
    ...input,
    quiz: input.quiz.map((item, index) => ({ ...item, id: `${input.id}-${index + 1}` })),
  }
}

const GENERIC_WRONG = [
  'Eso corresponde a otro tema del ciclo',
  'Es lo contrario de la práctica segura',
  'Confunde la unidad o el aparato',
] as [string, string, string]

const PROMPTS = [
  'En este tema, ¿qué afirmación es correcta?',
  '¿Cuál de estas definiciones encaja?',
  '¿Qué error conviene evitar?',
  '¿Qué orden de trabajo es el adecuado?',
  '¿Qué documento o aparato corresponde?',
  '¿Qué no debes dar por bueno?',
]

export function pack(input: {
  id: string
  title: string
  idea: string
  definitions: { term: string; text: string }[]
  formulaIds?: string[]
  example: Topic['example']
  mistakes: string[]
  facts: [string, string, string, string, string, string]
  whys: [string, string, string, string, string, string]
}): Topic {
  return topic({
    id: input.id,
    title: input.title,
    idea: input.idea,
    definitions: input.definitions,
    formulaIds: input.formulaIds ?? [],
    example: input.example,
    mistakes: input.mistakes,
    quiz: input.facts.map((fact, index) =>
      ask(
        `${PROMPTS[index] ?? '¿Qué afirmación es correcta?'} ${input.title}.`,
        fact,
        GENERIC_WRONG,
        input.whys[index] ?? fact,
        index + input.id.length,
      ),
    ),
  })
}

export function ask(
  question: string,
  correct: string,
  wrongs: [string, string, string],
  why: string,
  salt: number,
): QuizSeed {
  const options = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const shift = salt % 4
  const rotated = [0, 1, 2, 3].map((index) => options[(index + shift) % 4]) as [
    string,
    string,
    string,
    string,
  ]
  const found = rotated.indexOf(correct)
  const correctIndex = (found === 0 || found === 1 || found === 2 || found === 3 ? found : 0) as
    | 0
    | 1
    | 2
    | 3
  return { question, options: rotated, correct: correctIndex, why }
}
