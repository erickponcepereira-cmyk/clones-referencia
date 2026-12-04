import { FileText } from 'lucide-react'
import { EmptyState } from '@/components/compartilhados/empty-state'
import type { GrupoLinha, MedidaAgregada } from './dados-auditoria'

interface GradeAgregadaProps {
  grupos: GrupoLinha[]
  medidas: MedidaAgregada[]
  linhas: Record<string, string | number>[]
}

/** Tabela agregada (treegrid): colunas de agrupamento e de medida de 250px, rodapé de 45px com contagem. */
export function GradeAgregada({ grupos, medidas, linhas }: GradeAgregadaProps) {
  const colunas = [...grupos, ...medidas]
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="overflow-x-auto">
        <div role="treegrid" aria-label="Tabela agregada" style={{ minWidth: colunas.length * 250 }}>
          <div role="row" className="flex h-12 bg-muted">
            {colunas.map((c) => (
              <div key={c.id} role="columnheader" className="flex w-62.5 shrink-0 items-center px-3 text-sm font-medium">
                {c.rotulo}
              </div>
            ))}
          </div>
          {linhas.map((l, i) => (
            <div key={i} role="row" className="flex h-10.5 border-t">
              {colunas.map((c) => (
                <div key={c.id} role="gridcell" className="w-62.5 shrink-0 px-3 py-2 text-sm">
                  {l[c.id]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {linhas.length === 0 && <EmptyState icone={FileText} texto="Nenhum registro para mostrar" className="min-h-89" />}
      <div role="status" className="flex h-11.25 items-center justify-end border-t px-4 text-xs text-muted-foreground">
        Linhas : {linhas.length}
      </div>
    </div>
  )
}
