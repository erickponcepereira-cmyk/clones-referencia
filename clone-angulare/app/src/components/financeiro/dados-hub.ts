import {
  ArrowLeftRight, Banknote, Building2, CalendarClock, ChartNoAxesCombined, CloudDownload, CreditCard, FileSpreadsheet,
  FileText, Gift, Landmark, LayoutDashboard, ListTree, Network, Percent, ReceiptText, ScrollText, TrendingUp,
  UsersRound, WalletCards, type LucideIcon,
} from 'lucide-react'
import type { EstadoHubItem } from '@/components/compartilhados/hub-item'

export interface ItemHubFinanceiro {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
  estado?: EstadoHubItem
}

export interface GrupoHubFinanceiro {
  id: string
  titulo: string
  icone: LucideIcon
  coluna: 1 | 2 | 3
  itens: ItemHubFinanceiro[]
}

/** Fixture local: 6 grupos em 3 colunas (6 | 3, 3, 1 | 5, 1), 4 itens "em breve", textos genéricos. */
export const gruposFinanceiro: GrupoHubFinanceiro[] = [
  {
    id: 'principal', titulo: 'Financeiro', icone: Landmark, coluna: 1,
    itens: [
      { id: 'resumo', titulo: 'Resumo', descricao: 'Visão geral de saldos e movimentações', icone: LayoutDashboard },
      { id: 'plano-contas', titulo: 'Plano de contas', descricao: 'Árvore de contas usada em despesas e resultado', icone: ListTree },
      { id: 'taxas', titulo: 'Taxas', descricao: 'Consulte e configure taxas negociadas', icone: Percent, estado: 'em-breve' },
      { id: 'metodos', titulo: 'Métodos de pagamento', descricao: 'Defina a operadora de cada método e recalcule custos', icone: CreditCard },
      { id: 'remuneracao', titulo: 'Planos de remuneração', descricao: 'Regras, faixas e profissionais por unidade e atividade', icone: UsersRound },
      { id: 'comissao', titulo: 'Planos de comissão', descricao: 'Regras de comissionamento: percentuais, metas e bônus', icone: Banknote },
    ],
  },
  {
    id: 'bancario', titulo: 'Bancário', icone: Building2, coluna: 2,
    itens: [
      { id: 'contas', titulo: 'Contas', descricao: 'Gerencie contas e integrações', icone: Landmark, estado: 'em-breve' },
      { id: 'extrato', titulo: 'Extrato', descricao: 'Visualize e importe extratos das contas', icone: FileSpreadsheet, estado: 'em-breve' },
      { id: 'conciliacao', titulo: 'Conciliação', descricao: 'Concilie transações com operadoras', icone: ArrowLeftRight, estado: 'em-breve' },
    ],
  },
  {
    id: 'fiscal', titulo: 'Notas fiscais', icone: ReceiptText, coluna: 2,
    itens: [
      { id: 'controle-servico', titulo: 'Controle de serviço', descricao: 'Emissão e controle de notas de serviço', icone: ScrollText },
      { id: 'controle-produto', titulo: 'Controle de produto', descricao: 'Emissão, reenvio e cancelamento de notas de produto', icone: FileText },
      { id: 'notas', titulo: 'Notas emitidas', descricao: 'Relatório das notas de serviço eletrônicas', icone: ReceiptText },
    ],
  },
  {
    id: 'agregadores', titulo: 'Parceiros', icone: Network, coluna: 2,
    itens: [
      { id: 'repasses', titulo: 'Importar repasses', descricao: 'Importe relatórios mensais de parceiros e atualize reservas e pedidos', icone: CloudDownload },
    ],
  },
  {
    id: 'relatorios', titulo: 'Relatórios', icone: ChartNoAxesCombined, coluna: 3,
    itens: [
      { id: 'receber', titulo: 'Contas a receber', descricao: 'Parcelas e vencimentos do período', icone: WalletCards },
      { id: 'resultado', titulo: 'Resultado', descricao: 'Entradas, saídas e saldo do período, por conta', icone: TrendingUp },
      { id: 'cartas', titulo: 'Cartas de crédito', descricao: 'Emitidas, usadas, vencidas e saldo em aberto', icone: Gift },
      { id: 'antecipacoes', titulo: 'Antecipações', descricao: 'Gerencie antecipações de recebíveis', icone: CalendarClock },
      { id: 'pendentes', titulo: 'Reservas pendentes', descricao: 'Sessões com débitos não pagos', icone: ReceiptText },
    ],
  },
  {
    id: 'assinatura', titulo: 'Assinatura', icone: CreditCard, coluna: 3,
    itens: [
      { id: 'minha-conta', titulo: 'Minha conta', descricao: 'Portal da assinatura: contrato, pagamento e faturas', icone: WalletCards },
    ],
  },
]
