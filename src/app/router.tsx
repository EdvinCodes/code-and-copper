import { createBrowserRouter, Navigate, useLocation, useParams } from 'react-router'
import { GatePage } from '../features/gate/GatePage.tsx'
import { SettingsPage } from '../features/settings/SettingsPage.tsx'
import { MissingSoon } from '../features/shared/SoonPage.tsx'
import { AppShell } from './AppShell.tsx'
import { RootErrorBoundary } from './RootErrorBoundary.tsx'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

function Go({ to }: { to: string }) {
  const { search } = useLocation()
  return <Navigate to={`${to}${search}`} replace />
}

function GoCase() {
  const { caso } = useParams()
  const { search } = useLocation()
  return <Navigate to={`/obra/averias/${caso ?? ''}${search}`} replace />
}

export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: AppShell,
      ErrorBoundary: RootErrorBoundary,
      children: [
        { index: true, Component: GatePage },
        {
          path: 'aula',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.AulaHome,
            })),
        },
        {
          path: 'aula/modulo/:code',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.ModulePage,
            })),
        },
        {
          path: 'aula/tema/:id',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.TopicPage,
            })),
        },
        {
          path: 'aula/formulario',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.FormulaIndexPage,
            })),
        },
        {
          path: 'aula/glosario',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.GlossaryPage,
            })),
        },
        {
          path: 'aula/repaso',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.ReviewPage,
            })),
        },
        {
          path: 'aula/examen',
          lazy: () =>
            import('../features/aula/AulaPages.tsx').then((module) => ({
              Component: module.ExamPage,
            })),
        },
        {
          path: 'aula/laboratorio',
          lazy: () =>
            import('../features/labs/LabsPage.tsx').then((module) => ({
              Component: module.LabsPage,
            })),
        },
        {
          path: 'aula/laboratorio/:id',
          lazy: () =>
            import('../features/labs/LabsPage.tsx').then((module) => ({
              Component: module.LabsPage,
            })),
        },
        {
          path: 'obra',
          lazy: () =>
            import('../features/obra/ObraHome.tsx').then((module) => ({
              Component: module.ObraHome,
            })),
        },
        {
          path: 'obra/seccion',
          lazy: () =>
            import('../features/calculators/cable/CablePage.tsx').then((module) => ({
              Component: module.CablePage,
            })),
        },
        {
          path: 'obra/ohm',
          lazy: () =>
            import('../features/calculators/ohm/OhmPage.tsx').then((module) => ({
              Component: module.OhmPage,
            })),
        },
        {
          path: 'obra/formula/:id',
          lazy: () =>
            import('../features/obra/FormulaPage.tsx').then((module) => ({
              Component: module.FormulaPage,
            })),
        },
        {
          path: 'obra/prevision',
          lazy: () =>
            import('../features/obra/PrevisionPage.tsx').then((module) => ({
              Component: module.PrevisionPage,
            })),
        },
        {
          path: 'obra/consultar',
          lazy: () =>
            import('../features/cheatsheets/CheatsPage.tsx').then((module) => ({
              Component: module.CheatsPage,
            })),
        },
        {
          path: 'obra/cuadro',
          lazy: () =>
            import('../features/panel/PanelPage.tsx').then((module) => ({
              Component: module.PanelPage,
            })),
        },
        {
          path: 'obra/imprimir',
          lazy: () =>
            import('../features/obra/PrintPage.tsx').then((module) => ({
              Component: module.PrintPage,
            })),
        },
        {
          path: 'obra/averias',
          lazy: () =>
            import('../features/diagnostics/DiagnosticPage.tsx').then((module) => ({
              Component: module.DiagnosticPage,
            })),
        },
        {
          path: 'obra/averias/:caso',
          lazy: () =>
            import('../features/diagnostics/DiagnosticPage.tsx').then((module) => ({
              Component: module.DiagnosticPage,
            })),
        },
        {
          path: 'obra/clima',
          lazy: () =>
            import('../features/calculators/clima/ClimaPage.tsx').then((module) => ({
              Component: module.ClimaPage,
            })),
        },
        {
          path: 'obra/normativa',
          lazy: () =>
            import('../features/obra/NormativaPage.tsx').then((module) => ({
              Component: module.NormativaPage,
            })),
        },
        {
          path: 'obra/material',
          lazy: () =>
            import('../features/arsenal/ArsenalPage.tsx').then((module) => ({
              Component: module.ArsenalPage,
            })),
        },
        { path: 'calc/seccion', Component: () => <Go to="/obra/seccion" /> },
        { path: 'calc/ohm', Component: () => <Go to="/obra/ohm" /> },
        { path: 'calc/clima', Component: () => <Go to="/obra/clima" /> },
        { path: 'chuletas', Component: () => <Go to="/obra/consultar" /> },
        { path: 'cuadro', Component: () => <Go to="/obra/cuadro" /> },
        { path: 'diagnostico', Component: () => <Go to="/obra/averias" /> },
        { path: 'diagnostico/:caso', Component: GoCase },
        { path: 'arsenal', Component: () => <Go to="/obra/material" /> },
        { path: 'ajustes', Component: SettingsPage },
        { path: '*', Component: MissingSoon },
      ],
    },
  ],
  { basename },
)
