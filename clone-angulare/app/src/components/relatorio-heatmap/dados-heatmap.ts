/** Fixtures sintéticas do relatório de mapa de calor (nenhum valor real). */
export const DIAS = ['Sáb', 'Sex', 'Qui', 'Qua', 'Ter', 'Seg', 'Dom'] as const
export const HORAS = Array.from({ length: 19 }, (_, i) => i + 5)

export type Metrica = 'ocupacao' | 'checkins' | 'noshows' | 'receita' | 'naoAtendida' | 'atendida' | 'desistencia'

export interface CelulaHeatmap {
  id: string
  dia: (typeof DIAS)[number]
  hora: number
  checkins: number
  ocupacao: number
  noshows: number
  receita: number
  capacidade: number
  agregadores: number
  naoAtendida: number
  atendida: number
  desistencia: number
}

// Gerador determinístico simples para manter as fixtures estáveis entre renders.
function aleatorio(semente: number) {
  const x = Math.sin(semente * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const horasComMovimento = [6, 7, 8, 9, 11, 12, 17, 18, 19, 20, 21]

function montar(): CelulaHeatmap[] {
  const lista: CelulaHeatmap[] = []
  DIAS.forEach((dia, d) => {
    HORAS.forEach((hora, h) => {
      const base = d * 19 + h
      const fimDeSemana = dia === 'Sáb' || dia === 'Dom'
      const ativo = fimDeSemana ? hora >= 7 && hora <= 11 : horasComMovimento.includes(hora)
      if (!ativo || aleatorio(base + 1) < 0.12) return
      const capacidade = 20 + Math.round(aleatorio(base + 2) * 20)
      const pico = hora >= 18 && hora <= 20 ? 0.35 : 0
      const bruta = Math.round((0.2 + pico + aleatorio(base + 3) * 0.45) * 1000) / 10 + (fimDeSemana ? -10 : 0)
      const ocupacao = Math.max(2, Math.min(96, bruta))
      const checkins = Math.max(1, Math.round((capacidade * ocupacao) / 100))
      lista.push({
        id: `${dia}-${hora}`,
        dia,
        hora,
        checkins,
        ocupacao,
        noshows: Math.round(aleatorio(base + 4) * 6),
        receita: Math.round(checkins * (18 + aleatorio(base + 5) * 14) * 10) / 10,
        capacidade,
        agregadores: Math.round(aleatorio(base + 6) * 4),
        naoAtendida: Math.round(aleatorio(base + 7) * 5),
        atendida: Math.round(aleatorio(base + 8) * 4),
        desistencia: Math.round(aleatorio(base + 9) * 3),
      })
    })
  })
  return lista
}

export const celulasHeatmap: CelulaHeatmap[] = montar()

export const periodoHeatmap = '01/11/2026 - 30/11/2026'
export const unidadeHeatmap = 'Unidade Exemplo'

const soma = (f: (c: CelulaHeatmap) => number) => celulasHeatmap.reduce((s, c) => s + f(c), 0)
const maisCheia = celulasHeatmap.reduce((a, b) => (b.checkins > a.checkins ? b : a))

export const kpisHeatmap = {
  checkins: soma((c) => c.checkins),
  ocupacaoMedia: Math.round((soma((c) => c.ocupacao) / celulasHeatmap.length) * 10) / 10,
  pico: { dia: maisCheia.dia, hora: maisCheia.hora, checkins: maisCheia.checkins },
  noshows: soma((c) => c.noshows),
  demandaNaoAtendida: soma((c) => c.naoAtendida),
  receitaNaoRealizada: 1144.89,
  atendidosFila: soma((c) => c.atendida),
  receitaRecuperada: 2480.6,
  desistencias: soma((c) => c.desistencia),
}

export const opcoesReservas: { valor: Metrica; rotulo: string }[] = [
  { valor: 'ocupacao', rotulo: 'Ocupação (%)' },
  { valor: 'checkins', rotulo: 'Checkins' },
  { valor: 'noshows', rotulo: 'NoShows' },
  { valor: 'receita', rotulo: 'Receita' },
]
export const opcoesFila: { valor: Metrica; rotulo: string }[] = [
  { valor: 'naoAtendida', rotulo: 'Não atendida' },
  { valor: 'atendida', rotulo: 'Atendida' },
  { valor: 'desistencia', rotulo: 'Desistência' },
]

export const interpretacao: { rotulo: string; texto: string }[] = [
  { rotulo: 'Linhas', texto: 'cada linha representa um dia da semana, de sábado a domingo.' },
  { rotulo: 'Colunas', texto: 'cada coluna representa uma hora do dia, das 5h às 23h.' },
  { rotulo: 'Cor da célula', texto: 'quanto mais intensa a cor, maior o valor da métrica escolhida.' },
  { rotulo: 'Célula clara', texto: 'valor baixo ou nenhum registro naquele dia e horário.' },
  { rotulo: 'Ocupação (%)', texto: 'proporção de vagas preenchidas em relação à capacidade.' },
  { rotulo: 'Checkins', texto: 'quantidade de presenças confirmadas no horário.' },
  { rotulo: 'NoShows', texto: 'reservas feitas que não compareceram.' },
  { rotulo: 'Receita', texto: 'valor gerado pelas sessões do dia e horário.' },
  { rotulo: 'Lista de espera', texto: 'mostra pedidos não atendidos, atendidos pela fila e desistências.' },
  { rotulo: 'Tabela abaixo', texto: 'traz os mesmos dados em detalhe, com busca, agrupamento e exportação.' },
]
