import { Switch as SwitchPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

interface SwitchRowProps {
  titulo: string
  subtitulo?: string
  marcado: boolean
  onMarcadoChange: (marcado: boolean) => void
  desabilitado?: boolean
  className?: string
}

/** C22: linha de interruptor. O próprio elemento switch envolve o rótulo (título + subtítulo), então o nome acessível é o rótulo. */
export function SwitchRow({ titulo, subtitulo, marcado, onMarcadoChange, desabilitado, className }: SwitchRowProps) {
  return (
    <SwitchPrimitive.Root
      checked={marcado}
      onCheckedChange={onMarcadoChange}
      disabled={desabilitado}
      className={cn(
        'group/switch flex min-h-10 w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
    >
      <span className="flex flex-col">
        <span className="font-medium">{titulo}</span>
        {subtitulo && <span className="text-xs text-muted-foreground">{subtitulo}</span>}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-input p-0.5 transition-colors group-data-[state=checked]/switch:bg-primary"
      >
        <SwitchPrimitive.Thumb className="block size-4 rounded-full bg-background transition-transform data-[state=checked]:translate-x-4" />
      </span>
    </SwitchPrimitive.Root>
  )
}
