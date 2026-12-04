import { cn } from '@/lib/utils'
import { ALTURA_HORA, DIAS, HORA_FINAL, HORA_INICIAL, type Recorrencia } from './dados'
import { BlocoRecorrencia } from './bloco-recorrencia'

interface GradeSemanalProps {
  itens: Recorrencia[]
  selecionados: number[]
  onCelula: (dia: number, hora: number) => void
  onEditar: (item: Recorrencia) => void
  onSelecionar: (id: number) => void
}

const HORAS = Array.from({ length: HORA_FINAL - HORA_INICIAL + 1 }, (_, i) => HORA_INICIAL + i)

/** Grade 7 dias x 16 horas (64px por hora); dia atual destacado. */
export function GradeSemanal({ itens, selecionados, onCelula, onEditar, onSelecionar }: GradeSemanalProps) {
  const hoje = new Date().getDay()
  return (
    <div className="max-h-[866px] overflow-auto rounded-xl border bg-card">
      <div className="min-w-[760px]">
        <div className="sticky top-0 z-10 grid h-[38px] grid-cols-[80px_repeat(7,minmax(0,1fr))] border-b bg-card">
          <div />
          {DIAS.map((d, i) => (
            <div
              key={d}
              className={cn(
                'flex items-center justify-center border-l text-[10.5px] font-bold tracking-[0.2px] uppercase',
                i === hoje ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
              )}
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[80px_repeat(7,minmax(0,1fr))]">
          <div className="bg-muted/50">
            {HORAS.map((h) => (
              <div key={h} style={{ height: ALTURA_HORA }} className="border-b px-2 pt-1 text-xs font-semibold text-muted-foreground last:border-b-0">
                {String(h).padStart(2, '0')}:00
              </div>
            ))}
          </div>
          {DIAS.map((d, dia) => (
            <div key={d} className="relative border-l">
              {HORAS.map((h) => (
                <div
                  key={h}
                  onClick={() => onCelula(dia, h)}
                  style={{ height: ALTURA_HORA }}
                  className="block w-full cursor-pointer border-b last:border-b-0 hover:bg-muted/60"
                />
              ))}
              {itens
                .filter((r) => r.dia === dia)
                .map((r) => (
                  <BlocoRecorrencia key={r.id} item={r} selecionado={selecionados.includes(r.id)} onEditar={onEditar} onSelecionar={onSelecionar} />
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
