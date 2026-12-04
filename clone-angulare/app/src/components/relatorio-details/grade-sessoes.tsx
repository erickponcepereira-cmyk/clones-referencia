import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import type { LinhaSessao } from './dados-details'

const colunas: ColunaGrid<LinhaSessao>[] = [
  { id: 'visivel', titulo: 'Visibilidade', largura: 180, booleana: true, valor: (l) => l.visivel },
  { id: 'cancelado', titulo: 'Cancelamento', largura: 196, booleana: true, valor: (l) => l.cancelado },
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'sala', titulo: 'Sala', largura: 180, valor: (l) => l.sala },
  { id: 'atividade', titulo: 'Atividade', largura: 180, valor: (l) => l.atividade },
  { id: 'subatividade', titulo: 'Subatividade', largura: 186, valor: (l) => l.subatividade },
  { id: 'nome', titulo: 'Nome da Sessão', largura: 3810, valor: (l) => l.nome },
]

/** Grade de 7 colunas (soma 4912 px) com rolagem horizontal interna. */
export function GradeSessoes({ linhas }: { linhas: LinhaSessao[] }) {
  return (
    <DataGrid
      colunas={colunas}
      linhas={linhas}
      chave={(l) => l.id}
      rodape={`Linhas : ${linhas.length}`}
    />
  )
}
