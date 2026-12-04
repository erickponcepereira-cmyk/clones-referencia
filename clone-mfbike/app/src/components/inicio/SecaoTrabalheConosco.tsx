import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ImagemPlaceholder } from '@/components/compartilhados/ImagemPlaceholder'

export function SecaoTrabalheConosco() {
  return (
    <section className="mx-auto grid w-full max-w-300 items-center gap-8 px-6 py-16 md:grid-cols-2 xl:px-0">
      <div className="flex max-w-129.25 flex-col items-start gap-5">
        <h2 className="text-headline-lg font-semibold md:text-headline-xl">Trabalhe conosco</h2>
        <p className="text-body-sm text-muted-foreground">
          E apaixonado por movimento? Junte-se a nossa equipe e venha fazer a diferenca.
        </p>
        <Button asChild className="h-10.75 w-30.75 font-bold uppercase">
          <Link to="/trabalhe-conosco">Ver vagas</Link>
        </Button>
      </div>
      <div className="h-60 overflow-hidden rounded-2xl">
        <ImagemPlaceholder alt="Equipe do estudio" />
      </div>
    </section>
  )
}
