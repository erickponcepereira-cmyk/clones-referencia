import { useMemo, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { SearchField } from '@/components/compartilhados/search-field'
import { ChipsGrupos } from '@/components/operations-auditibility/chips-grupos'
import { GradeAgregada } from '@/components/operations-auditibility/grade-agregada'
import { gruposIniciais, medidas, paginaAuditoria, periodoAuditoria } from '@/components/operations-auditibility/dados-auditoria'

export default function OperationsAuditibilityPage() {
  const [busca, setBusca] = useState('')
  const [grupos, setGrupos] = useState(gruposIniciais)
  const [periodo, setPeriodo] = useState(periodoAuditoria)

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return paginaAuditoria.results.filter((r) => !q || Object.values(r).some((v) => String(v).toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-6 rounded-3xl border bg-card p-6">
        <div className="flex items-center gap-4">
          <div role="img" aria-label="Ícone da seção" className="flex size-11 items-center justify-center rounded-2xl border bg-muted">
            <CalendarDays className="size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-extrabold">Auditoria de operações</h1>
            <p className="text-sm text-muted-foreground">Consulte o movimento de um dia</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SearchField value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Filtro amplo" className="min-w-40 flex-1" />
          <ExportMenu />
          <Button variant="outline" className="h-9 gap-2 rounded-xl" onClick={() => setPeriodo(periodoAuditoria)}>
            <CalendarDays className="size-4" />
            Ir para Ontem
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-3xl border bg-card p-4">
        <ChipsGrupos grupos={grupos} onRemover={(id) => setGrupos((g) => g.filter((x) => x.id !== id))} />
        <GradeAgregada grupos={grupos} medidas={medidas} linhas={linhas} />
        <PeriodNote>* Dados referentes ao período de {periodo}</PeriodNote>
      </section>
    </div>
  )
}
