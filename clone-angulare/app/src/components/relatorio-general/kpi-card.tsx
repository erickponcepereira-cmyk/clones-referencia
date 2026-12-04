import type { LucideIcon } from 'lucide-react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const bordas = { primary: 'border-l-primary', ring: 'border-l-ring', destructive: 'border-l-destructive', border: 'border-l-border' }

interface Variacao {
  texto: string
  positivo: boolean
}

export function KpiRiscoCard({ rotulo, valor, legenda, variacao, tom, icone: Icone }: { rotulo: string; valor: string; legenda: string; variacao?: Variacao; tom: keyof typeof bordas; icone: LucideIcon }) {
  return (
    <Card className={cn('min-w-0 gap-1 rounded-2xl border-l-[3px] p-4', bordas[tom])}>
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-muted">
          <Icone className="size-3.5" />
        </span>
        <span className="truncate text-[11px] font-semibold tracking-[0.66px] text-muted-foreground uppercase">{rotulo}</span>
      </div>
      <div className="text-[26px] leading-tight font-bold">{valor}</div>
      <div className="flex items-end justify-between gap-2">
        <span className="text-xs text-muted-foreground">{legenda}</span>
        {variacao && (
          <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', variacao.positivo ? 'bg-primary/10 text-foreground' : 'bg-destructive/10 text-destructive')}>{variacao.texto}</span>
        )}
      </div>
    </Card>
  )
}

export function KpiPrincipalCard({ rotulo, valor, legenda, variacao, icone: Icone }: { rotulo: string; valor: string; legenda: string; variacao: Variacao; icone: LucideIcon }) {
  const Seta = variacao.positivo ? ArrowUp : ArrowDown
  return (
    <Card className="min-w-0 gap-2 rounded-xl p-4">
      <span className="flex size-10 items-center justify-center rounded-xl bg-muted">
        <Icone className="size-5" />
      </span>
      <div className="text-2xl leading-tight font-bold">{valor}</div>
      <div className="text-sm font-medium">{rotulo}</div>
      <div className="text-xs text-muted-foreground">{legenda}</div>
      <div className={cn('mt-1 flex items-center gap-1 text-xs', variacao.positivo ? 'text-foreground' : 'text-destructive')}>
        <Seta className="size-3.5" />
        <span className="font-semibold">{variacao.texto}</span>
        <span className="text-muted-foreground">vs período anterior</span>
      </div>
    </Card>
  )
}
