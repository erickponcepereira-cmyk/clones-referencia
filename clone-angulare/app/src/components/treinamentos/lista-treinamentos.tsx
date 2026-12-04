import { PlayCircle } from 'lucide-react'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { modulosTreinamento } from './dados-treinamentos'

/** Lista vertical de treinamentos (266 no desktop; trilho de 72 só com ícone e título no celular). */
export function ListaTreinamentos() {
  return (
    <TabsList
      variant="line"
      aria-label="Treinamentos"
      className="h-auto w-18 shrink-0 items-stretch justify-start gap-0 rounded-none p-0 pt-9 min-[600px]:h-167.5 min-[600px]:overflow-hidden min-[600px]:w-66.5"
    >
      {modulosTreinamento.map((m) => (
        <TabsTrigger
          key={m.id}
          value={String(m.id)}
          className="h-auto min-h-17.5 flex-none flex-col items-center justify-center gap-1 rounded-none border-0 px-1 py-2 text-center text-foreground after:inset-y-0 after:right-0 after:bottom-auto after:h-auto after:w-1 data-active:text-primary min-[600px]:flex-row min-[600px]:justify-start min-[600px]:gap-3 min-[600px]:px-4 min-[600px]:text-left"
        >
          <PlayCircle className="size-7 shrink-0" aria-hidden />
          <span className="flex min-w-0 flex-col">
            <span className="text-[11.2px] leading-tight wrap-break-word whitespace-normal min-[600px]:text-sm min-[600px]:leading-snug">{m.titulo}</span>
            <span className="hidden text-[11.2px] leading-4 text-muted-foreground min-[600px]:block">{m.nivel}</span>
          </span>
        </TabsTrigger>
      ))}
    </TabsList>
  )
}
