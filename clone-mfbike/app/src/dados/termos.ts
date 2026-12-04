import type { Candidatura, Reserva, SecaoTermos } from './tipos'

export const secoesTermos: SecaoTermos[] = [
  { id: 'objeto', titulo: '1. Objeto', paragrafos: ['Texto juridico de exemplo. Substitua pelos termos reais do usuario.', 'Segundo paragrafo sintetico do objeto dos termos.'] },
  { id: 'cadastro', titulo: '2. Cadastro', paragrafos: ['Texto sintetico sobre cadastro e responsabilidade pelas informacoes.'] },
  { id: 'reservas', titulo: '3. Reservas e cancelamentos', paragrafos: ['Texto sintetico sobre prazos de reserva e cancelamento.'] },
  { id: 'pagamentos', titulo: '4. Pagamentos', paragrafos: ['Texto sintetico sobre formas de pagamento e validade de creditos.'] },
  { id: 'privacidade', titulo: '5. Privacidade', paragrafos: ['Texto sintetico sobre tratamento de dados pessoais.'] },
]

export const reservas: Reserva[] = []
export const candidaturas: Candidatura[] = []
