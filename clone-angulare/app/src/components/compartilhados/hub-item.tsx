import { Lock, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { InlineBadge } from './inline-badge'

export type EstadoHubItem = 'liberado' | 'bloqueado' | 'em-breve' | 'experimental'

interface HubItemProps {
  icone: LucideIcon
  titulo: string
  descricao?: string
  estado?: EstadoHubItem
  onClick?: () => void
}

/** C16: linha de hub com tile de ícone, título e descrição. */
export function HubItem({ icone: Icone, titulo, descricao, estado = 'liberado', onClick }: HubItemProps) {
  const inativo = estado === 'bloqueado' || estado === 'em-breve'
  return (
    <button
      type="button"
      disabled={inativo}
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-none border-b p-2 text-left last:border-b-0 transition-colors duration-300 ease-in-out outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        inativo ? 'cursor-not-allowed opacity-60' : 'hover:bg-accent',
      )}
    >
      <span className="flex size-7.5 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icone className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2 text-sm font-medium">
          {titulo}
          {estado === 'em-breve' && <InlineBadge tipo="em-breve">Em breve</InlineBadge>}
          {estado === 'experimental' && <InlineBadge tipo="experimental">Experimental</InlineBadge>}
        </span>
        {descricao && <span className="text-xs text-muted-foreground">{descricao}</span>}
      </span>
      {estado === 'bloqueado' && <Lock className="size-4 text-muted-foreground" />}
    </button>
  )
}
