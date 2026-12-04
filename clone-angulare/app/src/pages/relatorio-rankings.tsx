import { useMemo, useState } from 'react'
import { GripVertical } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { Button } from '@/components/ui/button'
import { linhasRanking, type LinhaRanking } from '@/components/relatorio-rankings/dados-rankings'

const colunas: ColunaGrid<LinhaRanking>[] = [
  { id: 'usuario', titulo: 'Usuário', largura: 318, valor: (l) => l.usuario },
  { id: 'nome', titulo: 'Nome', largura: 316, valor: (l) => l.nome },
  { id: 'checkins', titulo: 'Qtde Checkins', largura: 196, valor: (l) => l.checkins },
  { id: 'porSemana', titulo: 'Checkins por semana', largura: 245, valor: (l) => l.porSemana, celula: (l) => l.porSemana.toFixed(2) },
  { id: 'ultimo', titulo: 'Último Checkin', largura: 320, dataHora: true, valor: (l) => l.ultimo },
  { id: 'proximo', titulo: 'Próximo Checkin', largura: 288, dataHora: true, valor: (l) => l.proximo },
]

export default function RelatorioRankingsPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return linhasRanking.filter((l) => !q || l.usuario.toLowerCase().includes(q) || l.nome.toLowerCase().includes(q))
  }, [busca])

  return (
    <div className="flex flex-col gap-5 px-4 pt-4 min-[600px]:p-0">
      <Card className="flex-col gap-6 rounded-4xl border-0 bg-linear-to-br from-primary to-primary/70 p-4 text-primary-foreground min-[600px]:min-h-45.5 min-[600px]:p-8">
        <div className="min-w-0">
          <h1 className="text-2xl leading-8 font-semibold">Rankings</h1>
          <p className="text-base leading-6 opacity-80">Ranking dos usuários mais engajados</p>
        </div>
        <div className="flex flex-col gap-4 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
          <div className="w-full min-[600px]:w-50">
            <SearchField placeholder="Filtro amplo" aria-label="Filtro amplo" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
          <div className="flex w-full flex-col gap-2 min-[600px]:w-auto min-[600px]:flex-row min-[600px]:flex-wrap min-[600px]:items-center [&>*]:w-full min-[600px]:[&>*]:w-auto">
            <ExportMenu />
            <Button variant="outline" className="h-9 min-[600px]:w-45 rounded-xl bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Filtros aplicados
            </Button>
          </div>
        </div>
      </Card>
      <section className="rounded-2xl border bg-card p-4">
        <div className="flex flex-col gap-3 p-0 min-[600px]:p-4">
          <div className="flex h-12 items-center gap-4 rounded-xl border px-4 text-sm text-muted-foreground">
            <GripVertical className="size-4 shrink-0" aria-hidden="true" />
            <div role="listbox" aria-label="Grupos de Linha" className="h-4.5 w-72 leading-4.5">
              Arraste aqui para definir grupos de linhas
            </div>
          </div>
          <div className="h-101 overflow-auto">
            <DataGrid colunas={colunas} linhas={linhas} chave={(l) => l.id} rodape={`Linhas : ${linhas.length}`} />
          </div>
        </div>
      </section>
      <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
    </div>
  )
}
