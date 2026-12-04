import { CarrosselPaginado } from '@/components/compartilhados/CarrosselPaginado'
import { CartaoFoto } from '@/components/compartilhados/CartaoFoto'
import { fotosEstrutura } from '@/dados'
import { CabecalhoInicio } from './CabecalhoInicio'

export function SecaoEstrutura() {
  return (
    <section className="py-16">
      <CabecalhoInicio
        titulo="Nossa estrutura"
        subtitulo="Um ambiente moderno e imersivo, projetado para a sua melhor performance."
        centralizado
        className="mx-auto mb-6 w-full max-w-295 px-6 xl:px-0"
      />
      <CarrosselPaginado
        rotulo="Estrutura"
        largura="estrutura"
        itens={[...fotosEstrutura]
          .sort((a, b) => a.ordem - b.ordem)
          .map((f) => (
            <div key={f.id} aria-hidden>
              <CartaoFoto foto={f} />
            </div>
          ))}
      />
    </section>
  )
}
