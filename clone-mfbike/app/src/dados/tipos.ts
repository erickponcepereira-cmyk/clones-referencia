export type Configuracoes = {
  pagamento: { metodos: string[]; totalMinimo: number; pedidoGratuito: boolean }
  agenda: { diasVisiveis: number; semanas: number; toleranciaCancelamentoMin: number; maxReservas: number }
}

export type Empresa = {
  razaoSocial: string
  documento: string
  telefone: string
  email: string
  endereco: string
  redeSocial: string
}

export type GrupoNavegacao = 'acesso-rapido' | 'paginas' | 'politicas' | 'sobre'

export type LinkNavegacao = {
  grupo: GrupoNavegacao
  rotulo: string
  destino: string
  ordem: number
}

export type Banner = {
  id: string
  titulo: string
  subtitulo: string
  descricao: string
  pagina: string
  categoria: string
  imagem: string | null
  largura: number
  altura: number
  ativo: boolean
  ordem: number
}

export type Atividade = {
  id: string
  nome: string
  cor: string
  eCiclismo: boolean
  imagem: string | null
  descricao: string
}

export type Instrutor = {
  id: string
  nome: string
  apelido: string
  foto: string | null
  cargo: string
  atividadeId: string
  exibirNaEquipe: boolean
  ordem: number
}

export type FotoEstrutura = { id: string; imagem: string | null; legenda: string; ordem: number }

export type Unidade = {
  id: string
  nome: string
  endereco: string
  celular: string
  email: string
  cnpj: string
}

export type Sala = { id: string; unidadeId: string; nome: string }

export type Servico = { id: string; nome: string; temInstrutor: boolean }

export type AgendaConfig = {
  id: string
  titulo: string
  ativo: boolean
  ordem: number
  agruparPor: 'turno' | 'atividade' | 'nenhum'
  mostrarRegulares: boolean
  mostrarEspeciais: boolean
  diaInicialDesktop: number
}

export type TipoSessao = 'regular' | 'especial'

export type Sessao = {
  id: string
  token: string
  atividadeId: string
  instrutorId: string
  salaId: string
  servicoId: string
  nome: string
  tipo: TipoSessao
  inicio: string
  fim: string
  duracaoMin: number
  vagasMax: number
  vagasBloqueadas: number
  vagasOcupadas: number
  fechadaEm: string | null
  listaEspera: boolean
  exibirInstrutor: boolean
  cor: string
  tags: string[]
}

export type CategoriaProduto = 'intransferivel' | 'transferivel'

export type Produto = {
  id: string
  sku: string
  nome: string
  slug: string
  categoria: CategoriaProduto
  precoBase: number
  precoAtual: number
  creditosQtd: number
  creditosValidadeDias: number
  creditosTipo: string
  transferivel: boolean
  indisponivel: boolean
  promocional: boolean
  limitesPeriodo: string | null
}

export type PontoVenda = { id: string; nome: string; canal: string; unidadeId: string; chavePublica: string }

export type ItemCheckout = { produtoId: string; quantidade: number; precoUnitario: number }

export type Checkout = {
  id: string
  status: 'aberto' | 'pago' | 'cancelado'
  itens: ItemCheckout[]
  totalBase: number
  totalComDesconto: number
  parcelas: number
  metodoPagamento: string | null
  cupom: string | null
}

export type Perfil = { id: string; nome: string; telefone: string }

export type Reserva = {
  id: string
  sessaoId: string
  usuarioId: string
  status: 'confirmada' | 'espera' | 'cancelada'
  criadaEm: string
}

export type Candidatura = { id: string; nome: string; email: string; mensagem: string }

export type SecaoTermos = { id: string; titulo: string; paragrafos: string[] }
