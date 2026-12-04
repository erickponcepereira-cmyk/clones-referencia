import type { AgendaConfig, Sessao } from './tipos'

/** Semana sintetica fixa (2026-11-23 a 2026-11-29) para o clone ser deterministico. */
const DIA_BASE = new Date('2026-11-23T00:00:00')
const HORAS = [6, 7, 9, 12, 17, 18, 19, 20]

const iso = (dia: number, hora: number, min = 0) => {
  const d = new Date(DIA_BASE)
  d.setDate(d.getDate() + dia)
  d.setHours(hora, min, 0, 0)
  return d.toISOString()
}

export const agendaConfigs: AgendaConfig[] = [
  { id: 'ac1', titulo: 'Agenda regular', ativo: true, ordem: 1, agruparPor: 'turno', mostrarRegulares: true, mostrarEspeciais: false, diaInicialDesktop: 0 },
  { id: 'ac2', titulo: 'Eventos especiais', ativo: true, ordem: 2, agruparPor: 'nenhum', mostrarRegulares: false, mostrarEspeciais: true, diaInicialDesktop: 0 },
]

export const sessoes: Sessao[] = Array.from({ length: 7 }, (_, dia) => dia).flatMap((dia) =>
  HORAS.map((hora, idx): Sessao => {
    const n = dia * HORAS.length + idx
    const lotada = n % 7 === 3
    return {
      id: `se${n + 1}`,
      token: `tok-${n + 1}`,
      atividadeId: `a${(n % 3) + 1}`,
      instrutorId: `i${(n % 5) + 1}`,
      salaId: `s${(n % 2) + 1}`,
      servicoId: 'sv1',
      nome: `Aula ${n + 1}`,
      tipo: 'regular',
      inicio: iso(dia, hora),
      fim: iso(dia, hora, 50),
      duracaoMin: 50,
      vagasMax: 20,
      vagasBloqueadas: 0,
      vagasOcupadas: lotada ? 20 : (n * 3) % 17,
      fechadaEm: n % 23 === 5 ? iso(dia, hora - 1) : null,
      listaEspera: lotada && n % 2 === 0,
      exibirInstrutor: true,
      cor: 'var(--primary)',
      tags: [],
    }
  }),
)
