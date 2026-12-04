import { MapPin } from 'lucide-react'
import { EmbedTerceiro } from '@/components/compartilhados/EmbedTerceiro'
import { ItemContato } from '@/components/compartilhados/ItemContato'
import { unidades } from '@/dados'
import { CabecalhoInicio } from './CabecalhoInicio'

/** Origem do mapa vem de configuracao; sem ela o embed mostra o estado de falha. */
const URL_MAPA = ''

export function SecaoComoChegar() {
  const unidade = unidades[0]
  return (
    <section className="mx-auto w-full max-w-300 px-6 pt-16 pb-16 md:pb-39 xl:px-0">
      <CabecalhoInicio
        titulo="Como chegar"
        subtitulo="Venha nos fazer uma visita e conhecer o nosso espaco de perto."
        className="mb-12 md:mb-19.5"
      />
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-4.5 md:px-5">
        <div className="flex flex-col gap-3">
          <h3 className="text-headline-sm font-bold">{unidade.nome}</h3>
          <p className="text-lead">Cidade Exemplo - UF</p>
          <p className="mt-4 text-label-md font-semibold">Localizacao</p>
          <ItemContato icone={MapPin}>{unidade.endereco}</ItemContato>
        </div>
        <div className="md:mt-22.5">
          <EmbedTerceiro url={URL_MAPA} titulo="Mapa da unidade" variante="mapa" />
        </div>
      </div>
    </section>
  )
}
