import type { Produto } from '@/dados'
import { CartaoDePlano } from './CartaoDePlano'

type Props = {
  titulo: string
  produtos: Produto[]
  parcelasDe?: (produto: Produto) => number
  primeiraCompraIds?: string[]
  onComprar: (produto: Produto) => void
}

/** Grade de 3 colunas (cartao 450, gap 30) com ultima linha centralizada. */
export function GrupoDePlanos({ titulo, produtos, parcelasDe, primeiraCompraIds = [], onComprar }: Props) {
  return (
    <section className="px-3.25 pb-6 md:pb-10">
      <h1 className="flex min-h-18.5 items-center justify-center px-2 text-center text-title-md font-bold md:min-h-33 md:text-headline-lg">
        {titulo}
      </h1>
      <div className="mx-auto mt-4 flex max-w-352.5 flex-wrap justify-center gap-x-7.5 gap-y-12.5 md:mt-0 md:gap-y-7.5">
        {produtos.map((p) => (
          <CartaoDePlano
            key={p.id}
            produto={p}
            parcelas={parcelasDe?.(p)}
            primeiraCompra={primeiraCompraIds.includes(p.id)}
            onComprar={onComprar}
          />
        ))}
      </div>
    </section>
  )
}
