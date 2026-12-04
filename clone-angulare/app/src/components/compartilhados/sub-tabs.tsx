import type { ReactNode } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

export interface SubTabItem {
  valor: string
  rotulo: string
  icone?: ReactNode
  conteudo?: ReactNode
}

interface SubTabsProps {
  itens: SubTabItem[]
  valor: string
  onValorChange: (valor: string) => void
  className?: string
}

/** C13: abas internas sublinhadas de 48px. De 1 aba (painel) até 5 (benefícios). */
export function SubTabs({ itens, valor, onValorChange, className }: SubTabsProps) {
  const comIcone = itens.some((i) => i.icone)
  return (
    <Tabs value={valor} onValueChange={onValorChange} className={cn('gap-0', className)}>
      <TabsList variant="line" className={cn('w-full justify-start gap-0.5 overflow-x-auto rounded-none border-b p-0', comIcone ? 'h-14' : 'h-12')}>
        {itens.map((item) => (
          <TabsTrigger
            key={item.valor}
            value={item.valor}
            className={cn('flex-none rounded-none text-base font-medium text-muted-foreground transition-[color] duration-300 ease-in-out data-active:text-foreground', comIcone ? 'h-14 flex-col gap-1 px-5' : 'h-12 gap-2 px-4')}
          >
            {item.icone}
            {item.rotulo}
          </TabsTrigger>
        ))}
      </TabsList>
      {itens.map((item) => (
        <TabsContent key={item.valor} value={item.valor} className="pt-4">
          {item.conteudo}
        </TabsContent>
      ))}
    </Tabs>
  )
}
