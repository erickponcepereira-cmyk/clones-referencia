import { Outlet, useLocation } from 'react-router-dom'
import { ShellProvider, useShell } from '@/contexts/shell-context'
import { useMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { AppHeader } from './app-header'
import { AppSidebar } from './app-sidebar'
import { AtalhoFlutuante } from './atalho-flutuante'
import { CommandPalette } from './command-palette'
import { DesktopNoticeDialog } from './desktop-notice-dialog'
import { FooterStatusBar } from './footer-status-bar'
import { ModuleTabs } from './module-tabs'
import { Toaster } from './toaster'

/** Só estas rotas abrem como aba de módulo; as demais são tela cheia, fora da faixa de abas. */
const ROTAS_EM_ABA = ['/']

function Casca() {
  const mobile = useMobile()
  const { abaAtivaId } = useShell()
  const { pathname } = useLocation()
  const emAba = ROTAS_EM_ABA.includes(pathname)

  return (
    <div className="min-h-dvh bg-secondary">
      <AppSidebar />
      <AppHeader />
      <div className={cn('pt-header pb-footer', mobile ? 'pl-0' : 'pl-sidebar')}>
        {emAba ? (
          <div className="mx-auto max-w-(--page-max-w) px-4 pb-4">
            <div className="pt-4">
              <ModuleTabs />
              <section role="tabpanel" data-aba={abaAtivaId ?? undefined} className="rounded-3xl rounded-tl-none bg-card p-4 data-[aba=dashboard]:p-8 shadow-soft">
                <div role="tabpanel">
                  <Outlet />
                </div>
              </section>
            </div>
          </div>
        ) : (
          <div className={cn('pb-4', mobile ? 'px-8 pt-2' : 'px-6 pt-6')}>
            <Outlet />
          </div>
        )}
      </div>
      <FooterStatusBar />
      <AtalhoFlutuante />
      <CommandPalette />
      <Toaster />
      <DesktopNoticeDialog />
    </div>
  )
}

/** C01: casca com rolagem normal da página; sidebar 80, header 70 e footer 40 fixos. */
export function AppShell() {
  return (
    <ShellProvider>
      <Casca />
    </ShellProvider>
  )
}
