import { Gift, Percent, RefreshCw, ShoppingCart, Ticket, type LucideIcon } from 'lucide-react'
import type { ContadorBeneficio } from '@/dados'
import { cn } from '@/lib/utils'

const icones: Record<ContadorBeneficio['icone'], LucideIcon> = {
  cupom: Ticket,
  catalogo: Percent,
  carrinho: ShoppingCart,
  renovacao: RefreshCw,
  indicacao: Gift,
}

interface StatCardProps {
  contador: ContadorBeneficio
  selecionado: boolean
  onSelecionar: () => void
}

/** Cartão de contador que age como seletor (radio) sincronizado com as abas. */
export function StatCard({ contador, selecionado, onSelecionar }: StatCardProps) {
  const Icone = icones[contador.icone]
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selecionado}
      onClick={onSelecionar}
      className={cn(
        'flex min-w-0 items-center gap-4 rounded-3xl border-2 bg-card p-4 text-left transition-colors duration-300 ease-in-out outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        selecionado ? 'border-primary bg-primary/5' : 'border-border hover:bg-accent',
      )}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
        <Icone className="size-6" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-2xl leading-none">{contador.total}</span>
        <span className="text-xs leading-snug font-medium text-muted-foreground">{contador.rotulo}</span>
      </span>
    </button>
  )
}
