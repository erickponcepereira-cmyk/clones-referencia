import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { CabecalhoApp } from './CabecalhoApp'
import { Rodape } from './Rodape'
import { AvisoCookies } from './AvisoCookies'

type Props = { contagemCarrinho?: number }

export function LayoutApp({ contagemCarrinho = 0 }: Props) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <CabecalhoApp contagemCarrinho={contagemCarrinho} />
      <div className="flex-1 pt-(--header-height)">
        <Outlet />
      </div>
      <Rodape />
      <AvisoCookies />
    </div>
  )
}
