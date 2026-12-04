# Rota: `/?tab-active=registers-autobooks` — registers-autobooks

> Spec para reconstrução (modo referencia). Medidas vêm das caixas `[box=x,y,w,h]` do pacote, desktop 1440x900. O que não foi medido leva **(estimado)**. Textos são rótulos genéricos; marca, logo, ícones, cores e fontes do original não são copiados.

## Propósito
Tela "[lista de turmas]" dentro de um painel administrativo com abas de módulos: mostra turmas de atividades e as pessoas com reserva automática em cada uma, com filtros e arrastar-e-soltar de pessoas entre turmas. Usada por operadores/gestores de uma unidade.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral (rail de ícones) | x0 y0 · 80×900 | logo 36×34 em (8,8) com botão de expandir; itens de 56 de altura (y 58, 114), separador 47×1 em y186, mais ~9 itens a partir de y203 (passo 56); itens só com ícone | fixed left, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex; esquerda: select "[usuário]" 176×24 em x126 + grupo de 3 botões de ícone (36×36, x351/389/427, caixa 120×42); direita: botão de histórico desabilitado (36×36, x1113) + botão de menu do usuário 256×50 em x1164 (avatar redondo com inicial + nome + linha secundária + chevron) | fixed top, z 2000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | tablist horizontal com rolagem; abas de altura 48 (y93), larguras 145–374 conforme rótulo, texto em caixa alta com ícone à esquerda e botão fechar 19×19 à direita; aba ativa 145×55 (y86), mais alta, fundo igual ao painel; setas anterior/próxima nas pontas; badge contador "9/12" em x~1375 | — |
| R4 | painel da aba | x96 y141 · 1328×384 | cartão branco, cantos inferiores arredondados, padding ~16 | — |
| R4a | cabeçalho em gradiente | x112 y157 · ~1296×199 (estimado pela imagem) | raio grande (~28, estimado), gradiente diagonal; h1 (x152 y189, 544×37), subtítulo (x152 y234, 544×24); linha de filtros em y283 | — |
| R4b | filtros | y283 · altura 40 | filtro amplo em x152 (pacote: 170; imagem: ~224, estimado); 3 selects ~180 de largura (x384, 572, 760) gap 8 (estimado); switch "mostrar inativos" 150×21 em x948 y292; botão recarregar 42×42 em x1326 y282, à direita | — |
| R4c | dica | x112 y380 · 1296×16 | ícone de info + texto pequeno cinza | — |
| R4d | lista de turmas / vazio | x112 y~408 · 1296×~100 (estimado) | texto central "[nenhuma turma encontrada]" | — |
| R5 | rodapé | x80 y860 · 1360×40 | esquerda: ícone de busca + "[buscar abas e módulos]" + atalho Ctrl/⌘+K em link; direita: "[conectado em] **[unidade]**" + botão pílula "[alterar]" 70×22 em x1350 | fixed bottom, z 2000 |
| R6 | toast | x624 y836 · 192×54 | caixa verde, texto "[PDV selecionado]" + botão fechar 42×42 | fixed, z 9500 |

Fundo da área de conteúdo: lilás muito claro (estimado); área abaixo do painel (y525–860) vazia.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Rail de navegação | R1 | custom (Sidebar) | item normal; item com cadeado (celular); separador | sim |
| Select de usuário | R2 | Select / Combobox | placeholder | sim |
| Grupo de botões de ícone | R2 | Button (ghost, size icon) | 3 botões com aria-label | sim |
| Botão de histórico | R2 | Button (ghost icon) | disabled | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado (aberto não capturado) | sim |
| Abas de módulos | R3 | Tabs (custom, fecháveis, com rolagem) | normal, ativa (mais alta), ícone + X, setas de rolagem | sim |
| Badge contador de abas | R3 | Badge | "9/12" desktop, "12/12" celular | sim |
| Cabeçalho de página em gradiente | R4a | custom (Card) | título + subtítulo | sim |
| Input de busca | R4b | Input com ícone | placeholder | sim |
| Select de filtro (atividade, serviço, profissional) | R4b | Select | placeholder truncado com reticências | sim |
| Switch "mostrar inativos" | R4b | Switch | desligado | não |
| Botão recarregar | R4b | Button (icon, translúcido) | default | sim |
| Dica com ícone | R4c | custom (texto muted) | — | não |
| Estado vazio | R4d | custom | texto único | sim |
| Quadro de turmas com arrastar-e-soltar | R4d | custom (dnd-kit) | não observado com dados | não |
| Barra de rodapé | R5 | custom | link de atalho; botão pílula | sim |
| Toast | R6 | Sonner / Toast | sucesso, com fechar | sim |
| Modal de aviso (celular) | overlay | Dialog | cabeçalho colorido com ícone + título + X, corpo 3 parágrafos, botão primário | sim |

## Conteúdo
- h1 e subtítulo de uma linha (~65 caracteres) explicando a função da tela.
- Placeholders: "[filtro amplo]", "[selecione a atividade]", "[selecione o serviço]", "[selecione o profissional]".
- Switch: "[mostrar inativos]". Dica: "[arraste uma pessoa entre turmas para movê-la]" (~45 car.). Vazio: "[nenhuma turma encontrada]".
- Abas (função, em ordem): dashboard, novo cliente, cadastro de prospecto, prospectos, planos de remuneração, reservas pendentes, profissionais, recorrências, turmas (ativa), permissões, fechamento de caixa, todas as assinaturas.
- Tipografia medida: corpo 14/21 peso 400; rótulos 16/24 peso 500; títulos de aba ~13.72 caixa alta; dica 12/16; h1 ~32 peso 700 (estimado); fonte sem serifa geométrica (a escolher com a marca do usuário).

## Estados e interações
- Aba ativa vem do parâmetro de URL `tab-active`; clicar em aba troca o painel; X fecha a aba; setas rolam a tablist; contador mostra abas abertas/limite (9/12 desktop, 12/12 celular). Imagem: captura/registers-autobooks/1440x900/telas/01.png.
- Estado vazio observado (a lista de turmas veio vazia).
- Toast "[PDV selecionado]" visível ao carregar, com botão fechar.
- Switch desligado por padrão; recarregar refaz a consulta (inferido).
- Selects abertos, menu do usuário aberto e hover: não capturados.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Turma (class-group) | lista vazia na captura; esperados: id, nome, atividade, serviço, profissional, ativa, pessoas com reserva automática | GET {api}/api/v1/events/class-groups/ |
| Atividade | id, nome, slug, cor, regras de idade/gênero | GET {api}/api/v1/events/activities/ |
| Serviço | id, nome, tem_profissional, tem_nível, permite_pagamento_diferido | GET {api}/api/v1/events/services/ |
| Profissional | id, nome, apelido, imagem pequena, atividades[] | GET {api}/api/v1/events/instructors/ |
| Sala/Unidade | id, unidade{nome, endereço, fuso, padrão} | GET {api}/api/v1/events/rooms/ |
| Tipo de crédito | id, nome, prioridade, unidades[] | GET {api}/api/v1/events/credit-types/ |
| Requisitos de serviço | lista vazia | GET {api}/api/v1/events/service-requirements/ |
| Configurações | checkouts{...}, events{autobook_enabled, autobook_policy, max_user_books, ...} | GET {api}/api/v1/core/settings/ |
| Pontos de venda | id, nome, canal{presencial/online}, unidade | GET {api}/api/v1/sales/points-of-sale/ |
| Contratos | lista vazia | GET {pay}/api/v3/.../contract/ |
| Faturas (status) | atrasadas, fatura atual, dias de atraso, valores | GET {pay}/api/v3/.../invoice/faturas/ |
| Textos do dashboard | dicionário i18n por idioma (pt-BR, pt-PT, en, es) | GET {static}/dashboard/dash-v3-{locale}.json |

Listas paginadas `{count,next,previous,results[]}`. Na reconstrução usar dados fictícios locais com essas formas.

## Celular (390)
- Rail vira gaveta de 200 de largura, aberta por hambúrguer (32×34 em x6 y18); itens 56 de altura com ícone + rótulo; cadeado em itens bloqueados.
- Cabeçalho 390×70: hambúrguer, grupo de ações (152×40 em x44), indicador pequeno, avatar só com inicial (44×44 em x340); select de usuário e nome do usuário somem.
- Tablist 294 de largura (x16); contador "12/12".
- Painel da aba 358×567 em x16 y141, margem 16.
- Rodapé 390×40: só nome da unidade + botão 19×19; sem busca.
- Toast 192×54 centralizado (x99 y780).
- Ao entrar abre Dialog de tela cheia (overlay 390×844): aviso de que o painel é pensado para computador; cabeçalho colorido com ícone, título (2 linhas) e X 24×24; 3 parágrafos (294 de largura); botão primário "[entendi, continuar]" 182×40 à direita. Imagem: 390x844/telas/01.png. O conteúdo do painel por trás não foi visto.

## Navegação
- Abas e itens do rail levam a outros módulos do shell (`/?tab-active=<slug>`); menu do usuário abre menu (destinos não observados); "[alterar]" no rodapé troca unidade/PDV; Ctrl/⌘+K abre busca de abas/módulos.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff.mjs (wireframe <= 20%).
- Não podem faltar: rail, cabeçalho, tablist com aba ativa e contador, cabeçalho em gradiente com busca + 3 selects + switch + recarregar, dica, estado vazio, rodapé fixo, toast, modal de aviso no celular.

## Pendências
- Selects abertos, menu do usuário, tooltips e hover não capturados.
- Aparência de turmas com pessoas (cartões, arrastar-e-soltar) não vista; lista veio vazia.
- Larguras exatas dos selects (comboboxes medem 1×1 no pacote; usadas medidas da imagem, estimado).
- Rolagem das abas e regra do limite de 12 abas.
- Rótulos e ícones de cada item do rail (mascarados no celular).
- Estados de carregamento e erro; persistência da dispensa do modal no celular.
- Cores, fonte e tokens: definir com a marca do usuário (modo referencia).
