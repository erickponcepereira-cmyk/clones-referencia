import type { FotoEstrutura, Instrutor } from './tipos'

const cargos = ['Instrutor(a) lider', 'Instrutor(a)', 'Instrutor(a) convidado(a)']

export const instrutores: Instrutor[] = Array.from({ length: 5 }, (_, i) => ({
  id: `i${i + 1}`,
  nome: `Pessoa ${i + 1}`,
  apelido: `P${i + 1}`,
  foto: null,
  cargo: cargos[i % cargos.length],
  atividadeId: `a${(i % 3) + 1}`,
  exibirNaEquipe: true,
  ordem: i + 1,
}))

export const fotosEstrutura: FotoEstrutura[] = Array.from({ length: 9 }, (_, i) => ({
  id: `f${i + 1}`,
  imagem: null,
  legenda: `Ambiente ${i + 1}`,
  ordem: i + 1,
}))
