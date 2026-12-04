import { useState } from 'react'
import { Building2, Plus, Shield, Store, Users } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { StatCard } from '@/components/compartilhados/stat-card'
import { Button } from '@/components/ui/button'
import { GradePapeis } from '@/components/registers-permissions/grade-papeis'
import { papeis } from '@/components/registers-permissions/papeis'

export default function RegistersPermissionsPage() {
  const [filtro, setFiltro] = useState('todos')

  const franqueadora = papeis.filter((p) => p.tipo === 'franqueadora')
  const unidade = papeis.filter((p) => p.tipo === 'unidade')
  const totalUsuarios = papeis.reduce((soma, p) => soma + p.usuarios, 0)
  const visiveis = filtro === 'todos' ? papeis : papeis.filter((p) => p.tipo === filtro)

  const opcoes = [
    { valor: 'todos', rotulo: 'Todos', contagem: papeis.length },
    { valor: 'franqueadora', rotulo: 'Franqueadora', contagem: franqueadora.length },
    { valor: 'unidade', rotulo: 'Unidade', contagem: unidade.length },
  ]

  return (
    <div className="flex flex-col gap-5">
      <PageBanner
        titulo="Permissões"
        className="mb-5 gap-6 px-10 py-8 min-[600px]:flex-col min-[600px]:items-stretch [&>div:last-child]:justify-end [&_h1]:text-3xl [&_h1]:leading-9 [&_h1]:font-extrabold"
        subtitulo="Configure papéis e permissões de acesso da equipe."
        acoes={
          <Button variant="secondary" className="h-9 rounded-lg px-6">
            <Plus className="size-4" />
            Novo papel
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
        <StatCard tom="verde" icone={Shield} valor={papeis.length} rotulo="TOTAL DE PAPÉIS" />
        <StatCard tom="laranja" icone={Building2} valor={franqueadora.length} rotulo="FRANQUEADORA" />
        <StatCard tom="cinza" icone={Store} valor={unidade.length} rotulo="UNIDADE" />
        <StatCard tom="verde" icone={Users} valor={totalUsuarios} rotulo="USUÁRIOS" />
      </div>

      <div role="group" aria-label="Filtrar por tipo" className="-mb-1 flex flex-wrap gap-1">
        {opcoes.map((o) => (
          <Button
            key={o.valor}
            type="button"
            variant={filtro === o.valor ? 'default' : 'outline'}
            aria-pressed={filtro === o.valor}
            onClick={() => setFiltro(o.valor)}
            className="h-7 rounded-full px-3 text-sm"
          >
            {o.rotulo}
            <span className="text-xs opacity-70">({o.contagem})</span>
          </Button>
        ))}
      </div>

      <GradePapeis papeis={visiveis} />
    </div>
  )
}
