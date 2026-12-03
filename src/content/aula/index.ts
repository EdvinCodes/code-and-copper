import type { Topic } from '../model.ts'
import { topics0520 } from './part0520.ts'
import { restTopics } from './rest.ts'
import { sharedTopics } from './shared.ts'
import { topics0518 } from './year1.ts'

export const TOPICS: Topic[] = [...topics0520, ...topics0518, ...restTopics, ...sharedTopics]

const byId = new Map(TOPICS.map((item) => [item.id, item]))

export function topicById(id: string): Topic | undefined {
  return byId.get(id)
}

export function topicsByIds(ids: string[]): Topic[] {
  return ids.map((id) => byId.get(id)).filter((item): item is Topic => item !== undefined)
}

export function allQuiz() {
  return TOPICS.flatMap((item) => item.quiz.map((question) => ({ ...question, topicId: item.id })))
}
