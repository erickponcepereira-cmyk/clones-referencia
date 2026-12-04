import { useState } from 'react'
import { ChevronDown, ChevronUp, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/** Botão dividido "Expandir": abre menu com 2 itens de exportação; o chevron inverte. */
export function SplitButtonExportar() {
  const [aberto, setAberto] = useState(false)
  const Chevron = aberto ? ChevronUp : ChevronDown
  return (
    <DropdownMenu open={aberto} onOpenChange={setAberto}>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="h-8 w-16 gap-1 px-2" aria-label="Expandir">
          <Download className="size-4" />
          <Chevron className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuItem>Exportar planilha</DropdownMenuItem>
        <DropdownMenuItem>Exportar CSV</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
