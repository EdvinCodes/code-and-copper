export type Box = 1 | 2 | 3

const DAY = 24 * 60 * 60 * 1000

export function nextBox(box: Box, correct: boolean): Box {
  if (!correct) return 1
  if (box === 1) return 2
  return 3
}

export function isDue(box: Box, at: number, now: number): boolean {
  if (box === 1) return true
  if (box === 2) return now - at >= DAY
  return now - at >= 7 * DAY
}
