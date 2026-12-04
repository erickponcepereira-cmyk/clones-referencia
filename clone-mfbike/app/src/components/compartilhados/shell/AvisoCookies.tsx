import { useState } from 'react'
import { Cookie } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { lerCookies, salvarCookies, type PreferenciasCookies } from '@/lib/cookies'
import { ModalPreferenciasCookies } from './ModalPreferenciasCookies'

/** Visivel ate o visitante decidir; a escolha persiste em localStorage. */
export function AvisoCookies() {
  const [prefs, setPrefs] = useState<PreferenciasCookies>(lerCookies)
  const [modalAberto, setModalAberto] = useState(false)

  const salvar = (p: PreferenciasCookies) => {
    const final = { ...p, decidido: true }
    setPrefs(final)
    salvarCookies(final)
    setModalAberto(false)
  }

  return (
    <>
      {!prefs.decidido && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed bottom-3.75 left-3.75 z-1040 flex h-20.5 w-90 flex-col justify-center gap-2 rounded-2xl border bg-card p-3 shadow-xl md:bottom-7.5 md:left-1/2 md:h-10.5 md:w-107 md:-translate-x-1/2 md:flex-row md:items-center md:justify-start md:gap-2 md:rounded-full md:py-0 md:pr-2 md:pl-3"
        >
          <div className="flex items-center gap-2 text-body-sm md:flex-1">
            <Cookie className="size-5 shrink-0" aria-hidden />
            <span>Usamos cookies para melhorar a experiencia.</span>
          </div>
          <div className="flex justify-center gap-1.25 md:justify-end md:gap-2">
            <Button variant="secondary" size="sm" className="h-7.5 w-27.75 md:w-auto" onClick={() => setModalAberto(true)}>
              Preferencias
            </Button>
            <Button size="sm" className="h-7.5 w-19.5 md:w-auto" onClick={() => salvar({ ...prefs, analiticos: true, marketing: true })}>
              Aceitar
            </Button>
          </div>
        </div>
      )}
      <ModalPreferenciasCookies
        open={modalAberto}
        onOpenChange={setModalAberto}
        valor={prefs}
        onSalvar={salvar}
      />
    </>
  )
}
