export interface GrupoLinha {
  id: string
  rotulo: string
}

export interface MedidaAgregada {
  id: string
  rotulo: string
}

/** Fixture sintética: grupos de linha já definidos na grade agregada. */
export const gruposIniciais: GrupoLinha[] = [
  { id: 'unidade', rotulo: 'Unidade' },
  { id: 'metodo', rotulo: 'Método de pagamento' },
  { id: 'status', rotulo: 'Status do pedido' },
]

export const medidas: MedidaAgregada[] = [
  { id: 'soma', rotulo: 'Soma (total dos pedidos)' },
  { id: 'contagem', rotulo: 'Contagem (quantidade de vendas)' },
]

/** Lista vazia: a captura não trouxe linhas. Mesmo padrão de paginação {count, next, previous, results[]}. */
export const paginaAuditoria = { count: 0, next: null, previous: null, results: [] as Record<string, string | number>[] }

export const periodoAuditoria = '19/11/2026'
