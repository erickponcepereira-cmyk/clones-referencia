import { Lightbulb, ListChecks, Plus, RefreshCw, Settings } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { IconButton } from '@/components/compartilhados/icon-button'
import { SearchField } from '@/components/compartilhados/search-field'

interface BarraResultadosProps {
  total: number
  busca: string
  onBusca: (v: string) => void
  onSelecionarTodas: () => void
  onNova: () => void
  onAtualizar: () => void
}

export function BarraResultados({ total, busca, onBusca, onSelecionarTodas, onNova, onAtualizar }: BarraResultadosProps) {
  return (
    <Card className="gap-2 rounded-xl border p-4 shadow-none">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="secondary" className="h-9 min-w-10 rounded-lg px-2 text-sm">
          {total}
        </Badge>
        <div className="min-w-0">
          <p className="text-sm">{total} recorrências encontradas para a configuração acima</p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Lightbulb className="size-3.5 shrink-0" />
            Clique em uma célula vazia para criar um horário · Clique na engrenagem para editar um existente
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SearchField
          value={busca}
          onChange={(e) => onBusca(e.target.value)}
          placeholder="Buscar por nome, profissional, sala…"
          className="w-full min-[600px]:w-[154px] min-[600px]:focus-within:w-64"
        />
        <Button variant="ghost" className="h-8" onClick={onSelecionarTodas}>
          <ListChecks />
          Selecionar todas da tela
        </Button>
        <Button className="h-9 rounded-lg px-4" onClick={onNova}>
          <Plus />
          Nova recorrência
        </Button>
        <IconButton rotulo="Atualizar" icone={RefreshCw} className="size-[34px]" onClick={onAtualizar} />
        <IconButton rotulo="Configurações" icone={Settings} className="size-[34px]" />
      </div>
    </Card>
  )
}
