import { useEffect, useRef, useState } from 'react'
import { Laptop, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useMobile } from '@/hooks/use-mobile'

/** C12: aviso de uso em computador; só no celular. O diálogo ocupa a tela toda e o cartão fica centralizado. */
export function DesktopNoticeDialog() {
  const mobile = useMobile()
  const [dispensado, setDispensado] = useState(false)
  const aberto = mobile && !dispensado
  const botaoRef = useRef<HTMLButtonElement>(null)

  // Dialog não modal: o resto da página segue na árvore de acessibilidade; a rolagem trava só enquanto o aviso está aberto.
  useEffect(() => {
    if (!aberto) return
    const corpo = document.body
    const y = window.scrollY
    const anterior = corpo.style.cssText
    corpo.style.cssText = `${anterior};position:fixed;inset:0;width:100%;overflow:hidden;top:${-y}px`
    return () => {
      corpo.style.cssText = anterior
      window.scrollTo(0, y)
    }
  }, [aberto])

  return (
    <Dialog modal={false} open={aberto} onOpenChange={(a) => !a && setDispensado(true)}>
      {aberto && <div aria-hidden="true" className="fixed inset-0 z-(--z-drawer) bg-black/10 backdrop-blur-xs" />}
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          botaoRef.current?.focus()
        }}
        onInteractOutside={(e) => e.preventDefault()}
        className="inset-0 z-(--z-drawer) flex h-dvh w-full max-w-none translate-x-0 translate-y-0 items-center justify-center rounded-none bg-transparent p-8 ring-0 sm:max-w-none"
      >
        <div className="relative flex w-full flex-col gap-0 rounded-3xl bg-popover p-4 text-popover-foreground shadow-soft">
          <DialogHeader className="min-h-21.75 flex-row items-start gap-3 pr-8">
            <Laptop className="size-6 shrink-0" />
            <DialogTitle asChild><div className="text-lg font-semibold">Este painel foi pensado para computador</div></DialogTitle>
          </DialogHeader>
          <DialogClose asChild>
            <Button type="button" variant="ghost" aria-label="Fechar aviso" className="absolute top-4 right-4 size-6 p-0">
              <X className="size-4" />
            </Button>
          </DialogClose>
          <div className="flex flex-col gap-3">
            <DialogDescription className="min-h-24">
              A experiência no celular é suportada, mas algumas telas ficam mais confortáveis em uma tela maior.
            </DialogDescription>
            <p className="min-h-42 text-sm">Tabelas e formulários longos podem exigir rolagem horizontal.</p>
            <p className="min-h-12 text-sm">Para o melhor resultado, acesse pelo computador.</p>
          </div>
          <DialogFooter className="flex-row justify-end pt-6">
            <Button ref={botaoRef} type="button" className="h-10 w-[182px]" onClick={() => setDispensado(true)}>
              Entendi, continuar
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
