import { useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { Collapsible } from 'radix-ui'
import { cn } from '@/lib/utils'

interface GuideAccordionProps {
  titulo: string
  children: ReactNode
  tingido?: boolean
  inicialAberto?: boolean
}

/** C31: guia recolhível ("como ler" / guia rápido), tingido ou branco. */
export function GuideAccordion({ titulo, children, tingido = true, inicialAberto = false }: GuideAccordionProps) {
  const [aberto, setAberto] = useState(inicialAberto)
  return (
    <Collapsible.Root open={aberto} onOpenChange={setAberto} className={cn('rounded-2xl border', tingido ? 'bg-muted' : 'bg-card')}>
      <Collapsible.Trigger className="flex w-full items-center justify-between min-h-16 px-4 py-3 text-sm font-medium">
        {titulo}
        <ChevronDown className={cn('size-4 transition-transform', aberto && 'rotate-180')} />
      </Collapsible.Trigger>
      <Collapsible.Content className="px-4 pb-4 text-sm text-muted-foreground">{children}</Collapsible.Content>
    </Collapsible.Root>
  )
}
