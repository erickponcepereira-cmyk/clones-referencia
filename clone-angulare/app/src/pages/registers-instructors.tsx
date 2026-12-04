import { useState } from 'react'
import { Camera, CheckCircle2, Tag, UserX } from 'lucide-react'
import { StatCard } from '@/components/compartilhados/stat-card'
import { SearchField } from '@/components/compartilhados/search-field'
import { SegmentedFilter } from '@/components/compartilhados/segmented-filter'
import { CabecalhoProfissionais } from '@/components/registers-instructors/cabecalho-profissionais'
import { GradeProfissionais } from '@/components/registers-instructors/grade-profissionais'
import { profissionais } from '@/components/registers-instructors/profissionais'

export default function RegistersInstructorsPage() {
  const [situacao, setSituacao] = useState('ativo')
  const [filtro, setFiltro] = useState('')
  const [versao, setVersao] = useState(0)

  const ativos = profissionais.filter((p) => p.ativo)
  const inativos = profissionais.filter((p) => !p.ativo)
  const linhas = situacao === 'ativo' ? ativos : inativos

  return (
    <div className="flex flex-col gap-5" data-versao={versao}>
      <CabecalhoProfissionais onAtualizar={() => setVersao((v) => v + 1)} />

      <div className="grid grid-cols-1 gap-5 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        <StatCard tom="verde" icone={CheckCircle2} valor={ativos.length} rotulo="Ativos" />
        <StatCard tom="laranja" icone={Tag} valor={profissionais.filter((p) => !p.apelido).length} rotulo="Sem apelido" />
        <StatCard tom="laranja" icone={Camera} valor={profissionais.filter((p) => !p.foto).length} rotulo="Sem foto" />
        <StatCard tom="cinza" icone={UserX} valor={inativos.length} rotulo="Inativos" />
      </div>

      <div className="flex min-h-14.5 flex-col gap-3 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-between">
        <SearchField className="min-[600px]:w-58" placeholder="Filtro amplo" aria-label="Filtro amplo" value={filtro} onChange={(e) => setFiltro(e.target.value)} />
        <SegmentedFilter
          opcoes={[
            { valor: 'ativo', rotulo: 'Ativo' },
            { valor: 'inativo', rotulo: 'Inativo' },
          ]}
          valor={situacao}
          onValorChange={setSituacao}
        />
      </div>

      <div role="listbox" aria-label="Grupos de linha" className="flex min-h-12 items-center gap-2 rounded-xl bg-muted px-4 text-sm text-muted-foreground">
        Arraste aqui para definir grupos de linhas
      </div>

      <GradeProfissionais linhas={linhas} filtro={filtro} />
    </div>
  )
}
