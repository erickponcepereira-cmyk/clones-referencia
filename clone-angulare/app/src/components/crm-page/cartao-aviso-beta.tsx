import { ExternalLink, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface Props {
  titulo: string
  rotuloBotao: string
  url: string
}

/** Cartão de aviso beta: ícone 44x44, h2 e botão primário à direita (largura máx. 880). */
export function CartaoAvisoBeta({ titulo, rotuloBotao, url }: Props) {
  return (
    <Card className="w-full max-w-[880px] flex-col gap-4 rounded-4xl border border-border bg-card p-6 ring-0 min-[600px]:flex-row min-[600px]:items-center">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
        <Sparkles className="size-5" />
      </div>
      <h2 className="min-w-0 flex-1 text-base leading-snug font-bold">{titulo}</h2>
      <Button asChild className="h-10 gap-2 px-4">
        <a href={url} target="_blank" rel="noopener noreferrer">
          {rotuloBotao}
          <ExternalLink className="size-4" />
        </a>
      </Button>
    </Card>
  )
}
