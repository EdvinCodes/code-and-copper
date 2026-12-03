import { describe, expect, it } from 'vitest'
import { applyPreset, defaultCableForm, formFromParams, paramsFromForm } from './cableQuery.ts'

describe('consulta de la calculadora de cable', () => {
  it('recupera los valores por defecto y conserva un enlace', () => {
    expect(formFromParams(new URLSearchParams()).power).toBe(defaultCableForm.power)
    const form = { ...defaultCableForm, length: '35', solar: true, preset: 'C2' as const }
    const again = formFromParams(paramsFromForm(form))
    expect(again.length).toBe('35')
    expect(again.solar).toBe(true)
    expect(again.preset).toBe('C2')
  })

  it('al elegir C1 usa la corriente del automático y no la potencia que había', () => {
    const next = applyPreset({ ...defaultCableForm, power: '3680', entry: 'power' }, 'C1')
    expect(next.entry).toBe('current')
    expect(next.current).toBe('10')
    expect(next.system).toBe('mono')
    const fromLink = formFromParams(
      new URLSearchParams('preset=C1&entry=power&power=3680&section=1,5'),
    )
    expect(fromLink.current).toBe('10')
    expect(fromLink.section).toBe('1,5')
  })
})
