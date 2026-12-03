import {
  BookOpen,
  Calculator,
  Eye,
  FlaskConical,
  LayoutGrid,
  type LucideIcon,
  Scale,
  Search,
  Settings,
  Stethoscope,
  SunMedium,
  Wrench,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { searchAll } from '../content/find.ts'
import { APP_NAME } from '../data/meta.ts'
import { applyTheme, useSettings } from '../stores/settings.ts'
import { PwaUpdateBanner } from './PwaUpdateBanner.tsx'

type Item = { to: string; label: string; icon: LucideIcon }

const aulaNav: Item[] = [
  { to: '/aula', label: 'Temario', icon: BookOpen },
  { to: '/aula/formulario', label: 'Fórmulas', icon: Calculator },
  { to: '/aula/glosario', label: 'Glosario', icon: Search },
  { to: '/aula/repaso', label: 'Repaso', icon: Scale },
  { to: '/aula/examen', label: 'Examen', icon: LayoutGrid },
  { to: '/aula/laboratorio', label: 'Lab', icon: FlaskConical },
]

const obraNav: Item[] = [
  { to: '/obra', label: 'Calcular', icon: Calculator },
  { to: '/obra/consultar', label: 'Tablas', icon: BookOpen },
  { to: '/obra/averias', label: 'Averías', icon: Stethoscope },
  { to: '/obra/clima', label: 'Clima', icon: SunMedium },
  { to: '/obra/normativa', label: 'Normas', icon: Scale },
  { to: '/obra/material', label: 'Material', icon: Wrench },
]

function zoneOf(path: string): 'aula' | 'obra' | 'none' {
  if (path.startsWith('/aula')) return 'aula'
  if (path.startsWith('/obra')) return 'obra'
  return 'none'
}

export function AppShell() {
  const theme = useSettings((state) => state.theme)
  const toggleTheme = useSettings((state) => state.toggleTheme)
  const wakeLock = useSettings((state) => state.wakeLock)
  const setWakeLock = useSettings((state) => state.setWakeLock)
  const wakeSupported = typeof navigator !== 'undefined' && 'wakeLock' in navigator
  const [wakeNote, setWakeNote] = useState('')
  const [query, setQuery] = useState('')
  const screenLock = useRef<WakeLockSentinel | null>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const zone = zoneOf(pathname)
  const nav = zone === 'aula' ? aulaNav : obraNav

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    if (wakeLock || !screenLock.current) return
    void screenLock.current.release()
    screenLock.current = null
  }, [wakeLock])

  useEffect(() => {
    if (!wakeLock || !('wakeLock' in navigator)) return
    let cancelled = false
    async function acquire() {
      if (cancelled || document.visibilityState !== 'visible') return
      try {
        screenLock.current = await navigator.wakeLock.request('screen')
      } catch {
        /* al volver a la pestaña el navegador puede pedir otro gesto */
      }
    }
    function onVisible() {
      if (document.visibilityState === 'visible') void acquire()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [wakeLock])

  async function toggleScreenLock() {
    if (!('wakeLock' in navigator)) return
    if (wakeLock) {
      setWakeLock(false)
      setWakeNote('')
      return
    }
    try {
      screenLock.current = await navigator.wakeLock.request('screen')
      setWakeLock(true)
      setWakeNote('La pantalla se queda encendida')
    } catch {
      setWakeLock(false)
      setWakeNote('Este navegador no deja mantener la pantalla encendida')
    }
  }

  const hits = query.trim().length > 1 ? searchAll(query) : []

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-copper-deep focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <header className="no-print sticky top-0 z-30 border-b border-line bg-bg/95 px-3 py-2 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2">
          <Link to="/" className="mono shrink-0 text-sm font-semibold">
            {APP_NAME}
          </Link>
          <div className="flex border border-line">
            <Link
              to="/aula"
              className={`inline-flex min-h-12 items-center px-3 text-sm font-semibold ${zone === 'aula' ? 'bg-copper-deep' : ''}`}
            >
              Aula
            </Link>
            <Link
              to="/obra"
              className={`inline-flex min-h-12 items-center px-3 text-sm font-semibold ${zone === 'obra' ? 'bg-copper-deep' : ''}`}
            >
              Obra
            </Link>
          </div>
          <form
            className="relative hidden min-w-0 flex-1 md:block"
            onSubmit={(event) => {
              event.preventDefault()
              const first = hits[0]
              if (first) navigate(first.href)
            }}
          >
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar fórmula, tema o herramienta"
              className="min-h-12 w-full border border-line px-3"
              aria-label="Buscar"
            />
            {hits.length > 0 ? (
              <ul className="absolute z-40 mt-1 max-h-80 w-full overflow-auto border border-line bg-surface">
                {hits.map((hit) => (
                  <li key={hit.href + hit.title}>
                    <Link
                      to={hit.href}
                      className="block min-h-12 px-3 py-2"
                      onClick={() => setQuery('')}
                    >
                      <span className="mono text-xs text-copper">{hit.zone}</span>
                      <span className="block">{hit.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </form>
          <div className="ml-auto flex items-center">
            {wakeSupported ? (
              <button
                type="button"
                className={`inline-flex min-h-12 min-w-12 items-center justify-center ${wakeLock ? 'bg-copper-deep' : ''}`}
                aria-pressed={wakeLock}
                title={wakeNote || 'Mantener la pantalla encendida'}
                aria-label={
                  wakeLock ? 'Permitir que la pantalla se apague' : 'Mantener la pantalla encendida'
                }
                onClick={() => void toggleScreenLock()}
              >
                <Eye aria-hidden="true" className="size-5" />
              </button>
            ) : null}
            <button
              type="button"
              className={`inline-flex min-h-12 min-w-12 items-center justify-center ${theme === 'sun' ? 'bg-copper-deep' : ''}`}
              aria-pressed={theme === 'sun'}
              aria-label={theme === 'sun' ? 'Activar modo oscuro' : 'Activar modo papel'}
              onClick={toggleTheme}
            >
              <SunMedium aria-hidden="true" className="size-5" />
            </button>
            <Link
              to="/ajustes"
              aria-label="Ajustes"
              className="inline-flex min-h-12 min-w-12 items-center justify-center"
            >
              <Settings aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>
        <form
          className="relative mx-auto mt-2 max-w-6xl md:hidden"
          onSubmit={(event) => {
            event.preventDefault()
            const first = hits[0]
            if (first) navigate(first.href)
          }}
        >
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar fórmula, tema o herramienta"
            className="min-h-12 w-full border border-line px-3"
            aria-label="Buscar"
          />
          {hits.length > 0 ? (
            <ul className="absolute z-40 mt-1 max-h-80 w-full overflow-auto border border-line bg-surface">
              {hits.map((hit) => (
                <li key={`${hit.zone}-${hit.href}`}>
                  <Link
                    to={hit.href}
                    className="block min-h-12 px-3 py-2"
                    onClick={() => setQuery('')}
                  >
                    <span className="mono text-xs text-copper">{hit.zone}</span>
                    <span className="block">{hit.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </form>
      </header>
      <div className="mx-auto flex max-w-6xl">
        {zone !== 'none' ? (
          <aside className="no-print sticky top-16 hidden h-[calc(100dvh-4rem)] w-52 shrink-0 border-r border-line md:block">
            <ul className="flex flex-col gap-1 p-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/aula' || item.to === '/obra'}
                    className={({ isActive }) =>
                      `flex min-h-12 items-center gap-2 px-3 text-sm font-semibold ${isActive ? 'bg-copper-deep' : 'text-muted'}`
                    }
                  >
                    <item.icon aria-hidden="true" className="size-5" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
        <main id="contenido" className="min-w-0 flex-1 px-4 py-5 pb-28 md:pb-10">
          <Outlet />
        </main>
      </div>
      {zone !== 'none' ? (
        <nav
          aria-label="Secciones"
          className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/aula' || item.to === '/obra'}
              className={({ isActive }) =>
                `flex min-h-12 flex-col items-center justify-center text-[10px] font-semibold ${isActive ? 'bg-copper-deep' : 'text-muted'}`
              }
            >
              <item.icon aria-hidden="true" className="size-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
      <PwaUpdateBanner />
    </div>
  )
}
