import type { Configuracoes } from './tipos'

export const configuracoes: Configuracoes = {
  pagamento: { metodos: ['cartao', 'pix'], totalMinimo: 10, pedidoGratuito: false },
  agenda: { diasVisiveis: 7, semanas: 2, toleranciaCancelamentoMin: 120, maxReservas: 3 },
}

/** Origens de conteudo externo vem de configuracao, nunca fixas nos componentes. */
export const embeds = {
  playlist: { titulo: 'Playlist do estudio (exemplo)', url: '' },
  mapa: { titulo: 'Mapa do endereco (exemplo)', url: '' },
}
