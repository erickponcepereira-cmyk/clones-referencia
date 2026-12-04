import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { TableToolbar } from '@/components/compartilhados/table-toolbar'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { GradeProspectos } from '@/components/report-prospects/grade-prospectos'
import { prospectos } from '@/components/report-prospects/dados-prospectos'

/** A captura de referência veio com a grade vazia; a fixture só aparece quando há busca. */
export default function ReportProspectsPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    if (!termo) return []
    return prospectos.filter((p) => Object.values(p).some((v) => String(v).toLowerCase().includes(termo)))
  }, [busca])

  return (
    <div className="flex flex-col gap-5">
      <Card className="gap-5 rounded-4xl p-6 ring-1 ring-foreground/10 min-[600px]:px-8">
        <div className="max-w-98 min-w-0">
          <h1 className="text-2xl leading-tight font-semibold">Prospectos</h1>
          <p className="mt-1 text-base text-muted-foreground">Acompanhe leads e prospectos, convertidos ou não</p>
        </div>
        <TableToolbar busca={busca} onBuscaChange={setBusca} />
      </Card>
      <Card className="gap-3 rounded-3xl p-4 ring-1 ring-foreground/10 min-[600px]:p-6">
        <GradeProspectos linhas={linhas} />
        <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
      </Card>
    </div>
  )
}
