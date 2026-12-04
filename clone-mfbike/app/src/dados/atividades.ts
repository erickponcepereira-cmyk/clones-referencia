import type { Atividade, Servico } from './tipos'

export const atividades: Atividade[] = [
  { id: 'a1', nome: 'Modalidade A', cor: 'var(--primary)', eCiclismo: true, imagem: null, descricao: 'Descricao sintetica da modalidade A.' },
  { id: 'a2', nome: 'Modalidade B', cor: 'var(--muted-foreground)', eCiclismo: true, imagem: null, descricao: 'Descricao sintetica da modalidade B.' },
  { id: 'a3', nome: 'Modalidade C', cor: 'var(--ring)', eCiclismo: false, imagem: null, descricao: 'Descricao sintetica da modalidade C.' },
]

export const servicos: Servico[] = [
  { id: 'sv1', nome: 'Aula em grupo', temInstrutor: true },
  { id: 'sv2', nome: 'Evento especial', temInstrutor: true },
]
