import { moeda } from './formatar'

type Props = { valor: number; antigo?: number }

export function PrecoComSufixo({ valor, antigo }: Props) {
  return (
    <div className="flex flex-col items-center">
      {antigo !== undefined && (
        <p className="text-body-sm text-muted-foreground">
          de <s>{moeda(antigo)}</s> por
        </p>
      )}
      <p className="flex items-baseline justify-center gap-1.5 text-[29px] leading-[29px] font-bold md:text-display">
        {moeda(valor)}
        <span className="text-xs leading-none font-medium md:text-[17px]">/aula</span>
      </p>
    </div>
  )
}
