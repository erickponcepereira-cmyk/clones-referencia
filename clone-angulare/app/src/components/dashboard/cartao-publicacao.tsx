import { BadgeCheck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type { PublicacaoFeed } from '@/dados'
import { BotaoPrimarioExterno } from './botao-primario-externo'

type Itens = PublicacaoFeed['itens1']

function Lista({ itens }: { itens: Itens }) {
  return (
    <ul className="-mt-2 list-disc space-y-1 pl-5.5 marker:text-primary">
      {itens.map((item) => (
        <li key={item.prefixo} className="text-[14.5px] leading-[24.94px]">
          <strong className="font-semibold">{item.prefixo}:</strong> {item.texto}
        </li>
      ))}
    </ul>
  )
}

/** Artigo do feed: meta, título, corpo rico, listas, link e CTA. */
export function CartaoPublicacao({ publicacao }: { publicacao: PublicacaoFeed }) {
  const p = publicacao
  return (
    <article className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-5.75 text-card-foreground shadow-subtle">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary to-primary/40" />
        <div className="-mb-2 flex items-center justify-between gap-2">
          <Badge variant="secondary" className="gap-1 rounded-full">
            <BadgeCheck className="size-3.5" />
            {p.selo}
          </Badge>
          <time className="text-[13px] text-muted-foreground">{p.tempoRelativo}</time>
        </div>
        <h3 className="text-base leading-snug font-bold tracking-[-0.02em]">{p.titulo}</h3>
        <Separator />
        <p className="text-[14.5px] leading-[24.94px]">{p.introducao}</p>
        <h4 className="pt-4 pb-2 text-[14.5px] leading-6.25 font-bold tracking-[-0.01em]">{p.subtitulo1}</h4>
        <Lista itens={p.itens1} />
        <h4 className="pt-4 pb-2 text-[14.5px] leading-6.25 font-bold tracking-[-0.01em]">{p.subtitulo2}</h4>
        <Lista itens={p.itens2} />
        <h4 className="pt-4 pb-2 text-[14.5px] leading-6.25 font-bold break-words">
          {p.linhaLink.emoji} {p.linhaLink.rotulo}:{' '}
          <a href={p.linhaLink.url} target="_blank" rel="noopener noreferrer" className="font-normal text-primary underline underline-offset-2">
            {p.linhaLink.url}
          </a>
        </h4>
        <p className="text-[14.5px] leading-[24.94px]">{p.fechamento}</p>
        <div>
          <BotaoPrimarioExterno rotulo={p.cta.rotulo} url={p.cta.url} />
        </div>
    </article>
  )
}
