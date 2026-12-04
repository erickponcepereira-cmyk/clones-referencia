import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Atividade } from '@/dados'
import { cn } from '@/lib/utils'
import { ImagemPlaceholder } from './ImagemPlaceholder'

type Props = {
  atividade: Atividade
  /** em-grade: um dos tres cartoes da grade; destaque-unico: cartao 1136x426 num contêiner de 1200. */
  variante?: 'em-grade' | 'destaque-unico'
}

export function CartaoModalidade({ atividade, variante = 'em-grade' }: Props) {
  return (
    <Card
      className={cn(
        'relative gap-0 overflow-hidden rounded-3xl p-0',
        variante === 'destaque-unico' ? 'mx-auto h-106.5 w-full max-w-284' : 'aspect-4/3 w-full',
      )}
    >
      <ImagemPlaceholder src={atividade.imagem} alt={atividade.nome} className="absolute inset-0" />
      <Badge className="absolute top-4 left-4 rounded-full">{atividade.nome}</Badge>
      <p className="absolute inset-x-4 bottom-4 rounded-xl bg-card/90 p-3 text-body-sm text-card-foreground">
        {atividade.descricao}
      </p>
    </Card>
  )
}
