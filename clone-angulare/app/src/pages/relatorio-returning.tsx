import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { linhasRetorno, type LinhaRetorno } from '@/components/relatorio-returning/dados-returning'

const pct = (n: number) => `${n.toFixed(2).replace('.', ',')}%`

const colunas: ColunaGrid<LinhaRetorno>[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'atividade', titulo: 'Atividade', largura: 180, valor: (l) => l.atividade },
  { id: 'profissional', titulo: 'Profissional', largura: 180, valor: (l) => l.profissional },
  { id: 'clientes', titulo: 'Clientes', largura: 191, valor: (l) => l.clientes },
  { id: 'retornos', titulo: 'Retornos', largura: 191, valor: (l) => l.retornos },
  { id: 'retorno', titulo: 'Retorno', largura: 191, valor: (l) => l.retorno, celula: (l) => pct(l.retorno) },
  { id: 'inicio', titulo: 'Início do período', largura: 190, valor: (l) => l.inicio },
  { id: 'fim', titulo: 'Fim do período', largura: 190, valor: (l) => l.fim },
]

export default function RelatorioReturningPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return linhasRetorno.filter((l) => !q || Object.values(l).some((v) => String(v).toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-4">
      <PageBanner
        titulo="Retorno"
        subtitulo="Clientes que voltaram a treinar no período"
        icone={RotateCcw}
        className="min-h-44 min-[600px]:grid min-[600px]:grid-cols-[1fr_auto] min-[600px]:items-end min-[600px]:p-8 min-[600px]:[&>:nth-child(1)]:col-start-1 min-[600px]:[&>:nth-child(1)]:row-start-1 min-[600px]:[&>:nth-child(2)]:col-start-1 min-[600px]:[&>:nth-child(2)]:row-start-2 min-[600px]:[&>:nth-child(2)]:ml-3 min-[600px]:[&>:nth-child(3)]:col-start-2 min-[600px]:[&>:nth-child(3)]:row-start-2"
        busca={<SearchField role="textbox" placeholder="Filtro amplo" value={busca} onChange={(e) => setBusca(e.target.value)} />}
        acoes={
          <>
            <ExportMenu />
            <Button variant="outline" className="h-9 rounded-xl bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Filtros aplicados
            </Button>
          </>
        }
      />
      <div className="flex flex-col gap-4 px-8 pt-12 pb-12 max-[599px]:px-0 max-[599px]:pt-0">
        <div className="overflow-hidden rounded-2xl border bg-card">
          <div className="flex h-12 items-center pl-16 max-[599px]:pl-4">
            <div role="listbox" aria-label="Grupos de linha" className="flex h-4.5 w-72 max-w-full items-center text-xs text-muted-foreground">
              Arraste aqui para definir grupos
            </div>
          </div>
          <DataGrid className="rounded-none border-0 border-t" colunas={colunas} linhas={linhas} chave={(l) => l.id} rodape={`Linhas: ${linhas.length}`} />
        </div>
        <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
      </div>
    </div>
  )
}
