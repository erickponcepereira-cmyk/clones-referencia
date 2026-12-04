import { EstadoVazio } from '@/components/compartilhados/EstadoVazio'
import { CartaoDeSessao } from './CartaoDeSessao'
import type { SessaoNoDia } from './helpers'

type Props = { itens: SessaoNoDia[]; onAcao: (item: SessaoNoDia) => void }

/** Celular: sessoes do dia selecionado, um cartao por linha, sem regua. */
export function ListaDoDia({ itens, onAcao }: Props) {
  if (itens.length === 0) {
    return <EstadoVazio titulo="Sem sessões neste dia" descricao="Ajuste os filtros ou escolha outro dia da semana." />
  }
  return (
    <div className="flex flex-col gap-3.5">
      {itens.map((i) => (
        <CartaoDeSessao key={i.chave} item={i} compacto onAcao={onAcao} />
      ))}
    </div>
  )
}
