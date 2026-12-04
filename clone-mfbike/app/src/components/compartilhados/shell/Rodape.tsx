import { Link } from 'react-router-dom'
import { empresa, linksDoGrupo } from '@/dados'

type Props = { colunas?: 3 | 4 }

const itemLink = 'inline-block w-fit text-body-sm hover:underline'
const coluna = 'flex flex-col gap-7.5'

/** 3 colunas no desktop (contato, paginas, politicas); empilha no celular; barra de credito de largura total. */
export function Rodape(_props: Props) {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-300 flex-col gap-8 px-6 py-10 md:flex-row md:px-0">
        <div className={`${coluna} md:w-112.5`}>
          <a href="#" className={itemLink}>{empresa.endereco}</a>
          <a href={`tel:${empresa.telefone}`} className={itemLink}>{empresa.telefone}</a>
          <a href={`mailto:${empresa.email}`} className={itemLink}>{empresa.email}</a>
          <a href="#" className={itemLink}>{empresa.redeSocial}</a>
        </div>

        <div className="flex flex-col gap-8 md:ml-auto md:flex-row md:gap-10.5">
          <div className={`${coluna} md:w-52`}>
            {linksDoGrupo('paginas').map((l) => (
              <Link key={l.rotulo} to={l.destino} className={itemLink}>{l.rotulo}</Link>
            ))}
          </div>
          <div className={`${coluna} md:w-52`}>
            {linksDoGrupo('politicas').map((l) => (
              <Link key={l.rotulo} to={l.destino} className={itemLink}>{l.rotulo}</Link>
            ))}
          </div>
        </div>
      </div>

      <Link to="/" className="flex h-11 w-full items-center justify-end px-6 md:px-9 border-t border-primary-foreground/20">
        <span role="img" aria-label="Assinatura" className="h-3.75 w-25 bg-primary-foreground/20" />
      </Link>
    </div>
  )
}
