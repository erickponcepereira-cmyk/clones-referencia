import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, FileText } from 'lucide-react'
import { EmptyState } from '@/components/compartilhados/empty-state'
import { CelulaDataHora } from './celula-data-hora'
import type { LinhaBooking } from './dados-bookings'

const ALTURA_CABECALHO = 48
const ALTURA_LINHA = 42
const ALTURA_GRADE = 404
const EXTRA = 6

interface Coluna {
  id: keyof LinhaBooking
  titulo: string
  largura: number
  celula?: (l: LinhaBooking) => ReactNode
}

/** Três primeiras medidas em 180; as 5 últimas dividem o restante dos 5760 do rowgroup. */
const TOTAL = 5760
const RESTANTE = (TOTAL - 3 * 180) / 5

const colunas: Coluna[] = [
  { id: 'unidade', titulo: 'Unidade', largura: 180 },
  { id: 'atividade', titulo: 'Atividade', largura: 180 },
  { id: 'horaSessao', titulo: 'Hora da sessão', largura: 180, celula: (l) => <CelulaDataHora valor={l.horaSessao} /> },
  { id: 'nomeSessao', titulo: 'Nome da sessão', largura: RESTANTE },
  { id: 'profissional', titulo: 'Profissional', largura: RESTANTE },
  { id: 'sala', titulo: 'Sala', largura: RESTANTE },
  { id: 'horarioFixo', titulo: 'Horário fixo', largura: RESTANTE },
  { id: 'parceiro', titulo: 'Parceiro', largura: RESTANTE },
]

/** Grade virtualizada: linhas de 42px, cabeçalho de 48px, rolagem horizontal interna. */
export function GradeBookings({ linhas }: { linhas: LinhaBooking[] }) {
  const [topo, setTopo] = useState(0)
  const [ordem, setOrdem] = useState<{ id: keyof LinhaBooking; asc: boolean } | null>(null)

  const ordenadas = ordem
    ? [...linhas].sort((a, b) => (a[ordem.id] < b[ordem.id] ? -1 : a[ordem.id] > b[ordem.id] ? 1 : 0) * (ordem.asc ? 1 : -1))
    : linhas

  const inicio = Math.max(0, Math.floor(topo / ALTURA_LINHA) - EXTRA)
  const fim = Math.min(ordenadas.length, Math.ceil((topo + ALTURA_GRADE) / ALTURA_LINHA) + EXTRA)
  const visiveis = ordenadas.slice(inicio, fim)

  return (
    <div className="flex flex-col">
      <div
        role="treegrid"
        aria-label="Agendamentos"
        aria-rowcount={ordenadas.length + 1}
        onScroll={(e) => setTopo(e.currentTarget.scrollTop)}
        style={{ height: ALTURA_GRADE }}
        className="overflow-auto rounded-xl border bg-card text-sm"
      >
        <div style={{ width: TOTAL }}>
          <div role="row" style={{ height: ALTURA_CABECALHO }} className="sticky top-0 z-1 flex bg-muted">
            {colunas.map((c) => (
              <div
                key={c.id}
                role="columnheader"
                style={{ width: c.largura }}
                aria-sort={ordem?.id === c.id ? (ordem.asc ? 'ascending' : 'descending') : 'none'}
                className="flex shrink-0 items-center border-r px-3 font-medium last:border-r-0"
              >
                <button type="button" className="flex items-center gap-1" onClick={() => setOrdem((o) => ({ id: c.id, asc: o?.id === c.id ? !o.asc : true }))}>
                  {c.titulo}
                  {ordem?.id === c.id && (ordem.asc ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />)}
                </button>
              </div>
            ))}
          </div>
          <div role="rowgroup" style={{ height: ordenadas.length * ALTURA_LINHA, position: 'relative' }}>
            {visiveis.map((l, i) => (
              <div
                key={l.id}
                role="row"
                style={{ position: 'absolute', top: (inicio + i) * ALTURA_LINHA, height: ALTURA_LINHA, width: TOTAL }}
                className="flex border-t hover:bg-accent/50"
              >
                {colunas.map((c) => (
                  <div key={c.id} role="gridcell" style={{ width: c.largura }} className="flex shrink-0 items-center truncate border-r px-3 last:border-r-0">
                    {c.celula ? c.celula(l) : String(l[c.id])}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {ordenadas.length === 0 && <EmptyState icone={FileText} texto="Nenhum agendamento encontrado" className="sticky left-0 w-full max-w-[1230px]" />}
      </div>
      <p className="px-1 pt-2 text-xs text-muted-foreground">Linhas : {ordenadas.length}</p>
    </div>
  )
}
