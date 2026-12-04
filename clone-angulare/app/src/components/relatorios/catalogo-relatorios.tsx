import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, FileBarChart } from 'lucide-react'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { EmptyState } from '@/components/compartilhados/empty-state'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { categoriasRelatorio, type CategoriaRelatorio, type ItemRelatorio } from './dados-relatorios'

function normalizar(t: string) {
  return t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

function LinhaRelatorio({ item, onAbrir }: { item: ItemRelatorio; onAbrir: () => void }) {
  const Icone = item.icone
  const bloqueado = !item.liberado
  return (
    <div
      tabIndex={bloqueado ? undefined : 0}
      onClick={bloqueado ? undefined : onAbrir}
      onKeyDown={bloqueado ? undefined : (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAbrir() } }}
      aria-disabled={bloqueado || undefined}
      className={cn(
        'flex w-full items-start gap-3 border-b py-2 text-left outline-none transition-colors duration-300 ease-in-out last:border-b-0 focus-visible:ring-3 focus-visible:ring-ring/50',
        bloqueado ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-accent',
      )}
    >
      <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted', bloqueado && 'opacity-40')}>
        <Icone className="size-4" aria-hidden />
      </span>
      <span className={cn('flex min-w-0 flex-1 flex-col', bloqueado && 'opacity-40')}>
        <span className="text-[15px] leading-[19.5px] font-semibold">{item.titulo}</span>
        <span className="text-xs leading-[16.8px] text-muted-foreground">{item.descricao}</span>
      </span>
      {bloqueado && <Lock className="mt-1 size-2.5 shrink-0 text-muted-foreground" aria-hidden />}
    </div>
  )
}

function CartaoCategoria({ cat, onAbrir }: { cat: CategoriaRelatorio; onAbrir: (i: ItemRelatorio) => void }) {
  const Icone = cat.icone
  return (
    <Card className="gap-0 rounded-xl p-3.5">
      <div className="flex items-start gap-2.5 pb-4">
        <Icone className="size-5 shrink-0 text-muted-foreground" aria-hidden />
        <h2 className="min-w-0 flex-1 text-xs font-extrabold tracking-[0.8px] uppercase">{cat.titulo}</h2>
      </div>
      <div className="h-px bg-linear-to-r from-border to-transparent" />
      <div className="flex flex-col">
        {cat.itens.map((item) => (
          <LinhaRelatorio key={item.id} item={item} onAbrir={() => onAbrir(item)} />
        ))}
      </div>
    </Card>
  )
}

/** Catálogo de relatórios: banner com busca e 3 colunas de cartões por categoria (1 coluna no celular). */
export function CatalogoRelatorios() {
  const [busca, setBusca] = useState('')
  const navegar = useNavigate()

  const categorias = useMemo(() => {
    const q = normalizar(busca.trim())
    if (!q) return categoriasRelatorio
    return categoriasRelatorio
      .map((c) => ({ ...c, itens: c.itens.filter((i) => normalizar(`${i.titulo} ${i.descricao}`).includes(q)) }))
      .filter((c) => c.itens.length > 0)
  }, [busca])

  const colunas = [1, 2, 3].map((c) => categorias.filter((g) => g.coluna === c))
  const abrir = (i: ItemRelatorio) => navegar(`/relatorios/${i.id}`)

  return (
    <div className="flex flex-col gap-6">
      <PageBanner
        icone={FileBarChart}
        titulo="Relatórios"
        subtitulo="Todos os relatórios do negócio em um só lugar"
        busca={<SearchField value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar relatórios" />}
      />
      {categorias.length === 0 ? (
        <EmptyState texto="Nenhum relatório encontrado." />
      ) : (
        <div className="flex flex-col gap-5 min-[600px]:grid min-[600px]:grid-cols-3 min-[600px]:items-start">
          {colunas.map((col, i) => (
            <div key={i} className="contents min-[600px]:flex min-[600px]:flex-col min-[600px]:gap-5">
              {col.map((c) => (
                <div key={c.id} style={{ order: c.ordem }}>
                  <CartaoCategoria cat={c} onAbrir={abrir} />
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
