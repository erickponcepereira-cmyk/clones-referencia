import { ChevronDown, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

/** C28: botão claro "Exportar" com lista de formatos. */
export function ExportMenu({ formatos = ['CSV', 'Excel', 'PDF'], onExportar }: { formatos?: string[]; onExportar?: (formato: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-9 w-44.5 gap-2 rounded-xl">
          <Download className="size-4" />
          Exportar
          <ChevronDown className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {formatos.map((f) => (
          <DropdownMenuItem key={f} onSelect={() => onExportar?.(f)}>
            {f}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
