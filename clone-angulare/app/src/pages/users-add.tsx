import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { PageBanner } from '@/components/compartilhados/page-banner'
import { FloatingField } from '@/components/compartilhados/floating-field'
import { PhoneField } from '@/components/compartilhados/phone-field'
import { SwitchRow } from '@/components/compartilhados/switch-row'
import { BarraSecao } from '@/components/users-add/barra-secao'
import { LinhaConsentimento } from '@/components/users-add/linha-consentimento'
import { consentimentos, generos, paisesOpcoes, titulares } from '@/components/users-add/dados'

const grade3 = 'grid grid-cols-1 gap-x-8 min-[900px]:grid-cols-3'
const recuo = 'px-3 pr-5'
const grade2 = 'grid grid-cols-1 gap-x-8 gap-y-2 min-[900px]:grid-cols-2'

export default function UsersAddPage() {
  const [v, setV] = useState<Record<string, string>>({ pais: 'Brasil' })
  const set = (k: string) => (valor: string) => setV((p) => ({ ...p, [k]: valor }))
  const f = (k: string) => ({ valor: v[k] ?? '', onValorChange: set(k) })
  const [usarCpf, setUsarCpf] = useState(true)
  const [senha, setSenha] = useState(true)
  const [ocultar, setOcultar] = useState(false)
  const [ddi, setDdi] = useState({ pais: '+55', numero: '' })
  const [aceites, setAceites] = useState<Record<string, boolean>>(Object.fromEntries(consentimentos.map((c) => [c.id, true])))
  const sapatilha = v.sapatilha ?? ''

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault()
      }}
    >
      <PageBanner className="mb-1 px-8 pt-4.5 pb-5 [&_p]:text-sm" icone={UserPlus} titulo="Novo cadastro" subtitulo="Cadastre um novo cliente com dados pessoais, contato e endereço" />

      <BarraSecao>Dados pessoais</BarraSecao>
      <div className={`flex flex-col ${recuo}`}>
        <SwitchRow titulo="Usar CPF como documento" marcado={usarCpf} onMarcadoChange={setUsarCpf} className="w-62.5 justify-start" />
        <div className={`${grade3} mt-2 gap-y-7`}>
          <FloatingField rotulo="País" opcoes={paisesOpcoes} {...f('pais')} limpavel />
          <FloatingField rotulo="Nome" obrigatorio {...f('nome')} />
          <FloatingField rotulo="Sobrenome" obrigatorio {...f('sobrenome')} />
          <FloatingField rotulo="Gênero" obrigatorio opcoes={generos} {...f('genero')} />
          <FloatingField rotulo="Email" obrigatorio type="email" {...f('email')} />
          <FloatingField rotulo="CPF" obrigatorio={usarCpf} {...f('cpf')} />
          <FloatingField rotulo="Data de nascimento" obrigatorio type="date" {...f('nascimento')} />
          <PhoneField className="[&_select]:w-52.75" pais={ddi.pais} numero={ddi.numero} onChange={(pais, numero) => setDdi({ pais, numero })} limpavel />
          <FloatingField rotulo="Usuário de rede social" {...f('rede')} />
        </div>
        <div className="mt-10.5 grid grid-cols-1 gap-8 min-[900px]:grid-cols-2">
          <Textarea aria-label="Notas públicas" placeholder="Notas públicas" className="h-28.25 rounded-xl" />
          <Textarea aria-label="Notas internas" placeholder="Notas internas" className="h-28.25 rounded-xl" />
        </div>
        <div className="mt-2.5 grid min-h-12.5 grid-cols-1 items-center gap-8 min-[900px]:grid-cols-2">
          <FloatingField rotulo="É dependente de titular" opcoes={titulares} {...f('titular')} className="max-w-87.5" />
          <SwitchRow titulo="Enviar senha aleatória por email" marcado={senha} onMarcadoChange={setSenha} className="w-93.5 justify-start min-[900px]:mr-9.5 min-[900px]:justify-self-end" />
        </div>
      </div>

      <BarraSecao>Endereço</BarraSecao>
      <div className={`${grade3} gap-y-2 ${recuo}`}>
        <FloatingField rotulo="CEP" obrigatorio {...f('cep')} />
        <FloatingField rotulo="Rua" {...f('rua')} />
        <FloatingField rotulo="Número" {...f('numero')} />
        <FloatingField rotulo="Complemento" {...f('complemento')} />
        <FloatingField rotulo="Bairro" {...f('bairro')} />
        <FloatingField rotulo="Cidade" {...f('cidade')} />
        <FloatingField rotulo="Estado" {...f('estado')} />
        <FloatingField rotulo="Código IBGE" calculado {...f('ibge')} />
      </div>

      <BarraSecao>Contatos de emergência</BarraSecao>
      <div className={`flex flex-col ${recuo}`}>
        {[1, 2].map((n) => (
          <div key={n} className="flex flex-col">
            <p className="mb-px h-5 text-[13px] leading-5 font-bold">Contato {n}</p>
            <div className={grade2}>
              <FloatingField rotulo="Nome" {...f(`em${n}nome`)} />
              <FloatingField rotulo="Telefone" type="tel" {...f(`em${n}tel`)} />
            </div>
            <FloatingField rotulo="Relação" className="mt-2" {...f(`em${n}rel`)} />
            {n === 1 && <div role="separator" className="my-4 h-px w-full bg-border" />}
          </div>
        ))}
      </div>

      <BarraSecao>Dados de performance</BarraSecao>
      <div className="flex flex-col">
        <SwitchRow titulo="Ocultar dados de performance" marcado={ocultar} onMarcadoChange={setOcultar} className="mt-2 justify-start" />
        <div className="mt-5 grid grid-cols-1 gap-x-11 gap-y-2 px-3 min-[900px]:grid-cols-2">
          <FloatingField rotulo="Id de dispositivo" {...f('dispositivo')} />
          <div>
            <FloatingField rotulo="Número da sapatilha" maxLength={16} {...f('sapatilha')} />
            <p className="flex justify-between gap-4 px-3 pt-1 text-[11px] leading-4 text-muted-foreground">
              <span>Até 16 caracteres. Campo de anotação exibido nas reservas.</span>
              <span>{sapatilha.length} / 16</span>
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-x-11 gap-y-2 px-3 min-[900px]:grid-cols-3">
          <FloatingField rotulo="Apelido público" {...f('apelido')} />
          <FloatingField rotulo="Altura (cm)" type="number" {...f('altura')} />
          <FloatingField rotulo="Peso (kg)" type="number" {...f('peso')} />
        </div>
      </div>

      <BarraSecao>Contratos e Privacidade</BarraSecao>
      <div className="mt-6">
        {consentimentos.map((c) => (
          <LinhaConsentimento key={c.id} item={c} marcado={aceites[c.id]} onChange={(m) => setAceites((p) => ({ ...p, [c.id]: m }))} />
        ))}
      </div>

      <div className="flex justify-end mt-1.5 border-t pt-5.5">
        <Button type="submit">Registrar</Button>
      </div>
    </form>
  )
}
