import { Link } from 'react-router-dom'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { linksDoGrupo } from '@/dados'
import type { GrupoNavegacao } from '@/dados'

type Props = { open: boolean; onOpenChange: (aberto: boolean) => void }

const grupos: { id: GrupoNavegacao; titulo: string }[] = [
  { id: 'acesso-rapido', titulo: 'Acesso rapido' },
  { id: 'politicas', titulo: 'Seguranca e politicas' },
  { id: 'sobre', titulo: 'Sobre' },
]

/** Estados: fechado (padrao) e aberto. Painel 390 no celular e 400 no desktop, z 1050. */
export function MenuLateral({ open, onOpenChange }: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Navegacao do site</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-4 overflow-y-auto px-4 pb-6">
          {grupos.map((g, i) => (
            <div key={g.id} className="flex flex-col gap-2">
              {i > 0 && <Separator />}
              <h3 className="text-body-sm font-bold text-muted-foreground uppercase">{g.titulo}</h3>
              <ul className="flex flex-col gap-1">
                {linksDoGrupo(g.id).map((l) => (
                  <li key={l.rotulo}>
                    <Link
                      to={l.destino}
                      onClick={() => onOpenChange(false)}
                      className="block rounded-md px-2 py-2 text-body-md hover:bg-muted"
                    >
                      {l.rotulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
