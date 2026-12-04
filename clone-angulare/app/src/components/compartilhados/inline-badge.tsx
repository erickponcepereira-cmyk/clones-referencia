import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type TipoInlineBadge = 'padrao' | 'em-breve' | 'experimental' | 'franqueadora' | 'unidade'

const estilos: Record<TipoInlineBadge, string> = {
  padrao: 'bg-muted text-muted-foreground',
  'em-breve': 'bg-muted text-muted-foreground',
  experimental: 'bg-accent text-foreground',
  franqueadora: 'bg-primary text-primary-foreground',
  unidade: 'bg-secondary text-secondary-foreground',
}

/** C17: selo em linha (em breve, experimental, tipo). */
export function InlineBadge({ tipo = 'padrao', children, className }: { tipo?: TipoInlineBadge; children: ReactNode; className?: string }) {
  return (
    <Badge variant="secondary" className={cn('text-xs', estilos[tipo], className)}>
      {children}
    </Badge>
  )
}
