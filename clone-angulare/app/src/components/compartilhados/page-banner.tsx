import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface PageBannerProps {
  titulo: string
  subtitulo?: string
  /** Opcional: banner só com título e subtítulo. */
  icone?: LucideIcon
  /** Variante com busca à direita. */
  busca?: ReactNode
  /** Ações à direita (celular: empilham abaixo do texto). */
  acoes?: ReactNode
  className?: string
}

/** C08: faixa de título com degradê da marca, ícone em quadrado 40x40 e h1. O recuo interno é de 16; só o painel usa 24. */
export function PageBanner({ titulo, subtitulo, icone: Icone, busca, acoes, className }: PageBannerProps) {
  return (
    <Card
      className={cn(
        'flex-col gap-4 rounded-4xl border-0 bg-linear-to-br from-primary to-primary/70 p-4 text-primary-foreground in-data-[aba=dashboard]:p-6 min-[600px]:flex-row min-[600px]:items-end min-[600px]:justify-between',
        busca && 'min-[600px]:p-9',
        className,
      )}
    >
      <div className={cn('flex min-w-0 items-start gap-2 in-data-[aba=dashboard]:gap-4', busca && 'gap-4')}>
        {Icone && (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15">
            <Icone className="size-5" />
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl leading-6.5 font-semibold">{titulo}</h1>
          {subtitulo && <p className="text-base opacity-80">{subtitulo}</p>}
        </div>
      </div>
      {busca && <div className="w-full min-[600px]:w-46 [&_input]:h-8.5">{busca}</div>}
      {acoes && <div className="flex flex-wrap items-center gap-2">{acoes}</div>}
    </Card>
  )
}
