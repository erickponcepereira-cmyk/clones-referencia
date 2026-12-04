# Rota: `/?tab-active=session` — agendar

> Spec para reconstrução (modo referencia). Medidas vêm do pacote (`[box=x,y,w,h]`, desktop 1440x900, altura total 1077). O que não foi medido leva **(estimado)**. Sem textos, marca, imagens, ícones próprios, cores ou fontes do original: use rótulos genéricos, a marca do usuário e tokens do tema (`--primary`, `--muted` etc.).

## Propósito
Tela de agenda de sessões/aulas de um painel administrativo: o operador filtra por período e vê, em uma tabela, cada sessão com status, horário, instrutor, nome da atividade/sala/ocupação, quando fica visível e ações. Vive como uma aba dentro do shell do painel (barra de abas, aba "Dashboard" ao lado).

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | sidebar de módulos (ícones) | x0 y0 · 80×900 | coluna; logo da marca 36×34 em (8,8) com chevron de expandir; itens 79×56 a partir de y58 (2 itens), separador 47×1 em y186 (x16), depois 9 itens 79×56 a partir de y203; item ativo com destaque em pílula | fixed top 0, h 900, z 1000 |
| R1 | cabeçalho | x80 y0 · 1360×70 | flex, alinhado ao centro. Esquerda: combobox "[selecionar usuário]" 176×24 (x126) + grupo de 3 botões-ícone 36×36 (x348, total 120×42: cadastrar, editar, créditos). Direita: botão-ícone desabilitado "histórico" 36×36 (x1110) + botão de menu do usuário 256×50 (x1164, y10): avatar circular com inicial, nome e linha secundária, chevron | fixed top 0, h 70, z 2000 |
| R2 | barra de abas | x96 y86 · 1267×55 | tablist; aba inativa "[aba]" 179×48 (x96,y93) com ícone, rótulo caixa-alta e botão fechar 19×19; aba ativa 274×55 (x277,y86) sem fundo separado do painel, rótulo na cor primária, botão fechar 19×19. À direita (x~1375,y~107) contador "N/12" em selo pequeno (limite de abas abertas) | — |
| R3 | cartão-título da página | x112 y157 · 1296×130 (estimado, pela captura) | cartão com fundo `--primary` suave/gradiente (estimado). Linha 1: ícone de calendário em quadrado 40×40 (x136,y175) + h1 26px alto (x192,y181, 297 larg.) + botão "exportar PDF" 34×34 à direita (x1350,y178). Linha 2 (alinhada à direita, y233): botão "criar sessão" 34×34 (x714), botão "atualizar" 34×34 (x755), botão-pílula "[reservas do dia]" (x~798, ~142×36 estimado) e segmented control de 5 visões (x949, ~435×36 estimado): Lista (ativa) / Semanal / Sala / Atividade / Profissional | — |
| R4 | barra de filtros | x112 y307 · 1296×74 (estimado) | cartão branco, flex, centro vertical, gap ~12. Dois botões-ícone sem borda (recarregar, resetar filtros) em x~150 e x~203; input "data de" 116×40 interno ao campo de 200×40 (x240,y324) com ícone calendário e botão limpar 24×24 (x404,y332); input "data até" 200×40 (x452) (estimado) com placeholder `DD/MM/AAAA`; combobox/multiselect "[filtros]" 429×24 interno a campo de ~482×40 (x676) com chevron; botão-pílula de destaque "[marcos próximos]" 204×40 (x1183,y324) com ícone de troféu e selo de contagem | — |
| R5 | tabela de sessões (treegrid) | x113 y418 · 1294×578, rolagem vertical interna ao grid (corpo tem 4032px de conteúdo; viewport do grid ~578) | cabeçalho 48px (x113,y418) + linhas de 42px (primeira em y467). 5 colunas: Status 150, Início 264, Nome 264, Visível após 264, Ações 350 (somam 1292). Cada cabeçalho tem rótulo à esquerda e botão de menu "⋮" à direita (abre ordenação/filtro de coluna, estimado) e divisor vertical entre colunas | — |
| R6 | cartão-painel da página | x96 y141 · 1328×880 | contêiner arredondado que envolve R3, R4 e R5, fundo claro, margem de 16 até a barra de abas/sidebar | — |
| R7 | barra inferior | x80 y860 · 1360×40 | flex, space-between. Esquerda: ícone de busca + "[buscar abas e módulos — atalho ⌘K/Ctrl+K]" (clicável, abre paleta de comandos). Direita: "[conectado em] **[unidade — modalidade]**" + botão pequeno "ALTERAR" 70×22 (x1350,y869) em pílula | fixed top 860, h 40, z 2000 |
| R8 | toast | x~624 y826 · ~192×64 | notificação verde centralizada na base com texto "[PDV selecionado]" e botão fechar; sobrepõe R7 | fixed, z 9500 |

### Células da linha (R5)
- **Status (150×41):** marcador circular pequeno (ponto) + 2 linhas de texto: linha 1 [estado da sessão], linha 2 [descrição truncada com `…`/clip em ~110px].
- **Início (264×41):** linha 1 `[dia-da-semana abrev.]. DD/MM - HH:MM`; linha 2 avatar circular 15×15 (x279, imagem cover) + [nome do instrutor].
- **Nome (264×41):** linha 1 [nome da atividade]; linha 2 `[sala/unidade]` + separador "•" + ocupação `N/M` à direita.
- **Visível após (264×41):** "-" (ou data/hora) + ícone de lápis 15×20 (x817) que edita o valor.
- **Ações (350×41):** botão compacto 77×26 (x1071) com [rótulo de estado/ação], depois 4 ícones 18×18 em x1156, 1182, 1208, 1234 (ver, histórico/relógio, editar, duplicar), e botão 18×18 (x1260, que aparece como círculo-cancelar nas linhas ativas).
- Linha desabilitada/inativa (ex.: 7ª): texto, avatar, botão e ícones em opacidade reduzida (~0,4, estimado); ícone "ver" vira "ocultar" (olho riscado); ocupação aparece como `0/N`.
- Variação de conteúdo: nome da atividade pode ter sufixo longo e ser truncado com reticências.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| AppShell (sidebar + header + abas + footer) | R0,R1,R2,R7 | Sidebar + custom | desktop fixo; celular em drawer | sim → componentes.md |
| SidebarItem (ícone 79×56) | R0 | custom (Button ghost) | normal, ativo (pílula/realce), com cadeado (visto no celular), separador | sim |
| UserSelect (combobox "[selecionar usuário]") | R1 | Combobox (Popover + Command) | vazio com placeholder; aberto (não visto) | sim |
| IconButtonGroup | R1 | ToggleGroup / Button icon | normal, desabilitado | sim |
| UserMenuButton | R1 | DropdownMenu + Avatar | fechado; aberto (não visto) | sim |
| TabsBar com contador "N/12" e fechar | R2 | Tabs + custom | ativa, inativa, com fechar | sim |
| PageHeaderCard (ícone, h1, ações) | R3 | Card | — | sim |
| ViewSwitcher (5 opções) | R3 | ToggleGroup type=single / Tabs | item ativo preenchido, demais transparentes | provável |
| Botão-ícone 34×34 (criar, atualizar, PDF) | R3 | Button size=icon (+ Tooltip) | normal | sim |
| Botão-pílula secundário "[reservas do dia]" | R3 | Button variant=outline | normal | sim |
| DateInput com máscara e botão limpar | R4 | Input + Popover + Calendar | vazio (placeholder), preenchido com botão limpar | sim |
| MultiSelect "[filtros]" | R4 | Combobox/Command | vazio; aberto (não visto) | sim |
| Botão de destaque com contador | R4 | Button + Badge | normal | não |
| DataGrid (treegrid) com cabeçalho "⋮" | R5 | Table + DropdownMenu (considerar TanStack Table) | linha normal, linha desabilitada, rolagem interna | sim |
| StatusDot + 2 linhas | R5 | custom | ponto neutro; sem outras cores vistas | não |
| AvatarMini 15×15 | R5 | Avatar | com imagem; fallback (estimado) | sim |
| InlineEditValue ("-" + lápis) | R5 | custom (Button ghost icon) | normal, desabilitado | não |
| RowActions (botão + 4 ícones) | R5 | Button + Tooltip | normal, desabilitado | não |
| Barra de busca global (⌘K) | R7 | Command (CommandDialog) | fechada | sim |
| ConnectedUnit + botão "ALTERAR" | R7 | Button size=sm | normal | sim |
| Toast verde | R8 | Sonner/Toast | sucesso, com fechar | sim |
| AvisoDesktopDialog | celular | Dialog | aberto, ver estados | sim |

## Conteúdo
Rótulos descritos por função (sem copiar):
- h1: nome da tela, ~22 caracteres.
- Botões do segmented control: 5 palavras curtas (5 a 12 caracteres): visão em lista, semanal, por sala, por atividade, por profissional.
- Placeholders de data `DD/MM/AAAA`; rótulo flutuante pequeno ("[data inicial]") quando preenchido.
- Selo de contagem no botão de destaque: 1 dígito.
- Rodapé: dica de atalho ⌘K/Ctrl+K e unidade atual com modalidade.
- Textos das linhas: usar dados fictícios de mesma forma (`dia. DD/MM - HH:MM`, `N/M`).

## Estados e interações
- **Padrão (desktop):** aba "agendamento" ativa, visão "Lista", filtro "data de" preenchido com a data atual, "data até" vazio, filtros vazios; arquivo `captura/agendar/1440x900/telas/01.png`.
- **Rolagem do grid:** fim da lista com cartão-painel terminando em y~1021 e fundo da página visível abaixo; `telas/02.png`. A página rola até 1077px; o grid também tem rolagem interna (corpo 4032px).
- **Toast de sucesso** ("[PDV selecionado]") aparece na base central, z 9500, com botão fechar (visto em desktop 01 e celular 01). Gatilho provável: seleção/troca de ponto de venda ao carregar (estimado).
- **Linha desabilitada:** observada em `telas/01.png` (7ª linha), opacidade reduzida.
- **Aviso de uso em computador (celular):** diálogo modal plenamente sobreposto (ver Celular); `390x844/telas/01.png`.
- Aba: clicar em "×" fecha a aba; contador "N/12" mostra quantidade de abas abertas / limite (2/12 no desktop, 9/12 no celular).
- Cliques nos botões de R3 (criar, atualizar, PDF), nos ícones de ação e no "⋮" das colunas não foram capturados: ver Pendências.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Serviço | id, name, has_instructor, has_level, allows_deferred_payment, brand_list[] | GET {api}/api/v1/events/services/ |
| Requisito de serviço | lista (vazia na captura) | GET {api}/api/v1/events/service-requirements/ |
| Atividade | id, name, slug, tagline, description, color_code, css_classes, use_as_filter, tags[], allowed_for_age_from/to, allowed_for_gender, minimum_hours_between_books, is_cycling, survey_* | GET {api}/api/v1/events/activities/ |
| Sala | id, unit, unit_detail{id, name, slug, location_detail{…}, address, city, state, timezone, is_default, order, use_as_filter}, name | GET {api}/api/v1/events/rooms/ |
| Instrutor | id, first_name, last_name, nickname, name, small_image(url), gender, activity[], show_in_instructors_page, social_* | GET {api}/api/v1/events/instructors/ |
| Tipo de crédito | id, name, description, priority, units[], tags[] | GET {api}/api/v1/events/credit-types/ |
| Configurações | checkouts{allow_free_orders, require_*_on_purchase, enabled_payment_methods{…}, point_of_sale, …}, events{days_in_schedule, show_weeks_in_schedule, cancel_tolerance, new_event_days, user_can_cancel_own_book, autobook_*, max_user_books, …} | GET {api}/api/v1/core/settings/ |
| Contrato | lista paginada (vazia) | GET {pay}/api/v3/…/contract/ |
| Fatura (resumo) | tenant, late_invoices, current_invoice, max_days_overdue, total_amount_overdue, total_amount_current, urls | GET {pay}/api/v3/…/invoice/faturas/ |
| Textos do dashboard (i18n) | JSON por idioma (pt-BR, pt-PT, es, en) | GET {static}/dashboard/dash-v3-{locale}.json |
| Usuário atual | id, email, first_name, last_name, mobile_phone, is_staff, last_login, … | GET {api}/api/v1/users/users/current/ |
| Permissões | lista de ~47 strings | GET {api}/api/v1/users/users/:id/permissions/ |
| Sessão (linha da grade) | status, descrição, início (data/hora), instrutor{nome, avatar}, atividade, sala/unidade, reservas/capacidade, visível_após, ativo | **não capturado**: provavelmente GET …/events/events/?date_from=&date_to= (estimado) |

Envelope de listas: `{count, next, previous, results[]}`. Os endpoints acima carregam referências (serviços, atividades, salas, instrutores) para montar a linha e os filtros.

## Celular (390)
- Sidebar vira drawer de 200×844 (itens 199×56 com rótulo ao lado do ícone; separador 167×1 em y136; item com cadeado). Abre por botão "abrir menu" 32×34 em (6,18).
- Cabeçalho 390×70: botão de menu, toolbar com 3 ações (x44, 152×40), indicador de 6×6 (x330), botão de usuário reduzido a avatar 44×44 (x340).
- Abas rolam horizontalmente (tablist 297×55, abas fora da tela com x negativo); aba ativa à direita, 9 abas abertas.
- Rodapé 390×40 em y804 com apenas "[unidade — modalidade]" e botão de ação 19×19 (sem busca).
- Painel da aba 358×1017 (x16); a tabela continua com colunas condensadas (aparecem Início/Nome/Ações cortadas na captura 01) e overflow horizontal interno ao grid (estimado, a captura não mede).
- **Diálogo de aviso** ao abrir (390×844 overlay, modal): cabeçalho com ícone de notebook e título de 2 linhas, botão fechar 24×24 (x318,y185); 3 parágrafos (x48; 294 larg.; alturas 96, 168, 48); botão primário "[entendi, continuar]" 182×40 (x164,y633) alinhado à direita num rodapé separado por linha; fundo escurecido. Toast verde de "PDV selecionado" na base (x~100, y~780).

## Navegação
- Sidebar: cada item troca/abre uma aba de módulo (rotas fora do escopo desta tela). Itens desta captura: ao menos "agenda" (ativo) e "[loja/venda]" no primeiro grupo; 9 itens no segundo grupo, um com cadeado (módulo bloqueado).
- Aba "Dashboard" → rota do dashboard (`/?tab-active=dashboard`, estimado).
- Segmented control Lista/Semanal/Sala/Atividade/Profissional → outras visões da mesma aba (não capturadas).
- Botão "criar sessão" abre modal/painel de criação (não capturado).
- Combobox de usuário + 3 botões → cadastrar, editar, créditos (modais, não capturados).
- "ALTERAR" no rodapé → seletor de unidade/PDV.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Obrigatório: sidebar fixa 80px, cabeçalho 70px, rodapé 40px fixos; cartão-título com 5 visões; barra de filtros com 2 datas, filtros e botão de destaque; grid de 5 colunas com cabeçalho de 48px e linhas de 42px; linha desabilitada; toast; no celular, drawer + diálogo de aviso.

## Pendências
- Endpoint real da lista de sessões (a captura só mostra referências); status possíveis, enum de estados do botão de ação, regras de cor do ponto de status.
- Menus "⋮" das colunas, dropdown de "[filtros]", calendários, modal de criar sessão, menu do usuário, tooltips e hover dos ícones de ação.
- Visões Semanal, Sala, Atividade, Profissional.
- Estados vazio, carregando e erro do grid; paginação ou rolagem infinita (corpo de 4032px sugere carga completa ou virtualização).
- Tipografia exata (valores medidos: 12/20, 13/20, 10/17,15 peso 500, 14/24 peso 500, 24/24 para o título) e paleta: usar tokens próprios; cores originais não são copiadas.
- Comportamento da tabela no celular (colunas, overflow) e da paleta ⌘K.
- Larguras do cartão-título e do segmented control foram estimadas pela captura de pixels; não há boxes no pacote (trecho cortado).
- 10 requisições bloqueadas na captura: não há dados de quais.
