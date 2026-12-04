import { cn } from '@/lib/utils'
import { TURNOS, type Turno } from './helpers'

type Props = { valor: Turno; onChange: (v: Turno) => void }

const item =
  'inline-flex h-7 items-center justify-center rounded-full px-3 text-body-sm whitespace-nowrap outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50'

/** Chips de turno: botoes com aria-pressed (o original nao expoe radiogroup). */
export function ChipsDeTurno({ valor, onChange }: Props) {
  const classe = (ativo: boolean) => cn(item, ativo && 'bg-primary text-primary-foreground hover:bg-primary')
  return (
    <div aria-label="Filtrar por turno" className="flex flex-wrap items-center gap-1 rounded-full border p-0">
      <button type="button" aria-pressed={valor === 'todos'} onClick={() => onChange('todos')} className={classe(valor === 'todos')}>
        todos
      </button>
      {TURNOS.map((t) => (
        <button key={t.id} type="button" aria-pressed={valor === t.id} onClick={() => onChange(t.id)} className={classe(valor === t.id)}>
          <span className="font-bold">{t.nome}</span>
          <span aria-hidden className="mx-2 h-3 w-px bg-current opacity-30" />
          <span className="font-normal opacity-70">{t.faixa}</span>
        </button>
      ))}
    </div>
  )
}
