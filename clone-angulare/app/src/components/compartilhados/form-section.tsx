import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface FormSectionProps {
  titulo: string
  icone?: LucideIcon
  colunas?: 2 | 3
  children: ReactNode
  className?: string
}

/** C24: cartão de seção de formulário, título em caixa alta e grade de 2 ou 3 colunas. */
export function FormSection({ titulo, icone: Icone, colunas = 3, children, className }: FormSectionProps) {
  return (
    <Card className={cn('gap-4 rounded-3xl p-5', className)}>
      <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
        {Icone && <Icone className="size-4" />}
        {titulo}
      </h2>
      <div className={cn('grid grid-cols-1 gap-4', colunas === 3 ? 'min-[900px]:grid-cols-3' : 'min-[900px]:grid-cols-2')}>{children}</div>
    </Card>
  )
}
