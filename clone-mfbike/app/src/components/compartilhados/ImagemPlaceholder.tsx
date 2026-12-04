import { Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = { src?: string | null; alt?: string; className?: string }

/** Imagem de fixture; sem arquivo, mostra um bloco neutro (nenhuma imagem do original e usada). */
export function ImagemPlaceholder({ src, alt = '', className }: Props) {
  if (src) return <img src={src} alt={alt} className={cn('size-full object-cover', className)} />
  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      className={cn('flex size-full items-center justify-center bg-muted text-muted-foreground', className)}
    >
      <ImageIcon className="size-8" aria-hidden />
    </div>
  )
}
