import { QUIZZES, type QuizTopic } from '../content/quizzes.ts'

export function Quiz({ topic }: { topic: QuizTopic }) {
  const quiz = QUIZZES[topic]
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="font-display text-2xl">{quiz.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Ábrelas de una en una. No puntúan: sirven para ver si la idea se ha quedado.
      </p>
      <div className="mt-4 flex flex-col gap-2">
        {quiz.items.map((item) => (
          <details key={item.question} className="rounded-2xl bg-surface-2 px-4 py-2">
            <summary className="flex min-h-12 items-center font-medium">{item.question}</summary>
            <p className="pb-3 text-base leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
