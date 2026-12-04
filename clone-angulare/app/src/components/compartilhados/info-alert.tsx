import type { ReactNode } from 'react'
import { Info, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

/** C26: alerta informativo ou somente leitura (cadeado). */
export function InfoAlert({ variante = 'info', children, className }: { variante?: 'info' | 'somente-leitura'; children: ReactNode; className?: string }) {
  const Icone = variante === 'info' ? Info : Lock
  return (
    <div role="alert" className={cn('flex items-start gap-3 rounded-xl border bg-muted p-3 text-sm', className)}>
      <Icone className="mt-0.5 size-4 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
