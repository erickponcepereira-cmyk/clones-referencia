import { Button } from '@/components/ui/button'
import { ImagemPlaceholder } from '@/components/compartilhados/ImagemPlaceholder'

const texto = [
  'Acreditamos que pedalar vai alem de um exercicio fisico: e um momento para desacelerar a mente, desafiar os proprios limites e se reconectar consigo mesmo.',
  'Nosso proposito e criar experiencias que despertem energia, fortalecam a confianca e facam cada pessoa se sentir parte de uma comunidade que incentiva, acolhe e evolui junto.',
  'Porque aqui, cada aula e mais do que um treino. E um encontro com a sua melhor versao.',
]

export function SecaoInstitucional() {
  return (
    <section className="flex bg-primary py-16 text-primary-foreground md:min-h-117.5 md:items-center">
      <div className="mx-auto grid w-full max-w-312 items-center gap-10 px-6 md:grid-cols-2 md:gap-0 md:px-0">
        <div className="md:px-3">
          <div aria-hidden className="mx-auto size-64.25 max-w-full overflow-hidden rounded-3xl">
            <ImagemPlaceholder />
          </div>
        </div>
        <div className="flex flex-col items-center gap-2.5 text-center md:items-start md:pr-0 md:pl-3 md:text-left">
          <h3 className="text-headline-lg font-semibold md:text-headline-xl">Sobre o estudio</h3>
          <h4 className="text-body-sm font-normal">
            {texto.map((p, i) => (
              <span key={i} className="block">
                {p}
                {i < texto.length - 1 && <br />}
              </span>
            ))}
          </h4>
          <Button asChild variant="secondary" className="h-10.75 w-36.25 font-bold uppercase max-md:h-11.25">
            <a href="#professores">Nossa equipe</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
