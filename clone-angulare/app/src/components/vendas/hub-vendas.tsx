import { useMemo, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { HubGroupCard } from '@/components/compartilhados/hub-group-card'
import type { LucideIcon } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { EmptyState } from '@/components/compartilhados/empty-state'
import { gruposVendas } from './itens-vendas'

/** Linha de item sem papel de botão: na tela original os itens são texto, não controles. */
function LinhaItem({ icone: Icone, titulo, descricao }: { icone: LucideIcon; titulo: string; descricao: string }) {
  return (
    <div className="flex w-full cursor-pointer items-center gap-3 border-b p-2 text-left transition-colors duration-300 ease-in-out last:border-b-0 hover:bg-accent">
      <span className="flex size-7.5 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icone className="size-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm font-medium">{titulo}</span>
        <span className="text-xs text-muted-foreground">{descricao}</span>
      </span>
    </div>
  )
}

/** Hub de vendas: banner com busca e grade de grupos (3 colunas no desktop, 1 no celular). */
export function HubVendas() {
  const [busca, setBusca] = useState('')

  const grupos = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q) return gruposVendas
    return gruposVendas
      .map((g) => ({
        ...g,
        itens: g.itens.filter((i) => `${i.titulo} ${i.descricao}`.toLowerCase().includes(q)),
      }))
      .filter((g) => g.itens.length > 0)
  }, [busca])

  const colunas = [
    grupos.filter((g) => g.id !== 'relatorios'),
    grupos.filter((g) => g.id === 'relatorios'),
  ]

  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icone={ShoppingBag}
        titulo="Vendas"
        subtitulo="Central de operações de vendas, assinaturas e relatórios comerciais"
        busca={
          <SearchField
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Buscar itens de vendas"
            className="[&_input]:h-8.5"
          />
        }
      />
      {grupos.length === 0 ? (
        <EmptyState icone={ShoppingBag} texto="Nenhum item encontrado" />
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 min-[1024px]:grid-cols-3">
          {colunas.map((col, i) => (
            <div key={i} className="flex min-w-0 flex-col gap-5">
              {col.map((g) => (
                <HubGroupCard key={g.id} titulo={g.titulo} icone={g.icone} divisoria>
                  {g.itens.map((item) => (
                    <LinhaItem key={item.id} icone={item.icone} titulo={item.titulo} descricao={item.descricao} />
                  ))}
                </HubGroupCard>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
