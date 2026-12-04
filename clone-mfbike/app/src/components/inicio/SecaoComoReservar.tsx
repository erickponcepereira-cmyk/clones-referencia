import { CabecalhoInicio } from './CabecalhoInicio'

const passos = [
  { titulo: 'Crie sua conta', descricao: 'Precisamos dos seus dados para confirmar sua reserva.' },
  { titulo: 'Escolha sua aula', descricao: 'Escolha o horario com o professor preferido e a posicao onde fara sua atividade.' },
  { titulo: 'Faca o pagamento', descricao: 'Apos garantir sua posicao, sem plano, voce pode comprar uma sessao avulsa.' },
]

export function SecaoComoReservar() {
  return (
    <section className="mx-auto w-full max-w-300 px-6 pt-16 pb-16 md:pb-34 xl:px-0">
      <CabecalhoInicio
        titulo="Como reservar"
        legenda="em poucos minutos"
        subtitulo="Siga tres passos simples para garantir a sua bike na proxima aula."
        className="mb-12"
      />
      <ol className="grid md:grid-cols-3 md:items-center">
        {passos.map((p, i) => (
          <li key={p.titulo} className="flex flex-col items-center gap-4.5 py-24 text-center md:py-17">
            <h2 className="flex h-14.5 min-w-7 items-center justify-center text-[58px] leading-none font-bold">
              {i + 1}
            </h2>
            <h5 className="text-body-md leading-5.5 font-bold">{p.titulo}</h5>
            <p className="max-w-80 text-body-sm text-muted-foreground">{p.descricao}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
