import type { PublicacaoFeed } from './tipos'

export const publicacaoFeed: PublicacaoFeed = {
  id: 1,
  selo: 'Equipe do produto',
  tempoRelativo: '3d',
  titulo: 'Novidades desta versão da plataforma',
  introducao:
    'Resumo das melhorias recentes para facilitar a rotina de quem opera o painel todos os dias, com foco em agilidade e clareza.',
  subtitulo1: 'O que mudou:',
  itens1: [
    { prefixo: 'Busca rápida', texto: 'abra qualquer módulo pelo atalho de teclado, sem precisar navegar pelo menu lateral nem lembrar em qual grupo cada tela fica; basta digitar parte do nome e confirmar com a tecla de entrada.' },
    { prefixo: 'Abas de módulos', texto: 'mantenha vários módulos abertos ao mesmo tempo, até o limite exibido no contador, e alterne entre eles sem perder o que já foi preenchido em cada tela durante o atendimento.' },
    { prefixo: 'Unidade conectada', texto: 'o rodapé mostra em qual unidade você está operando e permite trocar com um clique, e todas as telas passam a refletir os dados da unidade escolhida imediatamente.' },
    { prefixo: 'Tema', texto: 'alterne entre claro e escuro pelo menu do usuário; a escolha fica salva neste navegador e é aplicada de novo toda vez que você voltar a abrir o painel, sem configuração extra.' },
    { prefixo: 'Indicadores', texto: 'cada tela traz contadores no topo que também funcionam como atalho para as abas internas, com o número atualizado a cada alteração feita pela equipe durante o expediente.' },
    { prefixo: 'Permissões', texto: 'telas sem acesso exibem um aviso claro em vez de uma página em branco, explicando o que falta e com quem falar dentro da empresa para liberar o recurso desejado.' },
  ],
  subtitulo2: 'Próximos passos:',
  itens2: [
    { prefixo: 'Documentação', texto: 'o material de apoio será atualizado com exemplos de uso de cada módulo, passo a passo ilustrado dos fluxos mais comuns, as perguntas mais frequentes da equipe e um glossário dos termos usados nas telas.' },
  ],
  linhaLink: { emoji: '📘', rotulo: 'Guia completo', url: 'https://exemplo.test/documentacao/guia-completo-de-uso-do-painel-administrativo' },
  fechamento: 'Qualquer dúvida, fale com o suporte.',
  cta: { rotulo: 'Assistir ao vídeo curto de apresentação', url: 'https://exemplo.test/video' },
}
