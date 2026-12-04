import { Lock, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/** C25: estado vazio com ícone e frase (acesso negado, lista vazia, sem turmas). */
export function EmptyState({ icone: Icone = Lock, texto, className }: { icone?: LucideIcon; texto: string; className?: string }) {
  return (
    <div className={cn('flex min-h-55.5 flex-col items-center justify-center gap-4 px-4 py-8 text-center', className)}>
      <Icone className="size-16 text-muted-foreground/50" strokeWidth={1.5} />
      <p className="text-base text-muted-foreground">{texto}</p>
    </div>
  )
}
