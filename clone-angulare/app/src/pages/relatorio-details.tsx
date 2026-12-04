import { useMemo, useState } from 'react'
import { GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SearchField } from '@/components/compartilhados/search-field'
import { ExportMenu } from '@/components/compartilhados/export-menu'
import { linhasSessoes } from '@/components/relatorio-details/dados-details'
import { GradeSessoes } from '@/components/relatorio-details/grade-sessoes'

export default function RelatorioDetailsPage() {
  const [busca, setBusca] = useState('')

  const linhas = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return linhasSessoes.filter((l) => !q || [l.unidade, l.sala, l.atividade, l.subatividade, l.nome].some((v) => v.toLowerCase().includes(q)))
  }, [busca])

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex-col gap-6 rounded-4xl border-0 bg-linear-to-br from-primary to-primary/70 p-4 text-primary-foreground min-[600px]:min-h-45.5 min-[600px]:p-8">
        <div className="min-w-0">
          <h1 className="text-2xl leading-8 font-semibold">Detalhes de Sessões</h1>
          <p className="text-base leading-6 opacity-80">Dados detalhados de cada sessão realizada</p>
        </div>
        <div className="flex flex-col gap-4 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
          <div className="w-full min-[600px]:w-42.5">
            <SearchField value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Filtro amplo" aria-label="Filtro amplo" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ExportMenu />
            <Button variant="outline" className="h-9 w-45 rounded-xl bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              Filtros aplicados
            </Button>
          </div>
        </div>
      </Card>
      <section className="rounded-2xl border bg-card p-4">
        <div className="flex flex-col gap-3 p-0 min-[600px]:p-4">
          <div className="flex h-12 items-center gap-4 rounded-xl border px-4 text-sm text-muted-foreground">
            <GripVertical className="size-4 shrink-0" aria-hidden="true" />
            <div role="listbox" aria-label="Grupos de Linha" className="h-4.5 w-72 leading-4.5">
              Arraste aqui para definir grupos de linhas
            </div>
          </div>
          <div className="h-101 overflow-auto">
            <GradeSessoes linhas={linhas} />
          </div>
        </div>
      </section>
    </div>
  )
}
