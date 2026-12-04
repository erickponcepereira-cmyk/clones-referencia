import { useState } from 'react'
import { ChevronsUpDown, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { usuarios, type Usuario } from '@/dados'
import { cn } from '@/lib/utils'

/** C04: seletor de usuário. Estados: placeholder, fechado com valor, aberto com busca. */
export function UserCombobox({ className, compacto = false }: { className?: string; compacto?: boolean }) {
  const [aberto, setAberto] = useState(false)
  const [selecionado, setSelecionado] = useState<Usuario | null>(null)

  return (
    <Popover open={aberto} onOpenChange={setAberto}>
      <PopoverTrigger asChild>
        {compacto ? (
          <Button
            type="button"
            variant="ghost"
            aria-label="Selecione o usuário"
            aria-expanded={aberto}
            className={cn('rounded-xl bg-muted p-0', className)}
          >
            <UserRound className="size-4" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={aberto}
            className={cn('h-6 w-44 justify-between rounded-md px-2 font-normal', className)}
          >
            <span className={cn('truncate', !selecionado && 'text-muted-foreground')}>
              {selecionado ? `${selecionado.nome} ${selecionado.sobrenome}` :'Selecione o usuário'}
            </span>
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 p-0">
        <Command>
          <CommandInput placeholder="Buscar usuário" />
          <CommandList>
            <CommandEmpty>Nenhum usuário encontrado.</CommandEmpty>
            <CommandGroup>
              {usuarios.map((u) => (
                <CommandItem
                  key={u.id}
                  value={`${u.nome} ${u.sobrenome}`}
                  onSelect={() => {
                    setSelecionado(u)
                    setAberto(false)
                  }}
                >
                  {u.nome} {u.sobrenome}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
