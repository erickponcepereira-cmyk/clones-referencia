import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type TomStatCard = 'verde' | 'laranja' | 'cinza'
export interface SeloStatCard {
  texto: string
  tom: 'positivo' | 'negativo' | 'neutro'
}

interface StatCardProps {
  rotulo: string
  valor: string | number
  icone?: LucideIcon
  tom?: TomStatCard
  selo?: SeloStatCard
  /** Quando onSelecionar existe, o cartão vira filtro pressionável. */
  selecionado?: boolean
  onSelecionar?: () => void
  className?: string
}

const bordas: Record<TomStatCard, string> = {
  verde: 'border-l-primary',
  laranja: 'border-l-ring',
  cinza: 'border-l-border',
}
const selos: Record<SeloStatCard['tom'], string> = {
  positivo: 'bg-primary/10 text-foreground',
  negativo: 'bg-destructive/10 text-destructive',
  neutro: 'bg-muted text-muted-foreground',
}

/** C18: cartão de indicador, neutro ou selecionável, com borda de tom e selo opcional. */
export function StatCard({ rotulo, valor, icone: Icone, tom = 'cinza', selo, selecionado, onSelecionar, className }: StatCardProps) {
  const classes = cn(
    'flex min-w-0 items-center gap-3 rounded-2xl border border-l-4 bg-card p-4 text-left',
    bordas[tom],
    selecionado && 'bg-primary/5 ring-2 ring-primary',
    className,
  )
  const miolo = (
    <>
      {Icone && (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">
          <Icone className="size-5" />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xl leading-none font-semibold">{valor}</span>
        <span className="text-xs text-muted-foreground">{rotulo}</span>
      </span>
      {selo && <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', selos[selo.tom])}>{selo.texto}</span>}
    </>
  )
  return onSelecionar ? (
    <button type="button" aria-pressed={!!selecionado} onClick={onSelecionar} className={classes}>
      {miolo}
    </button>
  ) : (
    <div className={classes}>{miolo}</div>
  )
}
