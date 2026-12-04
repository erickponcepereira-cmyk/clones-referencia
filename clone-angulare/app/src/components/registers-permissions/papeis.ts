export type TipoPapel = 'franqueadora' | 'unidade'

export interface Papel {
  slug: string
  nome: string
  tipo: TipoPapel
  permissoes: number
  usuarios: number
  padrao: boolean
}

/** Fixture sintética, na ordem recebida (mistura de tipos). */
export const papeis: Papel[] = [
  { slug: 'unit-frontdesk', nome: 'Unidade Recepcao', tipo: 'unidade', permissoes: 41, usuarios: 3, padrao: true },
  { slug: 'unit-marketing', nome: 'Unidade Marketing', tipo: 'unidade', permissoes: 14, usuarios: 0, padrao: true },
  { slug: 'unit-instructor', nome: 'Unidade Instrutor', tipo: 'unidade', permissoes: 6, usuarios: 10, padrao: true },
  { slug: 'unit-coordinator', nome: 'Unidade Coordenador', tipo: 'unidade', permissoes: 51, usuarios: 2, padrao: true },
  { slug: 'franchisor-director', nome: 'Franqueadora Diretor', tipo: 'franqueadora', permissoes: 116, usuarios: 0, padrao: true },
  { slug: 'unit-owner', nome: 'Unidade Proprietario', tipo: 'unidade', permissoes: 109, usuarios: 2, padrao: true },
  { slug: 'franchisor-operations', nome: 'Franqueadora Operacao', tipo: 'franqueadora', permissoes: 17, usuarios: 0, padrao: true },
  { slug: 'franchisor-hr', nome: 'Franqueadora RH', tipo: 'franqueadora', permissoes: 1, usuarios: 0, padrao: true },
  { slug: 'unit-manager', nome: 'Unidade Gerente', tipo: 'unidade', permissoes: 103, usuarios: 0, padrao: true },
  { slug: 'franchisor-expansion', nome: 'Franqueadora Expansao', tipo: 'franqueadora', permissoes: 0, usuarios: 0, padrao: true },
]
