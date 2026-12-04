# Rota: `/agenda.html` — agenda

> Spec para reconstrução. Modo **referencia**: função e layout, rótulos genéricos, marca do usuário no lugar da original. Medidas do pacote (desktop 1440x900, página 2601px de altura; celular 390x844). O que não foi medido leva **(estimado)**.

## Propósito
Grade semanal de aulas de uma academia de bike indoor: o visitante escolhe o dia, filtra por turno e disponibilidade, vê cada sessão com horário, duração, nome, instrutor e a ação possível (reservar, lista de espera, lotada, finalizada). Uma segunda aba lista eventos especiais.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | aviso de cookies | x506 y828 · 428×42 (flutuante, centralizado, rodapé da viewport) | flex: ícone 20, texto, botão "Preferências" 111×30, botão "Aceitar" 78×30 | fixed, sobre o conteúdo (z alto) |
| R1 | cabeçalho | x0 y0 · 1440×80 | gatilho de menu lateral à esquerda (24×24 em x24 y28), logo [logo do usuário] 89×42 em x72, à direita: botões "Comprar" 115×43 (x868), "Reservar" 117×44 (x995), ícone de conta (~56×44, x1154 estimado), "Cadastrar" 130×44 (x1218), ícone de carrinho (~60×44, x1356 estimado) | fixed top 0, h 80, z 10 |
| R2 | abas da página | x72 y108 · 1320×45 | tablist com 2 abas (57 e 130 de largura, gap ~24), linha inferior de 1px em toda a largura, aba ativa sublinhada | — |
| R3 | barra de filtros | y~183 · altura ~28 (estimado), container 1320 | esquerda: grupo de turnos (chip "todos" ativo + 3 turnos, cada um com nome em negrito, separador e faixa de horas), x72–597. Direita: grupo segmentado de 4 opções (todos / disponível / indisponível / agendado, cada com ícone de 14–16px), x901–1368, fundo único arredondado | — |
| R4 | seletor de dias | x44–1396 y252 · 7 cartões ~170×80 (x72, 260, 447, 635, 823, 1010, 1198; passo ~187,5) | seta anterior (24×24 em x44) e seta próxima (x1372). Cada cartão: número grande do dia, separador vertical, mês abreviado + dia da semana em duas linhas | — |
| R5 | grade horária | x72–1368 · y358 a ~2230 (≈1870 de altura) | linhas por hora (05h às 21h). Cada hora: rótulo à esquerda (12px) + régua de 1px até x1368, abaixo os cartões. Coluna = dia, 7 colunas de passo ~187,5 (texto interno em x82, 270, 457, 645, 833, 1020, 1208). Cartões 170×~110, alinhados à coluna do dia. Hora sem sessão: uma linha de texto "[sem sessões com início entre hh e hh]" no lugar dos cartões; faixas vazias consecutivas são fundidas em um só aviso (ex.: 4 horas seguidas). Passo vertical entre horas com sessão ~163; hora vazia ~74 | — |
| R6 | rodapé | x0 y~2250 a 2557 · 1440 | container ~1230. Coluna 1 (x120): logo [logo do usuário] e 4 links de contato com ícone (telefone, e-mail, endereço, rede social), cada 21 de altura, passo 30. Colunas 2 a 4 (x612 estimado, x862, x1112; passo 250): bloco "razão social" (nome + 1 linha de documento), "páginas principais" (4 links, passo 30), "privacidade e termos" (5 links, passo 30). Títulos de coluna em caixa alta | — |
| R7 | crédito | x0 y2557 · 1440×44 | linha única com copyright e selo da plataforma à direita (~100×15) | — |
| (fora da tela) | menu lateral | x-384, largura 368, abre da esquerda | cabeçalho com fechar + logo, links Login/Cadastrar-se, 2 botões "Comprar"/"Reservar" 179×50, seções "acesso rápido" (início, agenda, planos, eventos especiais, "quero fazer parte"), "segurança e privacidade" (5 links), "sobre" | fixed, altura 900, z 1050 |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do app | R1 | custom (flex) + Button | botão primário (preenchido), secundário (fundo translúcido), ícone | sim → componentes.md |
| Menu lateral | fora da tela | Sheet (side left, 368) | fechado (observado); aberto não capturado | sim |
| Botão primário / secundário / ícone | R1, R5, R0 | Button | primário cheio, secundário suave, desabilitado ("finalizado") | sim |
| Abas da página | R2 | Tabs (variante sublinhada) | selecionada (texto forte + sublinhado), não selecionada (texto atenuado) | sim |
| Chips de turno | R3 | ToggleGroup (single) | "todos" ativo (cheio), turnos inativos (só texto) | não |
| Grupo segmentado de disponibilidade | R3 | ToggleGroup (single) com ícones | "todos" ativo (cheio); demais inativos | não |
| Seletor de dias | R4 | custom (carrossel horizontal) + Button ghost nas setas | selecionado (destaque de cor, só visto no celular), normal | não |
| Régua de hora | R5 | Separator + label | linha de 1px, rótulo 12px | não |
| Aviso de faixa vazia | R5 | custom (texto) | texto 14px | não |
| Cartão de sessão | R5 | Card (borda 2px, raio ~12 estimado) | ver "Estados do cartão" | não |
| Avatar do instrutor | R5 | Avatar 22×22 | imagem redonda | sim |
| Ação do cartão | R5 | Button / Badge | "reservar", "lista de espera", "lotada", "finalizado" (desabilitado) | não |
| Aviso de cookies | R0 | custom (flutuante) + Button | 2 ações | sim |
| Estado vazio | aba eventos | custom (Card tracejado) | ícone, título, 2 linhas de apoio | sim |
| Rodapé | R6/R7 | custom | links, colunas | sim |

### Estados do cartão de sessão
- **Reservável**: fundo escuro, borda cheia na cor de destaque, título em negrito branco, ícone de "calendário" no canto superior direito.
- **Lista de espera / indisponível**: mesma estrutura, ícone de "calendário com relógio" no canto; a ação é "lista de espera".
- **Sala fechada / lotada / finalizado**: cartão inteiro atenuado (texto e avatar com opacidade ~50%, estimado); o título traz o motivo da sala fechada e é cortado no limite de ~150px; ação "lotada" ou "finalizado" (desabilitada).
- **Variante de borda diferente** (cor secundária; usar token próprio da marca do usuário): visto em 1 cartão, regra não identificada.
- Conteúdo do cartão (de cima para baixo): linha 1 hora grande + separador + duração + ícone de estado à direita; linha 2 título da sessão em negrito; linha 3 subtítulo/atividade; linha 4 avatar 22 + nome do instrutor; ação 150 de largura. No desktop a caixa do ação mede altura 4 (artefato de captura) e a ação não aparece como botão visível nas imagens; no celular é botão 100–125×32 (medido).
- Tipografia dominante: 14px/21px pesos 700 e 400; títulos 16px/24px; rótulos de hora e metadados 12px/15px.

## Conteúdo
- Abas: "[aba principal]" e "[aba de eventos especiais]".
- Turnos: "[todos]" e 3 turnos "[nome do turno] | [faixa de horas]" (manhã 05h–12h, tarde 13h–17h, noite 18h–22h: regra funcional, pode ser configurável).
- Disponibilidade: "[todos]", "[disponível]", "[indisponível]", "[agendado]".
- Cada dia: "[dd] [mês abrev] [dia da semana]".
- Faixa vazia: "[sem sessões com início entre HH:MM e HH:MM]".
- Cartão: "[hh:mm] | [duração]'", "[título]", "[atividade]", "[instrutor]", "[ação]".
- Rodapé: razão social, links de contato, 2 colunas de links institucionais, copyright.

## Estados e interações
- **Aba "eventos especiais"** (clique): a URL muda para a mesma rota com parâmetros de aba, grupo, dia, visão e data de início; o conteúdo passa a um container estreito (largura ~800, x320–1120) com abas deslocadas e um cartão de estado vazio (x336–1104, y190–468, ~768×278, fundo azul-escuro, borda tracejada, raio ~24 estimado): ícone em quadrado 56×56 centralizado (x692, y254), título em negrito ~20px, 2 linhas de texto atenuado ~15px. O rodapé continua. Arquivo: `captura/agenda/1440x900/interacoes/01-eventos-especiais.png`.
- Filtros de turno e de disponibilidade: só o estado inicial ("todos") foi capturado; filtragem inferida (estimado).
- Seleção de dia: no celular o primeiro dia vem selecionado (fundo cheio de destaque). No desktop a grade mostra os 7 dias juntos e cada coluna é um dia.
- Setas do seletor: avançam/retrocedem a semana (estimado, não clicado).
- Aviso de cookies: 2 botões, não clicados.
- Clique em cartão: fluxo de reserva não observado.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Sessão | token (uuid), instrutor (id), atividade (id), sala (id), nome, duração (min), tipo (enum: presencial), início, fim, semana, lotação máxima, fechada em (data), vagas bloqueadas (lista), lista de espera habilitada (bool), exibir instrutor (bool), código de cor, tags | GET `/api/v1/events/schedule/?<intervalo-de-datas e filtros>` (paginado: count, next, previous, results) |
| Configuração de agenda | título, ativa, ordenação, versão, agrupar por, tipos exibidos (regulares, especiais, presenciais, vídeo), dia inicial no desktop, campos do cartão (desktop e celular, 3 itens cada) | GET `/api/v1/events/schedule-configs/` |
| Instrutor | id, nome, apelido, imagem pequena (url), atividades | GET `/api/v1/events/instructors/` |
| Atividade | id, nome, cor, é ciclismo (bool), regras de idade/gênero | GET `/api/v1/events/activities/` |
| Sala | id, unidade (endereço, cidade, estado, cep, fuso), nome | GET `/api/v1/events/rooms/` |
| Serviço | id, nome, tem instrutor (bool) | GET `/api/v1/events/services/` |
| Configurações gerais | regras de cancelamento, dias na agenda, semanas exibidas, reserva máxima por usuário, formas de pagamento | GET `/api/v1/core/settings/` |
| Banners | lista paginada (vazia aqui) | GET `/api/v1/cms/banners/` |
| Textos i18n | rótulos da interface em pt-BR | GET `/web/<versao>/i18n/pt.json` e `/web/latest/classes/<arquivo>.json` |
- Primeira chamada de sessões retorna 25 itens na semana; uma segunda chamada vazia aparece (provavelmente eventos especiais).
- Estado do cartão deriva de: fechada em, lotação vs. reservas, lista de espera habilitada, início já passado, reserva do próprio usuário (estimado; regra do servidor não visível).

## Celular (390)
- Cabeçalho: menu lateral + logo (x48, 89×42); Comprar/Reservar/conta/carrinho somem do topo (ficam no menu lateral).
- Abas: x12, largura 366 (margem 12).
- Filtros: linha rolável horizontal com chip "todos", "disponível", "indisponível" (cortado) e um botão circular (~40×40, x340 y181 estimado) que abre painel de filtros; o grupo de turnos some da linha. Painel aberto não capturado.
- Seletor de dias: linha própria com título central "[mês] - semana [n]" (atenuado + trecho em destaque) e setas nas pontas (x12 e x354); abaixo, 7 botões ~42×42 com dia da semana abreviado acima e número dentro; selecionado em cor cheia.
- Grade: a régua horária some. Mostra só as sessões do dia selecionado, empilhadas, 1 cartão por linha, largura 366 (margem 12), altura ~104 e gap ~14. Cartão: "dd/mm | duração" à esquerda e hora grande à direita com ícone de estado; título; subtítulo; avatar + instrutor; ação à direita embaixo (largura 100–125, altura 32). Cartões passados ou lotados atenuados, com borda de topo mais grossa.
- Aviso de cookies: cartão arredondado 360×82 (x15 y747), texto centralizado, botões lado a lado.
- Rodapé: coluna única, links empilhados em x24, passo 30; logo no topo.
- Sem overflow horizontal.

## Navegação
- Logo → `/index.html`.
- Comprar, Reservar, Cadastrar, conta, carrinho: destinos fora do escopo capturado (checkout/login/planos); apontar para rotas do app (estimado).
- Aba "eventos especiais" → mesma rota com parâmetro de aba (`?ag-tab=2`).
- Rodapé e menu lateral: `/index.html`, `/planos.html`, `/agenda.html`, eventos especiais, 5 páginas de política.
- Contatos do rodapé: links externos (mensageiro, e-mail, mapa, rede social); dados pessoais omitidos no pacote.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Cabeçalho fixo de 80px; aba selecionada sublinhada; barra de filtros com 2 grupos; seletor de 7 dias com setas.
- Grade com 7 colunas alinhadas aos dias, régua horária, cartões 170×~110, avisos de faixa vazia fundidos.
- Os 4 estados de ação do cartão (reservar, lista de espera, lotada, finalizado) e a variante atenuada.
- Celular: lista do dia selecionado, sem régua, filtros por botão.
- Aba de eventos especiais com estado vazio.
- Nada do original: sem logo, nome, cores, fontes ou fotos de instrutores; usar tokens e avatar placeholder da marca do usuário.

## Pendências
- Cores, fonte e raios exatos (modo referencia: usar tokens da marca do usuário).
- Painel de filtros do celular e menu lateral abertos: não capturados.
- Aba de eventos especiais com dados: só o estado vazio foi visto.
- Fluxo ao clicar em um cartão ou ação (reserva, login, lista de espera, detalhes).
- Navegação de semana pelas setas; limite de semanas (valor da config não lido).
- Regra da borda de cor diferente em um cartão.
- Sticky ao rolar: cabeçalho fixo observado; réguas de hora não.
- Estados de carregamento e erro da grade.
- Trecho cortado do pacote (final do bloco celular), deduzido do desktop.
- Hover de cartões e botões.

## Nota do orquestrador: aba de eventos especiais

A aba 2 (eventos especiais, URL `/agenda?ag-tab=2`) está especificada em `rotas/agenda__q-a8615f3a.md`. Implemente as duas abas **nesta mesma tela**: o parâmetro `ag-tab` da URL escolhe a aba (1 = grade de aulas, 2 = eventos especiais), e trocar de aba atualiza a URL.

