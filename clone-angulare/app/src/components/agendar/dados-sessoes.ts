export interface SessaoAgenda {
  id: number
  estado: string
  descricao: string
  dia: string
  data: string
  hora: string
  instrutor: string
  atividade: string
  sala: string
  reservas: number
  capacidade: number
  visivelApos: string | null
  ativa: boolean
  rotuloAcao: string
}

const instrutores = ['Instrutor A', 'Instrutor B', 'Instrutor C', 'Instrutor D', 'Instrutor E']
const atividades = ['Atividade Alfa', 'Atividade Beta', 'Atividade Gama', 'Atividade Delta - turma avançada com nome longo']
const dias = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']

/** Fixture sintética: 40 sessões fictícias com a forma observada na grade. */
export const sessoes: SessaoAgenda[] = Array.from({ length: 40 }, (_, i) => {
  const ativa = i !== 6
  const capacidade = 10 + (i % 4) * 2
  return {
    id: i + 1,
    estado: 'Agendada',
    descricao: 'Sessão regular da grade semanal',
    dia: dias[i % 7],
    data: `${String(1 + (i % 28)).padStart(2, '0')}/12`,
    hora: `${String(6 + (i % 14)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`,
    instrutor: instrutores[i % instrutores.length],
    atividade: atividades[i % atividades.length],
    sala: 'Sala 1 @ Unidade Exemplo',
    reservas: ativa ? (i * 3) % (capacidade + 1) : 0,
    capacidade,
    visivelApos: null,
    ativa,
    rotuloAcao: ativa ? 'Abrir' : 'Inativa',
  }
})
