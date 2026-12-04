import { useMemo, useState } from 'react'
import { Banknote, FileText } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { InfoAlert } from '@/components/compartilhados/info-alert'
import { opcoesAtividades, opcoesProfissionais, opcoesUnidades, planosRemuneracao } from './planos'

const colunas = [
  { id: 'nome', titulo: 'Plano', largura: 182 },
  { id: 'gatilho', titulo: 'Gatilho', largura: 170 },
  { id: 'valor', titulo: 'Valor sessão', largura: 246 },
  { id: 'unidades', titulo: 'Unidades', largura: 160 },
  { id: 'faixas', titulo: 'Faixas', largura: 160 },
  { id: 'profissionais', titulo: 'Profissionais', largura: 200 },
]

/** R6: cartão da lista com alerta somente leitura, três filtros e tabela de seis colunas. */
export function ListaPlanos() {
  const [unidade, setUnidade] = useState('')
  const [atividade, setAtividade] = useState('')
  const [profissional, setProfissional] = useState('')

  const linhas = useMemo(
    () =>
      planosRemuneracao.filter(
        (p) => (!unidade || p.unidades.includes(unidade)) && (!profissional || p.profissionais.includes(profissional)),
      ),
    [unidade, profissional],
  )

  return (
    <Card className="gap-3 rounded-xl border p-5">
      <h2 className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
        <Banknote className="size-5" />
        Planos de remuneração
      </h2>
      <InfoAlert variante="somente-leitura">
        Somente leitura: seu papel pode ver os planos, mas não criar, editar ou excluir. Peça ao gestor a permissão{' '}
        <strong>Gerenciar planos de remuneração</strong>.
      </InfoAlert>
      <div className="grid grid-cols-1 gap-2.5 min-[600px]:grid-cols-3">
        <FloatingField rotulo="Unidades" valor={unidade} onValorChange={setUnidade} opcoes={opcoesUnidades} />
        <FloatingField rotulo="Atividades" valor={atividade} onValorChange={setAtividade} opcoes={opcoesAtividades} />
        <FloatingField rotulo="Profissionais" valor={profissional} onValorChange={setProfissional} opcoes={opcoesProfissionais} />
      </div>
      <div className="mt-0.5 overflow-hidden rounded-xl border bg-card">
        <div className="overflow-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-muted">
              <tr className="h-12">
                {colunas.map((c) => (
                  <th key={c.id} style={{ minWidth: c.largura }} className="px-3 text-left text-xs font-medium tracking-wide whitespace-nowrap uppercase">
                    {c.titulo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {linhas.map((p) => (
                <tr key={p.id} className="h-10.5 border-t">
                  <td className="px-3">{p.nome}</td>
                  <td className="px-3">{p.gatilho}</td>
                  <td className="px-3">{p.valorSessao}</td>
                  <td className="px-3">{p.unidades.join(', ')}</td>
                  <td className="px-3">{p.faixas}</td>
                  <td className="px-3">{p.profissionais.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {linhas.length === 0 && (
          <div className="flex h-12.5 items-center gap-3 border-t px-4 text-sm text-muted-foreground">
            <FileText className="size-6" aria-hidden />
            Nenhum plano de remuneração cadastrado.
          </div>
        )}
      </div>
    </Card>
  )
}
