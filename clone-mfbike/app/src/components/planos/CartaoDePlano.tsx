import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Produto } from '@/dados'
import { PrecoComSufixo } from './PrecoComSufixo'
import { SeloPromocional } from './SeloPromocional'
import { moeda } from './formatar'

type Props = {
  produto: Produto
  /** Numero de parcelas exibido (so no grupo transferivel). */
  parcelas?: number
  primeiraCompra?: boolean
  onComprar: (produto: Produto) => void
}

export function CartaoDePlano({ produto, parcelas, primeiraCompra, onComprar }: Props) {
  const { nome, precoAtual, precoBase, creditosQtd, creditosValidadeDias, promocional } = produto
  const porAula = precoAtual / creditosQtd
  const porAulaBase = precoBase / creditosQtd
  const validade = `Válido por ${creditosValidadeDias} dias${produto.transferivel ? ', Transferível' : ''}`

  return (
    <Card
      data-promocional={promocional || undefined}
      className={cn(
        'relative w-67.5 min-h-92.5 gap-0 rounded-2xl border-[3px] px-5.25 py-0 text-center shadow-[0_16px_48px_rgba(0,0,0,0.176)] ring-0 md:w-112.5 md:min-h-143 md:px-8.75',
        promocional ? 'border-destructive' : 'border-primary',
      )}
    >
      {promocional && <SeloPromocional rotulo="Campanha" />}
      <CardHeader className="px-0 pt-6 pb-0 md:pt-8.5">
        <h2 className="text-title-md leading-[22px] font-bold md:text-headline-md md:font-extrabold">{nome}</h2>
        <p className="mt-2 text-[14px] leading-[14px] text-muted-foreground md:mt-4 md:text-body-md">
          {promocional ? ' ' : 'Valor da aula'}
        </p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center px-0 pt-2">
        <PrecoComSufixo valor={porAula} antigo={promocional ? porAulaBase : undefined} />
        <p className="mt-2 min-h-4 text-xs leading-3 md:mt-3 md:min-h-5 md:text-body-sm md:leading-5">
          {parcelas ? (
            <>
              em até {parcelas}x de {moeda(precoAtual / parcelas)}
              {promocional && (
                <>
                  {' '}
                  <s className="text-muted-foreground">{moeda(precoBase)}</s>
                </>
              )}
            </>
          ) : (
            <>Valor total {moeda(precoAtual)}</>
          )}
        </p>
        <p className="mt-3 text-body-md font-bold md:mt-4.5">
          {creditosQtd} {creditosQtd === 1 ? 'aula' : 'aulas'}
        </p>
        <div className="mt-6 min-h-0 md:mt-4 md:min-h-18.75" aria-hidden />
        <div className="mt-auto flex flex-col gap-2 pt-3 text-xs text-muted-foreground md:gap-2.25 md:text-body-sm">
          {parcelas && <p>Valor total {moeda(precoAtual)}</p>}
          {primeiraCompra && <p>Válido somente para primeira compra</p>}
          {produto.limitesPeriodo && <p>{produto.limitesPeriodo}</p>}
          <p>{validade}</p>
        </div>
      </CardContent>
      <CardFooter className="border-0 bg-transparent px-0 pt-6 pb-6 md:pt-8 md:pb-9">
        <Button
          size="lg"
          className="w-full"
          disabled={produto.indisponivel}
          onClick={() => onComprar(produto)}
        >
          {produto.indisponivel ? 'Indisponível' : 'Comprar agora'}
        </Button>
      </CardFooter>
    </Card>
  )
}
