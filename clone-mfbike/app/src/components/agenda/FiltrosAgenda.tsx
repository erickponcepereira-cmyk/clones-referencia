import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ChipsDeTurno } from './ChipsDeTurno'
import { GrupoSegmentadoDisponibilidade } from './GrupoSegmentadoDisponibilidade'
import type { Disponibilidade, Turno } from './helpers'

type Props = {
  turno: Turno
  disp: Disponibilidade
  onTurno: (t: Turno) => void
  onDisp: (d: Disponibilidade) => void
}

/** Desktop: dois grupos lado a lado. Celular: linha rolavel + botao que abre painel de turnos. */
export function FiltrosAgenda({ turno, disp, onTurno, onDisp }: Props) {
  return (
    <>
      <div className="hidden items-center justify-between md:mb-4 md:flex">
        <ChipsDeTurno valor={turno} onChange={onTurno} />
        <GrupoSegmentadoDisponibilidade valor={disp} onChange={onDisp} />
      </div>
      <div className="flex items-center gap-2 md:hidden">
        <div className="min-w-0 flex-1 overflow-x-auto">
          <GrupoSegmentadoDisponibilidade valor={disp} onChange={onDisp} className="w-max" />
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="secondary" size="icon" className="size-10 shrink-0 rounded-full" aria-label="Abrir filtros">
              <SlidersHorizontal className="size-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Filtros</DialogTitle>
              <DialogDescription>Escolha o turno das aulas.</DialogDescription>
            </DialogHeader>
            <ChipsDeTurno valor={turno} onChange={onTurno} />
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}
