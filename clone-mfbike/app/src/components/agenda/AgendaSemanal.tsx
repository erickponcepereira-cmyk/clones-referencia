import { useMemo, useState } from 'react'
import { FiltrosAgenda } from './FiltrosAgenda'
import { GradeHoraria } from './GradeHoraria'
import { ListaDoDia } from './ListaDoDia'
import { SeletorDeDias } from './SeletorDeDias'
import { passaFiltros, sessoesDoDia, type Disponibilidade, type SessaoNoDia, type Turno } from './helpers'

/** Aba 1: filtros, seletor de dias e grade semanal (desktop) ou lista do dia (celular). */
export function AgendaSemanal() {
  const [turno, setTurno] = useState<Turno>('todos')
  const [disp, setDisp] = useState<Disponibilidade>('todos')
  const [semana, setSemana] = useState(0)
  const [dia, setDia] = useState(0)
  const [agendados, setAgendados] = useState<Set<string>>(new Set())

  const colunas = useMemo(
    () => Array.from({ length: 7 }, (_, d) => sessoesDoDia(semana, d, agendados).filter((x) => passaFiltros(x, turno, disp))),
    [semana, agendados, turno, disp],
  )

  const alternarReserva = (item: SessaoNoDia) => {
    setAgendados((atual) => {
      const novo = new Set(atual)
      if (novo.has(item.chave)) novo.delete(item.chave)
      else novo.add(item.chave)
      return novo
    })
  }

  return (
    <div className="relative flex w-full flex-col gap-4 px-3 py-6 md:mx-18 md:w-auto md:gap-6 md:px-0 md:py-7">
      <FiltrosAgenda turno={turno} disp={disp} onTurno={setTurno} onDisp={setDisp} />
      <SeletorDeDias semana={semana} dia={dia} onSemana={setSemana} onDia={setDia} />
      <div className="hidden md:block">
        <GradeHoraria colunas={colunas} onAcao={alternarReserva} />
      </div>
      <div className="md:hidden">
        <ListaDoDia itens={colunas[dia]} onAcao={alternarReserva} />
      </div>
    </div>
  )
}
