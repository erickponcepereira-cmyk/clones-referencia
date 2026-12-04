import { useMemo, useState } from 'react'
import { Activity, CalendarCheck, Coins, Percent, UserCheck } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { StatCard } from '@/components/compartilhados/stat-card'
import { FilterSummaryBar } from '@/components/compartilhados/filter-summary-bar'
import { TableToolbar } from '@/components/compartilhados/table-toolbar'
import { DataGrid } from '@/components/compartilhados/data-grid'
import { colunasEvolutive, moeda } from '@/components/relatorio-evolutive/colunas-evolutive'
import { kpisEvolutive, linhasEvolutive, periodoEvolutive } from '@/components/relatorio-evolutive/dados-evolutive'

export default function RelatorioEvolutivePage() {
  const [busca, setBusca] = useState('')
  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return linhasEvolutive.filter((l) => !q || Object.values(l).some((v) => String(v).toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-5">
      <PageBanner titulo="Ocupação evolutiva" subtitulo="Acompanhe a evolução da ocupação ao longo do tempo" icone={Activity} />
      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        <StatCard icone={CalendarCheck} rotulo="Total de sessões" valor={kpisEvolutive.sessoes} />
        <StatCard icone={UserCheck} rotulo="Total de checkins" valor={kpisEvolutive.checkins.toLocaleString('pt-BR')} />
        <StatCard icone={Percent} rotulo="Ocupação média" valor={`${kpisEvolutive.ocupacaoMedia.toLocaleString('pt-BR')}%`} />
        <StatCard icone={Coins} rotulo="Valor dos créditos utilizados" valor={moeda(kpisEvolutive.creditos)} />
      </div>
      <FilterSummaryBar periodo={`Período de análise: ${periodoEvolutive}`} unidade="Todas as unidades" />
      <div aria-hidden className="h-70 rounded-2xl border bg-card" />
      <div className="h-8 rounded-xl bg-muted" aria-hidden />
      <div className="grid grid-cols-1 gap-4 min-[1024px]:grid-cols-2">
        <div aria-hidden className="h-75 rounded-2xl border bg-card" />
        <div aria-hidden className="h-75 rounded-2xl border bg-card" />
      </div>
      <div aria-hidden className="h-75 rounded-2xl border bg-card" />
      <TableToolbar busca={busca} onBuscaChange={setBusca} />
      <div className="flex h-9 items-center rounded-xl border border-dashed px-4 text-xs text-muted-foreground">Arraste aqui para definir grupos de linhas</div>
      <DataGrid colunas={colunasEvolutive} linhas={linhas} chave={(l) => l.id} rodape={`Linhas : ${linhas.length}`} className="max-h-101" />
    </div>
  )
}
