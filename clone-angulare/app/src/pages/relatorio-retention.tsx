import { useMemo, useState } from 'react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { Button } from '@/components/ui/button'
import {
  formatarPercentual,
  linhasRetencao,
  taxaRetencao,
  type LinhaRetencao,
} from '@/components/relatorio-retention/dados-retention'

const colunas: ColunaGrid<LinhaRetencao>[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'atividade', titulo: 'Atividade', largura: 180, valor: (l) => l.atividade },
  { id: 'profissional', titulo: 'Profissional', largura: 180, valor: (l) => l.profissional },
  { id: 'primeiras', titulo: 'Primeiras visitas', largura: 208, valor: (l) => l.primeiras },
  { id: 'segundas', titulo: 'Segundas visitas', largura: 212, valor: (l) => l.segundas },
  { id: 'retencao', titulo: 'Retenção', largura: 180, valor: (l) => taxaRetencao(l), celula: (l) => formatarPercentual(taxaRetencao(l)) },
  { id: 'inicio', titulo: 'Início do período', largura: 180, valor: (l) => l.inicio },
  { id: 'fim', titulo: 'Fim do período', largura: 180, valor: (l) => l.fim },
]

export default function RelatorioRetentionPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return linhasRetencao.filter((l) => !q || [l.unidade, l.atividade, l.profissional].some((v) => v.toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-4">
      <PageBanner
        titulo="Retenção"
        subtitulo="Meça a retenção dos clientes nas sessões"
        className="min-h-44 min-[600px]:grid min-[600px]:grid-cols-[1fr_auto] min-[600px]:items-end min-[600px]:p-8 min-[600px]:[&>:nth-child(1)]:col-start-1 min-[600px]:[&>:nth-child(1)]:row-start-1 min-[600px]:[&>:nth-child(2)]:col-start-1 min-[600px]:[&>:nth-child(2)]:row-start-2 min-[600px]:[&>:nth-child(2)]:ml-3 min-[600px]:[&>:nth-child(3)]:col-start-2 min-[600px]:[&>:nth-child(3)]:row-start-2"
        busca={<SearchField className="w-42.5 [&_input]:h-10!" role="textbox" placeholder="Filtro amplo" value={busca} onChange={(e) => setBusca(e.target.value)} />}
        acoes={
          <>
            <ExportMenu />
            <Button variant="outline" className="h-9 w-45 rounded-xl bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Filtros aplicados
            </Button>
          </>
        }
      />
      <div className="flex h-12 items-center rounded-xl border border-dashed px-4 text-sm text-muted-foreground">Arraste aqui para definir grupos de linhas</div>
      <DataGrid colunas={colunas} linhas={linhas} chave={(l) => l.id} rodape={`Linhas : ${linhas.length}`} />
      <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
    </div>
  )
}
