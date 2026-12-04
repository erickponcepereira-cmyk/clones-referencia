import {
  BarChart3, CreditCard, FileText, Gift, Package, ShoppingCart, Store, Users, Wallet,
  CheckCircle2, Calculator, Boxes, PackageX, Receipt, type LucideIcon,
} from 'lucide-react'

export interface ItemVendas {
  id: string
  icone: LucideIcon
  titulo: string
  descricao: string
}

export interface GrupoVendas {
  id: string
  titulo: string
  icone: LucideIcon
  itens: ItemVendas[]
}

/** Fixture sintética: 3 grupos, 14 itens. */
export const gruposVendas: GrupoVendas[] = [
  {
    id: 'vendas',
    titulo: 'Vendas',
    icone: ShoppingCart,
    itens: [
      { id: 'vender', icone: Store, titulo: 'Vender', descricao: 'Registre vendas e processe pagamentos no ponto de venda' },
      { id: 'aprovacoes', icone: CheckCircle2, titulo: 'Aprovações', descricao: 'Gerencie pedidos pendentes de aprovação' },
      { id: 'caixa', icone: Calculator, titulo: 'Fechamento de caixa', descricao: 'Consulte o movimento de caixa de um dia' },
      { id: 'comissoes', icone: Wallet, titulo: 'Planos de comissão', descricao: 'Configure regras, percentuais, metas e bônus para colaboradores' },
    ],
  },
  {
    id: 'assinaturas',
    titulo: 'Assinaturas',
    icone: CreditCard,
    itens: [
      { id: 'todas-assinaturas', icone: CreditCard, titulo: 'Todas as assinaturas', descricao: 'Visualize e gerencie as assinaturas ativas' },
    ],
  },
  {
    id: 'relatorios',
    titulo: 'Relatórios de vendas',
    icone: BarChart3,
    itens: [
      { id: 'resumo', icone: BarChart3, titulo: 'Resumo de vendas', descricao: 'Relatório consolidado de vendas por período' },
      { id: 'itens-vendidos', icone: Package, titulo: 'Itens vendidos', descricao: 'Relatório detalhado dos itens vendidos' },
      { id: 'cortesias', icone: Gift, titulo: 'Cortesias', descricao: 'Cortesias e concessões realizadas' },
      { id: 'gift-cards', icone: CreditCard, titulo: 'Cartões-presente', descricao: 'Cartões-presente emitidos e utilizados' },
      { id: 'receita-risco', icone: PackageX, titulo: 'Receita em risco', descricao: 'Vendas canceladas, estornadas ou não concluídas' },
      { id: 'repasses', icone: Receipt, titulo: 'Repasses', descricao: 'Vendas e reservas por período' },
      { id: 'estoque', icone: Boxes, titulo: 'Movimentação de estoque', descricao: 'Movimentações com saldo acumulado por produto e unidade' },
      { id: 'cotacoes', icone: FileText, titulo: 'Cotações por vendedor', descricao: 'Propostas de cada vendedor, o que foi fechado e o que segue em aberto' },
      { id: 'por-colaborador', icone: Users, titulo: 'Vendas por colaborador', descricao: 'Quantidade, valor, ticket médio e mediana por vendedor, primeiras vendas e renovações' },
    ],
  },
]

export const totalItensVendas = gruposVendas.reduce((n, g) => n + g.itens.length, 0)
