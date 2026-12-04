import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useShell } from '@/contexts/shell-context'
import { useMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'

/** C09: rodapé fixo de 40px. Desktop: gatilho da paleta e unidade com "Alterar"; celular: só a unidade. */
export function FooterStatusBar() {
  const mobile = useMobile()
  const { setPaletaAberta, pontoDeVenda } = useShell()

  return (
    <footer
      className={cn(
        'fixed right-0 bottom-0 z-(--z-footer) flex h-footer items-center justify-between border-t bg-background px-4 text-sm shadow-subtle-up',
        mobile ? 'left-0' : 'left-sidebar',
      )}
    >
      {!mobile && (
        <div
          role="presentation"
          onClick={() => setPaletaAberta(true)}
          className="flex cursor-pointer items-center gap-2 text-muted-foreground transition-[color] duration-300 ease-in-out hover:text-foreground"
        >
          <Search className="size-4" />
          <span>
            Buscar abas e módulos{' '}
            <kbd className="rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">Ctrl+K</kbd>
          </span>
        </div>
      )}
      <div className={cn('flex items-center gap-2', mobile && 'w-full justify-between')}>
        <span className="truncate text-muted-foreground">
          {!mobile && 'Conectado em '}
          <strong className="font-semibold text-foreground">{pontoDeVenda.unidade}</strong> - {pontoDeVenda.modalidade}
        </span>
        <Button
          type="button"
          variant="secondary"
          className={cn('rounded-full text-xs', mobile ? 'size-[19px] p-0' : 'h-[22px] w-[70px]')}
          aria-label="Alterar unidade"
        >
          {mobile ? '' : 'Alterar'}
        </Button>
      </div>
    </footer>
  )
}
