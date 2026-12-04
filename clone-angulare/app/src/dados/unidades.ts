import type {
  CatalogosEventos,
  ConfiguracaoUnidade,
  Contrato,
  ItemCatalogo,
  Pagina,
  PontoDeVenda,
  ResumoFaturas,
} from './tipos'

export const pontosDeVenda: PontoDeVenda[] = [
  { id: 1, nome: 'Balcão Central', canal: { nome: 'Balcão', presencial: true }, unidade: 'Unidade Centro', modalidade: 'Presencial', habilitado: true },
  { id: 2, nome: 'Loja Virtual', canal: { nome: 'Site', presencial: false }, unidade: 'Unidade Centro', modalidade: 'Online', habilitado: true },
  { id: 3, nome: 'Balcão Norte', canal: { nome: 'Balcão', presencial: true }, unidade: 'Unidade Norte', modalidade: 'Presencial', habilitado: false },
]

export const pontoDeVendaConectado: PontoDeVenda = pontosDeVenda[0]

export const configuracaoUnidade: ConfiguracaoUnidade = {
  unidadeId: 1,
  checkouts: { exigeCliente: true, maxParcelas: 6 },
  events: { antecedenciaMinimaHoras: 2, limiteReservasPorDia: 3 },
}

const catalogo = (nomes: string[]): Pagina<ItemCatalogo> => ({
  count: nomes.length,
  next: null,
  previous: null,
  results: nomes.map((nome, i) => ({ id: i + 1, nome })),
})

export const catalogosEventos: CatalogosEventos = {
  servicos: catalogo(['Serviço A', 'Serviço B']),
  atividades: catalogo(['Atividade 1', 'Atividade 2', 'Atividade 3']),
  salas: catalogo(['Sala 1', 'Sala 2']),
  instrutores: catalogo(['Instrutor 1', 'Instrutor 2']),
  tiposCredito: catalogo(['Crédito avulso', 'Crédito mensal']),
  requisitosServico: catalogo(['Requisito 1']),
}

export const contratos: Pagina<Contrato> = { count: 0, next: null, previous: null, results: [] }

export const resumoFaturas: ResumoFaturas = {
  faturasAtrasadas: 0,
  faturaAtual: false,
  valorAtual: '0.00',
  urlPagamento: '#',
}
