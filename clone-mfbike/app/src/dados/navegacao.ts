import type { GrupoNavegacao, LinkNavegacao } from './tipos'

export const linksNavegacao: LinkNavegacao[] = [
  { grupo: 'acesso-rapido', rotulo: 'Comprar', destino: '/planos', ordem: 1 },
  { grupo: 'acesso-rapido', rotulo: 'Reservar', destino: '/agenda', ordem: 2 },
  { grupo: 'acesso-rapido', rotulo: 'Inicio', destino: '/', ordem: 3 },
  { grupo: 'paginas', rotulo: 'Inicio', destino: '/', ordem: 1 },
  { grupo: 'paginas', rotulo: 'Planos', destino: '/planos', ordem: 2 },
  { grupo: 'paginas', rotulo: 'Agenda', destino: '/agenda', ordem: 3 },
  { grupo: 'paginas', rotulo: 'Trabalhe conosco', destino: '/trabalhe-conosco', ordem: 4 },
  { grupo: 'politicas', rotulo: 'Uso aceitavel', destino: '/docs/termos-e-condicoes', ordem: 1 },
  { grupo: 'politicas', rotulo: 'Cookies', destino: '/docs/termos-e-condicoes', ordem: 2 },
  { grupo: 'politicas', rotulo: 'Privacidade', destino: '/docs/termos-e-condicoes', ordem: 3 },
  { grupo: 'politicas', rotulo: 'Devolucao', destino: '/docs/termos-e-condicoes', ordem: 4 },
  { grupo: 'politicas', rotulo: 'Termos e condicoes', destino: '/docs/termos-e-condicoes', ordem: 5 },
  { grupo: 'sobre', rotulo: 'Trabalhe conosco', destino: '/trabalhe-conosco', ordem: 1 },
]

export const linksDoGrupo = (grupo: GrupoNavegacao) =>
  linksNavegacao.filter((l) => l.grupo === grupo).sort((a, b) => a.ordem - b.ordem)
