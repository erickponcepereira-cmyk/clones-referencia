import { ImagemPlaceholder } from '@/components/compartilhados/ImagemPlaceholder'
import { SecaoComoChegar } from '@/components/inicio/SecaoComoChegar'
import { SecaoComoReservar } from '@/components/inicio/SecaoComoReservar'
import { SecaoEquipe } from '@/components/inicio/SecaoEquipe'
import { SecaoEstrutura } from '@/components/inicio/SecaoEstrutura'
import { SecaoInstitucional } from '@/components/inicio/SecaoInstitucional'
import { SecaoModalidades } from '@/components/inicio/SecaoModalidades'
import { SecaoPlaylist } from '@/components/inicio/SecaoPlaylist'
import { SecaoTrabalheConosco } from '@/components/inicio/SecaoTrabalheConosco'
import { banners } from '@/dados'

export default function Inicio() {
  const destaque = banners
    .filter((b) => b.pagina === 'inicio' && b.ativo)
    .sort((a, b) => a.ordem - b.ordem)[0]
  return (
    <>
      <a href="#" className="block h-97.5 w-full overflow-hidden md:h-120">
        <ImagemPlaceholder src={destaque?.imagem} alt={destaque?.titulo ?? 'Banner principal'} />
      </a>
      <SecaoInstitucional />
      <SecaoModalidades />
      <SecaoComoReservar />
      <SecaoEquipe />
      <SecaoEstrutura />
      <SecaoPlaylist />
      <SecaoComoChegar />
      <SecaoTrabalheConosco />
    </>
  )
}
