export interface LinhaBooking {
  id: number
  unidade: string
  atividade: string
  horaSessao: string
  nomeSessao: string
  profissional: string
  sala: string
  horarioFixo: string
  parceiro: string
}

const unidades = ['UN-01', 'UN-02', 'UN-03']
const atividades = ['Atividade A', 'Atividade B', 'Atividade C', 'Atividade D']
const salas = ['Sala 1', 'Sala 2', 'Sala 3']
const parceiros = ['Parceiro 1', 'Parceiro 2', 'Parceiro 3', 'Sem parceiro']

const dois = (n: number) => String(n).padStart(2, '0')

/** Quantidade de linhas sintéticas (a referência virtualiza ~1500). */
export const TOTAL_BOOKINGS = 1500

/** Valores sintéticos e determinísticos. */
export const linhasBookings: LinhaBooking[] = Array.from({ length: TOTAL_BOOKINGS }, (_, i) => {
  const dia = 1 + (i % 28)
  const hora = 6 + (i % 14)
  const min = (i % 4) * 15
  return {
    id: i + 1,
    unidade: unidades[i % unidades.length],
    atividade: atividades[i % atividades.length],
    horaSessao: `${dois(dia)}/11/2026, ${dois(hora)}:${dois(min)}`,
    nomeSessao: `Sessão ${atividades[i % atividades.length].slice(-1)} ${dois(hora)}h`,
    profissional: `Profissional ${(i % 7) + 1}`,
    sala: salas[i % salas.length],
    horarioFixo: i % 5 === 0 ? 'Sim' : 'Não',
    parceiro: parceiros[i % parceiros.length],
  }
})
