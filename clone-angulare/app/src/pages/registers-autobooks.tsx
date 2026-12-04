import { useMemo, useState } from 'react'
import { Info, RefreshCw, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { SwitchRow } from '@/components/compartilhados/switch-row'
import { QuadroTurmas } from '@/components/registers-autobooks/quadro-turmas'
import { atividades, profissionais, servicos, turmasIniciais } from '@/components/registers-autobooks/turmas-fixture'

export default function RegistersAutobooksPage() {
  const [turmas, setTurmas] = useState(turmasIniciais)
  const [busca, setBusca] = useState('')
  const [atividade, setAtividade] = useState('')
  const [servico, setServico] = useState('')
  const [profissional, setProfissional] = useState('')
  const [inativos, setInativos] = useState(false)

  const visiveis = useMemo(
    () =>
      turmas.filter(
        (t) =>
          (inativos || t.ativa) &&
          (!atividade || t.atividade === atividade) &&
          (!servico || t.servico === servico) &&
          (!profissional || t.profissional === profissional) &&
          (!busca || `${t.nome} ${t.pessoas.map((p) => p.nome).join(' ')}`.toLowerCase().includes(busca.toLowerCase())),
      ),
    [turmas, busca, atividade, servico, profissional, inativos],
  )

  function mover(pessoaId: number, destinoId: number) {
    setTurmas((atual) => {
      const pessoa = atual.flatMap((t) => t.pessoas).find((p) => p.id === pessoaId)
      if (!pessoa) return atual
      return atual.map((t) => {
        const sem = t.pessoas.filter((p) => p.id !== pessoaId)
        return t.id === destinoId ? { ...t, pessoas: [...sem, pessoa] } : { ...t, pessoas: sem }
      })
    })
  }

  function recarregar() {
    setTurmas(turmasIniciais)
    setBusca('')
    setAtividade('')
    setServico('')
    setProfissional('')
  }

  return (
    <div className="flex flex-col gap-4">
      <PageBanner
        titulo="Turmas"
        subtitulo="Veja as turmas e as pessoas com reserva automática em cada uma."
        className="min-[600px]:flex-wrap min-[600px]:items-start min-[600px]:gap-6 min-[600px]:px-10 min-[600px]:py-8 min-[600px]:[&>div:first-child]:basis-full min-[600px]:[&>div:last-child]:w-full min-[600px]:[&_h1]:text-3xl min-[600px]:[&_h1]:leading-9 min-[600px]:[&_h1]:font-bold min-[600px]:[&_p]:mt-2"
        acoes={
          <div className="flex w-full flex-col gap-2 min-[600px]:flex-row min-[600px]:items-center">
            <div className="relative min-[600px]:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
              <FloatingField rotulo="Filtro amplo" valor={busca} onValorChange={setBusca} className="[&_input]:pl-9 [&_label]:left-9" />
            </div>
            <FloatingField rotulo="Atividade" valor={atividade} onValorChange={setAtividade} opcoes={atividades} className="min-[600px]:w-45" />
            <FloatingField rotulo="Serviço" valor={servico} onValorChange={setServico} opcoes={servicos} className="min-[600px]:w-45" />
            <FloatingField rotulo="Profissional" valor={profissional} onValorChange={setProfissional} opcoes={profissionais} className="min-[600px]:w-45" />
            <div className="flex items-center justify-between min-[600px]:contents">
              <SwitchRow titulo="Mostrar inativos" marcado={inativos} onMarcadoChange={setInativos} className="h-5.25 min-h-0 w-37.5 gap-2" />
              <Button type="button" variant="secondary" size="icon" aria-label="Recarregar" onClick={recarregar} className="size-10.5 rounded-xl min-[600px]:ml-auto">
                <RefreshCw className="size-4" />
              </Button>
            </div>
          </div>
        }
      />
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Info className="size-4" />
        Arraste uma pessoa entre turmas para movê-la
      </p>
      <QuadroTurmas turmas={visiveis} onMover={mover} />
    </div>
  )
}
