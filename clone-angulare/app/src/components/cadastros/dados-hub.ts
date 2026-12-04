import {
  Armchair, BadgePercent, Banknote, BookUser, Building2, CalendarClock, CalendarRange, Coins, CreditCard,
  Dumbbell, FolderTree, Landmark, LayoutGrid, MapPin, Percent, Repeat, ScrollText, Settings2, ShieldCheck,
  ShoppingBasket, Store, Tag, Ticket, UserPlus, UserRoundCog, Users, Wallet, Wrench, Activity, Network, Briefcase,
  type LucideIcon,
} from 'lucide-react'
import type { EstadoHubItem } from '@/components/compartilhados/hub-item'

export interface ItemCadastro {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
  /** Código de permissão exigido; sem ele o item aparece bloqueado. */
  permissao: string
  selo?: Exclude<EstadoHubItem, 'liberado' | 'bloqueado'>
}

export interface GrupoCadastro {
  id: string
  titulo: string
  icone: LucideIcon
  coluna: 1 | 2 | 3
  /** Ordem de empilhamento no celular (1 coluna). */
  ordem: number
  itens: ItemCadastro[]
}

/** Fixture local: 7 grupos, 30 itens (4+5+6+4+1+7+3), textos genéricos. */
export const gruposCadastro: GrupoCadastro[] = [
  {
    id: 'espacos', titulo: 'Estrutura: espaços', icone: Building2, coluna: 1, ordem: 1,
    itens: [
      { id: 'localidades', titulo: 'Localidades', descricao: 'Regiões que agrupam as unidades do negócio', icone: MapPin, permissao: 'estrutura.localidades' },
      { id: 'unidades', titulo: 'Unidades', descricao: 'Endereço, fuso horário e funcionamento de cada unidade', icone: Building2, permissao: 'estrutura.unidades' },
      { id: 'salas', titulo: 'Salas', descricao: 'Salas com capacidade, atividades permitidas e horários', icone: Armchair, permissao: 'estrutura.salas' },
      { id: 'mapa-salas', titulo: 'Mapa de salas', descricao: 'Mapas de posições de cada sala', icone: LayoutGrid, permissao: 'estrutura.mapa', selo: 'em-breve' },
    ],
  },
  {
    id: 'oferta', titulo: 'Estrutura: oferta', icone: Network, coluna: 1, ordem: 2,
    itens: [
      { id: 'atividades', titulo: 'Atividades', descricao: 'Atividades oferecidas e configuração de cada uma', icone: Activity, permissao: 'oferta.atividades' },
      { id: 'agendas', titulo: 'Agendas', descricao: 'Agendas publicadas e o que cada uma exibe', icone: CalendarRange, permissao: 'oferta.agendas' },
      { id: 'tipos-credito', titulo: 'Tipos de crédito', descricao: 'Créditos aceitos nas sessões e produto associado', icone: Coins, permissao: 'oferta.creditos' },
      { id: 'tipos-servico', titulo: 'Tipos de serviço', descricao: 'Serviços prestados dentro das atividades', icone: Wrench, permissao: 'oferta.servicos' },
      { id: 'profissionais', titulo: 'Profissionais', descricao: 'Cadastro de profissionais, atividades e unidades', icone: UserRoundCog, permissao: 'oferta.profissionais' },
    ],
  },
  {
    id: 'catalogo', titulo: 'Produtos & catálogo', icone: ShoppingBasket, coluna: 2, ordem: 3,
    itens: [
      { id: 'categorias', titulo: 'Categorias', descricao: 'Organização dos produtos em categorias hierárquicas', icone: FolderTree, permissao: 'catalogo.categorias' },
      { id: 'planos-produtos', titulo: 'Planos e produtos', descricao: 'Catálogo de produtos, variações e estoque', icone: Tag, permissao: 'catalogo.produtos' },
      { id: 'cupons', titulo: 'Cupons', descricao: 'Cupons de desconto aplicáveis no pagamento', icone: Ticket, permissao: 'catalogo.cupons' },
      { id: 'beneficios-catalogo', titulo: 'Benefícios de catálogo', descricao: 'Regras de desconto aplicadas aos produtos', icone: BadgePercent, permissao: 'catalogo.beneficios' },
      { id: 'beneficios-carrinho', titulo: 'Benefícios de carrinho', descricao: 'Regras de desconto aplicadas ao fechar a compra', icone: Percent, permissao: 'catalogo.beneficios-carrinho' },
      { id: 'pontos-venda', titulo: 'Pontos de venda', descricao: 'Pontos de venda e canais de comercialização', icone: Store, permissao: 'catalogo.pdv' },
    ],
  },
  {
    id: 'sessoes', titulo: 'Sessões & agenda', icone: CalendarClock, coluna: 2, ordem: 4,
    itens: [
      { id: 'recorrencias', titulo: 'Recorrências', descricao: 'Modelos de sessões recorrentes e agendas semanais', icone: Repeat, permissao: 'sessoes.recorrencias' },
      { id: 'turmas', titulo: 'Turmas', descricao: 'Turmas e participantes com reserva automática', icone: Users, permissao: 'sessoes.turmas' },
      { id: 'equipamentos', titulo: 'Equipamentos de sessão', descricao: 'Equipamentos e estoque por unidade ou sala', icone: Settings2, permissao: 'sessoes.equipamentos' },
      { id: 'recursos', titulo: 'Recursos necessários', descricao: 'Profissionais e equipamentos exigidos por serviço', icone: ScrollText, permissao: 'sessoes.recursos' },
    ],
  },
  {
    id: 'treinos', titulo: 'Treinos', icone: Dumbbell, coluna: 2, ordem: 5,
    itens: [
      { id: 'gestao-treinos', titulo: 'Gestão de treinos', descricao: 'Fichas, biblioteca de exercícios e equipamentos em um só lugar', icone: Dumbbell, permissao: 'treinos.gestao', selo: 'experimental' },
    ],
  },
  {
    id: 'financeiro', titulo: 'Financeiro', icone: Wallet, coluna: 3, ordem: 6,
    itens: [
      { id: 'resumo', titulo: 'Resumo financeiro', descricao: 'Visão geral de saldos e movimentações', icone: Banknote, permissao: 'financeiro.resumo' },
      { id: 'plano-contas', titulo: 'Plano de contas', descricao: 'Árvore de contas usada em despesas e resultados', icone: FolderTree, permissao: 'financeiro.contas' },
      { id: 'taxas', titulo: 'Taxas de adquirentes', descricao: 'Taxas negociadas com cada adquirente', icone: Percent, permissao: 'financeiro.taxas' },
      { id: 'metodos', titulo: 'Métodos de pagamento', descricao: 'Adquirente de cada método e recálculo de taxas', icone: CreditCard, permissao: 'financeiro.metodos' },
      { id: 'remuneracao', titulo: 'Planos de remuneração', descricao: 'Gatilhos, faixas e profissionais por unidade', icone: Briefcase, permissao: 'financeiro.remuneracao' },
      { id: 'comissao', titulo: 'Planos de comissão', descricao: 'Regras de comissionamento, percentuais, metas e bônus', icone: BookUser, permissao: 'financeiro.comissao' },
      { id: 'contas-bancarias', titulo: 'Contas bancárias', descricao: 'Contas correntes e integrações com gateways', icone: Landmark, permissao: 'financeiro.bancos' },
    ],
  },
  {
    id: 'administracao', titulo: 'Administração', icone: ShieldCheck, coluna: 3, ordem: 7,
    itens: [
      { id: 'permissoes', titulo: 'Permissões', descricao: 'Papéis e acessos dos colaboradores', icone: ShieldCheck, permissao: 'admin.permissoes' },
      { id: 'recrutamento', titulo: 'Recrutamento', descricao: 'Vagas e candidatos da operação', icone: UserPlus, permissao: 'admin.recrutamento' },
      { id: 'leads', titulo: 'Leads de expansão', descricao: 'Interessados em abrir novas unidades', icone: Network, permissao: 'admin.leads' },
    ],
  },
]

/** Fixture local de permissões do usuário capturado: 4 itens liberados. */
export const permissoesDoUsuario = new Set<string>([
  'oferta.atividades',
  'sessoes.recorrencias',
  'financeiro.resumo',
  'admin.permissoes',
])

export function estadoDoItem(item: ItemCadastro, permissoes: Set<string>): EstadoHubItem {
  if (!permissoes.has(item.permissao)) return item.selo === 'em-breve' ? 'em-breve' : 'bloqueado'
  return item.selo ?? 'liberado'
}
