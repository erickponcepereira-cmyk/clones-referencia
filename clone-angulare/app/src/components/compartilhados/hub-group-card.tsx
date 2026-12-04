import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface HubGroupCardProps {
  titulo: string
  icone: LucideIcon
  /** Texto de apoio dentro do cabeçalho, abaixo do título. */
  descricao?: string
  divisoria?: boolean
  children: ReactNode
  className?: string
}

/** C15: cartão de grupo de hub. O cabeçalho é um único heading de 60 de altura na largura do cartão, com ícone, título e descrição. */
export function HubGroupCard({ titulo, icone: Icone, descricao, divisoria = false, children, className }: HubGroupCardProps) {
  return (
    <Card className={cn('gap-0 rounded-3xl p-0', className)}>
      <h2 className="flex min-h-15 w-full items-center gap-2 px-5">
        <Icone className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold tracking-wide uppercase">{titulo}</span>
          {descricao && <span className="text-xs font-normal text-muted-foreground">{descricao}</span>}
        </span>
      </h2>
      {divisoria && <div className="mx-5 h-px bg-linear-to-r from-primary to-transparent" />}
      <div className="flex flex-col gap-1 px-5 pt-3 pb-5">{children}</div>
    </Card>
  )
}
