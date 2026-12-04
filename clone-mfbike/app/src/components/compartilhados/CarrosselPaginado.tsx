import { useEffect, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import { cn } from '@/lib/utils'

type Props = {
  itens: ReactNode[]
  /** Contêiner de 1200 (equipe) ou 1392 (estrutura). */
  largura?: 'equipe' | 'estrutura'
  rotulo: string
}

/** Itens de 285px, passo de 305px (gap 20), indicadores de pagina 50x10. */
export function CarrosselPaginado({ itens, largura = 'equipe', rotulo }: Props) {
  const [api, setApi] = useState<CarouselApi>()
  const [pagina, setPagina] = useState(0)
  const [paginas, setPaginas] = useState(1)
  const [podeVoltar, setPodeVoltar] = useState(false)
  const [podeAvancar, setPodeAvancar] = useState(false)

  useEffect(() => {
    if (!api) return
    const atualizar = () => {
      setPaginas(api.scrollSnapList().length)
      setPagina(api.selectedScrollSnap())
      setPodeVoltar(api.canScrollPrev())
      setPodeAvancar(api.canScrollNext())
    }
    atualizar()
    api.on('select', atualizar).on('reInit', atualizar)
    return () => {
      api.off('select', atualizar).off('reInit', atualizar)
    }
  }, [api])

  return (
    <div
      className={cn('mx-auto w-full px-6', largura === 'equipe' ? 'max-w-300 xl:px-0' : 'max-w-360')}
      aria-roledescription="carrossel"
      aria-label={rotulo}
    >
      <Carousel setApi={setApi} opts={{ align: 'start', slidesToScroll: 'auto' }}>
        <CarouselContent className="-ml-5">
          {itens.map((item, i) => (
            <CarouselItem key={i} className="basis-76.25 pl-5">
              {item}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="mt-5 flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          aria-label="Pagina anterior"
          aria-hidden
          tabIndex={-1}
          disabled={!podeVoltar}
          onClick={() => api?.scrollPrev()}
        >
          <ChevronLeft />
        </Button>
        <div className="flex gap-2">
          {Array.from({ length: paginas }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Pagina ${i + 1}`}
              aria-current={i === pagina}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                'h-2.5 w-12.5 rounded-full transition-colors duration-200',
                i === pagina ? 'bg-primary' : 'bg-primary/20',
              )}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          aria-label="Proxima pagina"
          aria-hidden
          tabIndex={-1}
          disabled={!podeAvancar}
          onClick={() => api?.scrollNext()}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  )
}
