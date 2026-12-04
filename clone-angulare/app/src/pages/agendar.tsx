import { useMemo, useState } from 'react'
import { CalendarDays, FileDown, Plus, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { IconButton } from '@/components/compartilhados/icon-button'
import { cn } from '@/lib/utils'
import { BarraFiltros } from '@/components/agendar/barra-filtros'
import { GradeSessoes } from '@/components/agendar/grade-sessoes'
import { sessoes } from '@/components/agendar/dados-sessoes'

const VISOES = [
  { valor: 'lista', rotulo: 'Lista' },
  { valor: 'semanal', rotulo: 'Semanal' },
  { valor: 'sala', rotulo: 'Sala' },
  { valor: 'atividade', rotulo: 'Atividade' },
  { valor: 'profissional', rotulo: 'Profissional' },
]

function hoje() {
  const d = new Date()
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
}

export default function AgendarPage() {
  const [visao, setVisao] = useState('lista')
  const [de, setDe] = useState(hoje)
  const [ate, setAte] = useState('')
  const [filtro, setFiltro] = useState('')

  const linhas = useMemo(() => sessoes.filter((s) => !filtro || s.atividade.startsWith(filtro)), [filtro])

  return (
    <div className="flex flex-col gap-5">
      <PageBanner
        titulo="Agenda de Sessões"
        icone={CalendarDays}
        className="relative gap-4 px-6 py-4.5 min-[600px]:flex-col min-[600px]:items-stretch [&_h1]:mt-1.5"
        acoes={
          <div className="flex w-full flex-col gap-3">
            <div className="flex justify-end min-[600px]:absolute min-[600px]:top-5 min-[600px]:right-6">
              <IconButton rotulo="Exportar PDF" icone={FileDown} className="size-[34px]" />
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <IconButton rotulo="Criar sessão" icone={Plus} className="size-[34px]" />
              <IconButton rotulo="Atualizar agenda" icone={RefreshCw} className="size-[34px]" />
              <Button variant="secondary" className="h-9 rounded-full px-5.25">
                Reservas do dia
              </Button>
              <div className="flex w-fit max-w-full overflow-x-auto rounded-xl border bg-muted text-foreground">
                {VISOES.map((o) => (
                  <button
                    key={o.valor}
                    type="button"
                    aria-pressed={visao === o.valor}
                    onClick={() => setVisao(o.valor)}
                    className={cn('h-9 shrink-0 rounded-xl px-5 text-sm font-medium whitespace-nowrap', visao === o.valor && 'bg-card')}
                  >
                    {o.rotulo}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      />
      <BarraFiltros
        de={de}
        ate={ate}
        filtro={filtro}
        onDe={setDe}
        onAte={setAte}
        onFiltro={setFiltro}
        onReset={() => {
          setDe(hoje())
          setAte('')
          setFiltro('')
        }}
        onRecarregar={() => setFiltro((f) => f)}
      />
      {visao === 'lista' ? (
        <GradeSessoes linhas={linhas} />
      ) : (
        <p className="rounded-2xl border bg-card p-6 text-center text-sm text-muted-foreground">Visão em construção</p>
      )}
    </div>
  )
}
