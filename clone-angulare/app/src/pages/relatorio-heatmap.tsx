import { useMemo, useState } from 'react'
import { CalendarClock, Clock, DoorOpen, Grid3x3, Hourglass, Percent, UserCheck, UserX, Users } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { KpiHeatmap } from '@/components/relatorio-heatmap/kpi-heatmap'
import { FilterSummaryBar } from '@/components/compartilhados/filter-summary-bar'
import { GrupoMetricas } from '@/components/relatorio-heatmap/grupo-metricas'
import { InfoAlert } from '@/components/compartilhados/info-alert'
import { TableToolbar } from '@/components/compartilhados/table-toolbar'
import { DataGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { Card } from '@/components/ui/card'
import { HeatmapMatriz } from '@/components/relatorio-heatmap/heatmap-matriz'
import { colunasHeatmap, numero } from '@/components/relatorio-heatmap/colunas-heatmap'
import {
  celulasHeatmap,
  interpretacao,
  kpisHeatmap as k,
  opcoesFila,
  opcoesReservas,
  periodoHeatmap,
  unidadeHeatmap,
  type Metrica,
} from '@/components/relatorio-heatmap/dados-heatmap'

const reais = (v: number) => `R$ ${numero(v, 2)}`

export default function RelatorioHeatmapPage() {
  const [metrica, setMetrica] = useState<Metrica>('ocupacao')
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return celulasHeatmap.filter((l) => !q || [l.dia, `${l.hora}h`, l.checkins, l.ocupacao, l.noshows, l.receita, l.capacidade].some((v) => String(v).toLowerCase().includes(q)))
  }, [busca])

  const ehReserva = opcoesReservas.some((o) => o.valor === metrica)

  return (
    <div className="flex flex-col gap-5">
      <PageBanner titulo="Heatmap" subtitulo="Mapa de calor de frequência por horário e dia" icone={Grid3x3} className="min-h-29" />

      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        <KpiHeatmap icone={UserCheck} rotulo="Total de checkins" valor={numero(k.checkins)} legenda="Presenças registradas no período" />
        <KpiHeatmap icone={Percent} rotulo="Ocupação média" valor={`${numero(k.ocupacaoMedia, 1)}%`} legenda="Média de vagas preenchidas por sessão" />
        <KpiHeatmap icone={Clock} rotulo={`Pico: ${k.pico.dia} ${k.pico.hora}h`} valor={`${k.pico.checkins}`} legenda="Dia e horário de maior movimento" />
        <KpiHeatmap icone={UserX} rotulo="Reservas não comparecidas" valor={numero(k.noshows)} legenda="Reservas sem presença registrada" />
        <KpiHeatmap
          icone={DoorOpen}
          rotulo="Demanda não atendida"
          valor={numero(k.demandaNaoAtendida)}
          legenda="Pedidos sem vaga por falta de capacidade"
          selo={{ texto: `${reais(k.receitaNaoRealizada)} de receita não realizada`, tom: 'negativo' }}
        />
        <KpiHeatmap
          icone={Users}
          rotulo="Atendimentos recuperados"
          valor={numero(k.atendidosFila)}
          legenda="Pessoas atendidas a partir da lista de espera"
          selo={{ texto: `${reais(k.receitaRecuperada)} recuperados pela fila`, tom: 'positivo' }}
        />
        <KpiHeatmap icone={Hourglass} rotulo="Desistências da fila" valor={numero(k.desistencias)} legenda="Saíram antes de chegar a vez" />
      </div>

      <FilterSummaryBar periodo={`Período de análise: ${periodoHeatmap}`} unidade={unidadeHeatmap} />

      <Card className="gap-4 rounded-2xl p-4">
        <div className="mb-6 text-[22px] leading-[22px] font-normal">Mapa de calor: sessões por dia e horário</div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <GrupoMetricas rotulo="Reservas" opcoes={opcoesReservas} valor={ehReserva ? metrica : ''} onValorChange={setMetrica} />
          <div className="hidden h-6 w-px bg-border min-[600px]:block" aria-hidden />
          <GrupoMetricas rotulo="Lista de espera" opcoes={opcoesFila} valor={ehReserva ? '' : metrica} onValorChange={setMetrica} />
        </div>
        <HeatmapMatriz celulas={celulasHeatmap} metrica={metrica} />
      </Card>

      <InfoAlert variante="info">
        <p className="font-medium">Como interpretar o mapa de calor:</p>
        <ul role="list" className="mt-2 leading-5">
          {interpretacao.map((i) => (
            <li key={i.rotulo}>
              <strong>{i.rotulo}:</strong> {i.texto}
            </li>
          ))}
        </ul>
      </InfoAlert>

      <TableToolbar busca={busca} onBuscaChange={setBusca} />
      <div className="flex h-12.5 items-center justify-center gap-2 rounded-xl bg-muted text-sm font-medium">
        <CalendarClock className="size-4" />
        Mapa de calor de sessões
      </div>
      <div className="flex h-9 items-center rounded-xl border border-dashed px-4 text-xs text-muted-foreground">Arraste aqui para definir grupos de linhas</div>
      <DataGrid colunas={colunasHeatmap} linhas={linhas} chave={(l) => l.id} rodape={`Linhas: ${linhas.length}`} className="max-h-101" />

      <PeriodNote>Dados referentes ao período entre {periodoHeatmap.replace(' - ', ' e ')}</PeriodNote>
    </div>
  )
}
