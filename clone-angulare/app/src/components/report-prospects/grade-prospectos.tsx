import { useMemo } from 'react'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import type { Prospecto } from './dados-prospectos'

const colunas: ColunaGrid<Prospecto>[] = [
  { id: 'id', titulo: '#', largura: 100, fixa: true, valor: (l) => l.id },
  { id: 'nome', titulo: 'Nome', largura: 180, valor: (l) => l.nome },
  { id: 'email', titulo: 'E-mail', largura: 180, valor: (l) => l.email },
  { id: 'celular', titulo: 'Celular', largura: 180, valor: (l) => l.celular },
  { id: 'unidade', titulo: 'Unidade', largura: 180, valor: (l) => l.unidade },
  { id: 'origem', titulo: 'Origem (UTM)', largura: 180, valor: (l) => l.origem },
  { id: 'campanha', titulo: 'Campanha (UTM)', largura: 180, valor: (l) => l.campanha },
  { id: 'cadastrado', titulo: 'Cadastrado em', largura: 180, dataHora: true, valor: (l) => l.cadastradoEm },
  { id: 'convertido', titulo: 'Convertido', largura: 180, booleana: true, valor: (l) => l.convertido },
]

/** Zona de agrupamento (parte de C19) + grade de prospectos com rodapé de contagem. */
export function GradeProspectos({ linhas }: { linhas: Prospecto[] }) {
  const cols = useMemo(() => colunas, [])
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div
        role="listbox"
        aria-label="Grupos de linha"
        className="flex h-12 items-center border-b px-4 text-sm text-muted-foreground"
      >
        Arraste aqui para definir grupos de linhas
      </div>
      <DataGrid
        colunas={cols}
        linhas={linhas}
        chave={(l) => l.id}
        vazio="Nenhum registro para mostrar"
        rodape={`Linhas : ${linhas.length}`}
        className="min-h-100 rounded-none border-0"
      />
    </div>
  )
}
