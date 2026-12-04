type Props = { numero: number; titulo: string; descricao: string }

/** Numeral grande, titulo pequeno e descricao; empilhado no celular, 3 colunas no desktop (pai). */
export function PassoNumerado({ numero, titulo, descricao }: Props) {
  return (
    <li className="flex flex-col items-center gap-3 text-center">
      <span className="flex h-14.5 min-w-7 items-center justify-center text-[58px] leading-none font-bold" aria-hidden>
        {numero}
      </span>
      <h3 className="text-title-md font-bold">{titulo}</h3>
      <p className="max-w-80 text-body-sm text-muted-foreground">{descricao}</p>
    </li>
  )
}
