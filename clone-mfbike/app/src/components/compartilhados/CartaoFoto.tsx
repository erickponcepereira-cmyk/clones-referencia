import type { FotoEstrutura } from '@/dados'
import { ImagemPlaceholder } from './ImagemPlaceholder'

type Props = { foto: FotoEstrutura }

/** Imagem 285x350, cantos 16px. */
export function CartaoFoto({ foto }: Props) {
  return (
    <figure className="h-87.5 w-71.25 overflow-hidden rounded-2xl">
      <ImagemPlaceholder src={foto.imagem} alt={foto.legenda} />
    </figure>
  )
}
