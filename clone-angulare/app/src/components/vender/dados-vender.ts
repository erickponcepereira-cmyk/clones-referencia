/** Fixtures locais da tela de venda (valores sintéticos). */
export interface CategoriaVenda {
  id: string
  rotulo: string
}

export interface ProdutoVenda {
  id: string
  nome: string
  preco: number
  creditos: number
  validade: string
  categoria: string
}

export const categoriasVenda: CategoriaVenda[] = [
  { id: 'intransferiveis', rotulo: 'Pacotes intransferíveis' },
  { id: 'transferiveis', rotulo: 'Pacotes transferíveis' },
  { id: 'cortesias', rotulo: 'Cortesias' },
  { id: 'experimentais', rotulo: 'Experimentais' },
  { id: 'assinaturas', rotulo: 'Assinaturas recorrentes' },
]

export const produtosVenda: ProdutoVenda[] = [
  { id: 'p1', nome: 'Pacote experimental', preco: 45, creditos: 2, validade: '1 mês', categoria: 'intransferiveis' },
  { id: 'p2', nome: 'Sessão avulsa', preco: 49.9, creditos: 1, validade: '1 mês', categoria: 'intransferiveis' },
  { id: 'p3', nome: 'Pacote de 5 sessões', preco: 150, creditos: 5, validade: '1 mês', categoria: 'intransferiveis' },
  { id: 'p4', nome: 'Pacote de 10 sessões', preco: 280, creditos: 10, validade: '45 dias', categoria: 'intransferiveis' },
  { id: 'p5', nome: 'Pacote compartilhável de 4', preco: 190, creditos: 4, validade: '2 meses', categoria: 'transferiveis' },
  { id: 'p6', nome: 'Pacote compartilhável de 8', preco: 340, creditos: 8, validade: '3 meses', categoria: 'transferiveis' },
  { id: 'p7', nome: 'Cortesia de boas-vindas', preco: 0, creditos: 1, validade: '15 dias', categoria: 'cortesias' },
  { id: 'p8', nome: 'Sessão de teste', preco: 20, creditos: 1, validade: '7 dias', categoria: 'experimentais' },
  { id: 'p9', nome: 'Plano mensal', preco: 320, creditos: 12, validade: '1 mês', categoria: 'assinaturas' },
]

export const formatarPreco = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
