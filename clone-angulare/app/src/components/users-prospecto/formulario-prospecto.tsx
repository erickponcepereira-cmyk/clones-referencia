import { useState } from 'react'
import { Link2, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { FormSection } from '@/components/compartilhados/form-section'
import { InfoAlert } from '@/components/compartilhados/info-alert'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { PhoneField } from '@/components/compartilhados/phone-field'
import { SwitchRow } from '@/components/compartilhados/switch-row'

const vazio = { nome: '', cpf: '', ddi: '+55', celular: '', email: '', notas: '', enviarLink: false }

function mascararCpf(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  return d
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1-$2')
}

export function FormularioProspecto() {
  const [f, setF] = useState(vazio)
  const set = <K extends keyof typeof vazio>(k: K, v: (typeof vazio)[K]) => setF((s) => ({ ...s, [k]: v }))
  const emailValido = /^\S+@\S+\.\S+$/.test(f.email)

  function cadastrar(e: React.FormEvent) {
    e.preventDefault()
    if (!f.nome.trim()) {
      toast.error('Informe o nome do prospecto.')
      return
    }
    toast.success('Prospecto cadastrado.')
    setF(vazio)
  }

  return (
    <form onSubmit={cadastrar} className="flex flex-col gap-4">
      <PageBanner icone={UserPlus} titulo="Cadastro de prospecto" subtitulo="Cadastre leads e prospectos interessados no negócio" />
      <InfoAlert>O prospecto entra no CRM como lead e é marcado como convertido na primeira compra.</InfoAlert>
      <FormSection className="px-8.5" titulo="Dados do prospecto" icone={UserPlus} colunas={2}>
        <FloatingField rotulo="Nome" valor={f.nome} onValorChange={(v) => set('nome', v)} />
        <FloatingField rotulo="CPF" valor={f.cpf} inputMode="numeric" onValorChange={(v) => set('cpf', mascararCpf(v))} />
        <PhoneField pais={f.ddi} numero={f.celular} limpavel onChange={(p, n) => setF((s) => ({ ...s, ddi: p, celular: n }))} />
        <FloatingField rotulo="E-mail" type="email" valor={f.email} onValorChange={(v) => setF((s) => ({ ...s, email: v, enviarLink: /^\S+@\S+\.\S+$/.test(v) ? s.enviarLink : false }))} />
        <FloatingField className="min-[900px]:col-span-2" rotulo="Notas para CRM" valor={f.notas} onValorChange={(v) => set('notas', v)} />
      </FormSection>
      <FormSection className="px-8.5" titulo="Enviar link de cadastro" icone={Link2} colunas={2}>
        <SwitchRow
          className="h-13 flex-row-reverse justify-end rounded-xl border px-3 py-0"
          titulo="E-mail"
          subtitulo="Para o e-mail informado"
          marcado={f.enviarLink}
          desabilitado={!emailValido}
          onMarcadoChange={(v) => set('enviarLink', v)}
        />
        <div className="col-span-full flex justify-end gap-2 border-t pt-4">
          <Button type="button" size="lg" variant="outline" className="px-4" onClick={() => setF(vazio)}>
            Limpar
          </Button>
          <Button type="submit" size="lg" className="px-4">Cadastrar prospecto</Button>
        </div>
      </FormSection>
    </form>
  )
}
