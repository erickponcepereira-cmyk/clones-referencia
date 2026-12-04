export interface LinhaRanking {
  id: number
  usuario: string
  nome: string
  checkins: number
  porSemana: number
  ultimo: string | null
  proximo: string | null
}

const nomes = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Felipe', 'Gisele', 'Hugo', 'Isabela', 'Jonas']
const sobrenomes = ['Almeida', 'Barros', 'Cardoso', 'Dias', 'Esteves', 'Farias', 'Gomes', 'Holanda']

function dataHora(dia: number, hora: number): string {
  const d = String(((dia - 1) % 28) + 1).padStart(2, '0')
  return `${d}/11/2026, ${String(hora).padStart(2, '0')}:00`
}

/** Fixture sintética (valores fictícios), ordenada por quantidade de check-ins. */
export const linhasRanking: LinhaRanking[] = Array.from({ length: 60 }, (_, i) => {
  const checkins = Math.max(1, 48 - i)
  return {
    id: i + 1,
    usuario: `usuario${String(i + 1).padStart(2, '0')}@exemplo.test`,
    nome: `${nomes[i % nomes.length]} ${sobrenomes[(i * 3) % sobrenomes.length]}`,
    checkins,
    porSemana: Math.round((checkins / 4.3) * 100) / 100,
    ultimo: dataHora(i + 3, 6 + (i % 14)),
    proximo: i % 3 === 0 ? null : dataHora(i + 5, 7 + (i % 12)),
  }
})
