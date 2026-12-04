import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ItemBarra } from './dados-general'

export function CartaoGrafico({ titulo, children, className }: { titulo: string; children: ReactNode; className?: string }) {
  return (
    <Card className={cn('gap-3 rounded-2xl p-4', className)}>
      <h2 className="text-base font-semibold">{titulo}</h2>
      {children}
    </Card>
  )
}

export function Gauge({ pct, rotulo }: { pct: number; rotulo: string }) {
  const arco = Math.PI * 120
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 300 170" className="w-full max-w-75" aria-hidden="true">
        <path d="M 30 150 A 120 120 0 0 1 270 150" fill="none" className="stroke-muted" strokeWidth="24" strokeLinecap="round" />
        <path d="M 30 150 A 120 120 0 0 1 270 150" fill="none" className="stroke-primary" strokeWidth="24" strokeLinecap="round" strokeDasharray={`${(arco * pct) / 100} ${arco}`} />
        <text x="150" y="140" textAnchor="middle" className="fill-foreground text-[32px] font-bold">
          {pct.toFixed(1).replace('.', ',')}%
        </text>
      </svg>
      <span className="text-sm text-muted-foreground">{rotulo}</span>
    </div>
  )
}

export function BarrasHorizontais({ itens, maximo, passo }: { itens: ItemBarra[]; maximo: number; passo: number }) {
  const marcas = Array.from({ length: Math.floor(maximo / passo) + 1 }, (_, i) => i * passo)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        {itens.map((it) => (
          <div key={it.nome} className="flex items-center gap-3 text-xs">
            <span className="w-24 shrink-0 truncate text-right text-muted-foreground min-[600px]:w-28">{it.nome}</span>
            <div className="relative h-6 flex-1">
              {marcas.map((m) => (
                <span key={m} className="absolute top-0 h-full w-px bg-border" style={{ left: `${(m / maximo) * 100}%` }} />
              ))}
              <div className="absolute top-1 h-4 rounded-r-sm bg-primary" style={{ width: `${(it.valor / maximo) * 100}%` }} title={`${it.nome}: ${it.valor}`} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="w-24 shrink-0 min-[600px]:w-28" />
        <div className="relative h-4 flex-1">
          {marcas.map((m) => (
            <span key={m} className="absolute -translate-x-1/2" style={{ left: `${(m / maximo) * 100}%` }}>
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const fundos = ['bg-primary', 'bg-primary/60', 'bg-primary/30']
const tracos = ['stroke-primary', 'stroke-primary/60', 'stroke-primary/30']

export function Rosca({ itens }: { itens: ItemBarra[] }) {
  const r = 70
  const c = 2 * Math.PI * r
  const total = itens.reduce((s, i) => s + i.valor, 0)
  let acc = 0
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 200 200" className="size-52" aria-hidden="true">
        <g transform="rotate(-90 100 100)">
          {itens.map((it, i) => {
            const len = (it.valor / total) * c
            const el = <circle key={it.nome} cx="100" cy="100" r={r} fill="none" strokeWidth="32" className={tracos[i % 3]} strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc} />
            acc += len
            return el
          })}
        </g>
      </svg>
      <ul className="flex flex-wrap justify-center gap-2 text-xs">
        {itens.map((it, i) => (
          <li key={it.nome} className="flex items-center gap-1.5 rounded-full border px-2 py-1">
            <span className={cn('size-2.5 rounded-full', fundos[i % 3])} />
            {it.nome} ({it.valor.toFixed(1).replace('.', ',')}%)
          </li>
        ))}
      </ul>
    </div>
  )
}
