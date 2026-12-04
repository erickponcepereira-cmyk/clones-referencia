import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import type { PreferenciasCookies } from '@/lib/cookies'

type Props = {
  open: boolean
  onOpenChange: (aberto: boolean) => void
  valor: PreferenciasCookies
  onSalvar: (p: PreferenciasCookies) => void
}

type Categoria = 'analiticos' | 'marketing'

const categorias: { id: Categoria; titulo: string; texto: string }[] = [
  { id: 'analiticos', titulo: 'Analiticos', texto: 'Ajudam a entender o uso do site.' },
  { id: 'marketing', titulo: 'Marketing', texto: 'Personalizam comunicacoes e ofertas.' },
]

/** Estados: fechado e aberto (layout estimado: interruptores por categoria e botao salvar). */
export function ModalPreferenciasCookies({ open, onOpenChange, valor, onSalvar }: Props) {
  const [rascunho, setRascunho] = useState(valor)

  return (
    <Dialog
      open={open}
      onOpenChange={(aberto) => {
        if (aberto) setRascunho(valor)
        onOpenChange(aberto)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Preferencias de cookies</DialogTitle>
          <DialogDescription>Escolha quais categorias de cookies deseja permitir.</DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col gap-4">
          <li className="flex items-center justify-between gap-4">
            <div>
              <p className="text-body-md font-semibold">Necessarios</p>
              <p className="text-body-sm text-muted-foreground">Sempre ativos para o site funcionar.</p>
            </div>
            <Switch checked disabled aria-label="Necessarios" />
          </li>
          {categorias.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-body-md font-semibold">{c.titulo}</p>
                <p className="text-body-sm text-muted-foreground">{c.texto}</p>
              </div>
              <Switch
                checked={rascunho[c.id]}
                onCheckedChange={(v) => setRascunho({ ...rascunho, [c.id]: v })}
                aria-label={c.titulo}
              />
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button onClick={() => onSalvar(rascunho)}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
