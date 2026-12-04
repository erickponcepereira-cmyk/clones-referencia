import type { SecaoContrato } from './conteudo'

export function ProsaJuridica({ secao }: { secao: SecaoContrato }) {
  return (
    <>
      <h3 id={secao.id} className="-mb-2 scroll-mt-24 text-headline-sm font-bold uppercase">
        {secao.titulo}
      </h3>
      {secao.blocos.map((b, i) =>
        b.tipo === 'p' ? (
          <p key={i}>
            {b.rotulo && <strong>{b.rotulo} </strong>}
            {b.texto}
          </p>
        ) : (
          <ul key={i} className="list-disc pl-8">
            {b.itens.map((it, j) => (
              <li key={j}>
                {it.rotulo && <strong>{it.rotulo} </strong>}
                {it.texto}
              </li>
            ))}
          </ul>
        ),
      )}
    </>
  )
}
