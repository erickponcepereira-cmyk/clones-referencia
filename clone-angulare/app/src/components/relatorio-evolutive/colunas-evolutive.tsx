import type { ColunaGrid } from '@/components/compartilhados/data-grid'
import type { LinhaEvolutive } from './dados-evolutive'

export const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export const colunasEvolutive: ColunaGrid<LinhaEvolutive>[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'atividade', titulo: 'Nome da Atividade', largura: 229, valor: (l) => l.atividade },
  { id: 'sub', titulo: 'Subatividade', largura: 186, valor: (l) => l.subatividade },
  { id: 'prof', titulo: 'Nome do Profissional', largura: 220, valor: (l) => l.profissional },
  { id: 'cap', titulo: 'Capacidade', largura: 160, valor: (l) => l.capacidade },
  { id: 'ocup', titulo: 'Ocupação', largura: 160, valor: (l) => `${l.ocupacao.toFixed(1)}%` },
  { id: 'rec', titulo: 'Receita das sessões', largura: 200, valor: (l) => moeda(l.receita) },
  { id: 'chk', titulo: 'Checkins', largura: 140, valor: (l) => l.checkins },
]
