import { Separator } from '@/components/ui/separator'
import { CartaoDeSessao } from './CartaoDeSessao'
import { HORA_FINAL, HORA_INICIAL, pad, type SessaoNoDia } from './helpers'

type Props = {
  colunas: SessaoNoDia[][]
  onAcao: (item: SessaoNoDia) => void
}

type Linha = { tipo: 'hora'; hora: number } | { tipo: 'vazio'; de: number; ate: number }

/** Grade desktop: reguas de 05h a 21h, 7 colunas, faixas vazias consecutivas fundidas. */
export function GradeHoraria({ colunas, onAcao }: Props) {
  const temSessao = (h: number) => colunas.some((c) => c.some((x) => x.inicio.getHours() === h))
  const linhas: Linha[] = []
  for (let h = HORA_INICIAL; h <= HORA_FINAL; h++) {
    if (temSessao(h)) {
      linhas.push({ tipo: 'hora', hora: h })
      continue
    }
    const ultima = linhas[linhas.length - 1]
    if (ultima?.tipo === 'vazio') ultima.ate = h + 1
    else linhas.push({ tipo: 'vazio', de: h, ate: h + 1 })
  }

  return (
    <div className="flex flex-col gap-4">
      {linhas.map((l) => {
        const rotulo = l.tipo === 'hora' ? l.hora : l.de
        return (
          <div key={`${l.tipo}-${rotulo}`} className="flex flex-col gap-3">
            <div className="flex h-6 items-center gap-3">
              <span className="text-xs text-muted-foreground">{pad(rotulo)}:00</span>
              <Separator className="flex-1" />
            </div>
            {l.tipo === 'vazio' ? (
              <p className="text-body-sm text-muted-foreground">
                Sem sessões com início entre {pad(l.de)}:00 e {pad(l.ate)}:00
              </p>
            ) : (
              <div className="grid grid-cols-7 gap-4.5">
                {colunas.map((c, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    {c
                      .filter((s) => s.inicio.getHours() === l.hora)
                      .map((s) => (
                        <CartaoDeSessao key={s.chave} item={s} onAcao={onAcao} />
                      ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
