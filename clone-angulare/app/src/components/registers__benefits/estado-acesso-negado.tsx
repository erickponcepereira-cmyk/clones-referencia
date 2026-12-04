import { Lock } from 'lucide-react'

/** Estado vazio centralizado: cadeado cinza e frase única. */
export function EstadoAcessoNegado() {
  return (
    <div className="flex min-h-55.5 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <Lock className="size-16 text-muted-foreground/50" strokeWidth={1.5} />
      <p className="text-base text-muted-foreground">Você não tem permissão para acessar esta área</p>
    </div>
  )
}
