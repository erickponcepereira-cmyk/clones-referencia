import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KpiHeatmapProps {
  icone: LucideIcon
  valor: string
  rotulo: string
  legenda: string
  selo?: { texto: string; tom: 'positivo' | 'negativo' }
}

const selos = { positivo: 'bg-primary/10 text-foreground', negativo: 'bg-destructive/10 text-destructive' }

/** Cartão de indicador vertical: ícone 40x40, valor, rótulo, legenda e selo opcional. */
export function KpiHeatmap({ icone: Icone, valor, rotulo, legenda, selo }: KpiHeatmapProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-xl border bg-card p-4">
      <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
        <Icone className="size-5" />
      </span>
      <span className="text-2xl leading-8 font-bold">{valor}</span>
      <span className="text-sm">{rotulo}</span>
      <span className="text-xs text-muted-foreground">{legenda}</span>
      {selo && <span className={cn('mt-2 rounded-lg px-2 py-1 text-xs font-medium', selos[selo.tom])}>{selo.texto}</span>}
    </div>
  )
}
