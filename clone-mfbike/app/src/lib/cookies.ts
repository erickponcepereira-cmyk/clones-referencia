const CHAVE = 'clone-mfbike:cookies'

export type PreferenciasCookies = {
  decidido: boolean
  necessarios: true
  analiticos: boolean
  marketing: boolean
}

export const padraoCookies: PreferenciasCookies = {
  decidido: false,
  necessarios: true,
  analiticos: false,
  marketing: false,
}

export function lerCookies(): PreferenciasCookies {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return padraoCookies
    return { ...padraoCookies, ...JSON.parse(bruto), necessarios: true }
  } catch {
    return padraoCookies
  }
}

export function salvarCookies(p: PreferenciasCookies) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p))
  } catch {
    /* armazenamento indisponivel: segue sem persistir */
  }
}
