# Rota: `/agenda?ag-tab=2` — agenda__q-a8615f3a

> Spec para reconstrução (modo referência). Medidas vêm das caixas `[box=x,y,w,h]` do pacote. O que não foi medido leva **(estimado)**. Textos, marca, logo, imagens, ícones próprios, cores e fontes do original NÃO são copiados: use rótulos genéricos e a marca do usuário. Tema escuro com um acento (tokens do usuário).

## Propósito
Página pública de agenda de aulas de uma academia de ciclismo indoor. Esta captura mostra a aba "eventos especiais" ativa, em estado vazio (nenhum evento no período). Usada por alunos e visitantes para ver horários e reservar; a outra aba é a agenda semanal regular.

## Regiões (de cima para baixo, desktop 1440, altura total 1049)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | cabeçalho | x0 y0 · 1440×80 | flex, largura total; esquerda: botão de menu (24×24 em x24 y28) + logo (89×42 em x72 y19); direita: [Comprar] 115×43 em x868, [Reservar] 117×44 em x995, botão de conta ícone 56×44 (x1154, estimado pelo wireframe), [Cadastrar] 130×44 em x1218, botão de carrinho ícone 60×44 em x1356 (estimado); gap ~12 | fixed top 0, h 80, z 10 |
| R2 | faixa de abas | x320 y108 · 800×45 | tablist alinhada à esquerda do container de 800px; abas com sublinhado na ativa e borda inferior de 1px na faixa toda | — |
| R3 | conteúdo da aba | x336 y189 · 768×280 (container externo 800 de largura em x320) | cartão com borda tracejada e cantos bem arredondados (raio ~24, estimado), centralizado; interior centralizado vertical e horizontalmente | — |
| R3a | ícone de vazio | quadrado ~56×56 em x692 y254 (wireframe), cantos arredondados, ícone de calendário dentro | topo do conteúdo do cartão, centralizado | — |
| R3b | título do vazio | x361 y330 · 718×22, nível h3, 18px/27px peso 700 (estimado pelo estilo mais usado) | centralizado | — |
| R3c | descrição do vazio | x572 y359 · 297×45, duas linhas, ~16px/24px peso 400 (estimado) | centralizado, máx ~300px de largura | — |
| R4 | espaço vazio entre conteúdo e rodapé | y469–680 | área de respiro; página tem altura mínima que empurra o rodapé | — |
| R5 | rodapé | x0 y680 · 1440×~325 (termina em y1005) | container 1230 de largura máx (x105–1335), 4 colunas: col1 x120 (~450 de largura: logo 90×90, depois 4 linhas de contato empilhadas: telefone y834, e-mail y864, endereço y894 h42, rede social y945), col2 x612 (título + razão social + documento), col3 x862 (título + 4 links, passo 30px), col4 x1112 (título + 5 links, passo 30px) | — |
| R6 | barra de direitos | x0 y1005 · 1440×44 | faixa escura de largura total; texto de copyright + selo "powered by" à direita (100×15, x1440 fora da tela, ignorar) | — |
| R7 | aviso de cookies | x506 y828 · 428×42 | cápsula flutuante centralizada no rodapé da viewport: ícone 20×20, texto 164×20, botão secundário "Preferências" 111×30, botão primário "Aceitar" 78×30 | fixed na viewport (bottom ~30) |
| R8 | menu lateral (gaveta) | fora da tela (x negativo, largura ~384, altura 900) | painel off-canvas com z 1050: fechar, logo, login/cadastrar, botões [Comprar]/[Reservar] 179×50, grupos "acesso rápido" (início, agenda, planos, eventos especiais, "quero fazer parte"), "segurança e privacidade" (5 links de política), "sobre" (versão do app); cada item 18×18 de chevron à direita, passo ~58 | fixed, off-screen até abrir |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do site | R1 | custom (header) | desktop com ações; celular só menu + logo | sim → componentes.md |
| Botão de menu (hambúrguer) | R1 | Button (ghost, icon) + Sheet | fechado; aberto não capturado | sim |
| Botão de ação primária ("comprar") | R1 | Button (default) | normal | sim |
| Botão de ação secundária ("reservar") | R1 | Button (secondary) | normal | sim |
| Botão de ícone (conta, carrinho) | R1 | Button (secondary, icon) | normal | sim |
| Abas de agenda | R2 | Tabs (TabsList, TabsTrigger) | ativa (texto forte + sublinhado), inativa (texto atenuado) | provável |
| Estado vazio | R3 | custom (Card com borda tracejada) | vazio; também há estado "carregando" na aba irmã | sim |
| Spinner + legenda de carregamento | aba Agenda | custom (Loader/Skeleton) | visto só na aba irmã | sim |
| Rodapé do site | R5/R6 | custom | 4 colunas desktop, empilhado celular | sim |
| Lista de links de rodapé | R5 | custom (nav + ul) | normal | sim |
| Banner de consentimento de cookies | R7 | custom (Card flutuante) + Button | desktop cápsula; celular cartão em duas linhas | sim |
| Menu lateral (gaveta) | R8 | Sheet (side left) | só fechado | sim |

## Conteúdo
Referência: só função e comprimento aproximado.
- Rótulos das duas abas: "[aba agenda regular]" curto (~7 car.), "[aba eventos especiais]" (~17 car.).
- Título do vazio: "[título de estado vazio]" ~22 car.
- Descrição do vazio: "[explicação: não há itens no período, sugerir ajustar filtros ou voltar depois]" ~75 car., duas linhas.
- Rodapé: "[razão social]", "[documento fiscal]", links de contato (mensageiro, e-mail, endereço com cidade/UF/CEP, perfil de rede social), títulos de coluna em caixa alta, 4 links de navegação principal, 5 links de políticas.
- Barra final: "[direitos reservados + ano + plataforma]".
- Dados pessoais no pacote vêm mascarados; usar valores fictícios da marca do usuário.

## Estados e interações
- Aba "eventos especiais" ativa (ag-tab=2): R3 mostra o estado vazio (esta captura). Tela 02 desktop e celular 02 são continuação de rolagem do rodapé.
- Clique na aba "[agenda regular]" → navega para `/agenda?ag-tab=1&ag-group=[agrupamento]&ag-day=[data]&ag-view=list` (query com aba, agrupamento por instrutor/atividade, dia atual e visão em lista). Estado capturado em `interacoes/01-agenda.png` (desktop) e celular equivalente: nele a faixa de abas ocupa a largura total (x72 a 1392, estimado pela imagem) e o conteúdo mostra spinner centralizado com legenda de carregamento da agenda semanal, ~y330–390.
- Cookies: "Aceitar" dispensa o banner; "Preferências" abre painel (não capturado).
- Hover/foco dos botões e abas: não medido.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Configuração do site | flags de checkout, regras de eventos (dias na agenda, semanas, tolerância de cancelamento, máx. reservas por usuário), formas de pagamento | GET /api/v1/core/settings/ |
| Textos i18n | dicionário de rótulos pt-BR (naming, mensagens) | GET /i18n/pt.json e /classes/pt-BR.json (estático) |
| Banner CMS | count, results[] (vazio aqui) | GET /api/v1/cms/banners/ |
| Config de agenda | id, title, ordering, group_by, filter_show_optional[], show_regular/special/presential/video_sessions, widget_fields_desktop/mobile[], start_day_desktop, avoid_scroll | GET /api/v1/events/schedule-configs/ |
| Sessão (aula) | token, instructor, activity, room, name, start_time, end_time, max_attendees, event_type (enum presential), credit_quantity, waitinglist_enabled | GET /api/v1/events/schedule/ (retornou lista vazia para eventos especiais; 25 itens em outra chamada) |
| Serviço | id, name, has_instructor, has_level | GET /api/v1/events/services/ |
| Sala/unidade | id, unit, unit_detail (nome, endereço, cidade, UF, CEP, fuso), is_default | GET /api/v1/events/rooms/ |
| Atividade | id, name, slug, is_cycling, filtros de idade/gênero | GET /api/v1/events/activities/ |
| Instrutor | id, name, nickname, imagem, social, activity[] | GET /api/v1/events/instructors/ |
Todas as listas vêm paginadas `{count, next, previous, results[]}`. O estado vazio decorre de `results` vazio na chamada de sessões especiais.

## Celular (390)
- Cabeçalho: só menu (24×24 em x24) e logo (89×42 em x48); botões Comprar/Reservar/Cadastrar/carrinho somem (ficam na gaveta, com Comprar/Reservar de 179×50).
- Abas: tablist 366×45 em x12 y108 (gutter 12 em vez do container 800).
- Estado vazio: cartão 366×280 em x12 y189, largura total menos gutters; título 316×22, descrição 297×45 mantida em 2 linhas.
- Rodapé empilha em uma coluna com gutter 24: contatos em y800, 830, 860 (h42), 911; depois blocos "razão social", "páginas principais" (início y1141, passo 30), "privacidade e termos" (y1331 a 1451, passo 30).
- Cookies: cartão 360×82 em x15 y747 (largura quase total), texto em cima, dois botões lado a lado abaixo (Preferências em x98, Aceitar em x214, h30).
- Sem overflow horizontal em nenhum viewport.

## Navegação
- Logo → `/` (index). Comprar/Reservar → fluxos de compra e reserva (rotas não capturadas aqui).
- Cadastrar/conta → login/cadastro. Carrinho → checkout.
- Abas: agenda regular → `/agenda?ag-tab=1&…`; eventos especiais → `/agenda?ag-tab=2`.
- Rodapé: Início → `/`, Planos → `/planos`, Agenda → `/agenda`, Eventos especiais → `/agenda?ag-tab=2`; 5 documentos legais em `/docs/*` (uso aceitável, cookies, privacidade, devolução, termos).
- Links externos de contato: mensageiro, e-mail, mapa, rede social.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: cabeçalho fixo de 80px com 4 ações no desktop; abas com aba 2 ativa; cartão de vazio 768×280 com borda tracejada, ícone, título e duas linhas; rodapé de 4 colunas (container 1230); banner de cookies flutuante; gaveta de menu off-canvas; troca de aba atualiza a query string.

## Pendências
- Aba "agenda regular" com dados: só o spinner foi visto; faltam grade semanal, visão lista, filtros (`filter_show_optional` tem 5 itens), seletor de dia, card de aula e botão de reservar.
- Estado vazio com eventos especiais populados: não visto.
- Estado de erro de rede: não visto.
- Gaveta de menu aberta e painel de preferências de cookies: não capturados.
- Hover, foco e transições (aba, botões): não medidos.
- Tokens exatos de cor, tipografia e raio: não copiar do original; definir no tema do usuário (raios e espaçamentos acima são estimados).
- Tela celular 02 e desktop 02 não abertas (apenas rolagem do rodapé, pelo pacote).
- Posições do botão de conta e carrinho no cabeçalho são estimadas do wireframe.
- Regras de servidor (visibilidade por perfil `show_events_to`, bloqueio de reserva) não observáveis.
