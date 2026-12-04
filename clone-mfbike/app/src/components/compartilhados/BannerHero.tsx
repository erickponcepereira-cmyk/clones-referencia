import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel'
import type { Banner } from '@/dados'
import { cn } from '@/lib/utils'
import { ImagemPlaceholder } from './ImagemPlaceholder'

type Props = {
  banners: Banner[]
  /** carrossel: 1440x480 com 2+ banners; estatico: 1440x480; overlay: ~455px com h1, texto e CTA. */
  variante?: 'carrossel' | 'estatico' | 'overlay'
  cta?: { rotulo: string; href: string }
}

export function BannerHero({ banners, variante = 'carrossel', cta }: Props) {
  const [api, setApi] = useState<CarouselApi>()
  const [ativo, setAtivo] = useState(0)

  useEffect(() => {
    if (!api) return
    const atualizar = () => setAtivo(api.selectedScrollSnap())
    atualizar()
    api.on('select', atualizar)
    return () => {
      api.off('select', atualizar)
    }
  }, [api])

  if (variante === 'overlay') {
    const b = banners[0]
    return (
      <div className="relative">
        <section className="relative flex h-104 w-full items-center justify-center overflow-hidden rounded-b-[50%/40px] bg-muted md:h-113.75">
          <ImagemPlaceholder src={b?.imagem} className="absolute inset-0" />
          <div className="absolute inset-0 bg-primary/60" />
          <div className="relative w-full max-w-164 px-3.75 text-center text-primary-foreground md:px-0">
            <h1 className="text-display font-bold max-md:text-headline-lg md:leading-14.5">{b?.titulo}</h1>
            <p className="absolute inset-x-0 top-full mx-auto mt-6 max-w-122.5 text-body-md">{b?.descricao}</p>
          </div>
        </section>
        {cta && (
          <div className="px-3.75 md:absolute md:inset-x-0 md:bottom-8 md:flex md:justify-center md:px-0">
            <Button asChild size="lg" variant="secondary" className="h-16 w-full md:max-w-95">
              <Link to={cta.href}>{cta.rotulo}</Link>
            </Button>
          </div>
        )}
      </div>
    )
  }

  const altura = 'h-97.5 md:h-120'
  if (variante === 'estatico' || banners.length < 2) {
    const b = banners[0]
    return (
      <section className={cn('w-full overflow-hidden', altura)}>
        <ImagemPlaceholder src={b?.imagem} alt={b?.titulo} />
      </section>
    )
  }

  return (
    <section className="relative w-full" aria-roledescription="carrossel">
      <Carousel setApi={setApi} opts={{ loop: true }}>
        <CarouselContent className="ml-0">
          {banners.map((b) => (
            <CarouselItem key={b.id} className={cn('pl-0', altura)}>
              <ImagemPlaceholder src={b.imagem} alt={b.titulo} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" role="tablist">
        {banners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={i === ativo}
            aria-label={`Banner ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              'h-2.5 w-12.5 rounded-full transition-colors duration-200',
              i === ativo ? 'bg-primary' : 'bg-primary/30',
            )}
          />
        ))}
      </div>
    </section>
  )
}
