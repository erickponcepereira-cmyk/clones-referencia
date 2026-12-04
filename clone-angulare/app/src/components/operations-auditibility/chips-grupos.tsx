import { X } from 'lucide-react'
import type { GrupoLinha } from './dados-auditoria'

interface ChipsGruposProps {
  grupos: GrupoLinha[]
  onRemover: (id: string) => void
}

/** Barra de chips de agrupamento: cada chip tem rótulo e ação de remover (Delete). */
export function ChipsGrupos({ grupos, onRemover }: ChipsGruposProps) {
  return (
    <div role="listbox" aria-label="Grupos de linha" className="flex min-h-6 flex-wrap items-center gap-2">
      {grupos.length === 0 && <span className="text-xs text-muted-foreground">Arraste aqui para definir grupos de linhas</span>}
      {grupos.map((g) => (
        <div
          key={g.id}
          role="option"
          aria-selected="false"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Delete' && onRemover(g.id)}
          className="flex h-6 items-center gap-2 rounded-full border bg-card px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{g.rotulo}</span>
          <X aria-hidden="true" onClick={() => onRemover(g.id)} className="size-3.5 cursor-pointer text-muted-foreground hover:text-foreground" />
        </div>
      ))}
    </div>
  )
}
