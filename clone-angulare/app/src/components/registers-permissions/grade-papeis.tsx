import type { Papel } from './papeis'
import { CartaoPapel } from './cartao-papel'

/** Grade de cartões: 1 coluna no celular, 3 a partir de 1024px, gap 16. */
export function GradePapeis({ papeis }: { papeis: Papel[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[1024px]:grid-cols-3">
      {papeis.map((p) => (
        <CartaoPapel key={p.slug} papel={p} />
      ))}
    </div>
  )
}
