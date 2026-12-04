import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Props = { className?: string; grande?: boolean; semLink?: boolean }

/** Marcador da marca do usuario (89x42 no topo, ~90x90 no rodape). */
export function Logo({ className, grande = false, semLink = false }: Props) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-label-md font-bold',
    grande ? 'size-22.5' : 'h-10.5 w-22.25',
    className,
  )
  if (semLink)
    return (
      <div role="img" aria-label="Marca" className={classes}>
        Marca
      </div>
    )
  return (
    <Link
      to="/"
      aria-label="Pagina inicial"
      className={cn(
        'inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-label-md font-bold',
        grande ? 'size-22.5' : 'h-10.5 w-22.25',
        className,
      )}
    >
      Marca
    </Link>
  )
}
