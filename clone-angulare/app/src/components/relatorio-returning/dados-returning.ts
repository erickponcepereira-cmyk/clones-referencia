export interface LinhaRetorno {
  id: number
  unidade: string
  atividade: string
  profissional: string
  clientes: number
  retornos: number
  /** Percentual de retorno (0 a 100). */
  retorno: number
  inicio: string
  fim: string
}

/** Valores sintéticos. */
export const linhasRetorno: LinhaRetorno[] = [
  { id: 1, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 1', clientes: 120, retornos: 48, retorno: 40, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 2, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 2', clientes: 64, retornos: 29, retorno: 45.31, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 3, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 3', clientes: 98, retornos: 51, retorno: 52.04, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 4, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 4', clientes: 87, retornos: 33, retorno: 37.93, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 5, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 5', clientes: 42, retornos: 17, retorno: 40.48, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 6, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 6', clientes: 135, retornos: 102, retorno: 75.56, inicio: '01/11/2026', fim: '30/11/2026' },
  { id: 7, unidade: 'Unidade Centro', atividade: 'Atividade A', profissional: 'Profissional 7', clientes: 76, retornos: 31, retorno: 40.79, inicio: '01/11/2026', fim: '30/11/2026' },
]
