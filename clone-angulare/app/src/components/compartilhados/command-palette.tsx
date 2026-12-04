import { useEffect } from 'react'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { abaDaTela, itensMenu } from '@/dados'
import { useShell } from '@/contexts/shell-context'
import { iconesModulo } from './icones-modulo'

/** C10: paleta Ctrl+K / Cmd+K que busca abas abertas e módulos. Fechada e aberta. */
export function CommandPalette() {
  const { paletaAberta, setPaletaAberta, abas, abrirAba } = useShell()

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletaAberta(!paletaAberta)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [paletaAberta, setPaletaAberta])

  return (
    <CommandDialog
      open={paletaAberta}
      onOpenChange={setPaletaAberta}
      title="Buscar abas e módulos"
      description="Digite para buscar abas abertas e módulos disponíveis"
    >
      <CommandInput placeholder="Buscar abas e módulos" />
      <CommandList>
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        <CommandGroup heading="Abas abertas">
          {abas.map((aba) => {
            const Icone = iconesModulo[aba.icone]
            return (
              <CommandItem
                key={`aba-${aba.id}`}
                value={`aba ${aba.rotulo}`}
                onSelect={() => {
                  abrirAba(aba)
                  setPaletaAberta(false)
                }}
              >
                <Icone /> {aba.rotulo}
              </CommandItem>
            )
          })}
        </CommandGroup>
        <CommandGroup heading="Módulos">
          {itensMenu.map((item) => {
            const Icone = iconesModulo[item.icone]
            const aba = item.tab ? abaDaTela(item.tab) : item.rota ? { id: item.id, rotulo: item.rotulo, rota: item.rota, icone: item.icone } : undefined
            return (
              <CommandItem
                key={`mod-${item.id}`}
                value={`modulo ${item.rotulo}`}
                disabled={item.bloqueado || !aba}
                onSelect={() => {
                  if (aba) abrirAba(aba)
                  setPaletaAberta(false)
                }}
              >
                <Icone /> {item.rotulo}
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
