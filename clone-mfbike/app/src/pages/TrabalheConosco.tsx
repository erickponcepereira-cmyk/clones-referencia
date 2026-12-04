import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { BannerHero } from '@/components/compartilhados/BannerHero'
import { AreaWidgetChat, ID_AREA_CHAT } from '@/components/trabalhe-conosco/AreaWidgetChat'
import { ChamadaChatbot } from '@/components/trabalhe-conosco/ChamadaChatbot'
import { banners } from '@/dados'

const bannersRecrutamento = banners.filter((b) => b.pagina === 'trabalhe-conosco' && b.ativo)

export default function TrabalheConosco() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <BannerHero
        banners={bannersRecrutamento}
        variante="overlay"
        cta={{ rotulo: 'Candidatar-se agora', href: `/trabalhe-conosco#${ID_AREA_CHAT}` }}
      />
      <ChamadaChatbot />
      <AreaWidgetChat />
    </>
  )
}
