# Rota: `/?tab-active=registers-permissions` — registers-permissions

> Spec para reconstrução (modo referência). Medidas vêm das caixas do pacote; o que não foi medido leva **(estimado)**. Textos, marca, cores e ícones do original não são copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Tela de administração de papéis de acesso da equipe, aberta como uma aba dentro de um painel multiabas. Mostra um banner de título com ação "novo papel", quatro indicadores, filtro por tipo de papel e uma grade de cartões, um por papel. Usada por administradores da rede (franqueadora) e das unidades.

## Regiões (de cima para baixo, desktop 1440x900; altura total da página 1221)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | coluna; logo da marca 36×34 em x8 y8; itens 79×56 empilhados a partir de y58; separador 47×1 em y186 dividindo dois grupos; ~11 itens de ícone | fixed, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | à esquerda: seletor "[selecionar usuário]" 176×24 (x126) + grupo de 3 botões-ícone 36×36 (x348, grupo 120×42); à direita: botão de histórico desabilitado 36×36 (x1113) e botão de menu do usuário 256×50 (x1164) com avatar circular + nome | fixed, z 2000 |
| R3 | faixa de abas | x96 y86 · 1263×55 | abas de 144 a 374 de largura, altura 48 (ativa 55, sobe 7px); texto em caixa alta + botão fechar 19×19; setas de rolagem nas pontas; contador "10/12" (abas abertas/limite) à direita em x~1370 | — (rola horizontal por setas) |
| R4 | painel da aba | x96 y141 · 1328×1024 | cartão branco com raio ~16 (estimado), padding 16; contém R5–R8 | — |
| R5 | banner de título | x112 y157 · 1296×193 | fundo em gradiente suave, raio ~24 (estimado); título h1 em x152 y189 (422×37, 16px+ peso 800 visível como ~32px estimado); subtítulo 422×24 em y234; botão "[novo papel]" 148×36 alinhado à direita (x1220 y282), fundo claro com ícone "+" | — |
| R6 | linha de indicadores | y390 · 4 cartões de 312×67, gap 16, x112/440/768/1096 | cada cartão: ícone em quadrado arredondado ~40×40 à esquerda, rótulo em caixa alta pequeno + número grande (29px de altura de linha) | — |
| R7 | filtros | y477 · altura 28 | 3 pílulas: "Todos (n)" 72 (ativa, preenchida), "[tipo A] (n)" 108, "[tipo B] (n)" 80, gap 4; contagem entre parênteses em tom apagado | — |
| R8 | grade de papéis | y521 → ~1149 · 3 colunas | colunas de ~421 de largura (x112/549/987), gap 16; linhas de ~145 de altura, gap 16; 4 linhas (3+3+3+1); último cartão sozinho na coluna 1 | — |
| R9 | rodapé de status | x80 y860 · 1360×40 | esquerda: ícone de busca + "buscar abas e módulos — clique ou atalho ⌘K/Ctrl+K"; direita: "conectado em [unidade/PDV]" + botão pequeno "alterar" 70×22 (x1350) | fixed, z 2000 |
| R10 | toast | x624 y836 · 192×54 | faixa de sucesso com texto "[PDV selecionado]" + botão fechar 42×42; centrado acima do rodapé | fixed, z 9500 |

### Cartão de papel (R8), dimensões
Largura ~421, altura ~145, borda 1px escura, raio ~12 (estimado), faixa colorida de ~5px no topo (cor por tipo). Linhas internas, padding ~12:
1. título do papel (peso 800, ~16px) à esquerda; selo de tipo (pílula 24 de altura, 66 ou 101 de largura) à direita.
2. identificador técnico (slug) em fonte monoespaçada ~11px, cor apagada, y+57.
3. métricas: ícone cadeado + número em negrito + "permissões"; ícone pessoas + número + "usuários" (singular quando 1: "permissão"). Coluna do 2º grupo varia conforme largura do 1º.
4. divisor horizontal 1px, depois selo "[padrão]" (borda cinza, 59×26) à esquerda; à direita do cartão há 2 botões 24×24 (um habilitado, um desabilitado) — o ícone não aparece no screenshot, provavelmente editar e excluir (material "edit"/"delete" constam na lista de ícones).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Barra lateral de módulos | R1 | custom (nav) | colapsada 80px; itens ícone; com cadeado em itens bloqueados (celular) | sim |
| Cabeçalho do app | R2 | custom | seletor + ações + menu do usuário | sim |
| Seletor de usuário | R2 | Select/Combobox | vazio com placeholder | sim |
| Botão-ícone | R2, R8 | Button (size icon, variant ghost) | habilitado, desabilitado | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Faixa de abas com fechar | R3 | Tabs (custom com scroll e botão fechar) | ativa (maior, 55), inativa (48), setas, contador | sim |
| Banner de página | R5 | custom (Card) | com título, subtítulo e ação | sim |
| Botão claro "novo" | R5 | Button (variant secondary/outline) | default | sim |
| Cartão de indicador | R6 | Card | 4 variações só de cor do ícone | sim |
| Filtro em pílulas | R7 | ToggleGroup (type single) | ativo preenchido, inativo contornado | sim |
| Cartão de papel | R8 | Card | tipo A / tipo B (cor da faixa e do selo) | não |
| Selo de tipo | R8 | Badge | cor por tipo (2 tipos) | sim |
| Selo "padrão" | R8 | Badge variant outline | uma variante | não |
| Toast de sucesso | R10 | Sonner/Toast | com fechar | sim |
| Rodapé de status/busca | R9 | custom | com botão alterar | sim |
| Diálogo de aviso (celular) | overlay | Dialog | cabeçalho colorido, corpo, botão primário | sim |

## Conteúdo (referência: função e comprimento)
- Título da página (curto, ~10 car.) e subtítulo explicativo (~50 car.).
- 4 rótulos de indicador em caixa alta (6 a 15 car.): total de papéis, quantidade por tipo A, por tipo B, total de usuários.
- Filtros: "todos" + um por tipo, cada um com contagem.
- Cartões: nome do papel (prefixo do tipo + função, 15 a 30 car.), slug em kebab-case, contagem de permissões e de usuários.
- Total mostrado nos indicadores: 10 papéis (4 do tipo franqueadora, 6 do tipo unidade) e usuários agregados; o total de usuários é soma dos cartões (17 no exemplo).
- Ordem dos cartões na captura é por mistura (não alfabética nem por tipo): preservar a ordem recebida do servidor.

## Estados e interações
- Aba ativa "Permissões": gatilho = URL com parâmetro de aba; aba destacada e maior → 01.png.
- Filtro "Todos" ativo por padrão → mostra 10; outros filtros não capturados (ver Pendências).
- Rolagem: página rola verticalmente (altura 1221), sem rolagem interna e sem overflow horizontal; segunda tela mostra o último cartão e o fim do painel com ~56px de fundo lilás claro abaixo → 02.png.
- Toast "PDV selecionado" aparece sobre a página, fixo acima do rodapé → 01.png.
- Botão de histórico de abas desabilitado; botão secundário de cada cartão desabilitado.
- Celular: ao abrir, diálogo modal informa que o painel é pensado para computador, com botão "continuar" e "x" → 390x844/telas/01.png.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Papel | id/slug, nome, tipo (enum: franqueadora, unidade), quantidade de permissões (number), quantidade de usuários (number), padrão (boolean) | **não capturado** — a lista de papéis não aparece nas requisições; sugerido `GET /api/v1/[recurso]/roles/` (estimado) |
| Usuário atual | id, nome, e-mail, avatar inicial, is_staff | GET /api/v1/users/users/current/ |
| Pontos de venda | id, nome, unidade, canal (presencial/online) | GET /api/v1/sales/points-of-sale/ |
| Configurações | blocos checkouts, events | GET /api/v1/core/settings/ |
| Faturas (aviso de inadimplência) | late_invoices, current_invoice, total em atraso | GET /api/v3/[pagamentos]/invoice/faturas/ |
| Textos do painel (i18n) | JSON por idioma (pt-BR, pt-PT, es, en) | GET static/[painel]/dash-v3-[idioma].json |
| Auxiliares de agenda (carregados mas não usados nesta tela) | serviços, requisitos, tipos de crédito, salas, instrutores, atividades, contratos | GET /api/v1/events/{services,service-requirements,credit-types,rooms,instructors,activities}/ ; GET /api/v3/[pagamentos]/contract/ |

Observação: os 4 indicadores e os contadores dos cartões são derivados da lista de papéis (total, contagem por tipo, soma de usuários).

## Celular (390x844)
- Barra lateral vira gaveta de 200 de largura (aberta na captura, sobreposta ao conteúdo), itens 199×56 com ícone + rótulo; item bloqueado exibe cadeado.
- Cabeçalho: botão "abrir menu" 32×34 à esquerda, toolbar de 152 de largura, indicador pequeno e avatar 44×44 (só inicial) à direita; some o seletor de usuário completo.
- Faixa de abas rola com 294 de largura útil (x16); contador "12/12".
- Painel ocupa x16, largura 358, altura 2167 (cartões em 1 coluna, estimado, pois a grade não é visível por baixo do diálogo).
- Rodapé: só "[unidade/PDV]" + botão 19×19, sem o texto de busca.
- Diálogo modal tela cheia sobre tudo (390×844), cartão de ~342 de largura com raio ~24 (estimado): cabeçalho colorido com ícone, título em 2 linhas e botão fechar 24×24; 3 parágrafos de ~294 de largura; botão primário 182×40 à direita.
- Toast reposicionado em x99 y780.

## Navegação
- Cabeçalho "Cadastrar usuário", "Editar usuário", "Créditos disponíveis": abrem outras abas/rotas (destinos não capturados).
- Barra lateral: módulos do painel (destinos não capturados).
- "Novo papel": abre fluxo de criação (não capturado).
- Cartão de papel: ação de editar (não capturado).
- Abas do painel: a rota usa `?tab-active=<slug>`; as demais abas (dashboard, novo cliente, prospectos, planos, reservas, profissionais, recorrências, turmas, fechamento de caixa, assinaturas) são rotas separadas.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff (referência: wireframe <= 20%).
- Obrigatório: banner com título + ação, 4 indicadores, filtro em pílulas com contagem, grade de 3 colunas com 10 cartões (3+3+3+1), selo de tipo por cor, selo "padrão", singular/plural em "permissão(ões)", barra lateral fixa de 80, cabeçalho fixo de 70, rodapé fixo de 40.
- Diálogo de aviso aparece no celular.

## Pendências
- A lista de papéis (endpoint, paginação, ordenação) não aparece nas requisições capturadas; origem dos dados é desconhecida.
- Comportamento dos filtros "tipo A"/"tipo B" (só "Todos" capturado), do botão "Novo papel" e dos botões 24×24 de cada cartão (ícone e função exatos não visíveis).
- Estado vazio, carregando, erro, hover e foco dos cartões não observados.
- Cores exatas de faixa, selo e gradiente do banner (foram deliberadamente não copiadas); definir com a marca do usuário.
- Tamanho real do título h1 (só a caixa 422×37 foi medida; fonte estimada ~32px, peso 800).
- Grade no celular por baixo do diálogo não foi vista; supõe-se 1 coluna.
- Permissões necessárias para ver/editar papéis e papel de padrão (não editável?) são lógica de servidor.
