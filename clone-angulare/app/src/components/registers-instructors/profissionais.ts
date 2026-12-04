export interface Profissional {
  id: number
  apelido: string
  nome: string
  sobrenome: string
  foto: boolean
  unidades: string
  atividades: string
  descricao: string
  ativo: boolean
}

const unidades = 'Unidade Central, Unidade Norte'
const atividades = 'Modalidade A, Modalidade B, Modalidade C'

/** Valores sintéticos: 10 ativos (1 sem foto) e 3 inativos. */
export const profissionais: Profissional[] = [
  { id: 101, apelido: 'Alfa', nome: 'Alfa', sobrenome: 'Silva', foto: false, unidades, atividades, descricao: '', ativo: true },
  { id: 102, apelido: 'Beto', nome: 'Beto', sobrenome: 'Souza', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 103, apelido: 'Cris', nome: 'Cristina', sobrenome: 'Lima', foto: true, unidades, atividades, descricao: 'Turmas matinais', ativo: true },
  { id: 104, apelido: 'Dani', nome: 'Daniel', sobrenome: '', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 105, apelido: 'Edu', nome: 'Eduardo', sobrenome: 'Rocha', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 106, apelido: 'Fabi', nome: 'Fabiana', sobrenome: 'Costa', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 107, apelido: 'Gabi', nome: 'Gabriela', sobrenome: 'Alves', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 108, apelido: 'Hugo', nome: 'Hugo', sobrenome: 'Pires', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 109, apelido: 'Iara', nome: 'Iara', sobrenome: 'Dias', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 110, apelido: 'Jota', nome: 'João', sobrenome: 'Melo', foto: true, unidades, atividades, descricao: '', ativo: true },
  { id: 111, apelido: 'Kaka', nome: 'Karina', sobrenome: 'Neves', foto: true, unidades, atividades, descricao: '', ativo: false },
  { id: 112, apelido: 'Lele', nome: 'Leandro', sobrenome: 'Matos', foto: false, unidades, atividades, descricao: '', ativo: false },
  { id: 113, apelido: 'Mimi', nome: 'Marina', sobrenome: 'Ramos', foto: true, unidades, atividades, descricao: '', ativo: false },
]
