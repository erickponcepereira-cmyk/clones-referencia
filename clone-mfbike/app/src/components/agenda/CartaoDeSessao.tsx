import { CalendarCheck, CalendarClock } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { pad, type SessaoNoDia } from './helpers'

type Props = {
  item: SessaoNoDia
  compacto?: boolean
  onAcao: (item: SessaoNoDia) => void
}

const ROTULO = {
  reservavel: 'Reservar',
  espera: 'Lista de espera',
  lotada: 'Lotada',
  finalizado: 'Finalizado',
  'sala-fechada': 'Lotada',
  agendado: 'Agendado',
} as const

/** Cartao de sessao: reservavel, lista de espera, lotada, finalizado, sala fechada, agendado. */
export function CartaoDeSessao({ item, compacto = false, onAcao }: Props) {
  const { sessao, inicio, estado, instrutor, atividade } = item
  const atenuado = estado === 'lotada' || estado === 'finalizado' || estado === 'sala-fechada'
  const hora = `${pad(inicio.getHours())}:${pad(inicio.getMinutes())}`
  const titulo = estado === 'sala-fechada' ? `Sala fechada - ${sessao.nome}` : sessao.nome
  const Icone = estado === 'espera' ? CalendarClock : CalendarCheck
  const duracao = `${sessao.duracaoMin}'`
  const data = `${pad(inicio.getDate())}/${pad(inicio.getMonth() + 1)}`
  const acao = (
    <Button
      size="sm"
      className={cn(
        compacto
          ? 'h-8 px-7'
          : 'absolute inset-x-2 bottom-1.5 h-1 min-h-0 overflow-hidden p-0 hover:bottom-1 hover:h-8 focus-visible:bottom-1 focus-visible:h-8',
      )}
      variant={estado === 'reservavel' ? 'default' : 'secondary'}
      disabled={atenuado}
      onClick={() => onAcao(item)}
    >
      {ROTULO[estado]}
    </Button>
  )

  const avatar = (
    <span className={cn('flex min-w-0 items-center gap-2', atenuado && 'opacity-50')}>
      <Avatar className="size-5.5">
        <AvatarFallback className="text-[10px]">{instrutor?.apelido ?? '?'}</AvatarFallback>
      </Avatar>
      <span className="truncate text-xs">{instrutor?.nome}</span>
    </span>
  )

  const textos = (
    <>
      <h3 className={cn('truncate text-body-sm font-bold', atenuado && 'opacity-50')} title={titulo}>
        {titulo}
      </h3>
      <p className={cn('truncate text-xs text-muted-foreground', atenuado && 'opacity-50')}>{atividade?.nome}</p>
    </>
  )

  return (
    <article
      className={cn(
        'relative flex flex-col gap-0.5 rounded-xl border-2 bg-card p-2 text-card-foreground',
        estado === 'agendado' ? 'border-ring' : 'border-primary',
        atenuado && 'border-border',
        atenuado && compacto && 'border-t-4',
      )}
    >
      <div className={cn('flex h-6 items-center gap-2', atenuado && 'opacity-50')}>
        {compacto ? (
          <>
            <span className="text-body-sm text-muted-foreground">
              {data} | {duracao}
            </span>
            <span className="ml-auto text-title-md">{hora}</span>
          </>
        ) : (
          <>
            <span className="text-title-md">{hora}</span>
            <span aria-hidden className="h-4 w-px bg-border" />
            <span className="text-body-sm text-muted-foreground">{duracao}</span>
          </>
        )}
        <Icone className={cn(compacto ? 'size-5' : 'ml-auto size-3.5', 'shrink-0')} aria-hidden />
      </div>
      {compacto ? (
        <div className="grid grid-cols-2 gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            {textos}
            {avatar}
          </div>
          <div className="flex items-end justify-end">{acao}</div>
        </div>
      ) : (
        <>
          {textos}
          {avatar}
          {acao}
        </>
      )}
    </article>
  )
}
