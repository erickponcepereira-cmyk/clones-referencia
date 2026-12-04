import { atividades, instrutores, sessoes } from '@/dados'
import type { Atividade, Instrutor, Sessao } from '@/dados'

/** Inicio da semana sintetica e "agora" fixo, para o clone ser deterministico. */
export const DIA_BASE = new Date('2026-11-23T00:00:00')
/** Primeiro dia exibido (a captura de referencia comeca numa quinta) e "agora" no mesmo dia. */
export const DIA_INICIAL = new Date('2026-11-19T00:00:00')
export const AGORA = new Date('2026-11-19T12:30:00')
export const SEMANAS_EXIBIDAS = 4
export const HORA_INICIAL = 5
export const HORA_FINAL = 21

export const DIAS_SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
export const MESES_ABREV = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
export const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

export type Turno = 'todos' | 'manha' | 'tarde' | 'noite'
export type Disponibilidade = 'todos' | 'disponivel' | 'indisponivel' | 'agendado'
export type EstadoSessao = 'reservavel' | 'espera' | 'lotada' | 'finalizado' | 'sala-fechada' | 'agendado'

export const TURNOS: { id: Exclude<Turno, 'todos'>; nome: string; faixa: string; de: number; ate: number }[] = [
  { id: 'manha', nome: 'manhã', faixa: '05h - 12h', de: 5, ate: 12 },
  { id: 'tarde', nome: 'tarde', faixa: '13h - 17h', de: 13, ate: 17 },
  { id: 'noite', nome: 'noite', faixa: '18h - 22h', de: 18, ate: 22 },
]

export type SessaoNoDia = {
  sessao: Sessao
  inicio: Date
  estado: EstadoSessao
  instrutor: Instrutor | undefined
  atividade: Atividade | undefined
  chave: string
}

export const pad = (n: number) => String(n).padStart(2, '0')

export function dataDoDia(semana: number, dia: number) {
  const d = new Date(DIA_INICIAL)
  d.setDate(d.getDate() + semana * 7 + dia)
  return d
}

export function estadoDe(s: Sessao, inicio: Date, agendado: boolean): EstadoSessao {
  if (agendado) return 'agendado'
  if (inicio < AGORA) return 'finalizado'
  if (s.fechadaEm) return 'sala-fechada'
  const livres = s.vagasMax - s.vagasBloqueadas - s.vagasOcupadas
  if (livres > 0) return 'reservavel'
  return s.listaEspera ? 'espera' : 'lotada'
}

/** Sessoes regulares de um dia da grade (a semana sintetica se repete). */
export function sessoesDoDia(semana: number, dia: number, agendados: Set<string>): SessaoNoDia[] {
  const data = dataDoDia(semana, dia)
  const resultado: SessaoNoDia[] = []
  for (const s of sessoes) {
    if (s.tipo !== 'regular') continue
    const orig = new Date(s.inicio)
    const meiaNoite = new Date(orig.getFullYear(), orig.getMonth(), orig.getDate())
    const diaOrig = Math.round((meiaNoite.getTime() - DIA_BASE.getTime()) / 86400000)
    if (diaOrig !== dia) continue
    const inicio = new Date(data)
    inicio.setHours(orig.getHours(), orig.getMinutes(), 0, 0)
    const chave = `${s.id}:${semana}`
    resultado.push({
      sessao: s,
      inicio,
      chave,
      estado: estadoDe(s, inicio, agendados.has(chave)),
      instrutor: instrutores.find((i) => i.id === s.instrutorId),
      atividade: atividades.find((a) => a.id === s.atividadeId),
    })
  }
  return resultado.sort((a, b) => a.inicio.getTime() - b.inicio.getTime())
}

export function passaFiltros(x: SessaoNoDia, turno: Turno, disp: Disponibilidade) {
  const h = x.inicio.getHours()
  if (turno !== 'todos') {
    const t = TURNOS.find((t) => t.id === turno)!
    if (h < t.de || h > t.ate) return false
  }
  if (disp === 'disponivel') return x.estado === 'reservavel'
  if (disp === 'agendado') return x.estado === 'agendado'
  if (disp === 'indisponivel') return x.estado !== 'reservavel' && x.estado !== 'agendado'
  return true
}
