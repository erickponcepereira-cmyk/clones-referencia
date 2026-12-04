import { ProsaJuridica } from '@/components/docs__termos-e-condicoes/ProsaJuridica'
import { SumarioComLeader } from '@/components/docs__termos-e-condicoes/SumarioComLeader'
import { pontosImportantes, secoesContrato } from '@/components/docs__termos-e-condicoes/conteudo'

export default function TermosECondicoes() {
  return (
    <div className="mx-auto flex w-full max-w-300 flex-col gap-4 px-6 py-10 text-body-md">
      <h1 className="-mb-2 text-center text-lead font-bold uppercase">Termos de uso</h1>
      <p className="text-center uppercase">
        Leia estes termos de uso cuidadosamente antes de usar este aplicativo.
      </p>
      <p>
        Seja bem-vindo(a) aos Termos de Uso do Aplicativo <strong>[Nome do app]</strong>. Este aplicativo foi
        licenciado para uso da <strong>[Razão social]</strong>, cujo CNPJ é <strong>[CNPJ]</strong>, e suas
        afiliadas. O Aplicativo é desenvolvido por [Desenvolvedora], CNPJ [CNPJ], detentora da propriedade
        intelectual. Pode ser acessado via website ou aplicativo nativo, referido como &quot;
        <strong>Aplicativo</strong>&quot; neste contrato. Você pode acessar a plataforma por meio de um
        computador, celular ou tablet, que chamamos de &quot;<strong>Dispositivo</strong>&quot;. Texto sintético
        de exemplo que complementa a apresentação do documento e das partes envolvidas.
      </p>
      <p>
        Estes <strong>Termos</strong> estabelecem um contrato legalmente vinculativo entre você e a{' '}
        <strong>[Razão social]</strong>, bem como suas afiliadas, referente ao uso do <strong>Aplicativo</strong>{' '}
        e dos serviços oferecidos.
      </p>
      <p className="h-6" />
      <SumarioComLeader secoes={secoesContrato} />
      <p className="h-6" />
      <p>Alguns pontos importantes para você saber:</p>
      <ul className="list-disc pl-8">
        {pontosImportantes.map((p) => (
          <li key={p.rotulo}>
            <strong>{p.rotulo}</strong> {p.texto}
          </li>
        ))}
      </ul>
      {secoesContrato.map((s) => (
        <ProsaJuridica key={s.id} secao={s} />
      ))}
      <p className="h-6" />
      <p>Documento revisado em: [data].</p>
    </div>
  )
}
