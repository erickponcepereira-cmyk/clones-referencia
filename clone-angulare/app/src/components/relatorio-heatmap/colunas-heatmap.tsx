import type { ColunaGrid } from '@/components/compartilhados/data-grid'
import type { CelulaHeatmap } from './dados-heatmap'

export const numero = (v: number, casas = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })

export const colunasHeatmap: ColunaGrid<CelulaHeatmap>[] = [
  { id: 'dia', titulo: 'Dia da Semana', largura: 200, valor: (l) => l.dia },
  { id: 'hora', titulo: 'Hora', largura: 180, valor: (l) => `${l.hora}h` },
  { id: 'checkins', titulo: 'Checkins', largura: 180, valor: (l) => l.checkins },
  { id: 'ocupacao', titulo: 'Ocupação', largura: 180, valor: (l) => `${l.ocupacao.toFixed(1)}%` },
  { id: 'noshows', titulo: 'NoShows', largura: 180, valor: (l) => l.noshows },
  { id: 'receita', titulo: 'Receita das sessões', largura: 316, valor: (l) => numero(l.receita, 2) },
  { id: 'capacidade', titulo: 'Capacidade', largura: 320, valor: (l) => l.capacidade },
  { id: 'agregadores', titulo: 'Agregadores', largura: 320, valor: (l) => l.agregadores },
]
