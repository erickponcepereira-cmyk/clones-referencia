import { Button } from '@/components/ui/button'
import { PageBanner } from '@/components/compartilhados/page-banner'

/** R5: cabeçalho da página com título, descrição e dois botões de relatório. */
export function HeroPlanos() {
  return (
    <PageBanner
      titulo="Planos de remuneração"
      subtitulo="Planos de remuneração de profissionais: gatilhos, faixas e profissionais por unidade e atividade"
      className="min-h-54.25 min-[600px]:items-stretch min-[600px]:px-10 min-[600px]:py-8 [&>div:last-child]:items-end [&>div:first-child]:max-w-160"
      acoes={
        <>
          <span className="text-xs font-medium uppercase">Relatórios</span>
          <Button variant="secondary" className="h-9 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25">
            Pagamentos
          </Button>
          <Button variant="secondary" className="h-9 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25">
            Extrato
          </Button>
        </>
      }
    />
  )
}
