import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  icone: LucideIcon
  children: ReactNode
  /** `link` renderiza <a> (exige href); `texto` renderiza texto simples. */
  variante?: 'link' | 'texto'
  href?: string
  className?: string
}

export function ItemContato({ icone: Icone, children, variante, href, className }: Props) {
  const v = variante ?? (href ? 'link' : 'texto')
  const conteudo = (
    <>
      <Icone className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </>
  )
  const base = cn('flex items-start gap-2 text-body-sm', className)
  if (v === 'link' && href) {
    return (
      <a href={href} className={cn(base, 'hover:underline')}>
        {conteudo}
      </a>
    )
  }
  return <p className={base}>{conteudo}</p>
}
