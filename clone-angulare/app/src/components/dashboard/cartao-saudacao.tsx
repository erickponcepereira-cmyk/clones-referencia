import { MessageCircle } from 'lucide-react'
import { usuarioAtual } from '@/dados'

function saudacao(agora: Date) {
  const h = agora.getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function dataPorExtenso(agora: Date) {
  const texto = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(agora)
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

/** Cabeçalho de saudação 760x92 com degradê e círculos decorativos. */
export function CartaoSaudacao() {
  const agora = new Date()
  return (
    <div role="banner" className="relative flex h-23 items-center gap-4 overflow-hidden rounded-4xl bg-linear-to-br from-primary to-primary/70 px-6 text-primary-foreground">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/15">
        <MessageCircle className="size-6" />
      </div>
      <div className="min-w-0">
        <h2 className="truncate text-xl leading-6 font-semibold">
          {saudacao(agora)}, {usuarioAtual.nome}
        </h2>
        <p className="truncate text-sm opacity-80">{dataPorExtenso(agora)}</p>
      </div>
      <span aria-hidden className="pointer-events-none absolute -top-16 right-10 size-32 rounded-full bg-primary-foreground/10" />
      <span aria-hidden className="pointer-events-none absolute top-6 -right-8 size-24 rounded-full bg-primary-foreground/10" />
    </div>
  )
}
