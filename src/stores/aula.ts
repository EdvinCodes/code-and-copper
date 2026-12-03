import { z } from 'zod'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Box, nextBox } from '../engine/review.ts'

const answerSchema = z.object({
  correct: z.boolean(),
  at: z.number(),
  box: z.union([z.literal(1), z.literal(2), z.literal(3)]),
})

export const aulaPersistedSchema = z.object({
  read: z.record(z.string(), z.boolean()),
  answers: z.record(z.string(), answerSchema),
  favorites: z.array(z.string()),
  lastTopic: z.string(),
})

export type AulaPersisted = z.infer<typeof aulaPersistedSchema>

type AulaState = AulaPersisted & {
  markRead: (id: string) => void
  answer: (questionId: string, correct: boolean) => void
  toggleFavorite: (id: string) => void
  setLast: (id: string) => void
  replace: (data: AulaPersisted) => void
}

export const useAula = create<AulaState>()(
  persist(
    (set) => ({
      read: {},
      answers: {},
      favorites: [],
      lastTopic: '',
      markRead: (id) => set((state) => ({ read: { ...state.read, [id]: true }, lastTopic: id })),
      answer: (questionId, correct) =>
        set((state) => {
          const previous = state.answers[questionId]
          const box = nextBox(previous?.box ?? 1, correct)
          return {
            answers: {
              ...state.answers,
              [questionId]: { correct, at: Date.now(), box: box as Box },
            },
          }
        }),
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((item) => item !== id)
            : [...state.favorites, id],
        })),
      setLast: (id) => set({ lastTopic: id }),
      replace: (data) => set(data),
    }),
    {
      name: 'cc-aula',
      version: 1,
      partialize: (state) => ({
        read: state.read,
        answers: state.answers,
        favorites: state.favorites,
        lastTopic: state.lastTopic,
      }),
      merge: (persisted, current) => {
        const parsed = aulaPersistedSchema.safeParse(persisted)
        if (!parsed.success) return current
        return { ...current, ...parsed.data }
      },
    },
  ),
)
