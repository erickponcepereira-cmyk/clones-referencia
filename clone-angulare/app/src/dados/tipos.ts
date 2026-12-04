export interface Usuario {
  id: number
  nome: string
  sobrenome: string
  email: string
  foto: string | null
  isStaff: boolean
}

export interface Permissao {
  usuarioId: number
  codigo: string
}

export interface Canal {
  nome: string
  presencial: boolean
}

export interface PontoDeVenda {
  id: number
  nome: string
  canal: Canal
  unidade: string
  modalidade: string
  habilitado: boolean
}

export interface ConfiguracaoUnidade {
  unidadeId: number
  checkouts: { exigeCliente: boolean; maxParcelas: number }
  events: { antecedenciaMinimaHoras: number; limiteReservasPorDia: number }
}

export interface ItemCatalogo {
  id: number
  nome: string
}

export interface Pagina<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface CatalogosEventos {
  servicos: Pagina<ItemCatalogo>
  atividades: Pagina<ItemCatalogo>
  salas: Pagina<ItemCatalogo>
  instrutores: Pagina<ItemCatalogo>
  tiposCredito: Pagina<ItemCatalogo>
  requisitosServico: Pagina<ItemCatalogo>
}

export interface Contrato {
  id: number
  descricao: string
  ativo: boolean
}

export interface ResumoFaturas {
  faturasAtrasadas: number
  faturaAtual: boolean
  valorAtual: string
  urlPagamento: string
}

export type IconeModulo =
  | 'painel'
  | 'cadastros'
  | 'reservas'
  | 'vendas'
  | 'financeiro'
  | 'marketing'
  | 'relatorios'
  | 'mensagens'
  | 'treinos'
  | 'estoque'
  | 'configuracoes'
  | 'vender'
  | 'clientes'
  | 'integracoes'

export interface ItemMenu {
  id: string
  rotulo: string
  icone: IconeModulo
  /** Nome do parâmetro tab-active que abre a tela; null no painel (raiz sem parâmetro) e nos itens sem tela. */
  tab: string | null
  rota: string | null
  bloqueado: boolean
  /** true = aparece após o separador */
  grupoSecundario: boolean
}

export interface AbaModulo {
  id: string
  rotulo: string
  rota: string
  icone: IconeModulo
}

export interface ItemComRotulo {
  prefixo: string
  texto: string
}

export interface PublicacaoFeed {
  id: number
  selo: string
  tempoRelativo: string
  titulo: string
  introducao: string
  subtitulo1: string
  itens1: ItemComRotulo[]
  subtitulo2: string
  itens2: ItemComRotulo[]
  linhaLink: { emoji: string; rotulo: string; url: string }
  fechamento: string
  cta: { rotulo: string; url: string }
}

export type TipoBeneficio = 'cupons' | 'catalogo' | 'regras-carrinho' | 'renovacao' | 'indicacao'

export interface ContadorBeneficio {
  tipo: TipoBeneficio
  rotulo: string
  rotuloAba: string
  total: number
  icone: 'cupom' | 'catalogo' | 'carrinho' | 'renovacao' | 'indicacao'
}

export type Tema = 'light' | 'dark'
export type Idioma = 'pt-BR' | 'pt-PT' | 'en' | 'es'

export interface Preferencias {
  tema: Tema
  idioma: Idioma
}
