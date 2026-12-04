import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { LIMITE_ABAS, abaDaTela, abaDeBeneficios, abaDoPainel, pontoDeVendaConectado, type AbaModulo, type PontoDeVenda } from '@/dados'

interface ShellState {
  abas: AbaModulo[]
  abaAtivaId: string | null
  limite: number
  abrirAba: (aba: AbaModulo) => void
  fecharAba: (id: string) => void
  paletaAberta: boolean
  setPaletaAberta: (aberta: boolean) => void
  gavetaAberta: boolean
  setGavetaAberta: (aberta: boolean) => void
  pontoDeVenda: PontoDeVenda
  setPontoDeVenda: (p: PontoDeVenda) => void
}

const ShellContext = createContext<ShellState | null>(null)

/** A aba da tela atual: tab-active na raiz escolhe a tela; sem parâmetro é o painel. */
function abaDaRota(caminho: string, tab: string | null): AbaModulo | undefined {
  if (caminho === abaDeBeneficios.rota) return abaDeBeneficios
  if (caminho !== '/') return undefined
  return (tab ? abaDaTela(tab) : undefined) ?? abaDoPainel
}

/** Abre a aba mantendo as anteriores; no limite, sai a mais antiga que não seja o painel. */
function comAba(atuais: AbaModulo[], aba: AbaModulo): AbaModulo[] {
  if (atuais.some((a) => a.id === aba.id)) return atuais
  if (atuais.length < LIMITE_ABAS) return [...atuais, aba]
  const saida = atuais.findIndex((a) => a.id !== abaDoPainel.id)
  return [...atuais.slice(0, saida), ...atuais.slice(saida + 1), aba]
}

export function ShellProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const tab = params.get('tab-active')
  const navigate = useNavigate()
  const [abas, setAbas] = useState<AbaModulo[]>(() => {
    const atual = abaDaRota(pathname, tab)
    // Painel e benefícios são as abas de partida; uma tela aberta por tab-active entra depois do painel.
    const base = atual && atual.id !== abaDoPainel.id && atual.id !== abaDeBeneficios.id ? [abaDoPainel] : [abaDoPainel, abaDeBeneficios]
    return atual ? comAba(base, atual) : base
  })
  const [paletaAberta, setPaletaAberta] = useState(false)
  // No celular a gaveta já nasce aberta (por baixo do aviso de uso).
  const [gavetaAberta, setGavetaAberta] = useState(() => window.matchMedia('(max-width: 599.98px)').matches)
  const ultimaAba = useRef<string | null>(null)
  const [pontoDeVenda, setPontoDeVenda] = useState<PontoDeVenda>(pontoDeVendaConectado)

  const abaAtiva = useMemo(() => abaDaRota(pathname, tab), [pathname, tab])

  useEffect(() => {
    if (!abaAtiva) return
    setAbas((atuais) => comAba(atuais, abaAtiva))
    // A primeira tela já nasce com a gaveta aberta no celular; só a troca de tela a fecha.
    if (ultimaAba.current !== null && ultimaAba.current !== abaAtiva.id) setGavetaAberta(false)
    ultimaAba.current = abaAtiva.id
  }, [abaAtiva])

  const abrirAba = useCallback(
    (aba: AbaModulo) => {
      setAbas((atuais) => comAba(atuais, aba))
      navigate(aba.rota)
    },
    [navigate],
  )

  const fecharAba = useCallback(
    (id: string) => {
      setAbas((atuais) => {
        if (atuais.length <= 1) return atuais
        const idx = atuais.findIndex((a) => a.id === id)
        const restantes = atuais.filter((a) => a.id !== id)
        if (abaAtiva?.id === id) {
          const vizinha = restantes[Math.max(0, idx - 1)]
          navigate(vizinha.rota)
        }
        return restantes
      })
    },
    [abaAtiva, navigate],
  )

  const valor = useMemo<ShellState>(
    () => ({
      abas,
      abaAtivaId: abaAtiva?.id ?? null,
      limite: LIMITE_ABAS,
      abrirAba,
      fecharAba,
      paletaAberta,
      setPaletaAberta,
      gavetaAberta,
      setGavetaAberta,
      pontoDeVenda,
      setPontoDeVenda,
    }),
    [abas, abaAtiva, abrirAba, fecharAba, paletaAberta, gavetaAberta, pontoDeVenda],
  )

  return <ShellContext.Provider value={valor}>{children}</ShellContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShell() {
  const ctx = useContext(ShellContext)
  if (!ctx) throw new Error('useShell deve ser usado dentro de ShellProvider')
  return ctx
}
