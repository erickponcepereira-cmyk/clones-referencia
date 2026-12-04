import type { LucideIcon } from 'lucide-react'

interface SubitemLinkProps {
  icone: LucideIcon
  titulo: string
  descricao: string
  onClick?: () => void
}

/** Subitem do grupo de acesso: link de texto em linha, sem cartão. */
export function SubitemLink({ icone: Icone, titulo, descricao, onClick }: SubitemLinkProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-xl p-2 text-left transition-colors duration-300 ease-in-out outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Icone className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-medium underline-offset-4 hover:underline">{titulo}</span>
        <span className="text-xs text-muted-foreground">{descricao}</span>
      </span>
    </button>
  )
}
