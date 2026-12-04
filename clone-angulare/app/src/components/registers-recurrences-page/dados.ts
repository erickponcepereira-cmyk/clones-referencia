export interface Recorrencia {
  id: number
  dia: number // 0 = domingo
  inicio: string // hh:mm
  fim: string
  atividade: string
  profissional: string
  sala: string
  servico: string
  ativo: boolean
}

export const SALAS = ['Sala A', 'Sala B']
export const ATIVIDADES = ['Atividade 1', 'Atividade 2']
export const PROFISSIONAIS = ['Profissional 1', 'Profissional 2', 'Profissional 3', 'Profissional 4', 'Profissional 5', 'Profissional 6']
export const SERVICOS = ['Serviço 1', 'Serviço 2']
export const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
export const HORA_INICIAL = 5
export const HORA_FINAL = 20
export const ALTURA_HORA = 64

type Linha = [number, string, string, number]

const grade: Linha[] = [
  [0, '08:00', '08:45', 0],
  [0, '09:00', '09:45', 0],
  [6, '08:00', '08:45', 0],
  [6, '09:00', '09:45', 0],
  ...[1, 3, 5].flatMap((d): Linha[] => [
    [d, '05:10', '05:55', 1],
    [d, '18:00', '18:45', 2],
    [d, '19:00', '19:45', 3],
    [d, '20:00', '20:45', 4],
  ]),
  ...[2, 4].flatMap((d): Linha[] => [
    [d, '07:30', '08:15', 5],
    [d, '16:00', '16:45', 2],
    [d, '19:00', '19:45', 3],
    [d, '20:00', '20:45', 5],
  ]),
]

export const recorrencias: Recorrencia[] = grade.map(([dia, inicio, fim, p], i) => ({
  id: i + 1,
  dia,
  inicio,
  fim,
  atividade: ATIVIDADES[0],
  profissional: PROFISSIONAIS[p],
  sala: SALAS[0],
  servico: SERVICOS[0],
  ativo: true,
}))

export function minutos(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
