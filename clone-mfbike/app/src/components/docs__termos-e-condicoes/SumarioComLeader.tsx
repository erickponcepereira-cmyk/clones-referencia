import type { SecaoContrato } from './conteudo'

export function SumarioComLeader({ secoes }: { secoes: SecaoContrato[] }) {
  return (
    <>
      <h4 className="text-2xl leading-[1.2] font-bold">Sumário</h4>
      <ul className="-mt-2 flex flex-col gap-2.5 pl-8 text-body-sm md:text-body-md">
        {secoes.map((s) => (
          <li key={s.id} className="flex items-baseline gap-2 uppercase">
            <span>{s.titulo}</span>
            <span aria-hidden className="flex-1 border-b border-dotted border-muted-foreground" />
            <span>{s.pagina}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
