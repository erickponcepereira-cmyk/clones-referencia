import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

type Aba = { id: string; rotulo: string; conteudo: ReactNode }

type Props = {
  abas: Aba[]
  /** Parametro da query string que guarda a aba ativa (padrao `ag-tab`, base 1). */
  parametro?: string
  /** Contêiner 1320 (agenda) ou 800 (aba 2). */
  largura?: 'ampla' | 'estreita'
}

/** Abas com sublinhado; a aba ativa fica sincronizada com `?ag-tab=`. */
export function AbasPagina({ abas, parametro = 'ag-tab', largura = 'ampla' }: Props) {
  const [params, setParams] = useSearchParams()
  const indice = Math.min(Math.max(Number(params.get(parametro) ?? 1) || 1, 1), abas.length) - 1
  const ativa = abas[indice]

  const selecionar = (id: string) => {
    const i = abas.findIndex((a) => a.id === id) + 1
    const proximo = new URLSearchParams(params)
    if (i === 1) proximo.delete(parametro)
    else proximo.set(parametro, String(i))
    setParams(proximo)
  }

  return (
    <Tabs value={ativa.id} onValueChange={selecionar} className="w-full gap-0">
      <div className="relative border-b pt-7">
        <span role="img" aria-label="Rolar para a esquerda" className="absolute top-[-20px] left-0 size-10" />
        <span role="img" aria-label="Rolar para a direita" className="absolute top-[-20px] right-0 size-10" />
        <TabsList
          aria-label="Agendas"
          variant="line"
          className={`mx-3 w-91.5 justify-start gap-6 rounded-none bg-transparent p-0 group-data-horizontal/tabs:h-11.25 ${largura === 'ampla' ? 'md:mx-0 md:ml-18 md:w-330' : 'md:mx-auto md:w-200'}`}
        >
          {abas.map((a) => (
            <TabsTrigger key={a.id} value={a.id} className="h-11 flex-none px-0 text-body-md">
              {a.rotulo}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {abas.map((a) => (
        <TabsContent key={a.id} value={a.id}>
          {a.conteudo}
        </TabsContent>
      ))}
    </Tabs>
  )
}
