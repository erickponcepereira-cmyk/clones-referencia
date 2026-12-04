import { useEffect, useRef, type KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { useShell } from '@/contexts/shell-context'
import { cn } from '@/lib/utils'

/** C06: faixa de abas das telas abertas. A largura de cada aba acompanha o rótulo; ativa 55 de altura, demais 48. Contador n/12. */
export function ModuleTabs() {
  const { abas, abaAtivaId, limite, fecharAba } = useShell()
  const navigate = useNavigate()
  const faixa = useRef<HTMLDivElement>(null)
  const podeFechar = abas.length > 1

  // Mantém a aba ativa à vista quando a faixa passa da largura (celular).
  useEffect(() => {
    const el = faixa.current
    const ativa = el?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
    if (!el || !ativa) return
    const fim = ativa.offsetLeft + ativa.offsetWidth
    if (fim > el.scrollLeft + el.clientWidth) el.scrollLeft = fim - el.clientWidth
    else if (ativa.offsetLeft < el.scrollLeft) el.scrollLeft = ativa.offsetLeft
  }, [abaAtivaId, abas.length])

  const aoTeclar = (e: KeyboardEvent, rota: string) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      navigate(rota)
    }
  }

  return (
    <div className="flex h-tabs items-end gap-3">
      <div
        ref={faixa}
        role="tablist"
        aria-label="Telas abertas"
        className="relative flex h-tabs min-w-0 flex-1 items-end gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {abas.map((aba) => {
          const ativa = aba.id === abaAtivaId
          return (
            <div
              key={aba.id}
              role="tab"
              aria-selected={ativa}
              tabIndex={ativa ? 0 : -1}
              onClick={() => navigate(aba.rota)}
              onKeyDown={(e) => aoTeclar(e, aba.rota)}
              className={cn(
                'flex shrink-0 cursor-pointer items-center gap-5 rounded-t-3xl pr-4 pl-10 text-sm font-medium whitespace-nowrap uppercase outline-none transition-[background-color,color] duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-ring/50',
                ativa ? 'h-full bg-card text-foreground' : 'h-12 text-muted-foreground hover:bg-card/60',
              )}
            >
              {aba.rotulo}
              <button
                type="button"
                aria-label={`Fechar aba ${aba.rotulo}`}
                disabled={!podeFechar}
                onClick={(e) => {
                  e.stopPropagation()
                  fecharAba(aba.id)
                }}
                className="flex size-[19px] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color] duration-300 ease-in-out hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
      <Badge variant="secondary" className="mb-5 shrink-0 text-xs" aria-label="Abas abertas">
        {abas.length}/{limite}
      </Badge>
    </div>
  )
}
