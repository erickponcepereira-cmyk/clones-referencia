import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, ShoppingCart, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from './Logo'
import { MenuLateral } from './MenuLateral'

type Props = { contagemCarrinho?: number }

/** Desktop: menu + logo e 5 acoes. Celular: so menu + logo. */
export function CabecalhoApp({ contagemCarrinho = 0 }: Props) {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="fixed inset-x-0 top-0 z-10 h-(--header-height) border-b bg-card">
      <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center justify-between pr-6 pl-6 md:pr-21 md:pl-18">
        <span role="img" aria-label="Canto decorativo esquerdo" className="absolute top-15 left-0 size-10" />
        <span role="img" aria-label="Canto decorativo direito" className="absolute top-15 right-0 size-10" />
        <div className="flex items-center gap-6">
          <span
            role="img"
            aria-label="Abrir menu"
            tabIndex={0}
            className="flex size-6 cursor-pointer items-center justify-center"
            onClick={() => setMenuAberto(true)}
            onKeyDown={(e) => e.key === 'Enter' && setMenuAberto(true)}
          >
            <Menu className="size-6" aria-hidden />
          </span>
          <Logo />
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild className="h-11 w-28.75 gap-2 font-bold uppercase">
            <Link to="/planos">
              <span role="img" aria-label="Icone" className="flex h-4 w-3 items-center justify-center" />
              Comprar
            </Link>
          </Button>
          <Button asChild variant="secondary" className="h-11 w-29.25 gap-2 font-bold uppercase">
            <Link to="/agenda">
              <span role="img" aria-label="Icone" className="flex size-4 items-center justify-center" />
              Reservar
            </Link>
          </Button>
          <span aria-hidden className="flex size-10 items-center justify-center">
            <User className="size-4" aria-hidden />
          </span>
          <Button asChild variant="secondary" className="h-11 w-32.5 font-bold uppercase">
            <Link to="#">Cadastrar</Link>
          </Button>
          <span aria-hidden className="relative flex size-10 items-center justify-center">
            <ShoppingCart className="size-4" aria-hidden />
            {contagemCarrinho > 0 && (
              <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                {contagemCarrinho}
              </span>
            )}
          </span>
        </div>
      </div>
      <MenuLateral open={menuAberto} onOpenChange={setMenuAberto} />
    </div>
  )
}
