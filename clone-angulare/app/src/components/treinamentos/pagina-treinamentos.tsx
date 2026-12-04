import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { Tabs } from '@/components/ui/tabs'
import { ListaTreinamentos } from './lista-treinamentos'
import { PainelVideo } from './painel-video'
import { modulosTreinamento } from './dados-treinamentos'

/** Biblioteca de vídeos: lista vertical à esquerda seleciona o vídeo do painel à direita. */
export function PaginaTreinamentos() {
  const [selecionado, setSelecionado] = useState(String(modulosTreinamento[0].id))

  return (
    <div className="flex flex-col gap-5">
      <PageBanner icone={GraduationCap} titulo="Treinamentos" className="min-[600px]:min-h-19 min-[600px]:items-center" />
      <Tabs
        orientation="vertical"
        value={selecionado}
        onValueChange={setSelecionado}
        className="flex-row gap-0 rounded-b-3xl bg-card min-[600px]:h-167.5 min-[600px]:overflow-hidden"
      >
        <ListaTreinamentos />
        <div className="w-px shrink-0 bg-border" aria-hidden />
        <div className="min-w-0 flex-1 pt-9">
          <PainelVideo />
        </div>
      </Tabs>
    </div>
  )
}
