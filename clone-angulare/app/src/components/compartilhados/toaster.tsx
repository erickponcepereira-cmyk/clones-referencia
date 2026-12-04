import { Toaster as Sonner } from '@/components/ui/sonner'

/** C11: lista de toasts fixa (z 9500), centralizada acima do rodapé; sucesso em verde com botão fechar. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      richColors
      closeButton
      offset={{ bottom: 'calc(var(--footer-h) - 4px)' }}
      mobileOffset={{ bottom: 'calc(var(--footer-h) - 4px)' }}
      style={{ zIndex: 'var(--z-toast)' } as React.CSSProperties}
    />
  )
}
