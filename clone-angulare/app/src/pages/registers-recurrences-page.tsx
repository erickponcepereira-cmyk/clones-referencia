import { useMemo, useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { toast } from 'sonner'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { BarraResultados } from '@/components/registers-recurrences-page/barra-resultados'
import { Filtros, type EstadoFiltros } from '@/components/registers-recurrences-page/filtros'
import { GradeSemanal } from '@/components/registers-recurrences-page/grade-semanal'
import { DIAS, recorrencias } from '@/components/registers-recurrences-page/dados'

export default function RegistersRecurrencesPagePage() {
  const [filtros, setFiltros] = useState<EstadoFiltros>({
    sala: 'Sala A',
    atividade: 'Atividade 1',
    profissional: '',
    servico: '',
    visualizacao: 'recorrencias',
    ativo: 'Sim',
  })
  const [busca, setBusca] = useState('')
  const [selecionados, setSelecionados] = useState<number[]>([])

  const itens = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return recorrencias.filter(
      (r) =>
        (!filtros.sala || r.sala === filtros.sala) &&
        (!filtros.atividade || r.atividade === filtros.atividade) &&
        (!filtros.profissional || r.profissional === filtros.profissional) &&
        (!filtros.servico || r.servico === filtros.servico) &&
        (!filtros.ativo || r.ativo === (filtros.ativo === 'Sim')) &&
        (!q || `${r.atividade} ${r.profissional} ${r.sala}`.toLowerCase().includes(q)),
    )
  }, [filtros, busca])

  const alternar = (id: number) => setSelecionados((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  return (
    <div className="flex flex-col gap-4">
      <PageBanner titulo="Recorrências" subtitulo="Gerencie as recorrências de sessões e suas reservas." icone={CalendarClock} />
      <Filtros valor={filtros} onChange={setFiltros} />
      <BarraResultados
        total={itens.length}
        busca={busca}
        onBusca={setBusca}
        onSelecionarTodas={() => setSelecionados(selecionados.length === itens.length ? [] : itens.map((r) => r.id))}
        onNova={() => toast('Nova recorrência')}
        onAtualizar={() => setSelecionados([])}
      />
      <GradeSemanal
        itens={itens}
        selecionados={selecionados}
        onCelula={(dia, hora) => toast(`Criar horário: ${DIAS[dia]} ${String(hora).padStart(2, '0')}:00`)}
        onEditar={(r) => toast(`Editar recorrência ${r.inicio} - ${r.fim}`)}
        onSelecionar={alternar}
      />
    </div>
  )
}
