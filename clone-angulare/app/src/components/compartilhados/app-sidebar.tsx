import { Fragment, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Lock, Sparkles } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'
import { itensMenu, type ItemMenu } from '@/dados'
import { useShell } from '@/contexts/shell-context'
import { useMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { iconesModulo } from './icones-modulo'

/** Item do menu: o próprio listitem é o alvo de clique (sem link ou botão aninhado), como no original. */
function SidebarItem({ item, comRotulo }: { item: ItemMenu; comRotulo: boolean }) {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const { abrirAba } = useShell()
  const tabAtiva = new URLSearchParams(search).get('tab-active')
  const ativo = item.rota !== null && pathname === '/' && tabAtiva === item.tab
  const Icone = iconesModulo[item.icone]
  const inativo = item.bloqueado || !item.rota

  const abrir = () => {
    if (inativo || !item.rota) return
    if (item.tab) abrirAba({ id: item.tab, rotulo: item.rotulo, rota: item.rota, icone: item.icone })
    else navigate(item.rota)
  }
  const aoTeclar = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      abrir()
    }
  }

  const elemento = (
    <div
      role="listitem"
      tabIndex={inativo ? -1 : 0}
      aria-label={inativo ? `${item.rotulo} (bloqueado)` : item.rotulo}
      aria-disabled={inativo || undefined}
      aria-current={ativo ? 'page' : undefined}
      onClick={abrir}
      onKeyDown={aoTeclar}
      className={cn(
        'relative flex h-14 w-[calc(100%-1px)] items-center text-sidebar-foreground outline-none transition-[background-color,color] duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-sidebar-ring',
        comRotulo ? 'gap-3 px-4' : 'justify-center',
        inativo ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-sidebar-accent',
        ativo && 'bg-sidebar-accent font-medium',
      )}
    >
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl">
        <Icone className="size-5" aria-hidden="true" />
        {item.bloqueado && !comRotulo && <Lock className="absolute -right-0.5 -bottom-0.5 size-3 opacity-70" aria-hidden="true" />}
      </span>
      {comRotulo && (
        <>
          <span className="flex-1 truncate text-left text-sm">{item.rotulo}</span>
          {item.bloqueado && <Lock className="size-4 opacity-70" aria-hidden="true" />}
        </>
      )}
    </div>
  )

  if (comRotulo) return elemento
  return (
    <Tooltip>
      <TooltipTrigger asChild>{elemento}</TooltipTrigger>
      <TooltipContent side="right">{item.bloqueado ? `${item.rotulo} (sem acesso)` : item.rotulo}</TooltipContent>
    </Tooltip>
  )
}

/** C02: rail de 80px no desktop; gaveta de 200px sobreposta no celular, com rótulos e cadeado. */
export function AppSidebar() {
  const mobile = useMobile()
  const { gavetaAberta, setGavetaAberta } = useShell()

  const lista = itensMenu.map((item, i) => (
    <Fragment key={item.id}>
      {item.grupoSecundario && !itensMenu[i - 1]?.grupoSecundario && (
        <Separator decorative={false} className={cn('my-4 bg-sidebar-border', mobile ? 'mx-4 data-horizontal:w-41.75' : 'mx-4 data-horizontal:w-11.75')} />
      )}
      <SidebarItem item={item} comRotulo={mobile} />
    </Fragment>
  ))

  const logo = (
    <div className="flex h-14.5 items-start px-2 pt-2">
      <div
        role="img"
        aria-label="Marca"
        className="flex h-[34px] w-9 items-center justify-center rounded-lg bg-sidebar-foreground text-sidebar"
      >
        <Sparkles className="size-5" aria-hidden="true" />
      </div>
    </div>
  )

  if (mobile) {
    return (
      <>
        {gavetaAberta && (
          <div
            className="fixed inset-0 z-(--z-drawer) bg-black/50"
            onClick={() => setGavetaAberta(false)}
            aria-hidden="true"
          />
        )}
        <aside
          className={cn(
            'fixed top-0 bottom-0 left-0 z-(--z-drawer) w-(--sidebar-w-mobile) bg-sidebar pt-2 text-sidebar-foreground transition-transform duration-300 ease-in-out',
            gavetaAberta ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          {lista}
        </aside>
      </>
    )
  }

  return (
    <aside className="fixed top-0 bottom-0 left-0 z-(--z-sidebar) w-sidebar bg-sidebar text-sidebar-foreground">
      {logo}
      {lista}
    </aside>
  )
}
