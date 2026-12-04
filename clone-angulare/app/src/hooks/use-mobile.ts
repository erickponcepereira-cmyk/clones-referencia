import { useEffect, useState } from 'react'

const CONSULTA = '(max-width: 599.98px)'

/** Celular = abaixo do breakpoint principal medido (600px). */
export function useMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(CONSULTA).matches)

  useEffect(() => {
    const mql = window.matchMedia(CONSULTA)
    const aoMudar = () => setMobile(mql.matches)
    mql.addEventListener('change', aoMudar)
    return () => mql.removeEventListener('change', aoMudar)
  }, [])

  return mobile
}
