import { History, Menu, Pencil, UserPlus, UserRound, WalletCards } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useShell } from '@/contexts/shell-context'
import { useMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { IconButton, IconButtonGroup } from './icon-button'
import { UserCombobox } from './user-combobox'
import { UserMenu } from './user-menu'

/** C03: barra superior fixa de 70px. Desktop completo; celular compacto com hambúrguer e seletor em ícone. */
export function AppHeader() {
  const mobile = useMobile()
  const { setGavetaAberta } = useShell()
  const botao = mobile ? 'h-8.5 w-8.5' : undefined
  const botaoCreditos = mobile ? 'h-8.5 w-9.5' : 'w-9.5'

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-(--z-header) flex h-header items-center justify-between border-b bg-background shadow-subtle',
        mobile ? 'left-0 px-1.5' : 'left-sidebar pr-5 pl-4',
      )}
    >
      <div className={cn('flex items-center', mobile && 'gap-1.5')}>
        {mobile && (
          <Button
            type="button"
            variant="ghost"
            aria-label="Abrir menu"
            onClick={() => setGavetaAberta(true)}
            className="h-8.5 w-8 p-0"
          >
            <Menu className="size-5" />
          </Button>
        )}
        {!mobile && <UserRound className="mr-2.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />}
        {!mobile && <UserCombobox className="mr-11.5" />}
        <IconButtonGroup role="toolbar" className={mobile ? 'h-10' : undefined}>
          {mobile && <UserCombobox compacto className={botao} />}
          <IconButton rotulo="Cadastrar usuário" icone={UserPlus} className={botao} />
          <IconButton rotulo="Editar usuário" icone={Pencil} className={botao} />
          <IconButton rotulo="Créditos" icone={WalletCards} className={botaoCreditos} />
        </IconButtonGroup>
      </div>
      <div className={cn('flex items-center', !mobile && 'gap-3')}>
        {!mobile && (
          <IconButtonGroup role="toolbar">
            <IconButton rotulo="Histórico de abas" icone={History} disabled />
          </IconButtonGroup>
        )}
        <UserMenu compacto={mobile} />
      </div>
    </header>
  )
}
