import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import type { Instrutor } from '@/dados'
import { ImagemPlaceholder } from './ImagemPlaceholder'

type Props = { pessoa: Instrutor }

/** Foto cover 285x450, etiqueta de nome sobre a imagem, divisor e cargo. */
export function CartaoPessoa({ pessoa }: Props) {
  return (
    <Card className="w-71.25 gap-0 overflow-hidden rounded-2xl p-0">
      <div className="relative h-112.5 w-full">
        <ImagemPlaceholder src={pessoa.foto} alt={pessoa.nome} />
        <span className="absolute bottom-3 left-3 rounded-md bg-card px-3 py-1 text-body-sm font-bold text-card-foreground">
          {pessoa.nome}
        </span>
      </div>
      <Separator />
      <p className="px-4 py-3 text-body-sm text-muted-foreground">{pessoa.cargo}</p>
    </Card>
  )
}
