import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  icone: LucideIcon
  valor: number
  sufixo?: string
  rotulo: string
  descricao: string
  tom: string
  selecionado: boolean
  onClick: () => void
}

/** Cartão-filtro com ícone tingido, número, rótulo e descrição. */
export function CartaoDebito({ icone: Icone, valor, sufixo, rotulo, descricao, tom, selecionado, onClick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={onClick}
      className={cn(
        'flex min-h-38.75 flex-col items-start gap-2 rounded-2xl border bg-card p-4 text-left transition-colors hover:bg-accent/50',
        selecionado && 'border-primary bg-primary/5 ring-1 ring-primary',
      )}
    >
      <span className={cn('flex size-10 items-center justify-center rounded-xl', tom)}>
        <Icone className="size-5" />
      </span>
      <span className="flex items-baseline gap-2">
        <span className="text-[22px] leading-none font-bold">{valor}</span>
        {sufixo && <span className="text-xs text-muted-foreground">{sufixo}</span>}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-xs font-medium">{rotulo}</span>
        <span className="text-[11px] text-muted-foreground">{descricao}</span>
      </span>
    </button>
  )
}
