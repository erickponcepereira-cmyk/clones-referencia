import { CalendarCheck, CalendarClock, CalendarX, LayoutGrid } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Disponibilidade } from './helpers'

type Props = { valor: Disponibilidade; onChange: (v: Disponibilidade) => void; className?: string }

const OPCOES = [
  { id: 'todos', rotulo: 'todos', Icone: LayoutGrid },
  { id: 'disponivel', rotulo: 'Disponível', Icone: CalendarCheck },
  { id: 'indisponivel', rotulo: 'Indisponível', Icone: CalendarX },
  { id: 'agendado', rotulo: 'Agendado', Icone: CalendarClock },
] as const

export function GrupoSegmentadoDisponibilidade({ valor, onChange, className }: Props) {
  return (
    <div aria-label="Filtrar por disponibilidade" className={cn('flex items-center gap-1 rounded-lg bg-muted p-0.5', className)}>
      {OPCOES.map(({ id, rotulo, Icone }) => (
        <button
          key={id}
          type="button"
          aria-pressed={valor === id}
          onClick={() => onChange(id)}
          className={cn(
            'inline-flex h-7 items-center justify-center gap-2 rounded-md px-3 text-body-sm whitespace-nowrap outline-none transition-colors hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50',
            valor === id && 'bg-primary text-primary-foreground hover:bg-primary',
          )}
        >
          <Icone className="size-3.5" aria-hidden />
          {rotulo}
        </button>
      ))}
    </div>
  )
}
