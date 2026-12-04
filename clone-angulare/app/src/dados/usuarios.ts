import type { Permissao, Preferencias, Usuario } from './tipos'

export const usuarioAtual: Usuario = {
  id: 1,
  nome: 'Alex',
  sobrenome: 'Exemplo',
  email: 'alex@exemplo.test',
  foto: null,
  isStaff: false,
}

export const usuarios: Usuario[] = [
  usuarioAtual,
  { id: 2, nome: 'Bruna', sobrenome: 'Modelo', email: 'bruna@exemplo.test', foto: null, isStaff: false },
  { id: 3, nome: 'Carlos', sobrenome: 'Teste', email: 'carlos@exemplo.test', foto: null, isStaff: false },
  { id: 4, nome: 'Diana', sobrenome: 'Amostra', email: 'diana@exemplo.test', foto: null, isStaff: true },
  { id: 5, nome: 'Edu', sobrenome: 'Ficticio', email: 'edu@exemplo.test', foto: null, isStaff: false },
]

/** Lista vazia para o usuário atual gera o estado de acesso negado em benefícios. */
export const permissoes: Permissao[] = []

export const preferenciasPadrao: Preferencias = { tema: 'light', idioma: 'pt-BR' }
