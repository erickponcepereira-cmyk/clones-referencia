/** Fixtures sintéticas das telas da leva 2 e 3. Nenhum valor real. */

export interface SessaoAgenda {
  id: number
  titulo: string
  inicio: string
  instrutor: string
  sala: string
  vagas: number
  reservas: number
  status: 'aberta' | 'lotada' | 'cancelada'
}

export interface ProdutoVenda {
  id: number
  nome: string
  categoria: string
  preco: number
}

export interface ClienteResumo {
  id: number
  nome: string
  email: string
  telefone: string
  ativo: boolean
}

export interface VendaResumo {
  id: number
  clienteId: number
  produto: string
  valor: number
  data: string
  pago: boolean
}

export interface Instrutor {
  id: number
  nome: string
  ativo: boolean
  sessoesNoMes: number
}

export interface PagamentoInstrutor {
  id: number
  instrutorId: number
  competencia: string
  valor: number
  pago: boolean
}

export interface Prospecto {
  id: number
  nome: string
  telefone: string
  origem: string
  criadoEm: string
  consentimento: boolean
}

export interface Recorrencia {
  id: number
  titulo: string
  diaSemana: number
  horaInicio: string
  horaFim: string
  instrutorId: number
}

export interface Autobook {
  id: number
  titulo: string
  ativo: boolean
  diasAntecedencia: number
}

export interface PapelAcesso {
  id: number
  nome: string
  tipo: 'franqueadora' | 'unidade'
  ativo: boolean
  permissoes: string[]
}

export interface Assinatura {
  id: number
  clienteId: number
  plano: string
  valorMensal: number
  situacao: 'ativa' | 'inadimplente' | 'cancelada'
  proximaCobranca: string | null
}

export interface RegistroAuditoria {
  id: number
  usuarioId: number
  acao: string
  recurso: string
  dataHora: string
}

export interface Treinamento {
  id: number
  titulo: string
  duracaoMin: number
}

export interface Integracao {
  id: number
  nome: string
  conectada: boolean
  experimental: boolean
}

export interface LinhaRelatorio {
  id: number
  sessao: string
  dia: string
  ocupacao: number
  reservas: number
  presentes: number
  faltas: number
}

export const sessoesAgenda: SessaoAgenda[] = [
  { id: 1, titulo: 'Turma A', inicio: '2026-01-05T08:00', instrutor: 'Instrutor 1', sala: 'Sala 1', vagas: 12, reservas: 9, status: 'aberta' },
  { id: 2, titulo: 'Turma B', inicio: '2026-01-05T10:00', instrutor: 'Instrutor 2', sala: 'Sala 2', vagas: 10, reservas: 10, status: 'lotada' },
  { id: 3, titulo: 'Turma C', inicio: '2026-01-06T18:30', instrutor: 'Instrutor 1', sala: 'Sala 1', vagas: 15, reservas: 0, status: 'cancelada' },
]

export const produtosVenda: ProdutoVenda[] = [
  { id: 1, nome: 'Pacote 10 aulas', categoria: 'Pacotes', preco: 300 },
  { id: 2, nome: 'Aula avulsa', categoria: 'Avulsos', preco: 40 },
  { id: 3, nome: 'Plano mensal', categoria: 'Planos', preco: 180 },
]

export const clientesResumo: ClienteResumo[] = [
  { id: 1, nome: 'Cliente Um', email: 'cliente1@exemplo.test', telefone: '+55 11 90000-0001', ativo: true },
  { id: 2, nome: 'Cliente Dois', email: 'cliente2@exemplo.test', telefone: '+55 11 90000-0002', ativo: true },
  { id: 3, nome: 'Cliente Três', email: 'cliente3@exemplo.test', telefone: '+55 11 90000-0003', ativo: false },
]

export const vendasResumo: VendaResumo[] = [
  { id: 1, clienteId: 1, produto: 'Pacote 10 aulas', valor: 300, data: '2026-01-03', pago: true },
  { id: 2, clienteId: 2, produto: 'Plano mensal', valor: 180, data: '2026-01-04', pago: false },
]

export const instrutores: Instrutor[] = [
  { id: 1, nome: 'Instrutor 1', ativo: true, sessoesNoMes: 22 },
  { id: 2, nome: 'Instrutor 2', ativo: true, sessoesNoMes: 18 },
  { id: 3, nome: 'Instrutor 3', ativo: false, sessoesNoMes: 0 },
]

export const pagamentosInstrutor: PagamentoInstrutor[] = [
  { id: 1, instrutorId: 1, competencia: '2025-12', valor: 1100, pago: true },
  { id: 2, instrutorId: 2, competencia: '2025-12', valor: 900, pago: false },
]

export const prospectos: Prospecto[] = [
  { id: 1, nome: 'Prospecto Um', telefone: '+55 11 90000-0101', origem: 'Indicação', criadoEm: '2026-01-02', consentimento: true },
  { id: 2, nome: 'Prospecto Dois', telefone: '+55 11 90000-0102', origem: 'Redes sociais', criadoEm: '2026-01-03', consentimento: false },
]

export const recorrencias: Recorrencia[] = [
  { id: 1, titulo: 'Turma A semanal', diaSemana: 1, horaInicio: '08:00', horaFim: '09:00', instrutorId: 1 },
  { id: 2, titulo: 'Turma B semanal', diaSemana: 3, horaInicio: '18:00', horaFim: '19:00', instrutorId: 2 },
]

export const autobooks: Autobook[] = [
  { id: 1, titulo: 'Reserva automática A', ativo: true, diasAntecedencia: 7 },
  { id: 2, titulo: 'Reserva automática B', ativo: false, diasAntecedencia: 3 },
]

export const papeisAcesso: PapelAcesso[] = [
  { id: 1, nome: 'Administrador', tipo: 'franqueadora', ativo: true, permissoes: ['ler', 'editar', 'excluir'] },
  { id: 2, nome: 'Recepção', tipo: 'unidade', ativo: true, permissoes: ['ler'] },
]

export const assinaturas: Assinatura[] = [
  { id: 1, clienteId: 1, plano: 'Plano mensal', valorMensal: 180, situacao: 'ativa', proximaCobranca: '2026-02-01' },
  { id: 2, clienteId: 2, plano: 'Plano mensal', valorMensal: 180, situacao: 'inadimplente', proximaCobranca: null },
]

export const registrosAuditoria: RegistroAuditoria[] = [
  { id: 1, usuarioId: 1, acao: 'criar', recurso: 'sessao', dataHora: '2026-01-05 09:00' },
  { id: 2, usuarioId: 4, acao: 'editar', recurso: 'cliente', dataHora: '2026-01-05 09:30' },
]

export const treinamentos: Treinamento[] = [
  { id: 1, titulo: 'Primeiros passos', duracaoMin: 8 },
  { id: 2, titulo: 'Agenda e reservas', duracaoMin: 12 },
]

export const integracoes: Integracao[] = [
  { id: 1, nome: 'Integração A', conectada: true, experimental: false },
  { id: 2, nome: 'Integração B', conectada: false, experimental: true },
]

export const linhasRelatorio: LinhaRelatorio[] = [
  { id: 1, sessao: 'Turma A', dia: '2026-01-05', ocupacao: 75, reservas: 9, presentes: 8, faltas: 1 },
  { id: 2, sessao: 'Turma B', dia: '2026-01-05', ocupacao: 100, reservas: 10, presentes: 10, faltas: 0 },
  { id: 3, sessao: 'Turma C', dia: '2026-01-06', ocupacao: 0, reservas: 0, presentes: 0, faltas: 0 },
]
