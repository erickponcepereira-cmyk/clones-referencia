import { Music } from 'lucide-react'
import { ImagemPlaceholder } from '@/components/compartilhados/ImagemPlaceholder'
import { cn } from '@/lib/utils'

type Props = {
  titulo: string
  subtitulo?: string
  /** Texto a direita do titulo; vira titulo proprio, como na referencia. */
  legenda?: string
  /** Selo de terceiro a direita: icone, rotulo (titulo) e logo. */
  selo?: string
  centralizado?: boolean
  className?: string
}

/** Cabecalho de secao da inicio: titulo 32px no celular e 40px no desktop, legenda e selo como titulos. */
export function CabecalhoInicio({ titulo, subtitulo, legenda, selo, centralizado, className }: Props) {
  return (
    <header className={cn('flex flex-col gap-2', centralizado && 'text-center', className)}>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h2 className={cn('text-headline-lg font-semibold md:text-headline-xl', centralizado && 'w-full')}>{titulo}</h2>
        {legenda && <h4 className="text-body-sm font-normal text-muted-foreground">{legenda}</h4>}
        {selo && (
          <div className="flex items-center gap-3">
            <span role="img" aria-label="Icone do servico" className="flex size-6 items-center justify-center">
              <Music className="size-5" aria-hidden />
            </span>
            <h4 className="text-title-md font-normal">{selo}</h4>
            <ImagemPlaceholder alt="Logo do servico" className="h-7.5 w-25 shrink-0" />
          </div>
        )}
      </div>
      {subtitulo && <p className="text-lead text-muted-foreground">{subtitulo}</p>}
    </header>
  )
}
