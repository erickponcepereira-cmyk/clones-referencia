import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type Props = {
  titulo: string
  subtitulo?: string
  variante?: 'padrao' | 'legenda' | 'selo'
  /** Texto a direita do titulo (variante `legenda`). */
  legenda?: string
  /** Rotulo do selo de terceiro (variante `selo`). */
  selo?: string
  className?: string
}

export function CabecalhoSecao({ titulo, subtitulo, variante = 'padrao', legenda, selo, className }: Props) {
  return (
    <header className={cn('flex flex-col gap-2', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-headline-xl font-semibold">{titulo}</h2>
        {variante === 'legenda' && legenda && (
          <span className="text-body-sm text-muted-foreground">{legenda}</span>
        )}
        {variante === 'selo' && selo && <Badge variant="secondary">{selo}</Badge>}
      </div>
      {subtitulo && <p className="text-lead text-muted-foreground">{subtitulo}</p>}
    </header>
  )
}
