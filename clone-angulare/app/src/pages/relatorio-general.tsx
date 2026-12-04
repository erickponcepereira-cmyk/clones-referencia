import { useMemo, useState } from 'react'
import { BarChart3, Building2, Calendar, CircleDollarSign, Gift, Layers, Percent, SlidersHorizontal, TrendingDown, UserX, Users } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { TableToolbar } from '@/components/compartilhados/table-toolbar'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { GuideAccordion } from '@/components/compartilhados/guide-accordion'
import { KpiPrincipalCard, KpiRiscoCard } from '@/components/relatorio-general/kpi-card'
import { BarrasHorizontais, CartaoGrafico, Gauge, Rosca } from '@/components/relatorio-general/graficos'
import {
  kpisPrincipais, kpisRisco, linhasPivo, listaOcupacao, origemCheckins, receitaPorOrigem, sessoesPorUnidade, topAtividades, topProfissionais, type LinhaPivo,
} from '@/components/relatorio-general/dados-general'

const iconesRisco = [UserX, Gift, Layers, TrendingDown]
const iconesPrincipais = [Calendar, Users, Percent, CircleDollarSign]
const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const pct = (v: number) => `${v.toFixed(1).replace('.', ',')}%`

const colunas: ColunaGrid<LinhaPivo>[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'atividade', titulo: 'Atividade', largura: 180, valor: (l) => l.atividade },
  { id: 'sub', titulo: 'Submodalidade', largura: 205, valor: (l) => l.submodalidade },
  { id: 'prof', titulo: 'Profissional', largura: 180, valor: (l) => l.profissional },
  { id: 'cap', titulo: 'Capacidade', largura: 180, valor: (l) => l.capacidade },
  { id: 'ocup', titulo: 'Ocupação', largura: 180, valor: (l) => l.ocupacao, celula: (l) => pct(l.ocupacao) },
  { id: 'rec', titulo: 'Receita das sessões', largura: 200, valor: (l) => l.receita, celula: (l) => moeda(l.receita) },
  { id: 'chk', titulo: 'Checkins', largura: 160, valor: (l) => l.checkins },
]

const guia = <p>Os indicadores resumem as sessões do período. Os gráficos mostram a distribuição por atividade, unidade e profissional; a tabela permite agrupar e exportar os dados.</p>

export default function RelatorioGeneralPage() {
  const [busca, setBusca] = useState('')
  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return q ? linhasPivo.filter((l) => Object.values(l).some((v) => String(v).toLowerCase().includes(q))) : linhasPivo
  }, [busca])

  return (
    <div className="flex flex-col gap-4">
      <PageBanner titulo="Relatório de ocupação" subtitulo="Visão geral da ocupação das sessões" className="min-h-29" />

      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        {kpisRisco.map((k, i) => (
          <KpiRiscoCard key={k.id} {...k} icone={iconesRisco[i]} />
        ))}
      </div>

      <div className="rounded-lg border-l-[3px] border-l-primary bg-muted/50 px-4 py-3 text-sm">
        Você está vendo <strong>112 sessões</strong> em <strong>1 unidade</strong>, com <strong>59,3% de ocupação média</strong>.
      </div>

      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        {kpisPrincipais.map((k, i) => (
          <KpiPrincipalCard key={k.id} {...k} icone={iconesPrincipais[i]} />
        ))}
      </div>

      <Card className="flex-col gap-3 rounded-2xl border-l-[3px] border-l-primary p-4 min-[600px]:h-16 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
          <span className="flex items-center gap-2">
            <Calendar className="size-4" />
            Período de análise: <strong>01/11/2026 - 30/11/2026</strong>
          </span>
          <span className="flex items-center gap-2">
            <Building2 className="size-4" />
            Unidade 1
          </span>
        </div>
        <Button variant="ghost" className="gap-2 text-xs font-semibold uppercase">
          <SlidersHorizontal className="size-4" />
          Alterar filtros
        </Button>
      </Card>

      <div className="grid grid-cols-1 items-start gap-4 min-[1024px]:grid-cols-[2fr_1fr]">
        <CartaoGrafico titulo="Ocupação das atividades (top 5)" className="min-[1024px]:min-h-128.5">
          <div className="py-4">
            <Gauge pct={82.4} rotulo="Atividade 1" />
          </div>
        </CartaoGrafico>
        <CartaoGrafico titulo="Taxa de ocupação">
          <ul className="flex flex-col gap-2">
            {listaOcupacao.map((it) => (
              <li key={it.nome} className="flex h-9.75 items-center justify-between gap-2 rounded-lg bg-muted/50 px-3 text-sm">
                <span>{it.nome}</span>
                <span className="font-semibold">{pct(it.pct)}</span>
                <span className="text-xs text-muted-foreground">{it.sub}</span>
              </li>
            ))}
          </ul>
        </CartaoGrafico>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[1024px]:grid-cols-2">
        <CartaoGrafico titulo="Top 10 atividades" className="min-[1024px]:min-h-95.5">
          <BarrasHorizontais itens={topAtividades} maximo={120} passo={20} />
        </CartaoGrafico>
        <CartaoGrafico titulo="Sessões por unidade" className="min-[1024px]:min-h-95.5">
          <BarrasHorizontais itens={sessoesPorUnidade} maximo={120} passo={20} />
        </CartaoGrafico>
        <CartaoGrafico titulo="Top 10 profissionais" className="min-[1024px]:min-h-95.5">
          <BarrasHorizontais itens={topProfissionais} maximo={20} passo={5} />
        </CartaoGrafico>
        <CartaoGrafico titulo="Origem dos checkins" className="min-[1024px]:min-h-95.5">
          <Rosca itens={origemCheckins} />
        </CartaoGrafico>
      </div>

      <Card className="flex-row flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl px-4 py-3 text-sm">
        <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.66px] text-muted-foreground uppercase">
          <BarChart3 className="size-4" />
          Receita por origem
        </span>
        {receitaPorOrigem.map((o, i) => (
          <span key={o.nome} className="flex items-center gap-2">
            <span className={i === 0 ? 'size-2.5 rounded-full bg-primary' : 'size-2.5 rounded-full bg-primary/40'} />
            {o.nome} <strong>{o.valor}</strong>
          </span>
        ))}
      </Card>

      <TableToolbar busca={busca} onBuscaChange={setBusca} />
      <div className="flex h-12.5 items-center justify-center rounded-xl bg-muted text-base">Ocupação geral de sessões</div>
      <GuideAccordion titulo="Guia rápido: como ler este relatório">{guia}</GuideAccordion>
      <div className="flex h-12 items-center rounded-xl border border-dashed px-4 text-xs text-muted-foreground">Arraste aqui para definir grupos de linhas</div>
      <DataGrid colunas={colunas} linhas={linhas} chave={(l) => l.id} rodape={`Linhas : ${linhas.length}`} className="min-h-112" />
      <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
      <GuideAccordion titulo="Guia rápido: como interpretar este relatório" tingido={false}>
        {guia}
      </GuideAccordion>
    </div>
  )
}
