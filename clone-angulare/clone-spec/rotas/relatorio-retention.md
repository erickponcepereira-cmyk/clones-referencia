# Rota: `/?tab-active=reports-hub-sessions-retention&subtab=reportsHubPage.cards.retention.title` — relatorio-retention

> Spec para reconstrução. Modo referencia: função, hierarquia e layout. Textos genéricos, marca do usuário, sem cores/fontes/ícones do original. Medidas vêm das caixas do pacote (desktop 1440x900, altura de página 1036); o que não foi medido leva **(estimado)**.

## Propósito
Relatório tabular de retenção de clientes em sessões (primeiras visitas, segundas visitas, taxa de retenção) por unidade, atividade e profissional, dentro de um painel administrativo com abas de módulos. Usado por gestores da unidade para consultar e exportar o período.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | Sidebar de módulos | x0 y0 · 80×900 | coluna; logo/marca no topo (36×34 em x8 y8); itens 79×56 (ícone em caixa ~40×40), separador 47×1 em y186; 2 itens antes do separador, 9 depois (um bloqueado/sem ícone) | fixed left, z 1000 |
| R2 | Cabeçalho | x80 y0 · 1360×70 | flex, space-between: à esquerda seletor de usuário (combobox 176×24 em x126) + grupo de 3 ícones-botão 36×36 (cadastrar, editar, créditos; grupo 120×42 em x348); à direita botão de histórico de abas (36×36, desabilitado) e menu do usuário (256×50 em x1164: avatar circular com inicial + nome + linha secundária + seta) | fixed top, z 2000 |
| R3 | Barra de abas | x96 y86 · 1267×55 | tablist; abas "Dashboard" (179×48, inativa) e "Retenção" (163×55, ativa, mais alta, funde com o painel); cada aba: ícone + rótulo caixa-alta + botão fechar 19×19; à direita contador de abas "n/12" (selo verde pequeno) em x~1375 | — |
| R4 | Painel de conteúdo | x96 y141 · 1328×839 (cartão branco, raio ~16 estimado) | padding 16 → área interna x112 y157 · 1296×797 | — |
| R5 | Banner do relatório | x112 y157 · 1296×~182 (fundo de destaque, raio ~16, sombra suave abaixo) | esquerda: título H1 (313×31, em x144 y187) + subtítulo (313×23, y224) + campo "Filtro amplo" 170×40 (x156 y271, com ícone de busca à direita); direita: botão "Exportar" com menu (178×36, x1010 y273) e botão contorno "Filtros aplicados" (180×36, x1196 y273); gap entre botões 8 | — |
| R6 | Tabela de dados (treegrid) | x145 y450 · 1230×404 (viewport da grade; conteúdo interno 1553 de largura, rola na horizontal) | barra "Grupos de linha" (x145 y~402, h~48, 1230 de largura, ícone + texto de arrastar) acima; cabeçalho 48 de altura; 7 linhas de 42; área vazia ao fim (~60) | — |
| R7 | Rodapé da grade | y855 · h45 | status (contagem "Linhas: n" em x1266 w77) alinhado à direita; vazios à esquerda e centro (agregações) | — |
| R8 | Nota de período | x144 y901 · 1232×21 | parágrafo pequeno "* Dados referentes ao período entre [data início] e [data fim]" | — |
| R9 | Barra inferior de busca/contexto | x80 y860 · 1360×40 | esquerda: ícone de busca + texto "Buscar abas e módulos — [atalho]"; direita: "Conectado em [nome da unidade]" + botão pílula "Alterar" (70×22, x1350 y869) | fixed bottom, z 2000 |
| R10 | Toast | x624 y836 · 192×54 (centralizado, sobre R9) | texto "[ponto de venda selecionado]" + botão fechar 42×42; fundo verde de sucesso | fixed, z 9500 |

Colunas da grade (7), larguras medidas: Unidade 180, Atividade 180, Profissional 180, Primeiras visitas ~208 (x685-893 estimado pela tela), Segundas visitas ~212, Retenção ~180, Início do período ~180, Fim do período (parcialmente fora da vista; ~180 estimado). Largura total 1553. Cada cabeçalho tem rótulo à esquerda, ícone de filtro e menu de coluna (três pontos) à direita, divisor vertical entre colunas.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de módulos | R1 | custom (Sidebar do shadcn) | item normal, ativo (caixa clara destacada), bloqueado (ícone de cadeado no celular) | sim |
| Cabeçalho da aplicação | R2 | custom | – | sim |
| Seletor de usuário | R2 | Select / Combobox (Command + Popover) | placeholder | sim |
| Botão-ícone em grupo | R2 | Button (variant ghost, size icon) + Tooltip | normal, desabilitado (histórico) | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Abas de módulos | R3 | Tabs (custom com botão fechar) | ativa, inativa, com fechar | sim |
| Contador de abas | R3 | Badge | verde | sim |
| Banner de página (título + subtítulo + ações) | R5 | custom (Card) | fundo de destaque | sim |
| Campo de filtro amplo | R5 | Input com ícone | placeholder, translúcido sobre o banner | sim |
| Botão com menu "Exportar" | R5 | DropdownMenu + Button | claro com ícone download e seta | sim |
| Botão contorno "Filtros aplicados" | R5 | Button (variant outline) | sobre fundo escuro | sim |
| Grade de dados com agrupamento | R6/R7 | Table + TanStack Table (agrupamento, filtro por coluna, menu de coluna, rolagem horizontal) | cabeçalho com filtro/menu, linhas com divisor, vazio | sim |
| Barra de grupos de linha | R6 | custom (zona de drop; dnd-kit) | texto de dica vazio | não |
| Nota de rodapé | R8 | custom (texto) | – | não |
| Barra de busca/contexto | R9 | custom (gatilho do Command palette) + Button pílula | – | sim |
| Toast de confirmação | R10 | Sonner / Toast | sucesso com fechar | sim |
| Modal de aviso (celular) | overlay | Dialog | aberto no carregamento | sim |

## Conteúdo
- Título da página (H1, ~9 caracteres) e subtítulo (~40 caracteres) descrevendo a métrica.
- Placeholder do filtro amplo (~12 caracteres); rótulos "Exportar" e "Filtros aplicados".
- Cabeçalhos de coluna curtos (6 a 18 caracteres): unidade, atividade, profissional, contagem de primeiras visitas, contagem de segundas visitas, percentual de retenção, data de início, data de fim.
- Células: texto curto nas 3 primeiras colunas; inteiros nas 2 seguintes; percentual com 2 casas e vírgula decimal; datas dd/mm/aaaa.
- Dica da zona de grupos (~38 caracteres). Contagem "Linhas: n". Nota de período com duas datas.
- Valores da captura estão mascarados (Xxxx / 00), então nenhum dado real foi visto.

## Estados e interações
- Carregamento padrão (desktop): aba "Retenção" ativa, grade com 7 linhas, toast verde visível por cima da barra inferior → `captura/relatorio-retention/1440x900/telas/01.png`.
- Rolagem: página tem 1036 de altura; segunda tela mostra a nota de período e o fim do cartão branco sobre fundo de página lavanda claro → `.../telas/02.png`. Sem rolagem interna; a grade rola na horizontal (largura interna 1553 > 1230).
- Abas: clicar troca o painel; botão fechar em cada aba; contador "n/12" indica limite de 12 abas abertas.
- Grade: filtro por coluna (ícone), menu de coluna (três pontos), arrastar cabeçalho para a zona de grupos (comportamento inferido pela dica; não demonstrado).
- Exportar: botão com seta indica menu; opções não vistas.
- Celular: modal de aviso abre sobre tudo no primeiro carregamento (ver abaixo) → `.../390x844/telas/01.png`.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Linha de retenção | unidade (texto), atividade (texto), profissional (texto), primeiras_visitas (int), segundas_visitas (int), retencao (percentual), inicio_periodo (data), fim_periodo (data) | **não capturado**; o endpoint do relatório não apareceu nas requisições. Estimado: `GET /api/…/retention/?start=&end=` retornando lista |
| Usuário atual | nome, inicial, e-mail, permissões | GET /api/v1/users/users/current/ ; GET /api/v1/users/users/:id/permissions/ (lista de ~47 strings) |
| Unidade / sala | nome, localização, fuso | GET /api/v1/events/rooms/ |
| Atividade | id, nome, slug | GET /api/v1/events/activities/ |
| Instrutor/profissional | id, nome, apelido, atividades | GET /api/v1/events/instructors/ |
| Serviços, tipos de crédito, requisitos | listas de contexto do app | GET /api/v1/events/services/ ; credit-types/ ; service-requirements/ |
| Configurações do tenant | pagamento, agenda, checkout | GET /api/v1/core/settings/ |
| Fatura/contrato do tenant | atraso, valores | GET /api/v3/.../invoice/faturas/ ; /contract/ |
| Textos do painel | rótulos por idioma (pt-BR, pt-PT, es, en) | GET static …/dash-v3-<idioma>.json |

Paginação usa envelope `{count, next, previous, results[]}`.

## Celular (390)
- Sidebar vira gaveta (200 de largura, 844 de altura) aberta por botão "abrir menu" no cabeçalho (32×34 em x6); itens passam a mostrar rótulo ao lado do ícone (itens 199×56); um item com cadeado.
- Cabeçalho 390×70: botão de menu, grupo de ícones reduzido (152×40), indicador pequeno, avatar só com inicial (44×44 em x340); seletor de usuário e nome do usuário somem.
- Abas: tablist 296 de largura com rolagem horizontal (abas Dashboard, Retenção, e outras fora da vista); contador "4/12".
- Painel de conteúdo 358 de largura (margem 16); altura 988 (o conteúdo da grade rola na horizontal; layout interno do banner não foi mostrado, coberto pelo modal).
- Barra inferior 390×40: só o nome da unidade + botão-ícone (19×19); texto de busca some.
- Toast 192×54 centralizado em y780.
- Dialog modal de tela cheia (390×844) com cartão central (~x24 w342, raio ~24 estimado): cabeçalho com ícone de computador + título (2 linhas) + botão fechar 24×24; corpo com 3 parágrafos (aviso de que o painel foi feito para desktop); rodapé com botão primário "Entendi, continuar" (182×40, alinhado à direita) após divisor. Fundo escurecido.

## Navegação
- Itens da sidebar levam a outros módulos (destinos não capturados).
- Abas trocam o parâmetro `tab-active` (esta: `reports-hub-sessions-retention`) e `subtab` (cartão de retenção do hub de relatórios); outras abas vistas: Dashboard, Retorno, Ocupação Evolutivo.
- Barra inferior abre busca de abas e módulos (atalho Ctrl/Cmd+K). "Alterar" troca a unidade conectada.
- Menu do usuário abre opções (não vistas).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: sidebar fixa de 80, cabeçalho de 70, abas com ativa fundida ao painel, banner com título/filtro/dois botões, grade de 7 colunas com cabeçalho de filtro+menu e rolagem horizontal, zona de grupos de linha, contagem "Linhas: n", nota de período, barra inferior fixa de 40, toast, modal de aviso no celular.

## Pendências
- Endpoint e forma real dos dados do relatório (nenhum request correspondente na captura; 10 requisições bloqueadas).
- Opções do menu Exportar e do painel "Filtros aplicados" (não abertos).
- Comportamento de filtro, menu de coluna, agrupamento por arrastar, ordenação.
- Estado vazio, carregando e erro da grade.
- Última coluna visível só parcialmente; largura exata da coluna "Fim do período" estimada.
- Layout do banner e da grade no celular (coberto pelo modal).
- Itens da sidebar (rótulos, destinos), menu do usuário, histórico de abas (desabilitado).
- Tokens de cor, raio, sombra e fonte: usar os do design system do usuário; raios e sombras aqui são estimados.
