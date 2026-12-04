import { Store } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** Atalho fixo centralizado na base (192x54): rótulo curto e botão de ícone 42x42. */
export function AtalhoFlutuante() {
  return (
    <div
      role="alert"
      className="fixed bottom-2.5 left-1/2 z-(--z-footer) flex h-13.5 w-48 -translate-x-1/2 items-center justify-between rounded-2xl bg-card py-1.5 pr-2 pl-4 text-sm shadow-soft ring-1 ring-foreground/10"
    >
      <span className="truncate">Unidade selecionada</span>
      <Button type="button" variant="ghost" aria-label="Trocar unidade" className="size-10.5 shrink-0 rounded-xl p-0">
        <Store className="size-5" />
      </Button>
    </div>
  )
}
