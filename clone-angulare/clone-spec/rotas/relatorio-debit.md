# Rota: `/?tab-active=reports-hub-sessions-debit&subtab=<subaba-de-cards>` — relatorio-debit

> Spec para reconstrução (modo referencia). Medidas vêm do pacote (desktop 1440x900, celular 390x844). O que não foi medido leva **(estimado)**. Textos são rótulos genéricos; marca, cores e fontes do original não são copiados (usar tokens da marca do usuário).

## Propósito
Relatório de reservas com pagamento pendente dentro de um painel administrativo com abas. Mostra um resumo em cartões-filtro (contagens por situação de débito) e uma tabela de dados com agrupamento, filtro e exportação. Usado por operadores da unidade.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | coluna; logo 36×34 em (8,8); itens ícone 79×56 empilhados a partir de y58; separador 47×1 em y186; ~11 itens | fixed, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex: seletor de usuário (176×24 em x126) + grupo de 3 botões-ícone 36×36 (x348, grupo 120×42); à direita botão de histórico (36×36, desabilitado, x1113) e menu do usuário (256×50 em x1164: avatar + nome + chevron) | fixed top 0, z 2000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | tablist horizontal com rolagem; abas 144–376 de largura, altura 48 (ativa 55, y86); botão fechar 19×19 por aba; setas de rolagem nas pontas; contador "n/12" em x~1375 | — |
| R4 | painel de conteúdo | x96 y141 · 1328×1423 (cartão branco, cantos arredondados ~16 estimado, fundo da página mais claro/neutro) | padding 16; conteúdo interno x112 · 1296 de largura | — |
| R5 | hero do relatório | x112 y157 · 1296×~176 (estimado pelo screenshot) | bloco de cor de destaque com gradiente, cantos ~20 (estimado); título H1 (478×31, x144 y187) e subtítulo (478×23, y224) à esquerda; botão contorno "[filtros aplicados]" 180×36 no canto inferior direito (x1196 y271) | — |
| R6 | acordeão "como ler" (fechado) | x128 y385 · 1264×65 | linha: ícone livro + sobretítulo caixa-alta pequeno + título; chevron à direita; fundo tingido, borda fina | — |
| R7 | grade de cartões-filtro | x128 y463 · 1264 de largura | grid de 4 colunas, cada cartão 304×155, gap 16 (colunas em x128/448/768/1088); 5º cartão quebra para a 2ª linha (y634) | — |
| R8 | título da tabela + barra de ferramentas | x128 y~815 | título de seção (H2 ~18px) em y~826; abaixo, campo "filtro amplo" 170×40 (x140 y849) à esquerda e botão de menu "Exportar" 178×36 (x1214 y851) à direita | — |
| R9 | grade de dados (treegrid) | x129 y946 · 1262×404 | faixa de "grupos de linhas" (288×18, placeholder de arrastar) em y913; cabeçalho 48 de altura; linhas 42; largura total das colunas 6149 (rolagem horizontal interna); rodapé com contador "Linhas : n" (x1285 y1351, 74×45) | cabeçalho de coluna fixo na grade |
| R10 | nota de período | x128 y1413 · 1264×21 | texto pequeno cinza: "* dados referentes ao período entre [data início] e [data fim]" | — |
| R11 | acordeão "como ler" (rodapé, fechado) | x129 y1459 · 1262×62 | igual R6 mas fundo branco e borda de destaque; chevron para baixo | — |
| R12 | barra inferior | x80 y860 · 1360×40 | esquerda: ícone busca + texto "buscar abas e módulos — atalho Ctrl/⌘K" (link no atalho); direita: "conectado em [unidade - canal]" + botão pílula "[alterar]" 70×22 (x1350 y869) | fixed bottom, z 2000 |
| R13 | toast | x624 y836 · 192×54 | cartão verde sólido com texto "[PDV selecionado]" e botão fechar 42×42; centralizado horizontalmente sobre a barra inferior | fixed, z 9500 |

Cartões de R7 (ordem e papel, todos clicáveis como botões com `aria-pressed`): (1) contagem de débitos em aberto [selecionado], (2) contagem de pessoas devedoras (sufixo "pessoas" ao lado do número), (3) aguardando sessão, (4) presenças com débito, (5) faltas e cancelamentos tardios. Cada um: ícone em quadrado 40×40 com fundo tingido por categoria (cor distinta por cartão: destaque, azul, âmbar, verde, vermelho), número grande em negrito (~22px), rótulo (~12px) e descrição auxiliar (~11px, cinza claro).

Colunas da grade (cabeçalho com ícone de filtro e menu de 3 pontos em cada uma; ~180–233 px cada): unidade (180), email (233), status (180), em débito (180), parceiro (180), primeiro plano usado, segundo plano usado, atividade (+ outras fora da viewport; total ≈ 8 colunas).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Barra lateral de ícones | R1 | custom (nav) + Tooltip | item normal, item ativo (fundo realçado), separador | sim |
| Cabeçalho da aplicação | R2 | custom | desabilitado (histórico) | sim |
| Seletor de usuário | R2 | Combobox (Popover+Command) | placeholder | sim |
| Botão-ícone | R2/R13 | Button (variant ghost, size icon) | default, disabled | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Abas fecháveis | R3 | Tabs (com botão de fechar e setas de rolagem) | normal, ativa (mais alta, texto destacado), cortada pela rolagem | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Hero de relatório | R5 | custom (Card) | título + subtítulo + ação | sim |
| Botão contorno em caixa-alta | R5 | Button (variant outline) | default | sim |
| Acordeão informativo | R6, R11 | Collapsible / Accordion | fechado (as duas variações de fundo) | sim |
| Cartão-filtro de métrica | R7 | Card como botão + toggle | selecionado (fundo/borda tingidos), normal | sim |
| Campo de filtro amplo | R8 | Input | vazio, label flutuante | sim |
| Menu "Exportar" | R8 | DropdownMenu (Button outline) | fechado | sim |
| Grade de dados com agrupamento | R9 | Table + TanStack Table (agrupamento, filtro por coluna, menu de coluna, rolagem horizontal) | com 1 linha, cabeçalho com filtro e menu | sim |
| Faixa de grupos de linhas | R9 | custom (drop zone) | vazia (placeholder) | provável |
| Toast de confirmação | R13 | Sonner/Toast | sucesso, com fechar | sim |
| Barra de busca global | R12 | Command (CommandDialog) | fechada | sim |
| Diálogo de aviso de dispositivo (só celular) | overlay | Dialog | aberto ao carregar | sim |

## Conteúdo
- Título (~32 caracteres) e subtítulo (~28) do relatório; rótulo do botão de filtros aplicados (~16, caixa-alta via CSS).
- Acordeão: sobretítulo + título curtos (~22); conteúdo explicativo não foi expandido.
- Cartões: número, rótulo (~20–35 car.), descrição (~30–45 car.).
- Tabela: valores de status e booleano ("sim/não") em texto; data do período no formato dd/mm/aaaa.
- Tipografia medida mais comum: 11.2/20 e 12/20 (letter-spacing ~0.37–0.4px), 14/21 pesos 400 e 500, 22/22 (números), 18/18. Família sans geométrica à escolha do usuário.

## Estados e interações
- Carga inicial desktop: cartão 1 selecionado, acordeões fechados, tabela com 1 linha, toast verde visível — `captura/relatorio-debit/1440x900/telas/01.png`.
- Rolagem para baixo mostra tabela, rodapé "Linhas: 1", nota de período e acordeão final — `.../telas/02.png`.
- Cartão clicado → filtra a tabela pela situação (inferido de `aria-pressed`; resultado não capturado).
- Abas: clicar troca de painel; botão X fecha; setas rolam a faixa.
- Acordeões: clicar expande/colapsa (estado expandido não capturado).
- Toast: botão X fecha (auto-dismiss não observado).
- Celular: diálogo modal aberto ao entrar — `.../390x844/telas/01.png`.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Reserva em débito | unidade, email, status (enum: cancelado tardio, falta, presença sem pagamento, aguardando sessão), em débito (boolean), parceiro, plano usado 1, plano usado 2, atividade | endpoint do relatório não capturado (provável GET /api/v1/…/reports/debits?inicio&fim) |
| Contagens dos cartões | débitos em aberto (number), pessoas distintas (number), aguardando (number), presenças com débito (number), faltas/cancelamentos tardios (number) | idem (agregado) |
| Usuário atual | id, email, first_name, last_name, mobile_phone, is_staff | GET /api/v1/users/users/current/ |
| Pontos de venda | id, name, unit, channel_info{is_presential,is_online} | GET /api/v1/sales/points-of-sale/ |
| Configurações | checkouts{...}, events{cancel_tolerance, autobook_*, max_user_books…} | GET /api/v1/core/settings/ |
| Catálogos de apoio | atividades, serviços, salas, instrutores, tipos de crédito (listas paginadas `{count,next,previous,results[]}`) | GET /api/v1/events/{activities,services,rooms,instructors,credit-types}/ |
| Faturas da conta | late_invoices (number), total_amount_overdue (string numérica), current_invoice (boolean) | GET /api/v3/…/invoice/faturas/ |
| Textos i18n | dicionário por página, por locale (pt-BR, pt-PT, es, en) | GET /dashboard/dash-v3-{locale}.json |

## Celular (390)
- Barra lateral vira gaveta de 200×844 aberta por botão hambúrguer (32×34) no cabeçalho; itens 199×56; no estado capturado aparece aberta sobre o conteúdo.
- Cabeçalho 390×70: hambúrguer, grupo de ferramentas 152×40, avatar 44×44 (sem nome).
- Faixa de abas 294 de largura com rolagem horizontal; contador "12/12" (a quantidade de abas abertas é maior).
- Painel de conteúdo 358 de largura (margem 16), altura 2055 (cartões empilham; layout interno exato não visível — estimado: 1 coluna).
- Barra inferior 390×40 só com "[unidade - canal]" e botão-ícone; busca global oculta.
- Toast reposicionado (x99 y780).
- Diálogo modal 342 de largura (x24) com cabeçalho colorido, ícone de computador, título, botão fechar 24×24, três parágrafos e botão primário "[entendi, continuar]" 182×40; avisa que o painel é otimizado para computador; sobreposição escurecida.

## Navegação
- Abas e itens da barra lateral levam a outras rotas do painel (destinos fora do escopo desta tela; as abas vizinhas são cadastro de cliente, prospecto, planos de remuneração e outras).
- Parâmetros de URL: `tab-active` (identifica a aba) e `subtab` (identifica a subaba/relatório).
- Menu do usuário, "[alterar]" (troca de ponto de venda) e busca global (Ctrl/⌘K) abrem overlays.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: hero com ação, 5 cartões-filtro em grade 4+1 com estado selecionado, tabela com cabeçalho de filtro/menu por coluna, faixa de agrupamento, rodapé de contagem, nota de período, dois acordeões, barra inferior fixa, toast, aviso modal no celular.

## Pendências
- Conteúdo expandido dos acordeões e o menu "Exportar" (formatos) não foram capturados.
- Endpoint real e parâmetros do relatório (período, filtros por cartão) não apareceram nas requisições.
- Efeito de clicar em cada cartão, ordenação/filtro/agrupamento de colunas e colunas além do viewport (largura total 6149) não observados.
- Estado vazio, carregando e erro da tabela; paginação (só "Linhas: n").
- Layout mobile do conteúdo do relatório ficou escondido pelo modal e pela gaveta.
- Auto-dismiss do toast e permissões de visibilidade da rota.
- Dados pessoais (nome, email) foram mascarados na captura; usar dados fictícios.
