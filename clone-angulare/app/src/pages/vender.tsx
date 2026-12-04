import { useMemo, useState } from 'react'
import { Gift, ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { SearchField } from '@/components/compartilhados/search-field'
import { EmptyState } from '@/components/compartilhados/empty-state'
import { Button } from '@/components/ui/button'
import { CategoriaTabs } from '@/components/vender/categoria-tabs'
import { CarrinhoCard, type ItemCarrinho } from '@/components/vender/carrinho-card'
import { LinhaProduto } from '@/components/vender/linha-produto'
import { SeloPasso } from '@/components/vender/selo-passo'
import { categoriasVenda, produtosVenda } from '@/components/vender/dados-vender'

export default function VenderPage() {
  const [categoria, setCategoria] = useState(categoriasVenda[0].id)
  const [busca, setBusca] = useState('')
  const [itens, setItens] = useState<ItemCarrinho[]>([])

  const produtos = useMemo(
    () => produtosVenda.filter((p) => p.categoria === categoria && p.nome.toLowerCase().includes(busca.trim().toLowerCase())),
    [categoria, busca],
  )

  const adicionar = (id: string) => {
    const produto = produtosVenda.find((p) => p.id === id)
    if (!produto) return
    setItens((atual) =>
      atual.some((i) => i.produto.id === id)
        ? atual.map((i) => (i.produto.id === id ? { ...i, qtd: i.qtd + 1 } : i))
        : [...atual, { produto, qtd: 1 }],
    )
  }

  return (
    <div className="flex flex-col gap-14 min-[600px]:gap-8">
      <PageBanner titulo="Vender" subtitulo="Registre vendas e processe pagamentos" icone={ShoppingCart} />
      <div className="grid grid-cols-1 gap-5 min-[1024px]:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-8">
          <section className="flex flex-col gap-6">
            <div className="flex items-center gap-3 pl-4 min-[600px]:pl-0">
              <SeloPasso n="01" />
              <h3 className="text-xl leading-7 font-semibold min-[600px]:leading-8">Escolha a categoria</h3>
            </div>
            <div className="pl-4 min-[600px]:pl-0"><CategoriaTabs valor={categoria} onValorChange={setCategoria} /></div>
          </section>
          <section className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-8 pl-4 min-[600px]:gap-y-3 min-[600px]:pl-0">
              <SeloPasso n="02" />
              <h3 className="mr-auto text-xl leading-7 font-semibold min-[600px]:leading-8">Planos e produtos</h3>
              <div className="flex w-full items-center justify-start gap-3 pl-7 min-[600px]:w-auto min-[600px]:justify-end min-[600px]:pl-0">
                <SearchField value={busca} onChange={(e) => setBusca(e.target.value)} type="text" placeholder="Pesquisar" className="w-32 min-[600px]:w-41 [&_input]:h-10" />
                <Button variant="outline" className="h-10.5 w-31 shrink-0 gap-2 rounded-xl">
                  <Gift className="size-4" />
                  Gift Cards
                </Button>
              </div>
            </div>
            {produtos.length === 0 ? (
              <EmptyState icone={ShoppingCart} texto="Nenhum produto encontrado" />
            ) : (
              <ul className="divide-y overflow-hidden rounded-xl ring-1 ring-border">
                {produtos.map((p) => (
                  <LinhaProduto
                    key={p.id}
                    produto={p}
                    onAdicionar={() => {
                      adicionar(p.id)
                      toast.success('Item adicionado')
                    }}
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
        <CarrinhoCard
          itens={itens}
          onRemover={(id) => setItens((a) => a.filter((i) => i.produto.id !== id))}
          onFinalizar={() => {
            setItens([])
            toast.success('Venda finalizada')
          }}
        />
      </div>
    </div>
  )
}
