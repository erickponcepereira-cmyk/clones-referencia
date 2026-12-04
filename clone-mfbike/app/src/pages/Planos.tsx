import { useState } from 'react'
import { produtos, type Produto } from '@/dados'
import { FaixaTituloPagina } from '@/components/planos/FaixaTituloPagina'
import { GrupoDePlanos } from '@/components/planos/GrupoDePlanos'

/** Parcelamento sintetico exibido no grupo transferivel. */
const parcelasDe = (p: Produto) => (p.creditosQtd <= 4 ? 2 : 3)

export default function Planos() {
  const [, setCarrinho] = useState<string[]>([])
  const comprar = (p: Produto) => setCarrinho((c) => [...c, p.id])

  const intransferiveis = produtos.filter((p) => p.categoria === 'intransferivel')
  const transferiveis = produtos.filter((p) => p.categoria === 'transferivel')

  return (
    <>
      <FaixaTituloPagina titulo="Planos" />
      <GrupoDePlanos
        titulo="Pacotes intransferíveis"
        produtos={intransferiveis}
        primeiraCompraIds={intransferiveis.slice(0, 1).map((p) => p.id)}
        onComprar={comprar}
      />
      <GrupoDePlanos
        titulo="Pacotes transferíveis"
        produtos={transferiveis}
        parcelasDe={parcelasDe}
        onComprar={comprar}
      />
    </>
  )
}
