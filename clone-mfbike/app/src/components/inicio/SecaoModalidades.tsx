import { CartaoModalidade } from '@/components/compartilhados/CartaoModalidade'
import { atividades } from '@/dados'
import { CabecalhoInicio } from './CabecalhoInicio'

export function SecaoModalidades() {
  const destaque = atividades[0]
  return (
    <section className="mx-auto w-full max-w-300 px-6 py-16 xl:px-0">
      <CabecalhoInicio
        titulo="Modalidades"
        subtitulo="Encontre o treino ideal para o seu ritmo e supere seus proprios limites."
        className="mb-12"
      />
      {destaque && (
        <div aria-hidden>
          <CartaoModalidade atividade={destaque} variante="destaque-unico" />
        </div>
      )}
    </section>
  )
}
