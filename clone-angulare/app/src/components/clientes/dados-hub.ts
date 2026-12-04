import {
  Cake, CalendarCheck, CircleSlash, CreditCard, FileText, Filter, GitBranch, Headset, IdCard, Medal,
  Receipt, Repeat, Search, Share2, UserPlus, UserSearch, UsersRound, WalletCards, type LucideIcon,
} from 'lucide-react'

export interface ItemHub {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
}

export interface GrupoHub {
  id: string
  titulo: string
  icone: LucideIcon
  coluna: 1 | 2
  itens: ItemHub[]
}

/** Fixture local: 18 itens em 4 grupos (1 + 4 + 2 + 11), textos genéricos. */
export const gruposHub: GrupoHub[] = [
  {
    id: 'gestao', titulo: 'Gestão de clientes', icone: UsersRound, coluna: 1,
    itens: [
      { id: 'relacionamento', titulo: 'Relacionamento', descricao: 'Acompanhe o relacionamento com os clientes', icone: Headset },
    ],
  },
  {
    id: 'planos', titulo: 'Planos & financeiro', icone: WalletCards, coluna: 1,
    itens: [
      { id: 'creditos-ativos', titulo: 'Créditos ativos', descricao: 'Pacotes de créditos ativos, renovações e transferências', icone: CreditCard },
      { id: 'creditos-inativos', titulo: 'Créditos inativos', descricao: 'Planos expirados, cancelados, consumidos ou transferidos', icone: CircleSlash },
      { id: 'pedidos', titulo: 'Pedidos', descricao: 'Pedidos de venda, status de pagamento e cancelamentos', icone: Receipt },
      { id: 'assinaturas', titulo: 'Assinaturas', descricao: 'Assinaturas recorrentes, pausas e cobranças', icone: Repeat },
    ],
  },
  {
    id: 'cadastro', titulo: 'Cadastro & prospecção', icone: UserPlus, coluna: 1,
    itens: [
      { id: 'novo-cliente', titulo: 'Novo cliente', descricao: 'Cadastre um cliente com dados pessoais, contato e endereço', icone: UserPlus },
      { id: 'novo-prospecto', titulo: 'Novo prospecto', descricao: 'Cadastre e gerencie contatos interessados', icone: UserSearch },
    ],
  },
  {
    id: 'relatorios', titulo: 'Relatórios', icone: FileText, coluna: 2,
    itens: [
      { id: 'r-prospectos', titulo: 'Prospectos', descricao: 'Contatos interessados, convertidos ou não', icone: UserSearch },
      { id: 'r-planos-ativos', titulo: 'Planos ativos', descricao: 'Visão dos planos e créditos ativos dos usuários', icone: CreditCard },
      { id: 'r-planos-inativos', titulo: 'Planos inativos', descricao: 'Planos encerrados, para reativar', icone: CircleSlash },
      { id: 'r-contratos', titulo: 'Contratos', descricao: 'Contratos assinados, com data de aceite e validade', icone: IdCard },
      { id: 'r-aniversarios', titulo: 'Aniversários', descricao: 'Quem faz aniversário no período', icone: Cake },
      { id: 'r-indicacoes', titulo: 'Indicações', descricao: 'Quem indicou quem', icone: Share2 },
      { id: 'r-checkins', titulo: 'Check-ins externos', descricao: 'Check-ins vindos de parceiros', icone: CalendarCheck },
      { id: 'r-marcos', titulo: 'Marcos atingidos', descricao: 'Usuários atingindo metas de frequência', icone: Medal },
      { id: 'r-segmentacao', titulo: 'Lista de clientes', descricao: 'Segmentos da base com filtros avançados e exportação', icone: Filter },
      { id: 'r-equipe', titulo: 'Usuários da equipe', descricao: 'Funcionários com papel, unidades e situação', icone: Search },
      { id: 'r-jornada', titulo: 'Jornada de compra', descricao: 'Fluxo de planos dos usuários, do primeiro ao próximo', icone: GitBranch },
    ],
  },
]
