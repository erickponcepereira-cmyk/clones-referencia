import { useSearchParams } from 'react-router-dom'
import { AbasPagina } from '@/components/compartilhados/AbasPagina'
import { EstadoVazio } from '@/components/compartilhados/EstadoVazio'
import { AgendaSemanal } from '@/components/agenda/AgendaSemanal'
import { sessoes } from '@/dados'

export default function Agenda() {
  const [params] = useSearchParams()
  const aba2 = params.get('ag-tab') === '2'
  const especiais = sessoes.filter((s) => s.tipo === 'especial')

  return (
    <AbasPagina
      largura={aba2 ? 'estreita' : 'ampla'}
      abas={[
        { id: 'agenda', rotulo: 'Agenda', conteudo: <AgendaSemanal /> },
        {
          id: 'eventos',
          rotulo: 'Eventos Especiais',
          conteudo: (
            <div className="mx-auto w-full max-w-200 min-h-131.75 px-4 py-9">
              {especiais.length === 0 && (
                <EstadoVazio
                  titulo="Nenhum evento especial"
                  descricao="Não há eventos neste período. Ajuste os filtros ou volte mais tarde."
                />
              )}
            </div>
          ),
        },
      ]}
    />
  )
}
