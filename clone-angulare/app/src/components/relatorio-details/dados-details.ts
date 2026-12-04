export interface LinhaSessao {
  id: number
  visivel: boolean
  cancelado: boolean
  unidade: string
  sala: string
  atividade: string
  subatividade: string
  nome: string
}

const unidades = ['Unidade Centro', 'Unidade Norte']
const salas = ['Sala 1', 'Sala 2', 'Sala 3']
const atividades = ['Atividade A', 'Atividade B', 'Atividade C', 'Atividade D']
const subatividades = ['', 'Subatividade 1', 'Subatividade 2']

/** Valores sintéticos: 112 sessões, como a grade virtualizada de referência. */
export const linhasSessoes: LinhaSessao[] = Array.from({ length: 112 }, (_, i) => {
  const atividade = atividades[i % atividades.length]
  const sub = subatividades[i % subatividades.length]
  return {
    id: i + 1,
    visivel: i % 11 !== 8,
    cancelado: false,
    unidade: unidades[i % unidades.length],
    sala: salas[i % salas.length],
    atividade,
    subatividade: sub,
    nome: `${atividade} - sessão ${i + 1}${sub ? ` - ${sub}` : ''}`,
  }
})
