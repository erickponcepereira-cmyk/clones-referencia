import { useId, type ComponentProps } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FloatingFieldProps extends Omit<ComponentProps<'input'>, 'onChange' | 'value'> {
  rotulo: string
  valor: string
  onValorChange?: (valor: string) => void
  obrigatorio?: boolean
  calculado?: boolean
  limpavel?: boolean
  /** Se informado, vira seleção com estas opções. */
  opcoes?: string[]
}

/** C20: campo com rótulo flutuante (texto ou seleção; obrigatório, calculado, com limpar). */
export function FloatingField({ rotulo, valor, onValorChange, obrigatorio, calculado, limpavel, opcoes, className, ...props }: FloatingFieldProps) {
  const id = useId()
  const preenchido = valor !== ''
  const base = cn(
    'peer h-10 w-full rounded-xl border bg-card px-3 pt-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
    calculado && 'border-dashed',
  )
  return (
    <div className={cn('relative', className)}>
      {opcoes ? (
        <select id={id} className={base} value={valor} onChange={(e) => onValorChange?.(e.target.value)} disabled={props.disabled}>
          <option value="" />
          {opcoes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input id={id} {...props} placeholder=" " value={valor} readOnly={calculado || props.readOnly} onChange={(e) => onValorChange?.(e.target.value)} className={base} />
      )}
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-3 text-muted-foreground transition-all',
          preenchido || opcoes ? 'top-1 text-[10px]' : 'top-3 text-sm peer-focus:top-1 peer-focus:text-[10px]',
        )}
      >
        {rotulo}
        {obrigatorio && ' *'}
      </label>
      {limpavel && preenchido && (
        <button type="button" aria-label="Limpar" onClick={() => onValorChange?.('')} className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted">
          <X className="size-3" />
        </button>
      )}
    </div>
  )
}
