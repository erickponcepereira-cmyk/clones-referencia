export interface PessoaTurma {
  id: number
  nome: string
}

export interface Turma {
  id: number
  nome: string
  atividade: string
  servico: string
  profissional: string
  ativa: boolean
  pessoas: PessoaTurma[]
}

export const atividades = ['Atividade A', 'Atividade B', 'Atividade C']
export const servicos = ['Serviço 1', 'Serviço 2']
export const profissionais = ['Profissional 1', 'Profissional 2', 'Profissional 3']

/** Dados sintéticos locais. Todas inativas: a lista só aparece com "mostrar inativos". */
export const turmasIniciais: Turma[] = [
  {
    id: 1,
    nome: 'Turma exemplo 1',
    atividade: 'Atividade A',
    servico: 'Serviço 1',
    profissional: 'Profissional 1',
    ativa: false,
    pessoas: [
      { id: 101, nome: 'Pessoa Um' },
      { id: 102, nome: 'Pessoa Dois' },
    ],
  },
  {
    id: 2,
    nome: 'Turma exemplo 2',
    atividade: 'Atividade B',
    servico: 'Serviço 2',
    profissional: 'Profissional 2',
    ativa: false,
    pessoas: [{ id: 103, nome: 'Pessoa Três' }],
  },
]
