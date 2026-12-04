# Rota: `/?tab-active=financial-instructor-payments` — financial-instructor-payments

> Spec para reconstrução (modo referência). Medidas vêm das caixas `[box=x,y,w,h]` do pacote. O que não foi medido leva **(estimado)**. Textos, marca, cores, ícones e fontes do original não são copiados; use rótulos genéricos e a marca do usuário.

## Propósito
Tela de listagem dos planos de remuneração de profissionais (instrutores): cada plano define gatilho, valor por sessão, unidades, faixas e profissionais. Usada pelo gestor para consultar planos e abrir relatórios de pagamentos e extrato. A tela vive como uma aba dentro de um shell de dashboard com abas múltiplas. Na captura o papel é somente leitura e a lista está vazia.

## Regiões (de cima para baixo, desktop 1440x900)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | cabeçalho global | x80 y0 · 1360×70 | flex, seletor de usuário (combobox 176×24 em x126,y23) + grupo de 3 botões de ícone 36×36 (x348, largura 120) à esquerda; botão de histórico de abas (36×36, desabilitado, x1110) e botão de menu do usuário (256×50, x1164, avatar circular + nome) à direita | fixed top 0, z 2000 |
| R2 | barra lateral de módulos | x0 y0 · 80×900 | logo 36×34 em x8,y8; itens de ícone 79×56 empilhados (y58, y114, separador 47×1 em y186, depois y203, 259, 315 … passo 56); 9+ itens após o separador | fixed, z 1000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | tablist horizontal; cada aba tem rótulo + botão fechar 19×19; alturas 48 (inativa, y93) e 55 (ativa, y86); larguras 179, 191, 280, 181, 289; contador "n/12" no canto direito (x~1375,y113) | — |
| R4 | painel da aba | x96 y141 · 1328×585 | cartão branco, cantos arredondados (~12, estimado), contém R5 e R6 | — |
| R5 | cabeçalho hero da página | x112 y157 · 1296×217 (estimado pela captura) | bloco com fundo em gradiente, cantos ~24 (estimado); título h1 (640×37 em x152,y189), parágrafo de apoio (640×48, y234); canto inferior direito: rótulo "[relatórios]" + 2 botões translúcidos 159×36 (x1083,y306) e 119×36 (x1249,y306), gap 8 | — |
| R6 | cartão da lista | x112 y398 · 1296×280 (estimado) | borda 1px, cantos ~12; título de seção com ícone (y~426); alerta de somente leitura 1254×46 (x133,y447); linha de 3 filtros; tabela | — |
| R6a | alerta somente leitura | x133 y447 · 1254×46 | flex, ícone de cadeado à esquerda, texto único com trecho final em negrito (permissão necessária) | — |
| R6b | filtros | y505–545 · 3 selects ~408×40 cada, x133 / x551 / x969, gap ~10 | grid de 3 colunas iguais; cada select mostra rótulo flutuante/placeholder e seta | — |
| R6c | tabela | x134 y560 · 1252×48 (cabeçalho) + linha vazia ~50 | 6 colunas: Plano (182), Gatilho (170), Valor sessão (246), Unidades, Faixas, Profissionais (as 3 últimas somam ~654; larguras individuais não medidas, estimado); cabeçalho em caixa-alta, 12px, espaçamento de letras; linha de estado vazio com ícone de aviso + frase | — |
| R7 | rodapé fixo | x80 y860 · 1360×40 | esquerda: ícone de busca + "[buscar abas e módulos — atalho Ctrl+K]"; direita: "Conectado em [unidade]" + botão pílula "Alterar" 70×22 (x1350,y869) | fixed bottom, z 2000 |
| R8 | toast | x624 y836 · 192×54 | alerta verde com texto "[PDV selecionado]" + botão fechar 42×42; centrado sobre o rodapé | fixed, z 9500 |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| AppShell (sidebar + header + footer + área de abas) | R1,R2,R7 | custom (Sidebar do shadcn como base) | desktop fixo; celular com sidebar em drawer | sim → componentes.md |
| SidebarItem (ícone 79×56) | R2 | Button (ghost) / Tooltip | normal; item com cadeado (bloqueado) visto no celular | sim |
| UserSelect (seletor de usuário) | R1 | Combobox (Popover + Command) | placeholder; sem valor | sim |
| IconButtonGroup (cadastrar/editar usuário, créditos) | R1 | ToggleGroup / Button (ghost, icon) + Tooltip | normal | sim |
| UserMenuButton | R1 | DropdownMenu + Avatar | fechado | sim |
| HistoryButton | R1 | Button (ghost, icon) | disabled | sim |
| TabStrip (abas fechar-vel + contador) | R3 | Tabs + Button (icon, X) | ativa (mais alta, fundo igual ao painel), inativa; overflow com rolagem horizontal no celular; contador "n/12" | sim |
| PageHero (título + descrição + ações) | R5 | custom (Card) | com 2 ações secundárias translúcidas | sim |
| HeroActionButton | R5 | Button (variant secondary/translúcido) | normal | sim |
| SectionCard + SectionTitle | R6 | Card | padrão | sim |
| ReadOnlyNotice | R6a | Alert | informativo com ícone de cadeado | sim |
| FilterSelect (Unidades, Atividades, Profissionais) | R6b | Select (ou multiselect via Command) | vazio/placeholder; abertura não capturada | sim |
| DataTable | R6c | Table | cabeçalho em caixa-alta; estado vazio | sim |
| EmptyState inline | R6c | custom | ícone de aviso + frase | sim |
| FooterBar (busca + unidade + Alterar) | R7 | custom + Button (pill) | normal | sim |
| CommandSearch (Ctrl/Cmd+K) | R7 | Command (CommandDialog) | só o gatilho visto | sim |
| Toast de confirmação | R8 | Sonner/Toast | variante sucesso, com botão fechar | sim |
| Modal de aviso de dispositivo | celular | Dialog | só celular | provável |

## Conteúdo
- Título h1: nome da seção "planos de remuneração" (~22 caracteres); subtítulo de 1–2 linhas explicando o conteúdo (gatilhos, faixas, profissionais por unidade e atividade), largura máx 640.
- Rótulo "[relatórios]" seguido de dois botões: "[pagamentos]" e "[extrato]" (levam a outras telas/abas, destino não capturado).
- Título da seção do cartão: mesmo nome, em caixa-alta, com ícone.
- Alerta: aviso de que o papel só pode visualizar e que é preciso pedir ao gestor a permissão "[gerenciar planos de remuneração]" (em negrito).
- Filtros: três selects com rótulos "Unidades", "Atividades", "Profissionais".
- Colunas: Plano, Gatilho, Valor sessão, Unidades, Faixas, Profissionais.
- Vazio: frase curta "[nenhum plano cadastrado]".
- Rodapé: dica de busca com atalho de teclado; "Conectado em [unidade] - [modalidade]".
- Toast: "[ponto de venda selecionado]".

## Estados e interações
- Estado capturado: lista vazia, usuário somente leitura (desktop `telas/01.png`). Botões de criar/editar/excluir não aparecem (ocultos por permissão).
- Aba: clicar em aba troca o painel (URL usa parâmetro de query `tab-active=<slug>`); X fecha a aba; limite de 12 abas (contador n/12).
- Toast: aparece sobre o rodapé, fecha no X (auto-dismiss: não observado).
- Celular `390x844/telas/01.png`: modal de aviso aberto sobre o conteúdo com sidebar em drawer atrás; botão "Entendi, continuar" e X fecham.
- Hover/focus/pressed, filtro aberto, tabela com dados, ordenação e paginação: não capturados.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Plano de remuneração (a listar) | id, nome, gatilho, valor_sessao, unidades[], faixas[], profissionais[] | **não capturado** (estimado: GET /api/v1/.../compensation-plans/); a lista veio vazia |
| Profissional | id, nome, atividade(s) | GET orion.[host]/api/v1/events/instructors/ (lista paginada `{count,next,previous,results[]}`) |
| Atividade | id, nome, slug | GET orion.[host]/api/v1/events/activities/ |
| Unidade (via sala) | id, nome, cidade, estado | GET orion.[host]/api/v1/events/rooms/ (campo `unit_detail`) |
| Serviço | id, nome, has_instructor | GET orion.[host]/api/v1/events/services/ |
| Tipo de crédito | id, nome, prioridade, unidades[] | GET orion.[host]/api/v1/events/credit-types/ |
| Usuário atual | id, email, nome, sobrenome, celular, is_staff | GET orion.[host]/api/v1/users/users/current/ |
| Permissões do usuário | lista de strings (47) | GET orion.[host]/api/v1/users/users/:id/permissions/ |
| Configurações | checkouts{...}, events{...} | GET orion.[host]/api/v1/core/settings/ |
| Faturas do tenant | late_invoices, current_invoice, total_amount_overdue | GET pay.[host]/api/v3/.../invoice/faturas/ |
| Textos da interface (i18n) | dicionário por locale (pt-BR, pt-PT, en, es) | GET static.[host]/dashboard/dash-v3-<locale>.json |

Os três filtros provavelmente se alimentam de unidades, atividades e instrutores; a ligação exata é inferida.

## Celular (390)
- Cabeçalho (390×70): botão hambúrguer 32×34 (x6) substitui a sidebar fixa; grupo de ferramentas 152×40 em x44; avatar apenas com inicial (44×44, x340); nome e histórico somem.
- Sidebar vira drawer 200×844 sobre a esquerda, itens 199×56 com ícone + rótulo; item com cadeado visto (módulo bloqueado).
- Abas: tablist de 294 de largura com rolagem horizontal, mesma altura 48/55; contador mostra 12/12.
- Rodapé 390×40: só "unidade - modalidade" + botão 19×19; busca por atalho some.
- Toast reposicionado (192×54 em x99,y780).
- Modal de aviso (dialog full-screen 390×844, cartão ~342 de largura, cantos ~24): cabeçalho com ícone de computador + título + X (24×24), 3 parágrafos (tipografia ~14–16px) dizendo que o app é pensado para computador, e botão primário "Entendi, continuar" 182×40 alinhado à direita. Aparece no primeiro carregamento em viewport estreito.
- Conteúdo do painel (hero, alerta, filtros, tabela) não visível por trás do modal: estimado empilhar em 1 coluna, filtros um por linha, tabela com rolagem horizontal.

## Navegação
- Botões "pagamentos" e "extrato" abrem as telas correspondentes de relatórios (destinos fora do escopo desta captura).
- Abas irmãs no shell: dashboard, novo cliente, cadastro de prospecto, prospectos (e, no celular, outras: reservas pendentes, profissionais, recorrências, turmas, permissões, fechamento de caixa, assinaturas).
- Botão "Alterar" no rodapé troca a unidade/PDV conectado.
- Menu do usuário, seletor de usuário e botões de cadastro/edição/créditos abrem fluxos não capturados.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: shell com sidebar 80px, header 70px, rodapé 40px, faixa de abas com contador; hero com título, descrição e dois botões de relatório; alerta de somente leitura; três filtros; tabela de 6 colunas com estado vazio; toast; no celular, drawer e modal de aviso.
- Overflow horizontal da página: nenhum (desktop e celular).
- Largura máxima de texto no hero: 640px.

## Pendências
- Endpoint real da lista de planos (não apareceu nas requisições; lista veio vazia). Forma dos itens, ordenação e paginação desconhecidas.
- Tabela com dados, ações por linha, botão de criar plano (oculto por permissão), diálogos de edição/exclusão.
- Opções e comportamento dos três selects (single vs. multi), estado aberto.
- Larguras individuais das colunas Unidades, Faixas, Profissionais; altura exata do hero e do cartão.
- Estados de carregamento, erro e hover/focus.
- Telas de destino de "pagamentos" e "extrato".
- Cores, gradiente, fontes: deliberadamente não copiados; definir na marca do usuário (tipografia observada: base 14px/20px, títulos 16–24px, rótulos 11–12px em caixa-alta).
- Regra de auto-dismiss do toast e de reabertura do modal de aviso do celular.
- Dez requisições bloqueadas na captura (conteúdo não identificado).
