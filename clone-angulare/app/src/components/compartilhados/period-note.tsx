import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** C27: nota pequena de período no rodapé do painel ou da grade. */
export function PeriodNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-xs text-muted-foreground', className)}>{children}</p>
}
