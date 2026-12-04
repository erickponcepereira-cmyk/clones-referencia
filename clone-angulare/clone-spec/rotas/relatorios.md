# Rota: `/?tab-active=reports` — relatorios

> Spec para reconstrução (modo referencia). Medidas vêm das caixas do pacote; o que não foi medido leva **(estimado)**. Rótulos genéricos, marca do usuário, sem cores/ícones/fontes do original.

## Propósito
Catálogo de relatórios do negócio dentro de um painel administrativo com abas: título, busca e cartões por categoria, cada um listando relatórios (ícone, nome, descrição curta). Alguns itens são clicáveis, outros aparecem bloqueados (plano/permissão). Usado pelo gestor da unidade.

## Regiões (de cima para baixo, desktop 1440x900; página total 1656 de altura, sem rolagem interna, sem overflow horizontal)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | coluna: logo no topo (36×34 em x8 y8), 2 itens (56 de altura) + separador (47×1 em y186) + ~8 itens de 56; cada item é um botão-ícone quadrado, ativo destacado | fixed top 0, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex, espaço entre: à esquerda seletor de usuário (176×24 em x126) + grupo de 3 botões-ícone 36×36 (cadastrar, editar, créditos; grupo 120×42 em x348); à direita botão de histórico desabilitado (36×36 em x1113) e menu do usuário (256×50 em x1164: avatar-inicial, nome, subtítulo oculto/privado, seta) | fixed top 0, z 2000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | lista de abas (altura 48; ativa 55 e elevada, mesma superfície do painel); largura 145–179 cada; ícone + rótulo caixa-alta + botão fechar 19×19; contador "n/12" à direita (x~1375, y~113) | — |
| R4 | painel da aba | x96 y141 · 1328×1459 | superfície clara com cantos arredondados inferiores, padding lateral ~40 (conteúdo em x136–1384) | — |
| R5 | hero da página | x136 y181 · 1248×105 (estimado a partir da imagem) | fundo escuro com gradiente; à esquerda ícone em quadrado 40×40 (x164) + h1 (x220 y211, 304×26) + subtítulo (y238, 18 de altura); à direita campo de busca 184×34 (x1172 y217) com ícone de lupa | — |
| R6 | grade de categorias | x136 y~310 · 1248 de largura | 3 colunas de ~402 de largura, gap ~21 (colunas em x136, 559, 981); cada coluna empilha cartões com gap ~21; ordem de baixo: coluna 1 = [categoria A, categoria B], coluna 2 = [categoria C, categoria D], coluna 3 = [categoria E, categoria F, categoria G] (masonry por coluna, alturas diferentes) | — |
| R7 | barra inferior | x80 y860 · 1360×40 | esquerda: ícone de busca + texto "buscar abas e módulos — atalho Ctrl/⌘+K" (link no trecho "clique aqui"); direita: "conectado em [nome da unidade]" + botão pequeno "Alterar" (70×22 em x1350 y869, pílula) | fixed bottom, z 2000 |
| R8 | aviso (toast) | x624 y836 · 192×54 | texto "[ponto de venda selecionado]" + botão fechar 42×42; verde, centralizado na horizontal, 24 acima da barra | fixed, z 9500 |

### Cartões de categoria (R6)
- Cartão: borda 1px clara, raio ~12 (estimado), padding ~14, fundo branco.
- Cabeçalho do cartão: ícone colorido pequeno (~20) + título h2 em caixa-alta, peso 800, 12px, letter-spacing 0.8px; abaixo, linha divisória de 1px com degradê que esmaece à direita; h2 medido em 347×60 (x181 col.1, x604 col.2, x1026 col.3).
- Item de relatório: linha com tile de ícone 32×32 (raio ~8, fundo tingido na cor da categoria) + coluna de texto (nome 15px peso 600, linha 19.5; descrição 12px peso 400, linha 16.8, até 2–3 linhas, cor atenuada) + à direita, quando bloqueado, cadeado pequeno (~10) alinhado ao topo. Altura da linha 53–70 conforme descrição (1 a 3 linhas); espaçamento vertical entre itens ~18.
- Item bloqueado: tile, nome e descrição em opacidade reduzida (~40%) + cadeado; item liberado: opacidade total, sem cadeado.

Categorias (7) e quantidade de itens: [clientes] 11 (só o primeiro liberado), [retenção e frequência] 5 (todos bloqueados), [vendas] 10 (todos bloqueados), [financeiro] 4 (todos bloqueados), [sessões e frequência] 12 (todos liberados), [pesquisas e avaliações] 4 (todos liberados), [profissionais] 2 (bloqueados). Posições dos h2 no pacote: col.1 y307 e y1126; col.2 y307 e y1022; col.3 y307, y1078, y1389.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Barra lateral de módulos | R1 | custom (Button ghost size icon em coluna) | item normal, ativo, com cadeado (celular), colapsável | sim → componentes.md |
| Cabeçalho do app | R2 | custom | desktop; celular com botão de menu | sim |
| Seletor de usuário | R2 | Combobox (Popover + Command) | vazio com placeholder | sim |
| Botão-ícone | R2 | Button (variant ghost/secondary, size icon) | normal, desabilitado | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado (aberto não visto) | sim |
| Abas do app | R3 | Tabs (customizada, com botão fechar) | ativa, inativa, com ícone, rolagem horizontal no celular | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Hero de página | R5 | custom (Card escuro) | título, subtítulo, busca | sim (padrão de páginas-índice) |
| Campo de busca | R5 | Input com ícone | vazio/placeholder; filtra itens ao digitar (comportamento estimado) | sim |
| Cartão de categoria | R6 | Card | 7 instâncias | provável |
| Item de relatório | R6 | custom (Button/link de bloco) | liberado, bloqueado (cadeado + atenuado) | provável |
| Cadeado | R6 | ícone lucide Lock | só em itens bloqueados | — |
| Barra de status | R7 | custom | com botão Alterar (Button size sm, pílula) | sim |
| Botão Alterar | R7 | Button | normal | sim |
| Toast | R8 | Sonner/Toast | sucesso, com fechar | sim |
| Modal de aviso de dispositivo | só celular | Dialog | aberto | sim |

## Conteúdo (referência: função e comprimento)
- h1 curto (1 palavra) + subtítulo de uma linha (~50 caracteres) descrevendo a página.
- Placeholder de busca de 1 palavra.
- 7 títulos de categoria, 1–3 palavras, caixa-alta via CSS.
- Itens: nome de 1–6 palavras (≤ 35 car.) e descrição de 30–150 car.; total de ~48 itens.
- Barra inferior: dica de busca global + indicador de unidade conectada.

## Estados e interações
- Página carregada (desktop): telas/01.png (topo) e telas/02.png (fundo, após rolagem da página; painel termina em y~700 do segundo quadro).
- Hover/foco em item, clique em item liberado, clique em item bloqueado (tooltip? modal de upgrade?), digitação na busca: não capturados.
- Toast "ponto de venda selecionado" visível na carga e persistente.
- Celular: telas/390x844/01.png mostra menu lateral aberto (sobreposto) e modal de aviso.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, first_name, last_name, email, is_staff | GET /api/v1/users/users/current/ |
| Configurações | blocos checkouts, events (flags e inteiros) | GET /api/v1/core/settings/ |
| Pontos de venda | id, name, slug, unit, enabled, channel_info{is_presential,is_online} | GET /api/v1/sales/points-of-sale/ |
| Serviços, instrutores, atividades, salas, tipos de crédito | listas paginadas `{count,next,previous,results[]}` (pré-carga de módulos; não aparecem nesta tela) | GET /api/v1/events/{services,instructors,activities,rooms,credit-types,service-requirements}/ |
| Contratos | lista paginada vazia | GET /api/v3/.../contract/ |
| Fatura da conta | late_invoices, current_invoice, total_amount_overdue/current, max_days_overdue | GET /api/v3/.../invoice/faturas/ |
| Textos i18n do dash | árvore de rótulos por página/idioma (pt-BR, pt-PT, es, en) | GET /dashboard/dash-v3-{locale}.json |
| Catálogo de relatórios | por categoria: título, ícone, cor, itens[{nome, descrição, ícone, rota, liberado:boolean}] — **não veio de API**; provavelmente constante no front, liberação vinda de plano/permissão | local (estimado) |

## Celular (390)
- Cabeçalho 390×70: botão de menu (32×34 em x6) no lugar da barra lateral fixa, indicador pequeno e menu do usuário reduzido a avatar (44×44 em x340); seletor de usuário e botões somem ou ficam num grupo de 152 de largura (x44).
- Barra lateral vira gaveta de 200 de largura, itens de 56 com rótulo ao lado do ícone, aberta sobre o conteúdo com fundo escurecido.
- Faixa de abas 293 de largura em x16 com rolagem horizontal (abas fora da tela em x negativos); contador "10/12".
- Painel da aba x16 · 358 de largura, altura 4514: grade vira 1 coluna empilhada (ordem estimada: A, B, C, D, E, F, G).
- Barra inferior 390×40: só nome da unidade + botão-ícone (19×19); dica de busca oculta.
- Toast 192×54 em x99 y780.
- Modal de aviso de dispositivo (ocupa 390×844; cartão ~342 de largura, raio ~24): cabeçalho com ícone de computador + título (2 linhas) + botão fechar 24×24; corpo com 3 parágrafos (96, 168, 48 de altura); rodapé com botão primário "[entendi, continuar]" 182×40 alinhado à direita. Aparece no celular na primeira carga.

## Navegação
- Itens liberados levam a sub-telas de relatório (rota por relatório, **não capturada**; usar `/relatorios/[slug]` como placeholder).
- Abas do topo e módulos da barra lateral trocam a aba ativa (parâmetro de query `tab-active`).
- "Alterar" na barra inferior troca a unidade/ponto de venda (destino não visto).
- Atalho Ctrl/⌘+K abre a busca de abas e módulos.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Obrigatórios: grade de 3 colunas com 7 cartões nas alturas e ordem acima; distinção visual entre item liberado e bloqueado; hero com busca; barra inferior fixa; toast; no celular, gaveta + modal de aviso.

## Pendências
- Rotas e conteúdo das sub-telas de relatório.
- Comportamento do clique em item bloqueado e critério de liberação (plano, papel, flag).
- Filtro da busca (client-side? por nome/descrição?), estado vazio sem resultados.
- Hover/foco/ativo de itens e abas; menu do usuário aberto; seletor de usuário aberto.
- Estados de carregamento e erro; comportamento de fechar aba e limite de 12 abas.
- Tamanhos exatos do hero, raios, paddings e sombras (estimados); itens da barra lateral além dos listados e seus rótulos.
- Ordem real das categorias no celular e se o modal reaparece após dispensar.
- Metade das descrições longas aparece truncada em 3 linhas? (parece não truncar; confirmar).
