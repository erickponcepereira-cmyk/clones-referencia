export interface LinhaEvolutive {
  id: number
  unidade: string
  atividade: string
  subatividade: string
  profissional: string
  capacidade: number
  ocupacao: number
  receita: number
  checkins: number
}

const atividades = ['Atividade A', 'Atividade B', 'Atividade C', 'Atividade D']
const subs = ['-', '-', '-', 'Subatividade 1']
const profissionais = ['Profissional 1', 'Profissional 2', 'Profissional 3', 'Profissional 4', 'Profissional 5']

export const linhasEvolutive: LinhaEvolutive[] = Array.from({ length: 40 }, (_, i) => {
  const capacidade = 10 + (i % 5) * 5
  const checkins = (i * 7) % 60
  const ocupacao = Math.round((checkins / (capacidade * 2)) * 1000) / 10
  return {
    id: i,
    unidade: 'Unidade Central',
    atividade: atividades[i % atividades.length],
    subatividade: subs[i % subs.length],
    profissional: profissionais[i % profissionais.length],
    capacidade,
    ocupacao,
    receita: checkins * 25.5,
    checkins,
  }
})

export const kpisEvolutive = {
  sessoes: 112,
  checkins: 1395,
  ocupacaoMedia: 59.3,
  creditos: 35215.29,
}

export const periodoEvolutive = '01/11/2026 - 30/11/2026'
