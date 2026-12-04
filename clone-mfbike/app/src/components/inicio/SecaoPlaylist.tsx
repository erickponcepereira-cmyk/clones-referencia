import { EmbedTerceiro } from '@/components/compartilhados/EmbedTerceiro'
import { CabecalhoInicio } from './CabecalhoInicio'

/** Origem do player vem de configuracao; sem ela o embed mostra o estado de falha. */
const URL_PLAYER = ''

export function SecaoPlaylist() {
  return (
    <section className="mx-auto w-full max-w-300 px-6 pt-16 pb-16 md:pb-28 xl:px-0">
      <CabecalhoInicio
        titulo="Nossa playlist"
        selo="Ouca no"
        subtitulo="Entre no clima e sinta a energia dos nossos treinos onde quer que voce esteja."
        className="mb-12"
      />
      <EmbedTerceiro url={URL_PLAYER} titulo="Player da playlist" variante="player" />
    </section>
  )
}
