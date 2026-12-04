import { useState } from 'react'
import { TriangleAlert } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

type Props = {
  /** Origem vinda de configuracao; vazia mostra o estado de falha. */
  url: string
  titulo: string
  /** player 1200x352; mapa 570x300. */
  variante: 'player' | 'mapa'
}

const tamanhos = {
  player: 'h-88 w-full max-w-300',
  mapa: 'h-75 w-full max-w-142.5',
}

/** Estados: carregando (esqueleto), carregado e falha (mensagem). */
export function EmbedTerceiro({ url, titulo, variante }: Props) {
  const [carregando, setCarregando] = useState(Boolean(url))
  const [falhou, setFalhou] = useState(!url)

  return (
    <div className={cn('relative overflow-hidden rounded-xl border bg-muted', tamanhos[variante])}>
      {falhou ? (
        <div role="alert" className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center text-body-sm text-muted-foreground">
          <TriangleAlert className="size-6" aria-hidden />
          Nao foi possivel carregar o conteudo externo.
        </div>
      ) : (
        <>
          {carregando && <Skeleton className="absolute inset-0 rounded-none" />}
          <iframe
            title={titulo}
            src={url}
            loading="lazy"
            onLoad={() => setCarregando(false)}
            onError={() => setFalhou(true)}
            className="size-full border-0"
          />
        </>
      )}
    </div>
  )
}
