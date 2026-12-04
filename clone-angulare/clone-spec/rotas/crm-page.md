# Rota: `/?tab-active=crm-page` — crm-page

> Spec para reconstrução em modo referencia. Medidas vêm do pacote ([box=x,y,w,h]); o que não foi medido leva "(estimado)". Textos são rótulos genéricos; marca, logo, ícones e cores do original não são copiados (usar a marca e a paleta do usuário).

## Propósito
Tela de uma aba "CRM" dentro de um shell de dashboard multi-abas. Ela só apresenta um aviso de que existe um CRM novo (beta) e um botão que abre esse CRM em outro contexto (link externo). Usada por operadores/atendentes da unidade.

## Regiões (de cima para baixo, desktop 1440x900)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | logo no topo (36×34 em x8 y8) com botão de expandir ao lado; itens de 56px de altura (x0, largura 79), 2 itens, separador (x16 y186, 47×1), depois 8+ itens; ícone em quadrado ~40×40 centralizado; item ativo com fundo claro | fixed top 0, h 900, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex; esquerda: combobox "[selecione o usuário]" (x126 y23, 176×24) e grupo de 3 botões-ícone (toolbar x348 y14, 120×42; botões 36×36: cadastrar, editar, créditos); direita: botão desabilitado de histórico (x1113 y17, 36×36), avatar+nome+chevron do usuário (x1164 y10, 256×50) | fixed top 0, h 70, z 2000 |
| R3 | tira de abas | x96 y86 · 1267×55 | tablist; aba inativa "[Dashboard]" (x96 y93, 179×48) e aba ativa "[CRM]" (x277 y86, 117×55, mais alta e com fundo igual ao do painel); cada aba: ícone + rótulo caixa-alta + botão fechar 19×19; à direita contador de abas "2/12" em pílula (≈ x1375 y106, 45×15, estimado) | — |
| R4 | painel da aba | x96 y141 · 1328×262 | cartão branco, raio grande (~12, estimado), padding 16 (estimado); contém R4a e R4b | — |
| R4a | banner de título | x112 y157 · 1296×84 (estimado pelo wireframe) | faixa com gradiente roxo e raio ~16 (estimado); ícone em quadrado (x136 y179, 40×40); h1 "[título]" (x192 y175, 459×26, ~22px bold, estimado) e parágrafo de apoio (x192 y203, 459×20, 13px) | — |
| R4b | cartão de aviso beta | x128 y277 · 880×94 (largura máx. 880, medida) | borda 1px, raio ~16 (estimado); ícone em quadrado 44×44 (x153 y302), h2 "[aviso]" (x213 y311, 571×21), botão primário com ícone de link externo (x800 y303, 183×41) | max-width 880 |
| R5 | rodapé de status | x80 y860 · 1360×40 | esquerda: ícone de busca + texto "[buscar abas e módulos — atalho]" com trecho em link (Cmd/Ctrl+K); direita: "[conectado em] **[unidade]**" e botão pílula pequeno "[alterar]" (x1350 y869, 70×22, texto ~8px caixa-alta) | fixed top 860, h 40, z 2000 |
| R6 | toast | x624 y836 · 192×54 | caixa verde, raio ~4 (estimado), texto "[PDV selecionado]" + botão fechar 42×42 | fixed, z 9500 |

Abaixo de R4 (y403 a 860) o fundo é vazio, lavanda clara (estimado).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| SidebarModulos | R1 | custom (Sidebar) | item normal, item ativo (fundo claro), separador, cadeado em item bloqueado (celular) | sim |
| ItemSidebar | R1 | Button (ghost) | normal, ativo | sim |
| SeletorUsuario | R2 | Combobox (Popover+Command) | vazio com placeholder | sim |
| GrupoBotoesIcone | R2 | Button size=icon + Tooltip | 3 botões, rótulos por aria-label | sim |
| BotaoHistorico | R2 | Button size=icon | disabled | sim |
| MenuUsuario | R2 | DropdownMenu + Avatar | fechado | sim |
| TabsDash | R3 | Tabs (custom, fechável) | inativa, ativa, com botão fechar | sim |
| ContadorAbas | R3 | Badge | verde (2/12); vermelho no celular (12/12, limite) | sim |
| BannerPagina | R4a | custom (Card com gradiente) | único | sim |
| CartaoAvisoBeta | R4b | Card | único | não |
| BotaoPrimario | R4b | Button | default com ícone à direita | sim |
| BarraStatus | R5 | custom | link de busca, botão "alterar" | sim |
| ToastStatus | R6 | Sonner / Toast | sucesso, com fechar | sim |
| ModalAvisoDispositivo | celular | Dialog | aberto no carregamento | sim |

## Conteúdo (função e comprimento)
- h1 do banner: nome da página, 1 palavra curta.
- Parágrafo do banner: frase de ~65 caracteres convidando a abrir o CRM novo.
- h2 do cartão: frase curta (~30 car.) anunciando versão nova em beta.
- Botão: "[abrir o CRM novo]" (~18 car.), link com ícone de link externo.
- Rodapé: dica de busca global (~45 car.) e identificação da unidade/ponto de venda conectado.
- Toast: confirmação curta de ponto de venda selecionado (~20 car.).

## Estados e interações
- Carga inicial desktop: aba CRM ativa, toast verde visível (captura\crm-page\1440x900\telas\01.png).
- Fechar aba (X): remove a aba e atualiza o contador "n/12" (inferido, não capturado).
- Clique em "[abrir o CRM novo]": link para outro destino (não capturado).
- Cmd/Ctrl+K ou clique no rodapé: busca global de abas e módulos (não capturado aberto).
- Toast: botão fechar dispensa (não capturado).
- Celular: modal de aviso aberto por padrão, com botão "[entendi, continuar]" e X (captura\crm-page\390x844\telas\01.png).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, first_name, last_name, email, profile_image (nome e inicial do avatar) | GET {api}/api/v1/users/users/current/ |
| Pontos de venda | id, name, unit, channel_info.is_presential (unidade no rodapé) | GET {api}/api/v1/sales/points-of-sale/ |
| Configurações | checkouts.*, events.* (não visíveis aqui) | GET {api}/api/v1/core/settings/ |
| Fatura do tenant | late_invoices, current_invoice, total_amount_overdue (provável alerta, não visível) | GET {pay}/api/v3/angulare/invoice/faturas/ |
| Contratos | results[] (vazio) | GET {pay}/api/v3/angulare/contract/ |
| Catálogos de eventos | serviços, tipos de crédito, instrutores, atividades, salas, requisitos; pré-carregados pelo shell, não aparecem aqui | GET {api}/api/v1/events/{services,credit-types,instructors,activities,rooms,service-requirements}/ |
| Textos do dashboard | dicionário i18n por idioma | GET {static}/dashboard/dash-v3-{idioma}.json |

Listas seguem paginação `{count, next, previous, results[]}`.

## Celular (390)
- Cabeçalho 390×70: hambúrguer (x6 y18, 32×34), toolbar (x44, 152×40), indicador 6×6 e avatar só com inicial (44×44 em x340).
- Sidebar vira gaveta de 200×844, itens de 56px com ícone + rótulo, separador (x16, 167×1), item com cadeado.
- Rodapé 390×40 (y804): só a unidade e botão-ícone 19×19; some a dica de busca.
- Abas em faixa rolável horizontal (x16, 294 visíveis; abas de 144 a 374 de largura); contador "12/12".
- Painel de aba com largura 358 (x16).
- Modal sobre overlay escuro: cartão ~342 de largura (estimado), cabeçalho com gradiente e título em 2 linhas, 3 parágrafos, botão primário à direita (x164 y633, 182×40), X 24×24.
- Toast desloca-se para x99 y780.
- O conteúdo do painel CRM não foi capturado no celular (outra aba estava ativa).

## Navegação
- "[abrir o CRM novo]" leva a outro CRM (destino não capturado).
- Abas e itens da sidebar trocam a aba ativa (query `tab-active=<slug>`).
- Menu do usuário e botões do cabeçalho abrem diálogos de cadastro/edição/créditos (não capturados).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Shell completo: sidebar 80px, cabeçalho 70px, rodapé 40px, tira de abas com contador.
- Aba CRM ativa, banner + cartão com botão à direita, cartão limitado a 880px.
- Toast fixo no rodapé e modal de aviso no celular.

## Pendências
- Destino do link do botão e se abre em nova aba.
- Menu do usuário, combobox aberto, busca global, tooltips e diálogos dos 3 botões não capturados.
- Hover/focus de botões, abas e itens da sidebar.
- Estado expandido da sidebar (botão ao lado do logo).
- Cores, fonte e raios exatos (usar tokens do usuário; sans ~13-16px estimado).
- Comportamento do contador 12/12 (bloqueio de novas abas) e do cadeado.
- Alerta de fatura em atraso (dados existem, UI não vista).
- Conteúdo do painel CRM no celular.
