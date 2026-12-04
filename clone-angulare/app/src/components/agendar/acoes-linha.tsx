import type { ReactNode } from 'react'
import { CircleX, Copy, Eye, EyeOff, History, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { SessaoAgenda } from './dados-sessoes'

function Icone({ rotulo, children, disabled }: { rotulo: string; children: ReactNode; disabled: boolean }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={rotulo}
          disabled={disabled}
          className="flex size-[18px] items-center justify-center text-muted-foreground hover:text-foreground disabled:pointer-events-none [&_svg]:size-[18px]"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{rotulo}</TooltipContent>
    </Tooltip>
  )
}

/** Botão de estado (77x26) + 4 ícones de 18x18 + botão cancelar. */
export function AcoesLinha({ sessao }: { sessao: SessaoAgenda }) {
  const off = !sessao.ativa
  return (
    <div className={`flex items-center gap-2 pl-4 ${off ? 'opacity-40' : ''}`}>
      <Button variant="outline" size="xs" disabled={off} className="h-[26px] w-[77px] rounded-lg text-xs">
        {sessao.rotuloAcao}
      </Button>
      <div className="ml-1.5 flex items-center gap-2">
        <Icone rotulo={off ? 'Ocultar' : 'Ver'} disabled={off}>
          {off ? <EyeOff /> : <Eye />}
        </Icone>
        <Icone rotulo="Histórico" disabled={off}>
          <History />
        </Icone>
        <Icone rotulo="Editar" disabled={off}>
          <Pencil />
        </Icone>
        <Icone rotulo="Duplicar" disabled={off}>
          <Copy />
        </Icone>
        <Icone rotulo="Cancelar sessão" disabled={off}>
          <CircleX />
        </Icone>
      </div>
    </div>
  )
}
