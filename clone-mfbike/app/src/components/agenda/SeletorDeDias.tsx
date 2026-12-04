import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DIAS_SEMANA, MESES, MESES_ABREV, SEMANAS_EXIBIDAS, dataDoDia, pad } from './helpers'

type Props = {
  semana: number
  dia: number
  onSemana: (s: number) => void
  onDia: (d: number) => void
}

function Seta({ semana, onSemana, lado, className }: { semana: number; onSemana: (s: number) => void; lado: 'prev' | 'next'; className?: string }) {
  const prev = lado === 'prev'
  const alvo = semana + (prev ? -1 : 1)
  const desabilitada = alvo < 0 || alvo >= SEMANAS_EXIBIDAS
  const ir = () => {
    if (!desabilitada) onSemana(alvo)
  }
  const Icone = prev ? ChevronLeft : ChevronRight
  return (
    <Icone
      role="img"
      aria-label={prev ? 'Semana anterior' : 'Próxima semana'}
      aria-disabled={desabilitada}
      tabIndex={desabilitada ? -1 : 0}
      onClick={ir}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          ir()
        }
      }}
      className={cn('size-6 shrink-0 cursor-pointer rounded outline-none focus-visible:ring-3 focus-visible:ring-ring/50', desabilitada && 'cursor-default opacity-40', className)}
    />
  )
}

/** Desktop: 7 cartoes de dia com setas. Celular: titulo com mes/semana e 7 botoes. */
export function SeletorDeDias({ semana, dia, onSemana, onDia }: Props) {
  const datas = Array.from({ length: 7 }, (_, i) => dataDoDia(semana, i))
  const ref = datas[dia]
  const numeroSemana = 47 + semana

  return (
    <>
      <div className="relative hidden md:block">
        <Seta semana={semana} onSemana={onSemana} lado="prev" className="absolute top-7 -left-7" />
        <div role="radiogroup" aria-label="Dia da semana" className="grid grid-cols-7 gap-4.5">
          {datas.map((d, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              onClick={() => onDia(i)}
              aria-checked={i === dia}
              className={cn(
                'flex h-20 items-center justify-center gap-3 rounded-xl border bg-card px-3 text-card-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
                i === dia && 'border-primary',
              )}
            >
              <span className="text-headline-sm">{pad(d.getDate())}</span>
              <span aria-hidden className="h-8 w-px bg-border" />
              <span className="flex flex-col text-left text-body-sm">
                <span className="font-bold">{MESES_ABREV[d.getMonth()]}</span>
                <span className="text-muted-foreground">{DIAS_SEMANA[d.getDay()]}</span>
              </span>
            </button>
          ))}
        </div>
        <Seta semana={semana} onSemana={onSemana} lado="next" className="absolute top-7 -right-7" />
      </div>

      <div className="md:hidden">
        <div className="flex items-center justify-between">
          <Seta semana={semana} onSemana={onSemana} lado="prev" />
          <p className="text-body-sm text-muted-foreground">
            {MESES[ref.getMonth()]} - <span className="font-bold text-foreground">semana {numeroSemana}</span>
          </p>
          <Seta semana={semana} onSemana={onSemana} lado="next" />
        </div>
        <div role="radiogroup" aria-label="Dia da semana" className="mt-3 grid grid-cols-7 gap-3">
          {datas.map((d, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              onClick={() => onDia(i)}
              aria-checked={i === dia}
              className="flex flex-col items-center gap-1 text-xs text-muted-foreground outline-none"
            >
              {DIAS_SEMANA[d.getDay()].slice(0, 3)}
              <span
                className={cn(
                  'flex size-10.5 items-center justify-center rounded-lg border text-body-sm font-bold text-foreground',
                  i === dia && 'border-primary bg-primary text-primary-foreground',
                )}
              >
                {pad(d.getDate())}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
