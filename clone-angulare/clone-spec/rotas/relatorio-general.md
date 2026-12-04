# Rota: `/?tab-active=reports-hub-sessions-general&subtab=[subaba-ocupacao-geral]` — relatorio-general

> Modo referência. Medidas vêm do pacote (caixas `[box=x,y,w,h]`, desktop 1440x900, página inteira 3094px de altura). O que não foi medido leva **(estimado)**. Textos, marca, cores, ícones e fontes do original NÃO são copiados: use rótulos genéricos e a marca do usuário. Cores: usar tokens do tema do usuário (primária, sucesso, alerta, perigo, neutros); só o papel é descrito.

## Propósito
Relatório analítico de ocupação de sessões (aulas/eventos) de um operador: KPIs do período, gráficos de distribuição, resumo de receita por origem e uma tabela dinâmica exportável. Usado por gestores de unidades; abre como uma aba dentro de um shell de múltiplas abas.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | sidebar de módulos | x0 y0 · 80×900 | coluna; logo 36×34 em x8 y8; itens de 79×56 (y58, 114; separador 47×1 em y186, x16; itens y203, 259, 315 … mais 6 iguais); fundo em gradiente da cor primária | fixed top 0, z 1000 |
| R1 | cabeçalho | x80 y0 · 1360×70 | flex, alinhado ao centro. Esquerda: combobox de usuário 176×24 em x126 y23, grupo de 3 botões-ícone (36×36, cada um em pílula 120×42 em x348 y14: cadastrar, editar, créditos). Direita: botão-ícone desabilitado "histórico de abas" 36×36 em x1113, botão de menu do usuário 256×50 em x1164 y10 (avatar circular com inicial + nome + seta) | fixed top 0, z 2000 |
| R2 | barra de abas | x96 y86 · 1267×55 | tablist; abas com rótulo em caixa alta + botão fechar 19×19. Aba inativa 179×48 (y93), aba ativa 220×55 (y86) sobe e funde com o painel (fundo branco). À direita, contador "n/12" em selo (x~1375, 2/12 aqui) | — |
| R3 | painel da aba | x96 y141 · 1328×2897; conteúdo interno x112 y157 · 1296×2865 | fundo claro neutro fora, painel branco; padding interno 16 + conteúdo em x144 (margem 32) até x1376 (largura útil 1232) | rola com a página |
| R3a | banner de título | x112 y159 · 1296×~116 (estimado pela imagem) | faixa com cantos arredondados ~24 (estimado), gradiente da cor primária; h1 31px de altura em x144 y187 (negrito ~28px, estimado), subtítulo 23px de altura em y224 (~16px) | — |
| R3b | linha de 4 KPIs de risco | y~311 · 4 cards de ~297×125 (estimado) começando x144, gap ~16 | cada card: borda 1px, borda esquerda de 3px colorida (cor semântica distinta por card), ícone em círculo + rótulo em caixa alta pequena (11px, peso 600, ls 0.66px), valor grande (~26px peso 700), legenda 12px, selo de variação % (verde/vermelho) no canto inferior direito em 3 dos 4 cards | — |
| R3c | frase-resumo | x144 y~452 · 1232×~40 | faixa com borda esquerda 3px, fundo neutro muito claro; frase com 3 trechos em negrito (nº sessões, nº unidades, ocupação média: boxes 274,464 77×16; 381,464 67×16; 488,464 183×16) | — |
| R3d | linha de 4 KPIs principais | y~508 · 4 cards de 296×184 (estimado) em x144, 456, 768, 1080 (passo 312, gap 16) | card: borda 1px, raio ~12 (estimado); ícone em quadrado arredondado 40×40 tinta suave; valor grande (~24px, peso 700); rótulo 14px; subtexto 12px cinza claro; rodapé com ícone de tendência + variação % "vs período anterior" | — |
| R3e | barra de filtro ativo | x144 y~716 · 1232×64 | faixa com borda esquerda 3px; ícone calendário + "Período de análise:" + datas em negrito (box 341,737 171×23); ícone prédio + nome da unidade; à direita botão-texto "Alterar filtros" 167×32 em x1193 y732 (ícone sliders + caixa alta) | — |
| R3f | grid de gráficos 1 | y~804 · 2 colunas: esquerda x144 largura 816 (até x960) altura ~514 (termina ~y1320 estimado pela tela 2); direita x976 largura 400 | esquerda: card "[ocupação das atividades (top 5)]" com gauge semicircular (arco ~300px, valor % ao centro em cor de alerta, rótulo da atividade abaixo). Direita: card "[taxa de ocupação]" com lista de itens (li 366×39 em x993 y869: nome + % + subtítulo) ; card direito mais baixo que o esquerdo, espaço vazio abaixo | — |
| R3g | grid de gráficos 2 | 2 colunas iguais de 608 (x144–752 e x768–1376, gap 16), altura ~433 cada | cards com título 16px peso 600 e gráfico de barras horizontais: eixo X com 7 marcas (0…120), linhas de grade verticais, rótulo da categoria à esquerda; "[Top 10 atividades]" e "[sessões por unidade]" | — |
| R3h | grid de gráficos 3 | idem, altura ~? | esquerda "[Top 10 profissionais]": barras horizontais, eixo 0–20 em passos de 5, ~6–10 categorias. Direita "[origem dos checkins]": gráfico (pizza/rosca provavelmente, não visível: área vazia no screenshot) com legenda inferior em chips coloridos "[origem] (x,x%)" ×3 | — |
| R3i | faixa receita por origem | x144 · 1232×42 (estimado), y~2132; valores em boxes 476,2145 92×20 e 702,2145 52×20 | linha de chips: rótulo em caixa alta 11px com ícone; depois "[ponto colorido] [origem] **R$ valor**" ×2 | — |
| R3j | barra de ferramentas da tabela | y2208–2248 | à esquerda input "Filtro amplo" 170×40 em x156 (ícone de busca à direita); à direita botão "Exportar" com seta (menu) 178×36 em x1013 y2210 e botão primário "Filtros aplicados" 180×36 em x1196 | — |
| R3k | título da tabela | x144 y2258 · 1232×50 | faixa cinza neutra, texto centralizado 16px | — |
| R3l | guia rápido (acordeão) | x144 y2320 · 1232×65 | botão-faixa fundo suave da cor primária, ícone livro, sobretítulo em caixa alta pequeno + título em negrito, seta para baixo à direita | — |
| R3m | tabela pivô | x145 y2447 · 1230×404 (viewport) com conteúdo de 4937 de largura; zona de grupos de linhas 288×18 em x193 y2414 | zona "arraste aqui para definir grupos de linhas" (h ~48, ícone) ; cabeçalho 48 de altura; 8 colunas (larguras 180, 180, 205, … ; as 6 primeiras: unidade, atividade, submodalidade, profissional, capacidade, ocupação, depois receita e checkins); linhas de 42 de altura (box 41 + 1 de borda); 8 linhas (y2496–2832); rolagem horizontal interna (4937 > 1230) | cabeçalho de coluna com ícone de filtro + menu "⋮" + divisor |
| R3n | rodapé da tabela | y2852 · altura 45 | barra de status: contagem "Linhas : 8" à direita (box 1265,2852 78×45); duas áreas de status vazias à esquerda/centro | — |
| R3o | nota e guia final | nota 1232×18 em x144 y2898 ("* dados do período …"); botão "Expandir" 1230×62 em x145 y2917 | acordeão colapsado igual a R3l, rótulo "[guia rápido: como interpretar]" | — |
| R4 | barra inferior | x80 y860 · 1360×40 | flex space-between; esquerda: ícone busca + "[buscar abas e módulos]" + atalho Ctrl/⌘+K em cor primária; direita: "Conectado em **[unidade - tipo]**" + botão-pílula "Alterar" 70×22 em x1350 y869 | fixed bottom, z 2000 |
| R5 | toast | x624 y836 · 192×54 (fixed top 826, h 64, z 9500) | alerta de sucesso, fundo verde sólido, texto branco "[unidade selecionada]" + botão fechar 42×42 | fixed, centralizado em baixo, z 9500 |

Tipografia dominante: corpo 14px/peso 400; legendas 12px (ls 0.4px) e 11.5px; rótulos de card 11px peso 600 caixa alta ls 0.66px; ênfases 14px peso 500; ícones Material 18px. Família sans geométrica do tema do usuário.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| AppSidebar (ícones, separadores) | R0 | custom (Sidebar) | item ativo com fundo branco e ícone invertido; itens com cadeado (no celular) | sim |
| TopHeader (combobox usuário + ações + menu usuário) | R1 | Select/Combobox + Button ghost + DropdownMenu | botão desabilitado | sim |
| TabStrip com fechar e contador n/12 | R2 | Tabs (custom) | ativa, inativa, fechável | sim |
| PageBanner (título + subtítulo) | R3a | custom | — | sim |
| KpiCard (ícone, rótulo, valor, legenda, selo de variação) | R3b, R3d | Card + Badge | com borda esquerda semântica; variação positiva/negativa; sem selo | sim |
| InsightBar (frase com negritos) | R3c | Alert | — | provável |
| FilterSummaryBar | R3e | Card + Button link | — | sim |
| GaugeChart (semicírculo) | R3f | custom (biblioteca de gráficos) | valor 0 | não |
| RankedList (nome, %, subtítulo) | R3f | custom | placeholder | não |
| HorizontalBarChart | R3g, R3h | Chart (recharts) | vazio (eixo sem barras) | sim |
| DonutLegendChart | R3h | Chart + Badge | 3 séries | não |
| RevenueStrip | R3i | custom | — | não |
| TableToolbar (busca, exportar, filtros) | R3j | Input + DropdownMenu + Button | exportar com menu; filtros "aplicados" (primário) | sim |
| PivotGrid (treegrid, agrupar linhas, filtro/menu por coluna, rolagem horizontal, status de linhas) | R3m–R3n | Table + DropdownMenu (ou AG Grid-like) | cabeçalho com filtro/⋮; linha normal | sim |
| GuideAccordion | R3l, R3o | Collapsible/Accordion | fechado | sim |
| BottomStatusBar (busca global + contexto) | R4 | custom + Button | — | sim |
| Toast de sucesso | R5 | Sonner/Toast | com fechar | sim |
| Modal de aviso de dispositivo | celular | Dialog | aberto no carregamento | sim |

## Conteúdo
Referência: só função e comprimento.
- h1: nome do relatório (curto, ~16 caracteres); subtítulo de uma linha (~40).
- 4 cards de risco: rótulos curtos caixa alta (~15), valor %/moeda, legenda (~30), variação %.
- 4 cards principais: contagens (sessões, checkins), % de ocupação média, valor monetário; legenda de uma linha + subtexto + variação "vs período anterior".
- Frase-resumo: "Você está vendo [N] sessões em [N] unidade(s), com [x%] de ocupação média."
- Linha de filtro: período dd/mm/aaaa - dd/mm/aaaa e nome da unidade.
- Tabela: colunas unidade, atividade, submodalidade, profissional, capacidade, ocupação %, receita (moeda), checkins; "-" como vazio.
- Nota de rodapé: período dos dados.

## Estados e interações
- Carregamento inicial: aba ativa, toast verde de seleção visível sobre a barra inferior (01.png).
- Barras dos gráficos aparecem sem barras e gauge em 0% na captura (animação ainda não concluída ou dados sem série); a tabela mostra linhas com dados mascarados.
- Acordeões "Guia rápido": fechados; abertura não capturada.
- "Exportar": botão com seta de menu; menu não capturado.
- Celular (390x844/01.png): modal central bloqueando a tela ("feito para computador"), botão de confirmação; sidebar aberta em gaveta (200×844) por trás com overlay escuro; toast na parte inferior.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Serviço | id, nome, flags booleanas | GET {api}/api/v1/events/services/ |
| Tipo de crédito | id, nome, prioridade, unidades[] | GET {api}/api/v1/events/credit-types/ |
| Instrutor | id, nome, apelido, atividades[], imagem pequena | GET {api}/api/v1/events/instructors/ |
| Atividade | id, nome, slug, flags, parâmetros de pesquisa | GET {api}/api/v1/events/activities/ |
| Sala/Unidade | id, unidade{nome, cidade, estado, fuso} | GET {api}/api/v1/events/rooms/ |
| Configurações | checkouts, events (regras de agenda) | GET {api}/api/v1/core/settings/ |
| Usuário atual | id, nome, e-mail, flags | GET {api}/api/v1/users/users/current/ |
| Permissões | lista de strings (~47) | GET {api}/api/v1/users/users/:id/permissions/ |
| Cobrança | atrasos, valores | GET {pay}/api/v3/.../invoice/faturas/ e /contract/ |
| Textos i18n | blocos por página, 4 idiomas | GET {static}/dashboard/dash-v3-{locale}.json |
| Relatório (KPIs, gráficos, tabela) | **não capturado**: provavelmente endpoint agregador não observado; ver Pendências | — |

## Celular (390)
- Cabeçalho 390×70: botão hambúrguer 32×34 em x6, toolbar compacta, indicador, avatar 44×44; seletor de usuário e botões somem.
- Sidebar vira gaveta de 200 de largura com rótulos e overlay; itens de 56 de altura.
- Abas rolam horizontalmente (tablist 296 de largura útil; abas cortadas), contador "4/12".
- Painel em 358 de largura (x16); espera-se cards empilhados em 1 coluna (altura 5308 vs 2897 no desktop) e gráficos em largura total; tabela com rolagem horizontal.
- Barra inferior 390×40 com só o contexto e botão de alterar.
- Modal de aviso de dispositivo ao carregar: 342 de largura em x24, título com ícone + fechar 24×24, 3 parágrafos, botão primário "[entendi, continuar]" 182×40.

## Navegação
- Abas do shell: Dashboard e Ocupação Geral (outras abas no celular: "Rankings", "Heatmap" — rotas irmãs em `reports-hub-sessions-*`).
- Sidebar: ~10 módulos (rotas fora do escopo desta tela).
- "Alterar filtros" e "Alterar" (barra inferior): abrem seleção de período/unidade/PDV (destino não capturado).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: shell (sidebar, cabeçalho, abas, barra inferior), banner, 4+4 KPIs com variação, frase-resumo, barra de filtro, 4 gráficos + gauge + lista, faixa de receita, toolbar da tabela, tabela pivô com rolagem horizontal e contador de linhas, 2 acordeões, modal de dispositivo no celular.

## Pendências
- Endpoint e formato dos dados do relatório (KPIs, séries dos gráficos, linhas da tabela): nenhum chamado capturado; mockar com fixtures.
- Estados dos gráficos com dados (barras, rosca preenchida), vazio e erro.
- Menu "Exportar", menu de coluna "⋮", filtro por coluna, agrupamento por arrastar, conteúdo dos acordeões "Guia rápido".
- Diálogo de "Alterar filtros" e de seleção de unidade/PDV.
- Altura/posição exatas dos grids R3f–R3h (estimadas pelas imagens: 01–03.png); layout 04.png não foi aberto (limite de 3 telas desktop).
- Comportamento de rolagem do shell (header e sidebar fixos) e do contador de abas n/12.
- Layout real do painel no celular além da primeira tela (coberto pelo modal).
- Colunas 7–8 da tabela (larguras) e total de 4937px: larguras individuais além das 3 primeiras estimadas.
