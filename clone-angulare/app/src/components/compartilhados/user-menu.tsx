import { useState } from 'react'
import { useTheme } from 'next-themes'
import { ChevronDown, Globe, LogOut, Moon, Sun, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { preferenciasPadrao, usuarioAtual, type Idioma } from '@/dados'
import { cn } from '@/lib/utils'

const idiomas: { valor: Idioma; rotulo: string }[] = [
  { valor: 'pt-BR', rotulo: 'Português (Brasil)' },
  { valor: 'pt-PT', rotulo: 'Português (Portugal)' },
  { valor: 'en', rotulo: 'English' },
  { valor: 'es', rotulo: 'Español' },
]

/** C07: menu do usuário. Fechado (256x50) e aberto; tema claro/escuro, idioma e sair. */
export function UserMenu({ compacto = false, className }: { compacto?: boolean; className?: string }) {
  const { theme, setTheme } = useTheme()
  const [idioma, setIdioma] = useState<Idioma>(preferenciasPadrao.idioma)
  const temaAtual = theme === 'dark' ? 'dark' : 'light'
  const inicial = usuarioAtual.nome.charAt(0).toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-label="Menu do usuário"
          className={cn(
            compacto ? 'size-11 rounded-full p-0' : 'h-[50px] w-64 justify-start gap-3 rounded-xl px-2',
            className,
          )}
        >
          <Avatar className="size-9">
            {usuarioAtual.foto && <AvatarImage src={usuarioAtual.foto} alt="" />}
            <AvatarFallback>{inicial}</AvatarFallback>
          </Avatar>
          {!compacto && (
            <>
              <span className="flex min-w-0 flex-1 flex-col items-start text-left leading-tight">
                <span className="w-full truncate text-sm font-medium">
                  {usuarioAtual.nome} {usuarioAtual.sobrenome}
                </span>
                <span className="w-full truncate text-xs font-normal text-muted-foreground">{usuarioAtual.email}</span>
              </span>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex flex-col">
          <span className="text-sm font-medium text-foreground">
            {usuarioAtual.nome} {usuarioAtual.sobrenome}
          </span>
          <span className="text-xs font-normal text-muted-foreground">{usuarioAtual.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User /> Meu perfil
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">Tema</DropdownMenuLabel>
        <div className="px-1.5 pb-1.5">
          <ToggleGroup
            type="single"
            variant="outline"
            value={temaAtual}
            onValueChange={(v) => v && setTheme(v)}
            className="w-full"
          >
            <ToggleGroupItem value="light" className="flex-1" aria-label="Tema claro">
              <Sun /> Claro
            </ToggleGroupItem>
            <ToggleGroupItem value="dark" className="flex-1" aria-label="Tema escuro">
              <Moon /> Escuro
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Globe /> Idioma
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup value={idioma} onValueChange={(v) => setIdioma(v as Idioma)}>
              {idiomas.map((i) => (
                <DropdownMenuRadioItem key={i.valor} value={i.valor}>
                  {i.rotulo}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut /> Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
