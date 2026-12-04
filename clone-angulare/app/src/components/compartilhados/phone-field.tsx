import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

const paises = [
  { codigo: '+55', rotulo: 'BR +55' },
  { codigo: '+351', rotulo: 'PT +351' },
  { codigo: '+1', rotulo: 'US +1' },
  { codigo: '+34', rotulo: 'ES +34' },
]

interface PhoneFieldProps {
  pais: string
  numero: string
  onChange: (pais: string, numero: string) => void
  limpavel?: boolean
  className?: string
}

/** C21: seletor de país emendado ao campo de número. */
export function PhoneField({ pais, numero, onChange, limpavel, className }: PhoneFieldProps) {
  return (
    <div className={cn('relative flex h-10 w-full', className)}>
      <select aria-label="País" value={pais} onChange={(e) => onChange(e.target.value, numero)} className="rounded-l-xl border border-r-0 bg-muted px-2 text-sm outline-none">
        {paises.map((p) => (
          <option key={p.codigo} value={p.codigo}>
            {p.rotulo}
          </option>
        ))}
      </select>
      <input
        type="tel"
        aria-label="Telefone"
        value={numero}
        onChange={(e) => onChange(pais, e.target.value)}
        className="min-w-0 flex-1 rounded-r-xl border bg-card px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {limpavel && numero && (
        <button type="button" aria-label="Limpar" onClick={() => onChange(pais, '')} className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted">
          <X className="size-3" />
        </button>
      )}
    </div>
  )
}
