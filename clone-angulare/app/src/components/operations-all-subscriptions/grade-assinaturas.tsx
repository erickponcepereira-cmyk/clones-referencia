import { useMemo, useState } from 'react'
import { Banknote, CheckCircle2, Clock, Filter, Layers, RefreshCw, Repeat, Rows3, Search, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatCard } from '@/components/compartilhados/stat-card'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { SwitchRow } from '@/components/compartilhados/switch-row'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { assinaturas, cartoes, opcoesCobranca, opcoesProduto, opcoesRecorrencia, opcoesStatus, type Assinatura } from './dados-assinaturas'

const icones = [Layers, CheckCircle2, TriangleAlert, Banknote, Clock]
const tons = ['laranja', 'verde', 'laranja', 'verde', 'cinza'] as const

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const colunas: ColunaGrid<Assinatura>[] = [
  { id: 'acoes', titulo: 'Ações', largura: 220, fixa: true, valor: () => '' },
  { id: 'numero', titulo: 'Número', largura: 180, valor: (l) => l.numero },
  { id: 'status', titulo: 'Status', largura: 180, valor: (l) => l.status },
  { id: 'cliente', titulo: 'Cliente', largura: 180, valor: (l) => l.cliente },
  { id: 'produto', titulo: 'Produto', largura: 180, valor: (l) => l.produto },
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'valor', titulo: 'Valor', largura: 180, valor: (l) => l.valor, celula: (l) => moeda.format(l.valor) },
  { id: 'parcela', titulo: 'Parcela atual', largura: 180, valor: (l) => l.parcela },
]

export function GradeAssinaturas() {
  const [busca, setBusca] = useState('')
  const [cobranca, setCobranca] = useState('Todas')
  const [status, setStatus] = useState('Ativas')
  const [recorrencia, setRecorrencia] = useState('')
  const [produto, setProduto] = useState('')
  const [soPendencias, setSoPendencias] = useState(false)
  const [soSemSaldo, setSoSemSaldo] = useState(false)
  const [cartao, setCartao] = useState('total')

  const contagens = useMemo(
    () => [
      assinaturas.length,
      assinaturas.filter((a) => a.status === 'Ativa').length,
      assinaturas.filter((a) => a.pendencias).length,
      assinaturas.filter((a) => a.cobradaNoMes).length,
      assinaturas.filter((a) => !a.cobradaNoMes).length,
    ],
    [],
  )

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return assinaturas.filter(
      (a) =>
        (!q || Object.values(a).some((v) => String(v).toLowerCase().includes(q))) &&
        (!soPendencias || a.pendencias) &&
        (!soSemSaldo || a.semSaldo) &&
        (cartao !== 'ativas' || a.status === 'Ativa') &&
        (cartao !== 'pendencias' || a.pendencias) &&
        (cartao !== 'cobradas' || a.cobradaNoMes) &&
        (cartao !== 'pendentes' || !a.cobradaNoMes) &&
        (!produto || produto === 'Todos' || a.produto === produto),
    )
  }, [busca, soPendencias, soSemSaldo, cartao, produto])

  const limpar = () => {
    setBusca('')
    setCobranca('Todas')
    setStatus('Ativas')
    setRecorrencia('')
    setProduto('')
    setSoPendencias(false)
    setSoSemSaldo(false)
    setCartao('total')
  }

  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-4xl bg-linear-to-br from-primary to-primary/70 p-4 text-primary-foreground">
        <div className="flex items-start gap-2">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15">
            <Repeat className="size-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl leading-6.5 font-semibold">Todas as assinaturas</h1>
            <p className="text-base opacity-80">Visualize e gerencie as assinaturas ativas</p>
          </div>
        </div>
        <div className="mt-1 flex flex-col gap-3 min-[1024px]:flex-row min-[1024px]:items-center">
          <div className="relative min-w-0 min-[1024px]:w-54.5">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input aria-label="Filtro amplo" placeholder="Filtro amplo" value={busca} onChange={(e) => setBusca(e.target.value)} className="h-10 rounded-xl pl-9" />
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3 min-[600px]:grid-cols-2 min-[1024px]:flex min-[1024px]:flex-wrap">
            <FloatingField rotulo="Cobrança no mês" valor={cobranca} onValorChange={setCobranca} opcoes={opcoesCobranca} className="min-[1024px]:w-45" />
            <FloatingField rotulo="Status" valor={status} onValorChange={setStatus} opcoes={opcoesStatus} className="min-[1024px]:w-35" />
            <FloatingField rotulo="Tipo de recorrência" valor={recorrencia} onValorChange={setRecorrencia} opcoes={opcoesRecorrencia} className="min-[1024px]:w-55" />
            <FloatingField rotulo="Produto" valor={produto} onValorChange={setProduto} opcoes={opcoesProduto} className="min-[1024px]:w-56" />
          </div>
        </div>
        <div className="flex flex-col gap-3 min-[600px]:flex-row min-[600px]:gap-3">
          <SwitchRow titulo="Somente com pendências financeiras" marcado={soPendencias} onMarcadoChange={setSoPendencias} className="min-h-5 w-auto" />
          <SwitchRow titulo="Somente sem saldo" marcado={soSemSaldo} onMarcadoChange={setSoSemSaldo} className="min-h-5 w-auto" />
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button variant="outline" size="icon" aria-label="Atualizar" className="size-8.5 rounded-xl" onClick={limpar}>
            <RefreshCw className="size-4" />
          </Button>
          <ExportMenu />
          <Button variant="outline" className="h-9 min-w-45 gap-2 rounded-xl">
            <Filter className="size-4" />
            Filtros aplicados
          </Button>
        </div>
      </section>

      <div className="flex flex-col gap-7 p-4 min-[1024px]:px-8 min-[1024px]:pt-12.5 min-[1024px]:pb-8">
      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-5">
        {cartoes.map((c, i) => (
          <StatCard
            key={c.id}
            rotulo={c.rotulo}
            valor={contagens[i]}
            icone={icones[i]}
            tom={tons[i]}
            selecionado={cartao === c.id}
            onSelecionar={() => setCartao(c.id)}
            className="min-h-26 p-5"
          />
        ))}
      </div>

      <div role="listbox" aria-label="Grupos de linhas" className="flex h-12 items-center gap-2 rounded-xl border border-dashed px-4 text-sm text-muted-foreground">
        <Rows3 className="size-4" />
        Arraste aqui para definir grupos de linhas
      </div>
      <DataGrid colunas={colunas} linhas={linhas} chave={(l) => l.id} vazio="Nenhum registro para mostrar" rodape={`Linhas : ${linhas.length}`} className="min-h-101" />
      </div>
    </div>
  )
}
