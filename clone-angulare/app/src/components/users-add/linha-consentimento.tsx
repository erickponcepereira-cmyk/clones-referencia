import { Switch as SwitchPrimitive } from 'radix-ui'
import { Badge } from '@/components/ui/badge'
import type { Consentimento } from './dados'

interface Props {
  item: Consentimento
  marcado: boolean
  onChange: (v: boolean) => void
}

export function LinhaConsentimento({ item, marcado, onChange }: Props) {
  return (
    <div className="flex min-h-14 items-center justify-between gap-4 border-b py-2 last:border-b-0">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-medium">
          {item.titulo}
          {item.obrigatorio && (
            <Badge variant="secondary" className="h-4 text-[11px]">
              Obrigatório
            </Badge>
          )}
        </p>
        <p className="text-xs text-muted-foreground">{item.descricao}</p>
      </div>
      <SwitchPrimitive.Root
        aria-label={item.titulo}
        checked={marcado}
        disabled={item.obrigatorio}
        onCheckedChange={onChange}
        className="group/switch flex h-10 w-14 shrink-0 items-center justify-end disabled:opacity-50"
      >
        <span aria-hidden="true" className="inline-flex h-5 w-9 items-center rounded-full bg-input p-0.5 transition-colors group-data-[state=checked]/switch:bg-primary">
          <SwitchPrimitive.Thumb className="block size-4 rounded-full bg-background transition-transform data-[state=checked]:translate-x-4" />
        </span>
      </SwitchPrimitive.Root>
    </div>
  )
}
