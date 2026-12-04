import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { Button } from '@/components/ui/button'
import { PeriodNote } from '@/components/compartilhados/period-note'
import { GradeBookings } from '@/components/relatorio-bookings/grade-bookings'
import { linhasBookings } from '@/components/relatorio-bookings/dados-bookings'

export default function RelatorioBookingsPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return linhasBookings
    return linhasBookings.filter((l) => Object.values(l).some((v) => String(v).toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex-col gap-6 rounded-4xl border-0 bg-linear-to-br from-primary to-primary/70 p-4 text-primary-foreground min-[600px]:min-h-45.5 min-[600px]:p-8">
        <div className="min-w-0">
          <h1 className="text-2xl leading-8 font-semibold">Agendamentos</h1>
          <p className="text-base leading-6 opacity-80">Reservas agendadas e com check-in dos clientes</p>
        </div>
        <div className="flex flex-col gap-4 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
          <div className="w-full min-[600px]:w-50">
            <SearchField placeholder="Filtro amplo" aria-label="Filtro amplo" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ExportMenu />
            <Button variant="outline" className="h-9 w-45 rounded-xl bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Filtros aplicados
            </Button>
          </div>
        </div>
      </Card>
      <p className="h-4.5 w-72 pl-12 text-sm leading-4.5 text-muted-foreground">Arraste aqui para definir grupos de linhas</p>
      <GradeBookings linhas={linhas} />
      <PeriodNote>* Dados referentes ao período entre 01/11/2026 e 30/11/2026</PeriodNote>
    </div>
  )
}
