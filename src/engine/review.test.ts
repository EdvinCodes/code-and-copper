import { describe, expect, it } from 'vitest'
import { isDue, nextBox } from './review.ts'

describe('repaso', () => {
  it('baja a la caja 1 si fallas y sube si aciertas', () => {
    expect(nextBox(2, false)).toBe(1)
    expect(nextBox(1, true)).toBe(2)
    expect(nextBox(2, true)).toBe(3)
    expect(nextBox(3, true)).toBe(3)
  })

  it('la caja 1 está siempre pendiente y las otras esperan', () => {
    const now = 10 * 24 * 60 * 60 * 1000
    expect(isDue(1, now, now)).toBe(true)
    expect(isDue(2, now, now)).toBe(false)
    expect(isDue(2, 0, now)).toBe(true)
    expect(isDue(3, now - 6 * 24 * 60 * 60 * 1000, now)).toBe(false)
    expect(isDue(3, 0, now)).toBe(true)
  })
})
