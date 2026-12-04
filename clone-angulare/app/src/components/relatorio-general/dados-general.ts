export interface KpiRisco {
  id: string
  rotulo: string
  valor: string
  legenda: string
  variacao?: { texto: string; positivo: boolean }
  tom: 'primary' | 'ring' | 'destructive' | 'border'
}
export interface KpiPrincipal {
  id: string
  rotulo: string
  valor: string
  legenda: string
  variacao: { texto: string; positivo: boolean }
}
export interface ItemBarra {
  nome: string
  valor: number
}
export interface LinhaPivo {
  id: number
  unidade: string
  atividade: string
  submodalidade: string
  profissional: string
  capacidade: number
  ocupacao: number
  receita: number
  checkins: number
}

export const kpisRisco: KpiRisco[] = [
  { id: 'a', rotulo: 'Indicador de risco A', valor: '5,1%', legenda: 'Legenda do indicador A', variacao: { texto: '+36,1%', positivo: false }, tom: 'destructive' },
  { id: 'b', rotulo: 'Indicador de risco B', valor: 'R$ 2.811,16', legenda: 'Legenda do indicador B', variacao: { texto: '-32,3%', positivo: true }, tom: 'ring' },
  { id: 'c', rotulo: 'Indicador de risco C', valor: '0,0%', legenda: 'Legenda do indicador C', variacao: { texto: '0,0%', positivo: true }, tom: 'border' },
  { id: 'd', rotulo: 'Indicador de risco D', valor: '100%', legenda: 'Legenda do indicador D', tom: 'primary' },
]

export const kpisPrincipais: KpiPrincipal[] = [
  { id: 'sessoes', rotulo: 'Total de sessões', valor: '112', legenda: 'Sessões realizadas no período', variacao: { texto: '+8,7%', positivo: true } },
  { id: 'checkins', rotulo: 'Total de checkins', valor: '1.395', legenda: 'Participações confirmadas', variacao: { texto: '+16,4%', positivo: true } },
  { id: 'ocupacao', rotulo: 'Ocupação média', valor: '59,3%', legenda: 'Taxa média de todas as sessões', variacao: { texto: '+7,1%', positivo: true } },
  { id: 'valor', rotulo: 'Valor utilizado', valor: 'R$ 35.215,29', legenda: 'Em sessões no período', variacao: { texto: '+20,5%', positivo: true } },
]

export const listaOcupacao = [
  { nome: 'Atividade 1', pct: 82.4, sub: '14 sessões' },
  { nome: 'Atividade 2', pct: 71.0, sub: '22 sessões' },
  { nome: 'Atividade 3', pct: 64.3, sub: '18 sessões' },
  { nome: 'Atividade 4', pct: 48.9, sub: '30 sessões' },
]

export const topAtividades: ItemBarra[] = [
  { nome: 'Atividade 1', valor: 108 },
  { nome: 'Atividade 2', valor: 94 },
  { nome: 'Atividade 3', valor: 80 },
  { nome: 'Atividade 4', valor: 66 },
  { nome: 'Atividade 5', valor: 52 },
  { nome: 'Atividade 6', valor: 40 },
  { nome: 'Atividade 7', valor: 28 },
]
export const sessoesPorUnidade: ItemBarra[] = [{ nome: 'Unidade 1', valor: 112 }]
export const topProfissionais: ItemBarra[] = [
  { nome: 'Profissional 1', valor: 18 },
  { nome: 'Profissional 2', valor: 15 },
  { nome: 'Profissional 3', valor: 13 },
  { nome: 'Profissional 4', valor: 10 },
  { nome: 'Profissional 5', valor: 7 },
  { nome: 'Profissional 6', valor: 4 },
]
export const origemCheckins: ItemBarra[] = [
  { nome: 'Origem 1', valor: 71.2 },
  { nome: 'Origem 2', valor: 21.5 },
  { nome: 'Origem 3', valor: 7.3 },
]

export const receitaPorOrigem = [
  { nome: 'Origem própria', valor: 'R$ 35.215,29' },
  { nome: 'Origem externa', valor: 'R$ 0,00' },
]

const atividades = ['Atividade 1', 'Atividade 2', 'Atividade 3', 'Atividade 4']
export const linhasPivo: LinhaPivo[] = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  unidade: 'Unidade 1',
  atividade: atividades[i % 4],
  submodalidade: i === 5 ? 'Submodalidade A' : '-',
  profissional: `Profissional ${(i % 5) + 1}`,
  capacidade: 20 + (i % 3) * 5,
  ocupacao: 45 + i * 4.5,
  receita: i === 5 ? 0 : 3200 + i * 410.5,
  checkins: 90 + i * 13,
}))
