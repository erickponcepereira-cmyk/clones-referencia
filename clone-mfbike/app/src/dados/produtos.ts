import type { Checkout, Perfil, Produto } from './tipos'

const mk = (
  i: number,
  categoria: Produto['categoria'],
  creditosQtd: number,
  precoBase: number,
  extra: Partial<Produto> = {},
): Produto => ({
  id: `p${i}`,
  sku: `SKU-${String(i).padStart(3, '0')}`,
  nome: `Pacote ${creditosQtd} ${creditosQtd === 1 ? 'aula' : 'aulas'}`,
  slug: `pacote-${creditosQtd}-${categoria}`,
  categoria,
  precoBase,
  precoAtual: precoBase,
  creditosQtd,
  creditosValidadeDias: creditosQtd <= 1 ? 7 : creditosQtd * 10,
  creditosTipo: 'aula',
  transferivel: categoria === 'transferivel',
  indisponivel: false,
  promocional: false,
  limitesPeriodo: null,
  ...extra,
})

export const produtos: Produto[] = [
  mk(1, 'intransferivel', 1, 50),
  mk(2, 'intransferivel', 4, 180, { precoAtual: 160, promocional: true }),
  mk(3, 'intransferivel', 8, 320),
  mk(4, 'intransferivel', 12, 450, { limitesPeriodo: 'Limite de 1 compra por mes' }),
  mk(5, 'transferivel', 1, 60),
  mk(6, 'transferivel', 4, 210),
  mk(7, 'transferivel', 8, 380, { promocional: true, precoAtual: 340 }),
  mk(8, 'transferivel', 12, 540),
  mk(9, 'transferivel', 20, 800, { indisponivel: true }),
]

export const perfil: Perfil = { id: 'u-exemplo', nome: 'Pessoa Exemplo', telefone: '(00) 00000-0000' }

export const checkoutAtual: Checkout = {
  id: 'ck1',
  status: 'aberto',
  itens: [],
  totalBase: 0,
  totalComDesconto: 0,
  parcelas: 1,
  metodoPagamento: null,
  cupom: null,
}
