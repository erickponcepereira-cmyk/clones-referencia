import { CalendarDays, Settings, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ALTURA_HORA, HORA_INICIAL, minutos, type Recorrencia } from './dados'

interface BlocoRecorrenciaProps {
  item: Recorrencia
  selecionado: boolean
  onEditar: (item: Recorrencia) => void
  onSelecionar: (id: number) => void
}

/** Bloco posicionado pelo horário; altura proporcional à duração. */
export function BlocoRecorrencia({ item, selecionado, onEditar, onSelecionar }: BlocoRecorrenciaProps) {
  const ini = minutos(item.inicio)
  const top = ((ini - HORA_INICIAL * 60) / 60) * ALTURA_HORA
  const altura = Math.max(((minutos(item.fim) - ini) / 60) * ALTURA_HORA, 56)
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selecionado}
      onClick={(e) => {
        e.stopPropagation()
        onSelecionar(item.id)
      }}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelecionar(item.id)}
      style={{ top, height: altura }}
      className={cn(
        'absolute inset-x-0.5 flex cursor-pointer flex-col gap-0.5 overflow-hidden rounded-lg border-2 bg-muted p-1.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        selecionado ? 'border-primary' : 'border-border',
      )}
    >
      <div className="flex items-start justify-between gap-1">
        <span className="text-xs leading-[14.4px] font-bold">
          {item.inicio} - {item.fim}
        </span>
        <button
          type="button"
          aria-label="Editar recorrência"
          onClick={(e) => {
            e.stopPropagation()
            onEditar(item)
          }}
          className="-m-0.5 rounded-sm p-0.5 text-muted-foreground hover:bg-card hover:text-foreground"
        >
          <Settings className="size-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-1 text-xs leading-[18px] font-bold">
        <CalendarDays className="size-3 shrink-0" />
        <span className="truncate">{item.atividade}</span>
      </div>
      <div className="flex items-center gap-1 text-[10px] leading-3 text-muted-foreground">
        <User className="size-3 shrink-0" />
        <span className="truncate">{item.profissional}</span>
      </div>
    </div>
  )
}
