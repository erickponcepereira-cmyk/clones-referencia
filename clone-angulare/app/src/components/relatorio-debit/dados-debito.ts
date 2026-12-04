export type SituacaoDebito = 'aberto' | 'aguardando' | 'presenca' | 'falta'

export interface ReservaDebito {
  id: number
  unidade: string
  email: string
  status: string
  situacao: SituacaoDebito
  emDebito: boolean
  parceiro: string
  plano1: string
  plano2: string
  atividade: string
}

/** Valores sintéticos. */
export const reservasDebito: ReservaDebito[] = [
  { id: 1, unidade: 'Unidade Centro', email: 'pessoa.exemplo@example.com', status: 'Cancelado tardio', situacao: 'falta', emDebito: true, parceiro: 'Parceiro A', plano1: 'Plano Mensal', plano2: '-', atividade: 'Atividade A' },
  { id: 2, unidade: 'Unidade Centro', email: 'cliente.dois@example.com', status: 'Presença sem pagamento', situacao: 'presenca', emDebito: true, parceiro: 'Parceiro B', plano1: 'Plano Trimestral', plano2: 'Plano Avulso', atividade: 'Atividade B' },
  { id: 3, unidade: 'Unidade Norte', email: 'cliente.tres@example.com', status: 'Aguardando sessão', situacao: 'aguardando', emDebito: true, parceiro: 'Parceiro A', plano1: 'Plano Mensal', plano2: '-', atividade: 'Atividade C' },
]

export const cartoesDebito: { id: string; filtro: SituacaoDebito | null; rotulo: string; descricao: string; sufixo?: string }[] = [
  { id: 'abertos', filtro: null, rotulo: 'Débitos em aberto', descricao: 'Reservas com pagamento pendente' },
  { id: 'pessoas', filtro: null, rotulo: 'Usuários devedores', descricao: 'Pessoas distintas com pendência', sufixo: 'pessoas' },
  { id: 'aguardando', filtro: 'aguardando', rotulo: 'Aguardando a sessão', descricao: 'Reserva feita, sessão ainda não realizada' },
  { id: 'presenca', filtro: 'presenca', rotulo: 'Presenças com débito', descricao: 'Check-in feito sem pagamento' },
  { id: 'falta', filtro: 'falta', rotulo: 'Faltas e cancelamentos tardios', descricao: 'Não compareceu ou cancelou fora do prazo' },
]
