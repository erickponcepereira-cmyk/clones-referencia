import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'

export interface OpcaoSegmento {
  valor: string
  rotulo: string
  contagem?: number
}

interface SegmentedFilterProps {
  opcoes: OpcaoSegmento[]
  valor: string
  onValorChange: (valor: string) => void
  /** segmentado = grupo colado; pilulas = botões separados com contagem. */
  variante?: 'segmentado' | 'pilulas'
  className?: string
}

/** C23: filtro de escolha única (visões, Ativo/Inativo, métrica). */
export function SegmentedFilter({ opcoes, valor, onValorChange, variante = 'segmentado', className }: SegmentedFilterProps) {
  const pilulas = variante === 'pilulas'
  return (
    <ToggleGroup
      type="single"
      value={valor}
      onValueChange={(v) => v && onValorChange(v)}
      spacing={pilulas ? 2 : 0}
      className={cn(!pilulas && 'rounded-xl border bg-muted p-0.5', className)}
    >
      {opcoes.map((o) => (
        <ToggleGroupItem
          key={o.valor}
          value={o.valor}
          className={cn('px-3', pilulas ? 'rounded-full border data-[state=on]:bg-primary data-[state=on]:text-primary-foreground' : 'rounded-lg data-[state=on]:bg-card')}
        >
          {o.rotulo}
          {o.contagem !== undefined && <span className={cn("text-xs opacity-70", !pilulas && "ml-1")}>{pilulas ? ` (${o.contagem})` : o.contagem}</span>}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
