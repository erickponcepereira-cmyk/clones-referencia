import { useMemo, useState } from 'react'
import { Landmark } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { HubGroupCard } from '@/components/compartilhados/hub-group-card'
import { HubItem } from '@/components/compartilhados/hub-item'
import { gruposFinanceiro } from './dados-hub'

function normalizar(t: string) {
  return t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

/** Hub financeiro: banner com busca e grade de 3 colunas (1 no celular). */
export function HubFinanceiro() {
  const [busca, setBusca] = useState('')

  const grupos = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return gruposFinanceiro
    return gruposFinanceiro
      .map((g) => ({ ...g, itens: g.itens.filter((i) => normalizar(`${i.titulo} ${i.descricao}`).includes(q)) }))
      .filter((g) => g.itens.length > 0)
  }, [busca])

  const colunas = [1, 2, 3].map((c) => grupos.filter((g) => g.coluna === c))

  return (
    <div className="flex flex-col gap-8">
      <PageBanner
        icone={Landmark}
        titulo="Financeiro"
        subtitulo="Central financeira: resumo, antecipações, conciliação, notas fiscais e relatórios do período"
        busca={<SearchField value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar no hub" />}
      />
      {grupos.length === 0 ? (
        <p className="py-8 text-center text-base text-muted-foreground">Nenhum item encontrado.</p>
      ) : (
        <div className="flex flex-col gap-5.5 min-[600px]:flex-row min-[600px]:items-start min-[600px]:gap-5.5">
          {colunas.map((col, i) =>
            col.length > 0 ? (
              <div key={i} className="flex w-full flex-col gap-5.5 min-[600px]:flex-1">
                {col.map((g) => (
                  <HubGroupCard key={g.id} titulo={g.titulo} icone={g.icone} divisoria>
                    {g.itens.map((item) => (
                      <HubItem key={item.id} icone={item.icone} titulo={item.titulo} descricao={item.descricao} estado={item.estado} />
                    ))}
                  </HubGroupCard>
                ))}
              </div>
            ) : null,
          )}
        </div>
      )}
    </div>
  )
}
