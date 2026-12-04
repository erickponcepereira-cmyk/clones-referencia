import type { ContadorBeneficio } from './tipos'

export const contadoresBeneficios: ContadorBeneficio[] = [
  { tipo: 'cupons', rotulo: 'Cupons ativos', rotuloAba: 'Cupons', total: 0, icone: 'cupom' },
  { tipo: 'catalogo', rotulo: 'Itens no catálogo', rotuloAba: 'Catálogo de produtos', total: 0, icone: 'catalogo' },
  { tipo: 'regras-carrinho', rotulo: 'Itens que dependem do carrinho', rotuloAba: 'Regras de carrinho', total: 0, icone: 'carrinho' },
  { tipo: 'renovacao', rotulo: 'Renovação automática', rotuloAba: 'Renovação automática', total: 0, icone: 'renovacao' },
  { tipo: 'indicacao', rotulo: 'Indicação', rotuloAba: 'Indicação', total: 0, icone: 'indicacao' },
]
