import { CarrosselPaginado } from '@/components/compartilhados/CarrosselPaginado'
import { CartaoPessoa } from '@/components/compartilhados/CartaoPessoa'
import { instrutores } from '@/dados'
import { CabecalhoInicio } from './CabecalhoInicio'

export function SecaoEquipe() {
  const equipe = instrutores.filter((i) => i.exibirNaEquipe).sort((a, b) => a.ordem - b.ordem)
  return (
    <section id="professores" className="scroll-mt-20 py-16">
      <CabecalhoInicio
        titulo="Nossos professores"
        subtitulo="Conheca os especialistas que vao guiar e motivar cada pedalada sua."
        centralizado
        className="mx-auto mb-12 w-full max-w-300 px-6 xl:px-0"
      />
      <CarrosselPaginado
        rotulo="Equipe"
        largura="equipe"
        itens={equipe.map((p) => (
          <div key={p.id} aria-hidden>
            <CartaoPessoa pessoa={p} />
          </div>
        ))}
      />
    </section>
  )
}
