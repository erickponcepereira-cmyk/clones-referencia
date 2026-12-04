import { useMemo, useState } from 'react'
import { Plug } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { HubGroupCard } from '@/components/compartilhados/hub-group-card'
import { HubItem } from '@/components/compartilhados/hub-item'
import { gruposIntegracao } from './dados-integracoes'
import { SubitemLink } from './subitem-link'

function normalizar(t: string) {
  return t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

/** Hub de integrações: banner com busca e 3 colunas de grupos (1 no celular). */
export function HubIntegracoes() {
  const [busca, setBusca] = useState('')

  const grupos = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return gruposIntegracao
    return gruposIntegracao
      .map((g) => ({
        ...g,
        itens: g.itens.filter((i) => normalizar(`${i.titulo} ${i.descricao}`).includes(q)),
        subitens: g.subitens?.filter((s) => normalizar(`${s.titulo} ${s.descricao}`).includes(q)),
      }))
      .filter((g) => g.itens.length > 0 || (g.subitens?.length ?? 0) > 0)
  }, [busca])

  const colunas = [1, 2, 3].map((c) => grupos.filter((g) => g.coluna === c))

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageBanner
        icone={Plug}
        titulo="Integrações"
        subtitulo="Plataformas externas conectadas à operação"
        busca={<SearchField value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar integração…" aria-label="Buscar integração" />}
      />
      {grupos.length === 0 ? (
        <p className="py-8 text-center text-base text-muted-foreground">Nenhuma integração encontrada.</p>
      ) : (
        <div className="flex flex-col gap-5 min-[600px]:grid min-[600px]:grid-cols-3 min-[600px]:items-start">
          {colunas.map((col, i) => (
            <div key={i} className="contents min-[600px]:flex min-[600px]:flex-col min-[600px]:gap-5">
              {col.map((g) => (
                <div key={g.id} style={{ order: g.ordem }}>
                  <HubGroupCard titulo={g.titulo} icone={g.icone} divisoria>
                    {g.itens.map((item) => (
                      <HubItem
                        key={item.id}
                        icone={item.icone}
                        titulo={item.titulo}
                        descricao={item.descricao}
                        estado={item.experimental ? 'experimental' : 'liberado'}
                      />
                    ))}
                    {g.subitens?.map((s) => (
                      <SubitemLink key={s.id} icone={s.icone} titulo={s.titulo} descricao={s.descricao} />
                    ))}
                  </HubGroupCard>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
