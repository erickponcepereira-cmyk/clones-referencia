import { ChevronDown, Download, GitMerge, Plus, RefreshCw, SlidersHorizontal, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { PageBanner } from '@/components/compartilhados/page-banner'

const translucido = 'h-9 gap-2 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25'

/** R4a: banner de título com os 5 botões de ação. */
export function CabecalhoProfissionais({ onAtualizar }: { onAtualizar: () => void }) {
  return (
    <PageBanner
      icone={Users}
      titulo="Profissionais"
      subtitulo="Cadastre e gerencie os profissionais e suas modalidades."
      className="min-h-48.25"
      acoes={
        <>
          <Button variant="secondary" className={translucido}>
            <SlidersHorizontal /> Filtros
          </Button>
          <Button variant="secondary" className={translucido} onClick={onAtualizar}>
            <RefreshCw /> Atualizar
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" className={translucido}>
                <Download /> Exportar <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {['CSV', 'Excel', 'PDF'].map((f) => (
                <DropdownMenuItem key={f}>{f}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" className="h-9 gap-2 border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground">
            <GitMerge /> Mesclar
          </Button>
          <Button className="h-9 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Plus /> Adicionar
          </Button>
        </>
      }
    />
  )
}
