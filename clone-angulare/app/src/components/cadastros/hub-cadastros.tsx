import { useMemo, useState } from 'react'
import { FolderCog } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { HubGroupCard } from '@/components/compartilhados/hub-group-card'
import { HubItem } from '@/components/compartilhados/hub-item'
import { estadoDoItem, gruposCadastro, permissoesDoUsuario } from './dados-hub'

function normalizar(t: string) {
  return t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

/** Hub de cadastros: banner com busca e 3 colunas de grupos (1 no celular). */
export function HubCadastros() {
  const [busca, setBusca] = useState('')

  const grupos = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return gruposCadastro
    return gruposCadastro
      .map((g) => ({ ...g, itens: g.itens.filter((i) => normalizar(`${i.titulo} ${i.descricao}`).includes(q)) }))
      .filter((g) => g.itens.length > 0)
  }, [busca])

  const colunas = [1, 2, 3].map((c) => grupos.filter((g) => g.coluna === c))

  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icone={FolderCog}
        titulo="Cadastros"
        subtitulo="Central de cadastros do negócio: estrutura, produtos, sessões, treinos e administração."
        busca={<SearchField value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar nos cadastros" />}
      />
      {grupos.length === 0 ? (
        <p className="py-8 text-center text-base text-muted-foreground">Nenhum item encontrado.</p>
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
                        estado={estadoDoItem(item, permissoesDoUsuario)}
                      />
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
