Layout: igual a relatorio-rankings (ver rotas/relatorio-rankings.md)

> Modo referência. Só as diferenças medidas no pacote `pacotes/relatorio-details.md` (desktop 1440x900, celular 390x844). Textos e marca não são copiados.

## Diferenças desktop

- **R2 abas de trabalho**: 3 abas (larguras 179, 117 e 254; a ativa tem 55 de altura). Cada aba com ícone, rótulo e botão fechar 19×19. Contador "3/12" no lugar do "n/12" da rankings.
- **R3a banner**: mesmo layout. Título de 1 linha (h1 31px em y187) e subtítulo curto em y224. Busca 170×40 em x156, "Exportar" 178×36 em x1010, "Filtros aplicados" 180×36 em x1196.
- **R3b grade**: mesma área (x145 y450, 1230×404, rolagem horizontal interna). Mesma barra de agrupamento vazia (listbox 288×18 em y416).
- **Colunas**: 7 colunas, nesta ordem: [seleção de estado 1, 180] [seleção de estado 2, 196] [texto, 180] [texto, 180] [texto, 180] [texto, 180] [texto longo, restante (estimado)]. A soma da grade é 4912 (contra 1683 da rankings). Não há coluna de data.
- **Células**: as duas primeiras são checkbox desabilitados (um marcado, outro vazio). As demais são texto curto, uma linha, 14px. O nome da sessão pode ter até ~70 caracteres.
- **Linhas**: altura 42, virtualizadas (rowgroup ≈ 4704 px, ≈ 112 linhas). Sem hover ou seleção vista.
- **Ações**: nenhum botão de ação por linha.

## Diferenças celular (390)

- **Abas**: 4 abas com rolagem horizontal (incluindo uma aba a mais), contador "4/12".
- **Painel**: 358 de largura, altura 1019.
- **Barra inferior**: mesmo padrão (texto + botão-ícone 19×19).
- **Toast e modal de aviso**: iguais à rankings (mesma categoria de texto e botão de continuar).

## Dados (forma)

- Lista de sessões: não apareceu no pacote. Usar mock local com forma `{id, visivel:boolean, cancelado:boolean, unidade:texto, sala:texto, atividade:texto, subatividade:texto|vazio, nome:texto}`.
- Demais endpoints (serviços, instrutores, salas, atividades, configurações, usuário, permissões, faturas, i18n) são os mesmos da rankings.

## Estados

- Igual à rankings: toast ao abrir, rolagem vertical da página, modal no celular.
- Pendente: estados vazio, carregando e erro da grade; conteúdo do menu de coluna e do Exportar.
