import { Clock, Coins, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatarPreco, type ProdutoVenda } from './dados-vender'

export function LinhaProduto({ produto, onAdicionar }: { produto: ProdutoVenda; onAdicionar: () => void }) {
  return (
    <li className="flex min-h-44.5 flex-col items-stretch justify-between gap-4 p-4 min-[600px]:h-20.75 min-[600px]:min-h-0 min-[600px]:flex-row min-[600px]:items-center min-[600px]:gap-3 min-[600px]:py-0 min-[600px]:pr-9">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Coins className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold">{produto.nome}</p>
          <p className="text-sm font-medium">{formatarPreco(produto.preco)}</p>
          <p className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Coins className="size-3.5" />{produto.creditos}</span>
            <span className="flex items-center gap-1"><Clock className="size-3.5" />{produto.validade}</span>
          </p>
        </div>
      </div>
      <Button onClick={onAdicionar} className="h-11 w-38.25 shrink-0 gap-2 self-end min-[600px]:self-auto rounded-lg">
        <ShoppingCart className="size-4" />
        Adicionar
      </Button>
    </li>
  )
}
