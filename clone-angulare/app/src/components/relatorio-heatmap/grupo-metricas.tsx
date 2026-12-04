import { cn } from '@/lib/utils'

interface GrupoMetricasProps<T extends string> {
  rotulo: string
  opcoes: { valor: T; rotulo: string }[]
  valor: T | ''
  onValorChange: (valor: T) => void
}

/** Grupo segmentado de botões (aria-pressed), 32px de altura, sem rótulo visível ao lado. */
export function GrupoMetricas<T extends string>({ rotulo, opcoes, valor, onValorChange }: GrupoMetricasProps<T>) {
  return (
    <div role="group" aria-label={rotulo} className="flex">
      {opcoes.map((o) => (
        <button
          key={o.valor}
          type="button"
          aria-pressed={o.valor === valor}
          onClick={() => onValorChange(o.valor)}
          className={cn(
            'h-8 border px-3 text-sm whitespace-nowrap first:rounded-l-lg last:rounded-r-lg -ml-px first:ml-0',
            o.valor === valor ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted',
          )}
        >
          {o.rotulo}
        </button>
      ))}
    </div>
  )
}
