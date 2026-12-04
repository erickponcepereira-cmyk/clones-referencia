export type NivelTreinamento = 'Operacional' | 'Coordenação' | 'Gerencial'

export interface ModuloTreinamento {
  id: number
  titulo: string
  nivel: NivelTreinamento
  tituloVideo: string
  descricao: string
}

/** Fixture local (valores sintéticos): a lista de treinamentos é constante no front. */
export const modulosTreinamento: ModuloTreinamento[] = [
  { id: 1, titulo: 'Visão geral', nivel: 'Operacional', tituloVideo: '01 - Apresentando o painel', descricao: 'Este vídeo de treinamento oferece uma introdução ao painel administrativo e às suas principais áreas.' },
  { id: 2, titulo: 'Reservas e check-ins', nivel: 'Operacional', tituloVideo: '02 - Reservas e check-ins', descricao: 'Este vídeo mostra como criar reservas, registrar presenças e acompanhar a ocupação das sessões.' },
  { id: 3, titulo: 'Gestão de sessões', nivel: 'Coordenação', tituloVideo: '03 - Gestão de sessões', descricao: 'Este vídeo explica como cadastrar, editar e organizar as sessões da agenda da unidade.' },
  { id: 4, titulo: 'Realizando vendas', nivel: 'Coordenação', tituloVideo: '04 - Realizando vendas', descricao: 'Este vídeo apresenta o fluxo de venda, da escolha dos produtos até a confirmação do pagamento.' },
  { id: 5, titulo: 'Operação do CRM', nivel: 'Operacional', tituloVideo: '05 - Operação do CRM', descricao: 'Este vídeo ensina a acompanhar contatos, registrar interações e organizar a carteira de clientes.' },
  { id: 6, titulo: 'Relatórios de vendas', nivel: 'Gerencial', tituloVideo: '06 - Relatórios de vendas', descricao: 'Este vídeo detalha como ler os relatórios de vendas e filtrar os resultados por período.' },
  { id: 7, titulo: 'Relatórios financeiros', nivel: 'Gerencial', tituloVideo: '07 - Relatórios financeiros', descricao: 'Este vídeo mostra como consultar indicadores financeiros e exportar os dados para análise.' },
  { id: 8, titulo: 'Notas fiscais', nivel: 'Gerencial', tituloVideo: '08 - Notas fiscais', descricao: 'Este vídeo explica como emitir e acompanhar as notas fiscais de serviço da unidade.' },
  { id: 9, titulo: 'Relatórios de sessões #1', nivel: 'Gerencial', tituloVideo: '09 - Relatórios de sessões, parte 1', descricao: 'Este vídeo aborda os relatórios de ocupação e frequência das sessões, primeira parte.' },
  { id: 10, titulo: 'Relatórios de sessões #2', nivel: 'Gerencial', tituloVideo: '10 - Relatórios de sessões, parte 2', descricao: 'Este vídeo aborda os relatórios de retenção e retorno dos clientes, segunda parte.' },
]
