import { useMemo, useState } from 'react'
import { Clock, Receipt, UserCheck, UserX, Users } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { Button } from '@/components/ui/button'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { GuideAccordion } from '@/components/compartilhados/guide-accordion'
import { CartaoDebito } from '@/components/relatorio-debit/cartao-debito'
import { cartoesDebito, reservasDebito, type ReservaDebito } from '@/components/relatorio-debit/dados-debito'

const icones = [Receipt, Users, Clock, UserCheck, UserX]
const tons = ['bg-primary/10', 'bg-blue-500/10', 'bg-amber-500/10', 'bg-green-500/10', 'bg-red-500/10']

const colunas: ColunaGrid<ReservaDebito>[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'email', titulo: 'Email', largura: 233, valor: (l) => l.email },
  { id: 'status', titulo: 'Status', largura: 180, valor: (l) => l.status },
  { id: 'debito', titulo: 'Em débito', largura: 180, valor: (l) => (l.emDebito ? 'Sim' : 'Não') },
  { id: 'parceiro', titulo: 'Parceiro', largura: 180, valor: (l) => l.parceiro },
  { id: 'plano1', titulo: 'Primeiro plano usado', largura: 200, valor: (l) => l.plano1 },
  { id: 'plano2', titulo: 'Segundo plano usado', largura: 200, valor: (l) => l.plano2 },
  { id: 'atividade', titulo: 'Atividade', largura: 180, valor: (l) => l.atividade },
]

const guia = <p>Cada cartão resume as reservas por situação de débito. Selecione um cartão para filtrar a tabela abaixo.</p>

export default function RelatorioDebitPage() {
  const [cartao, setCartao] = useState('abertos')
  const [busca, setBusca] = useState('')

  const contagens = useMemo(
    () =>
      cartoesDebito.map((c) =>
        c.id === 'abertos'
          ? reservasDebito.length
          : c.id === 'pessoas'
            ? new Set(reservasDebito.map((r) => r.email)).size
            : reservasDebito.filter((r) => r.situacao === c.filtro).length,
      ),
    [],
  )

  const linhas = useMemo(() => {
    const filtro = cartoesDebito.find((c) => c.id === cartao)?.filtro ?? null
    const q = busca.trim().toLowerCase()
    return reservasDebito.filter((r) => (!filtro || r.situacao === filtro) && (!q || Object.values(r).some((v) => String(v).toLowerCase().includes(q))))
  }, [cartao, busca])

  return (
    <div className="flex flex-col gap-4 px-4">
      <PageBanner titulo="Reservas pendentes de pagamento" subtitulo="Sessões com débitos não pagos" className="-mx-4 min-h-44 p-8 min-[600px]:items-start [&>div:last-child]:self-end" acoes={<Button variant="outline" className="h-9 rounded-xl border-primary-foreground/40 bg-transparent uppercase">Filtros aplicados</Button>} />
      <div className="mt-9">
        <GuideAccordion titulo="Como ler este relatório">{guia}</GuideAccordion>
      </div>
      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        {cartoesDebito.map((c, i) => (
          <CartaoDebito
            key={c.id}
            icone={icones[i]}
            tom={tons[i]}
            valor={contagens[i]}
            sufixo={c.sufixo}
            rotulo={c.rotulo}
            descricao={c.descricao}
            selecionado={cartao === c.id}
            onClick={() => setCartao(c.id)}
          />
        ))}
      </div>
      <h2 className="mt-6 text-lg font-semibold">Reservas em débito</h2>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={busca} onChange={(e) => setBusca(e.target.value)} className="max-w-42.5 flex-1" />
        <ExportMenu />
      </div>
      <div className="flex h-12 items-center rounded-t-2xl border border-b-0 border-dashed px-4 text-xs text-muted-foreground">Arraste aqui para definir grupos de linhas</div>
      <DataGrid colunas={colunas} linhas={linhas} chave={(l) => l.id} rodape={`Linhas : ${linhas.length}`}
        className="flex min-h-101 flex-col rounded-t-none [&>div]:flex-1" />
      <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
      <GuideAccordion titulo="Como ler este relatório" tingido={false}>
        {guia}
      </GuideAccordion>
    </div>
  )
}
