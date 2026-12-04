import { Lock, Pencil, Trash2, Users } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { InlineBadge } from '@/components/compartilhados/inline-badge'
import { cn } from '@/lib/utils'
import type { Papel } from './papeis'

const rotuloTipo = { franqueadora: 'Franqueadora', unidade: 'Unidade' } as const

/** Cartão de papel: faixa de tipo no topo, métricas, selo padrão e 2 ações de 24x24. */
export function CartaoPapel({ papel, onEditar }: { papel: Papel; onEditar?: (p: Papel) => void }) {
  return (
    <Card className="relative min-h-36 gap-0 overflow-hidden rounded-xl border p-3">
      <span
        aria-hidden
        className={cn('absolute inset-x-0 top-0 h-[5px]', papel.tipo === 'franqueadora' ? 'bg-primary' : 'bg-muted-foreground')}
      />
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 text-base font-extrabold">{papel.nome}</div>
        <InlineBadge tipo={papel.tipo} className="h-6 shrink-0 rounded-full px-3">
          {rotuloTipo[papel.tipo]}
        </InlineBadge>
      </div>
      <code className="mt-1 font-mono text-[11px] text-muted-foreground">{papel.slug}</code>
      <div className="mt-3 flex items-center gap-6 text-sm">
        <span className="flex items-center gap-1.5">
          <Lock className="size-4 text-muted-foreground" />
          <strong>{papel.permissoes}</strong> {papel.permissoes === 1 ? 'permissão' : 'permissões'}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="size-4 text-muted-foreground" />
          <strong>{papel.usuarios}</strong> {papel.usuarios === 1 ? 'usuário' : 'usuários'}
        </span>
      </div>
      <Separator className="my-2" />
      <div className="flex items-center justify-between">
        {papel.padrao ? <Badge variant="outline" className="h-[26px] rounded-md px-2">Padrão</Badge> : <span />}
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Editar ${papel.nome}`}
            className="size-6"
            onClick={() => onEditar?.(papel)}
          >
            <Pencil className="size-3.5" />
          </Button>
          <Button type="button" variant="ghost" size="icon" aria-label={`Excluir ${papel.nome}`} className="size-6" disabled>
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
