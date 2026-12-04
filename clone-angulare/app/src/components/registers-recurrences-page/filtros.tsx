import { Filter } from 'lucide-react'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { ATIVIDADES, PROFISSIONAIS, SALAS, SERVICOS } from './dados'

export interface EstadoFiltros {
  sala: string
  atividade: string
  profissional: string
  servico: string
  visualizacao: string
  ativo: string
}

interface FiltrosProps {
  valor: EstadoFiltros
  onChange: (v: EstadoFiltros) => void
}

export function Filtros({ valor, onChange }: FiltrosProps) {
  const set = (k: keyof EstadoFiltros) => (v: string) => onChange({ ...valor, [k]: v })
  return (
    <section className="rounded-xl border p-4">
      <h2 className="flex items-center gap-1.5 pb-3 text-[10.5px] font-bold tracking-[0.2px] uppercase">
        <Filter className="size-3.5" />
        Filtros
      </h2>
      <div className="grid gap-x-2 gap-y-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        <FloatingField rotulo="Selecione a sala" opcoes={SALAS} valor={valor.sala} onValorChange={set('sala')} limpavel />
        <FloatingField rotulo="Selecione a atividade" opcoes={ATIVIDADES} valor={valor.atividade} onValorChange={set('atividade')} limpavel />
        <FloatingField rotulo="Selecione o profissional" opcoes={PROFISSIONAIS} valor={valor.profissional} onValorChange={set('profissional')} limpavel />
        <FloatingField rotulo="Selecione o serviço" opcoes={SERVICOS} valor={valor.servico} onValorChange={set('servico')} limpavel />
        <div className="flex flex-col justify-center gap-1">
          <span className="text-[10.5px] font-bold tracking-[0.2px] uppercase">Visualização</span>
          <div role="radiogroup" aria-label="Visualização" className="flex items-center gap-2 text-sm">
            {[
              { valor: 'recorrencias', rotulo: 'Recorrências' },
              { valor: 'avulsas', rotulo: 'Avulsas' },
            ].map((o) => (
              <label key={o.valor} className="flex h-[22px] cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="visualizacao"
                  value={o.valor}
                  checked={valor.visualizacao === o.valor}
                  onChange={() => set('visualizacao')(o.valor)}
                  className="size-4 accent-primary"
                />
                {o.rotulo}
              </label>
            ))}
          </div>
        </div>
        <FloatingField rotulo="Ativo" opcoes={['Sim', 'Não']} valor={valor.ativo} onValorChange={set('ativo')} />
      </div>
    </section>
  )
}
