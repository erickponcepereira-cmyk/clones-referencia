import { useState } from 'react'
import { GripVertical } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/compartilhados/empty-state'
import type { Turma } from './turmas-fixture'

interface QuadroTurmasProps {
  turmas: Turma[]
  onMover: (pessoaId: number, destinoId: number) => void
}

/** Quadro de turmas com arrastar e soltar nativo (HTML5). */
export function QuadroTurmas({ turmas, onMover }: QuadroTurmasProps) {
  const [sobre, setSobre] = useState<number | null>(null)

  if (turmas.length === 0) return <EmptyState texto="Nenhuma turma encontrada" className="min-h-25" />

  return (
    <div className="grid gap-4 p-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-3">
      {turmas.map((t) => (
        <Card
          key={t.id}
          onDragOver={(e) => {
            e.preventDefault()
            setSobre(t.id)
          }}
          onDragLeave={() => setSobre(null)}
          onDrop={(e) => {
            e.preventDefault()
            setSobre(null)
            const id = Number(e.dataTransfer.getData('text/plain'))
            if (id) onMover(id, t.id)
          }}
          className={`gap-2 rounded-2xl border p-4 ${sobre === t.id ? 'ring-2 ring-ring' : ''}`}
        >
          <div>
            <h2 className="text-base font-medium">{t.nome}</h2>
            <p className="text-xs text-muted-foreground">
              {t.atividade} · {t.servico} · {t.profissional}
            </p>
          </div>
          <ul className="flex min-h-10 flex-col gap-1">
            {t.pessoas.map((p) => (
              <li
                key={p.id}
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', String(p.id))}
                className="flex cursor-grab items-center gap-2 rounded-lg bg-muted px-2 py-1 text-sm"
              >
                <GripVertical className="size-4 text-muted-foreground" />
                {p.nome}
              </li>
            ))}
            {t.pessoas.length === 0 && <li className="text-xs text-muted-foreground">Sem pessoas</li>}
          </ul>
        </Card>
      ))}
    </div>
  )
}
