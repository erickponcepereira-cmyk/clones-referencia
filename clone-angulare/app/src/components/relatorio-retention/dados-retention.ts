export interface LinhaRetencao {
  id: number
  unidade: string
  atividade: string
  profissional: string
  primeiras: number
  segundas: number
  inicio: string
  fim: string
}

/** Fixture sintética (valores fictícios). */
export const linhasRetencao: LinhaRetencao[] = [
  { id: 1, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 1', primeiras: 42, segundas: 25, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 2, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 2', primeiras: 30, segundas: 12, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 3, unidade: 'Unidade Centro', atividade: 'Atividade B', profissional: 'Profissional 3', primeiras: 18, segundas: 9, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 4, unidade: 'Unidade Centro', atividade: 'Atividade B', profissional: 'Profissional 4', primeiras: 27, segundas: 20, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 5, unidade: 'Unidade Centro', atividade: 'Atividade C', profissional: 'Profissional 5', primeiras: 15, segundas: 3, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 6, unidade: 'Unidade Centro', atividade: 'Atividade C', profissional: 'Profissional 6', primeiras: 36, segundas: 21, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 7, unidade: 'Unidade Centro', atividade: 'Atividade D', profissional: 'Profissional 7', primeiras: 9, segundas: 4, inicio: '01/11/2026', fim: '30/11/2026' },
]

export function taxaRetencao(l: LinhaRetencao): number {
  return l.primeiras ? (l.segundas / l.primeiras) * 100 : 0
}

export function formatarPercentual(n: number): string {
  return `${n.toFixed(2).replace('.', ',')}%`
}
