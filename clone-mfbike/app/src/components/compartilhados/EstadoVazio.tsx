import type { ReactNode } from 'react'
import { CalendarX } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

type Props = {
  variante?: 'vazio' | 'carregando'
  titulo?: string
  descricao?: string
  icone?: ReactNode
}

/** Cartao tracejado 768x280 centralizado, raio ~24. */
export function EstadoVazio({
  variante = 'vazio',
  titulo = 'Nada por aqui',
  descricao = 'Nao ha itens para mostrar neste momento.',
  icone,
}: Props) {
  return (
    <Card
      className="mx-auto h-70 w-full max-w-192 items-center justify-center gap-3 rounded-3xl px-5.75 border-2 border-dashed bg-transparent shadow-none ring-0"
      aria-busy={variante === 'carregando'}
    >
      {variante === 'carregando' ? (
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="size-14 rounded-2xl" />
          <Skeleton className="h-6.75 w-40" />
          <Skeleton className="h-10.5 w-75" />
        </div>
      ) : (
        <>
          <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            {icone ?? <CalendarX className="size-6" aria-hidden />}
          </span>
          <h3 className="h-5.5 w-full text-center text-title-md leading-5.5 font-bold">{titulo}</h3>
          <p className="w-74.25 text-center text-body-sm text-muted-foreground">{descricao}</p>
        </>
      )}
    </Card>
  )
}
