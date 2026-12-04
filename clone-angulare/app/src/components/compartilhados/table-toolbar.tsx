import { Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ExportMenu } from './export-menu'
import { SearchField } from './search-field'

interface TableToolbarProps {
  busca: string
  onBuscaChange: (busca: string) => void
  onFiltros?: () => void
  onExportar?: (formato: string) => void
}

/** C29: busca ampla à esquerda; Exportar e "Filtros aplicados" à direita. */
export function TableToolbar({ busca, onBuscaChange, onFiltros, onExportar }: TableToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchField value={busca} onChange={(e) => onBuscaChange(e.target.value)} className="w-42.5 flex-none" />
      <ExportMenu onExportar={onExportar} />
      <Button className="h-9 w-45 gap-2 rounded-xl" onClick={onFiltros}>
        <Filter className="size-4" />
        Filtros aplicados
      </Button>
    </div>
  )
}
