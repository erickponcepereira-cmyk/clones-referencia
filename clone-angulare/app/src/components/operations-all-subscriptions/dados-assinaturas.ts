export interface Assinatura {
  id: number
  numero: string
  status: string
  cliente: string
  produto: string
  unidade: string
  valor: number
  parcela: string
  pendencias: boolean
  semSaldo: boolean
  cobradaNoMes: boolean
}

/** Fixture local: a captura original veio vazia, então a lista também começa vazia. */
export const assinaturas: Assinatura[] = []

export const opcoesCobranca = ['Todas', 'Cobradas', 'Pendentes']
export const opcoesStatus = ['Todas', 'Ativas', 'Canceladas']
export const opcoesRecorrencia = ['Mensal', 'Trimestral', 'Anual']
export const opcoesProduto = ['Todos', 'Plano básico', 'Plano completo']

export const cartoes = [
  { id: 'total', rotulo: 'Total' },
  { id: 'ativas', rotulo: 'Ativas' },
  { id: 'pendencias', rotulo: 'Com pendências' },
  { id: 'cobradas', rotulo: 'Cobradas no mês' },
  { id: 'pendentes', rotulo: 'Pendentes no mês' },
] as const
