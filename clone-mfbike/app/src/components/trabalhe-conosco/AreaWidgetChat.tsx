export const ID_AREA_CHAT = 'chatbot-candidatura'

type Props = { erro?: string }

/** Contêiner do assistente de recrutamento; o serviço externo não existe no clone, então mostra o estado de erro. */
export function AreaWidgetChat({ erro = 'Não foi possível conectar ao assistente. Verifique sua conexão e tente novamente.' }: Props) {
  return (
    <div id={ID_AREA_CHAT} className="flex min-h-150 w-full scroll-mt-24 items-center justify-center px-6">
      <p className="max-w-140.75 text-center text-lead text-foreground max-md:text-body-md">{erro}</p>
    </div>
  )
}
