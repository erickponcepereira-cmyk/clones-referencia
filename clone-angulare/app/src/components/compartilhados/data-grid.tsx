import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { EmptyState } from './empty-state'

export interface ColunaGrid<T> {
  id: string
  titulo: string
  largura?: number
  fixa?: boolean
  /** Coluna de checkbox somente leitura. */
  booleana?: boolean
  /** Célula de data e hora: traço se vazia. */
  dataHora?: boolean
  valor: (linha: T) => string | number | boolean | null | undefined
  celula?: (linha: T) => ReactNode
}

interface DataGridProps<T> {
  colunas: ColunaGrid<T>[]
  linhas: T[]
  chave: (linha: T) => string | number
  rodape?: ReactNode
  vazio?: string
  className?: string
}

/** C19: grade de dados com cabeçalho de 48px, linhas de 42px, ordenação, coluna fixa e rodapé de contagem. */
export function DataGrid<T>({ colunas, linhas, chave, rodape, vazio = 'Nenhum registro encontrado', className }: DataGridProps<T>) {
  const [ordem, setOrdem] = useState<{ id: string; asc: boolean } | null>(null)
  const ordenadas = useMemo(() => {
    const col = colunas.find((c) => c.id === ordem?.id)
    if (!col || !ordem) return linhas
    return [...linhas].sort((a, b) => {
      const x = col.valor(a) ?? ''
      const y = col.valor(b) ?? ''
      return (x < y ? -1 : x > y ? 1 : 0) * (ordem.asc ? 1 : -1)
    })
  }, [colunas, linhas, ordem])

  return (
    <div className={cn('overflow-hidden rounded-2xl border bg-card', className)}>
      <div className="overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-muted">
            <tr className="h-12">
              {colunas.map((c) => (
                <th
                  key={c.id}
                  style={{ minWidth: c.largura }}
                  className={cn('px-3 text-left font-medium whitespace-nowrap', c.fixa && 'sticky left-0 z-1 bg-muted')}
                  aria-sort={ordem?.id === c.id ? (ordem.asc ? 'ascending' : 'descending') : 'none'}
                >
                  <span className="inline-flex cursor-pointer items-center gap-1" onClick={() => setOrdem((o) => ({ id: c.id, asc: o?.id === c.id ? !o.asc : true }))}>
                    {c.titulo}
                    {ordem?.id === c.id && (ordem.asc ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ordenadas.map((l) => (
              <tr key={chave(l)} className="h-10.5 border-t hover:bg-accent/50">
                {colunas.map((c) => {
                  const v = c.valor(l)
                  return (
                    <td key={c.id} className={cn('px-3 whitespace-nowrap', c.fixa && 'sticky left-0 z-1 bg-card')}>
                      {c.celula ? (
                        c.celula(l)
                      ) : c.booleana ? (
                        <input type="checkbox" checked={!!v} readOnly disabled className="size-4" />
                      ) : c.dataHora ? (
                        v ? String(v) : '-'
                      ) : (
                        String(v ?? '')
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {ordenadas.length === 0 && <EmptyState icone={FileText} texto={vazio} />}
      <footer className="border-t px-3 py-2 text-xs text-muted-foreground">{rodape ?? `${ordenadas.length} registros`}</footer>
    </div>
  )
}
