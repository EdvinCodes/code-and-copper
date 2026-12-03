import { z } from 'zod'
import { useArsenal } from './arsenal.ts'
import { aulaPersistedSchema, useAula } from './aula.ts'
import { useHistory } from './history.ts'
import { useSettings } from './settings.ts'

const historyEntry = z.object({
  id: z.string(),
  at: z.number(),
  kind: z.enum(['cable', 'ohm', 'clima', 'formula']),
  title: z.string(),
  summary: z.string(),
  href: z.string(),
})

const body = {
  exportedAt: z.string(),
  settings: z.object({
    theme: z.enum(['dark', 'sun']),
    wakeLock: z.boolean(),
  }),
  history: z.array(historyEntry),
  arsenal: z.object({
    checked: z.record(z.string(), z.boolean()),
    notes: z.record(z.string(), z.string()),
  }),
}

const backupV1 = z.object({ version: z.literal(1), ...body })
const backupV2 = z.object({ version: z.literal(2), ...body, aula: aulaPersistedSchema })

export type BackupFile = z.infer<typeof backupV2>

function applyCore(data: z.infer<typeof backupV1> | z.infer<typeof backupV2>) {
  useSettings.getState().setTheme(data.settings.theme)
  useSettings.getState().setWakeLock(data.settings.wakeLock)
  useHistory.setState({ entries: data.history })
  useArsenal.getState().replace(data.arsenal.checked, data.arsenal.notes)
}

export function buildBackup(): BackupFile {
  const settings = useSettings.getState()
  const history = useHistory.getState()
  const arsenal = useArsenal.getState()
  const aula = useAula.getState()
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    settings: { theme: settings.theme, wakeLock: settings.wakeLock },
    history: history.entries,
    arsenal: { checked: arsenal.checked, notes: arsenal.notes },
    aula: {
      read: aula.read,
      answers: aula.answers,
      favorites: aula.favorites,
      lastTopic: aula.lastTopic,
    },
  }
}

export function applyBackup(raw: unknown): string | null {
  const next = backupV2.safeParse(raw)
  if (next.success) {
    applyCore(next.data)
    useAula.getState().replace(next.data.aula)
    return null
  }
  const previous = backupV1.safeParse(raw)
  if (previous.success) {
    applyCore(previous.data)
    return null
  }
  return 'El archivo no es una copia de Code & Copper.'
}
