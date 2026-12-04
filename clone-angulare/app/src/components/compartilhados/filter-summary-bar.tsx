import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface FilterSummaryBarProps {
  periodo: string
  unidade: string
  onAlterar?: () => void
}

/** C30: faixa com período e unidade na mesma linha e a ação "Alterar filtros" (167x32). */
export function FilterSummaryBar({ periodo, unidade, onAlterar }: FilterSummaryBarProps) {
  return (
    <Card className="h-16 flex-row items-center justify-between rounded-2xl px-6">
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 text-sm">
        <span className="font-bold">{periodo}</span>
        <span className="text-muted-foreground">{unidade}</span>
      </div>
      <Button variant="outline" className="h-8 w-41.75 shrink-0" onClick={onAlterar}>
        Alterar filtros
      </Button>
    </Card>
  )
}
