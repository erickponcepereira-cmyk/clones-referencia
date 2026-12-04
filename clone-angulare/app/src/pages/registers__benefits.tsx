import { useState } from 'react'
import { Plus, Settings2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SubTabs } from '@/components/compartilhados/sub-tabs'
import { Button } from '@/components/ui/button'
import { EstadoAcessoNegado } from '@/components/registers__benefits/estado-acesso-negado'
import { SplitButtonExportar } from '@/components/registers__benefits/split-button-exportar'
import { StatCard } from '@/components/registers__benefits/stat-card'
import { contadoresBeneficios } from '@/dados'

export default function RegistersBenefitsPage() {
  const [aba, setAba] = useState<string>(contadoresBeneficios[0].tipo)

  const itens = contadoresBeneficios.map((c) => ({
    valor: c.tipo,
    rotulo: c.rotuloAba,
    conteudo: <EstadoAcessoNegado />,
  }))

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex-col justify-between gap-6 rounded-4xl border-0 bg-linear-to-br from-primary to-primary/70 px-10 py-8 text-primary-foreground max-[599px]:px-6">
        <div className="max-w-156 min-w-0">
          <h1 className="text-2xl leading-7 font-semibold min-[600px]:text-3xl min-[600px]:leading-9">Benefícios e Cupons</h1>
          <p className="mt-2 text-base opacity-80">Gerencie campanhas promocionais, cupons de desconto e regras de negócio</p>
        </div>
        <div className="flex flex-col items-start gap-2 min-[600px]:flex-row min-[600px]:items-center min-[600px]:justify-end">
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="icon" className="size-10.5 rounded-xl" aria-label="Configurar">
              <Settings2 className="size-4" />
            </Button>
            <SplitButtonExportar />
          </div>
          <Button variant="secondary" className="h-9 w-49 gap-2 rounded-lg">
            <Plus className="size-4" />
            Novo Benefício
          </Button>
        </div>
      </Card>
      <div
        role="radiogroup"
        aria-label="Resumo de benefícios"
        className="grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-5"
      >
        {contadoresBeneficios.map((c) => (
          <StatCard key={c.tipo} contador={c} selecionado={aba === c.tipo} onSelecionar={() => setAba(c.tipo)} />
        ))}
      </div>
      <div className="rounded-3xl bg-card p-6 ring-1 ring-foreground/10">
        <SubTabs itens={itens} valor={aba} onValorChange={setAba} className="[&_[data-slot=tabs-list]]:h-12" />
      </div>
    </div>
  )
}
