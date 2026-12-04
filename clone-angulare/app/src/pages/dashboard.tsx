import { useState } from 'react'
import { LayoutDashboard, Rss } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SubTabs } from '@/components/compartilhados/sub-tabs'
import { CartaoPublicacao } from '@/components/dashboard/cartao-publicacao'
import { CartaoSaudacao } from '@/components/dashboard/cartao-saudacao'
import { publicacaoFeed } from '@/dados'

function Feed() {
  return (
    <div className="mx-auto flex w-full max-w-190 flex-col gap-6 pt-0">
      <CartaoSaudacao />
      <CartaoPublicacao publicacao={publicacaoFeed} />
    </div>
  )
}

export default function DashboardPage() {
  const [aba, setAba] = useState('feed')
  return (
    <div className="flex flex-col gap-5">
      <PageBanner titulo="Dashboard" icone={LayoutDashboard} />
      <SubTabs
        valor={aba}
        onValorChange={setAba}
        itens={[{ valor: 'feed', rotulo: 'Feed', icone: <Rss className="size-4" />, conteudo: <Feed /> }]}
      />
    </div>
  )
}
