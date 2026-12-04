import { Headset } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { CartaoAvisoBeta } from '@/components/crm-page/cartao-aviso-beta'

export default function CrmPagePage() {
  return (
    <div className="flex flex-col gap-9">
      <PageBanner
        icone={Headset}
        titulo="CRM"
        subtitulo="Abra o novo CRM para acompanhar o relacionamento com os clientes"
      />
      <div className="px-4">
        <CartaoAvisoBeta
          titulo="Agora temos um novo CRM (Beta)"
          rotuloBotao="Abrir o novo CRM"
          url="#"
        />
      </div>
    </div>
  )
}
