import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { categoriasVenda } from './dados-vender'

export function CategoriaTabs({ valor, onValorChange }: { valor: string; onValorChange: (v: string) => void }) {
  const [aberto, setAberto] = useState(false)
  const atual = categoriasVenda.find((c) => c.id === valor) ?? categoriasVenda[0]
  return (
    <>
      <div className="flex flex-col gap-1 min-[600px]:hidden">
        <button
          type="button"
          aria-expanded={aberto}
          onClick={() => setAberto((a) => !a)}
          className="ml-2 flex h-8 w-fit items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          {atual.rotulo}
          <ChevronDown className={cn('size-4', aberto && 'rotate-180')} />
        </button>
        {aberto && (
          <ul className="ml-2 flex flex-col gap-1">
            {categoriasVenda.filter((c) => c.id !== valor).map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    onValorChange(c.id)
                    setAberto(false)
                  }}
                  className="h-8 rounded-lg px-4 text-sm"
                >
                  {c.rotulo}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Tabs value={valor} onValueChange={onValorChange} className="hidden max-w-full overflow-x-auto min-[600px]:block">
        <TabsList className="h-8 w-full min-w-max justify-start rounded-lg p-0">
          {categoriasVenda.map((c) => (
            <TabsTrigger key={c.id} value={c.id} className="h-8 rounded-lg px-4 data-active:bg-primary data-active:text-primary-foreground">
              {c.rotulo}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </>
  )
}
