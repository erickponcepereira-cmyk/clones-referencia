import type { PontoVenda, Sala, Unidade } from './tipos'

export const unidades: Unidade[] = [
  { id: 'u1', nome: 'Unidade Centro (exemplo)', endereco: 'Rua Exemplo, 100, Cidade Exemplo - UF', celular: '(00) 00000-0000', email: 'unidade@exemplo.test', cnpj: '00.000.000/0001-00' },
]

export const salas: Sala[] = [
  { id: 's1', unidadeId: 'u1', nome: 'Sala 1' },
  { id: 's2', unidadeId: 'u1', nome: 'Sala 2' },
]

export const pontosVenda: PontoVenda[] = [
  { id: 'pv1', nome: 'Loja online (exemplo)', canal: 'web', unidadeId: 'u1', chavePublica: 'chave-publica-de-teste' },
]
