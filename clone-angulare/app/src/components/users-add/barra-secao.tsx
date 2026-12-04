import type { ReactNode } from 'react'

/** Barra de título de seção (50px, fundo cinza claro). */
export function BarraSecao({ children }: { children: ReactNode }) {
  return <div role="toolbar" className="flex h-12.5 items-center rounded-xl bg-muted px-3 text-lg font-medium">{children}</div>
}
