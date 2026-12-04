import { catalogosEventos, pontosDeVenda } from '@/dados'

export interface PlanoRemuneracao {
  id: number
  nome: string
  gatilho: string
  valorSessao: string
  unidades: string[]
  faixas: number
  profissionais: string[]
}

/** Lista vazia, como na captura (papel somente leitura, sem planos cadastrados). */
export const planosRemuneracao: PlanoRemuneracao[] = []

export const opcoesUnidades = [...new Set(pontosDeVenda.map((p) => p.unidade))]
export const opcoesAtividades = catalogosEventos.atividades.results.map((a) => a.nome)
export const opcoesProfissionais = catalogosEventos.instrutores.results.map((i) => i.nome)
