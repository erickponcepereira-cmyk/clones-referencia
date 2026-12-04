import { useId } from 'react'
import { CalendarDays, ChevronDown, RefreshCw, RotateCcw, Trophy, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface BarraFiltrosProps {
  de: string
  ate: string
  filtro: string
  onDe: (v: string) => void
  onAte: (v: string) => void
  onFiltro: (v: string) => void
  onReset: () => void
  onRecarregar: () => void
}

/** Máscara DD/MM/AAAA. */
export function mascaraData(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 8)
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/')
}

const CAIXA = 'relative flex h-10 items-center gap-1.5 rounded-xl border bg-card px-3'
const ROTULO = 'pointer-events-none absolute top-1 text-[10px] text-muted-foreground'

/** Campo de data: ícone 24, input interno e botão limpar 24 (só preenchido). */
function CampoData({ rotulo, valor, onValor, className }: { rotulo: string; valor: string; onValor: (v: string) => void; className?: string }) {
  const id = useId()
  return (
    <div className={cn(CAIXA, 'w-50', className)}>
      <CalendarDays className="size-6 shrink-0 p-0.5 text-muted-foreground" aria-hidden />
      <input
        id={id}
        value={valor}
        placeholder="DD/MM/AAAA"
        inputMode="numeric"
        onChange={(e) => onValor(mascaraData(e.target.value))}
        className="h-10 min-w-0 flex-1 bg-transparent pt-3 text-sm outline-none placeholder:text-transparent focus:placeholder:text-muted-foreground"
      />
      <label htmlFor={id} className={cn(ROTULO, 'left-11', valor === '' && 'top-3 text-sm')}>
        {rotulo}
      </label>
      {valor !== '' && (
        <button type="button" aria-label="Limpar" onClick={() => onValor('')} className="flex size-6 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted">
          <X className="size-3" />
        </button>
      )}
    </div>
  )
}

export function BarraFiltros({ de, ate, filtro, onDe, onAte, onFiltro, onReset, onRecarregar }: BarraFiltrosProps) {
  const idFiltro = useId()
  const dataMobile = 'max-[599px]:order-3 max-[599px]:w-auto max-[599px]:min-w-0 max-[599px]:flex-1'
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-3xl border bg-card p-5">
      <Button variant="ghost" size="icon" className="size-8.5 max-[599px]:order-1" aria-label="Recarregar" onClick={onRecarregar}>
        <RefreshCw className="size-4" />
      </Button>
      <Button variant="ghost" size="icon" className="mr-2 ml-1.75 size-8.5 max-[599px]:order-1 max-[599px]:mr-0" aria-label="Resetar filtros" onClick={onReset}>
        <RotateCcw className="size-4" />
      </Button>
      <CampoData rotulo="Data de" valor={de} onValor={onDe} className={dataMobile} />
      <CampoData rotulo="Data até" valor={ate} onValor={onAte} className={dataMobile} />
      <div className={cn(CAIXA, 'mx-3 min-w-48 flex-1 max-[599px]:order-4 max-[599px]:mx-0 max-[599px]:basis-full')}>
        <select id={idFiltro} value={filtro} onChange={(e) => onFiltro(e.target.value)} className="h-6 min-w-0 flex-1 appearance-none bg-transparent text-sm outline-none">
          <option value="" />
          {['Atividade Alfa', 'Atividade Beta', 'Atividade Gama', 'Atividade Delta'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <label htmlFor={idFiltro} className={cn(ROTULO, 'left-3')}>
          Filtros
        </label>
        <ChevronDown className="size-6 shrink-0 p-1 text-muted-foreground" aria-hidden />
      </div>
      <Button variant="outline" className="h-10 w-51 rounded-full max-[599px]:order-2 max-[599px]:ml-auto">
        <Trophy className="size-4" />
        Marcos próximos
        <Badge variant="secondary">3</Badge>
      </Button>
    </div>
  )
}
