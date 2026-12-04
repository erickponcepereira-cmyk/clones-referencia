import { cn } from '@/lib/utils'
import { DIAS, HORAS, type CelulaHeatmap, type Metrica } from './dados-heatmap'

interface HeatmapMatrizProps {
  celulas: CelulaHeatmap[]
  metrica: Metrica
}

const formatar = (v: number, m: Metrica) => (m === 'ocupacao' ? `${Math.round(v)}%` : v.toLocaleString('pt-BR', { maximumFractionDigits: 0 }))

/** Escala sequencial de uma matiz: mistura da cor primária com o fundo. */
const corEscala = (t: number) => `color-mix(in oklab, var(--primary) ${Math.round(t * 100)}%, var(--background))`

/** Matriz 7x19 (dia x hora) com valor impresso, escala sequencial e legenda vertical. */
export function HeatmapMatriz({ celulas, metrica }: HeatmapMatrizProps) {
  const mapa = new Map(celulas.map((c) => [`${c.dia}-${c.hora}`, c]))
  const max = Math.max(1, ...celulas.map((c) => c[metrica]))

  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-245 items-start gap-4 pb-8">
        <div className="flex-1">
          {DIAS.map((dia) => (
            <div key={dia} className="flex">
              <div className="flex h-14.5 w-12 shrink-0 items-center text-xs text-muted-foreground">
                {dia}
              </div>
              {HORAS.map((hora) => {
                const c = mapa.get(`${dia}-${hora}`)
                const v = c ? c[metrica] : 0
                const t = c ? v / max : 0
                return (
                  <div
                    key={hora}
                    title={`${dia}, ${hora}h: ${formatar(v, metrica)}`}
                    style={{ backgroundColor: corEscala(t * 0.9 + 0.04) }}
                    className={cn(
                      'flex h-14.5 min-w-12.5 flex-1 items-center justify-center border border-background text-xs',
                      t > 0.5 ? 'text-primary-foreground' : 'text-foreground',
                    )}
                  >
                    {c ? formatar(v, metrica) : ''}
                  </div>
                )
              })}
            </div>
          ))}
          <div className="flex pt-2 pl-12">
            {HORAS.map((hora) => (
              <div key={hora} className="relative h-12 min-w-12.5 flex-1">
                <span className="absolute top-0 right-1/2 origin-top-right -rotate-45 text-xs whitespace-nowrap text-muted-foreground">{hora}h</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex h-35 shrink-0 items-stretch gap-1" aria-label="Legenda da escala">
          <div className="w-5.5 rounded-sm border" style={{ background: `linear-gradient(to bottom, ${corEscala(0.94)}, ${corEscala(0.04)})` }} />
          <div className="flex flex-col justify-between text-xs text-muted-foreground">
            <span>{formatar(max, metrica)}</span>
            <span>{metrica === 'ocupacao' ? '0%' : '0'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
