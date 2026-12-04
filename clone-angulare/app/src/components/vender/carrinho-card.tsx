import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SeloPasso } from './selo-passo'
import { formatarPreco, type ProdutoVenda } from './dados-vender'

export interface ItemCarrinho { produto: ProdutoVenda; qtd: number }

export function CarrinhoCard({ itens, onRemover, onFinalizar }: { itens: ItemCarrinho[]; onRemover: (id: string) => void; onFinalizar: () => void }) {
  const total = itens.reduce((s, i) => s + i.produto.preco * i.qtd, 0)
  return (
    <Card className="gap-14 rounded-xl px-5 pt-10 pb-5 ring-1 ring-border">
      <div className="flex items-center gap-3">
        <SeloPasso n="03" />
        <h3 className="text-lg leading-8 font-semibold">Carrinho</h3>
      </div>
      {itens.length === 0 ? (
        <p className="flex min-h-29 items-center justify-center text-center text-base text-muted-foreground">Carrinho vazio</p>
      ) : (
        <ul className="flex min-h-29 flex-col divide-y">
          {itens.map((i) => (
            <li key={i.produto.id} className="flex items-center justify-between gap-2 py-2">
              <span className="min-w-0 truncate text-sm">{i.qtd}x {i.produto.nome}</span>
              <span className="flex items-center gap-2 text-sm font-medium">
                {formatarPreco(i.produto.preco * i.qtd)}
                <Button variant="ghost" size="icon" aria-label="Remover item" onClick={() => onRemover(i.produto.id)}>
                  <Trash2 className="size-4" />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {itens.length > 0 && (
        <p className="flex justify-between text-base font-semibold"><span>Total</span><span>{formatarPreco(total)}</span></p>
      )}
      <Button disabled={itens.length === 0} onClick={onFinalizar} className="h-9 w-full">Finalizar</Button>
    </Card>
  )
}
