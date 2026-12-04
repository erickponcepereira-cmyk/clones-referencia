import type { ComponentProps } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface IconButtonProps extends Omit<ComponentProps<typeof Button>, 'children' | 'size'> {
  rotulo: string
  icone: LucideIcon
}

/** C05: botão de ícone 36x36, raio 12px; estados repouso, desabilitado e com tooltip. */
export function IconButton({ rotulo, icone: Icone, className, disabled, ...props }: IconButtonProps) {
  const botao = (
    <Button
      type="button"
      variant="ghost"
      aria-label={rotulo}
      disabled={disabled}
      className={cn('size-9 rounded-xl bg-muted text-foreground', className)}
      {...props}
    >
      <Icone className="size-4" />
    </Button>
  )
  if (disabled) return <span className="inline-flex">{botao}</span>
  return (
    <Tooltip>
      <TooltipTrigger asChild>{botao}</TooltipTrigger>
      <TooltipContent>{rotulo}</TooltipContent>
    </Tooltip>
  )
}

/** Grupo de ações em pílula (120x42 no desktop: 3 botões de 36 com gap de 2). */
export function IconButtonGroup({
  children,
  className,
  role,
}: {
  children: React.ReactNode
  className?: string
  role?: string
}) {
  return (
    <div role={role} className={cn('flex h-[42px] items-center gap-0.5 rounded-xl bg-muted px-[3px]', className)}>
      {children}
    </div>
  )
}
