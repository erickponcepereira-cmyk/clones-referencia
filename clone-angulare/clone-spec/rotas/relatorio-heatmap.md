# Rota: `/?tab-active=reports-hub-sessions-heatmap&subtab=reportsHubPage.cards.heatmap.title` — relatorio-heatmap

> Spec para reconstrução (modo referencia). Medidas vêm das caixas `[box=x,y,w,h]` do pacote (desktop 1440x900, celular 390x844). O que não foi medido leva **(estimado)**. Textos, marca, ícones e cores do original não são copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Relatório analítico de ocupação de sessões/aulas: mostra, para um período e uma unidade, um mapa de calor dia da semana x hora, indicadores-resumo (checkins, ocupação, pico, faltas, demanda não atendida, lista de espera) e uma tabela detalhada exportável. Usado por gestores da unidade, dentro de um shell de dashboard com abas de módulos.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | Sidebar de navegação (só ícones) | x0 y0 · 80×900 | coluna; logo [8,8,36×34]; itens 79×56 (y 58, 114, separador y186 largura 47 x16, depois 203, 259, 315 … ~+6 itens); item da rota atual destacado | fixed left, z 1000 |
| R2 | Cabeçalho global | x80 y0 · 1360×70 | flex, esquerda: combobox "selecionar usuário" [126,23,176×24] + grupo de 3 botões-ícone 36×36 (x351/389/427, y17) num toolbar [348,14,120×42]; direita: botão histórico (desabilitado) 36×36 em x1113, botão de menu do usuário [1164,10,256×50] com avatar circular + nome + chevron | fixed top 0, z 2000 |
| R3 | Rodapé de status/busca | x80 y860 · 1360×40 | flex space-between: ícone de busca + texto "buscar abas e módulos — atalho Ctrl/⌘K" à esquerda; à direita texto "conectado em [unidade - modalidade]" + botão pequeno pílula "Alterar" [1350,869,70×22] | fixed bottom, z 2000 |
| R4 | Barra de abas de módulos | x96 y86 · 1266×55 | tablist; abas com ícone + rótulo caixa-alta + botão fechar 19×19; larguras 179, 219, 160, 156; aba ativa [659,86,156×55] mais alta (55 vs 48) e fundida ao painel; à direita (x~1374) badge "n/12" (contador de abas abertas) | — |
| R5 | Painel de conteúdo (cartão branco) | x96 y141 · 1328×2282 (padding interno 16: conteúdo em x112, 1296 de largura) | cartão branco com cantos arredondados (~16 **estimado**) sobre fundo lavanda claro | — |
| R6 | Banner do título | x112 y157 · 1296×~116 | faixa com gradiente na cor primária, cantos ~16; h1 [144,187,345×31] + subtítulo [144,224,345×23], texto branco; sombra suave abaixo | — |
| R7 | Grade de KPIs | x144 y311 · 1232 de largura, 2 linhas | grid de 4 colunas (cartões ~296 largura, gap 16; x144, 456, 768, 1080); linha 1 y311 h~154 (4 cartões); linha 2 y481 h~207 (3 cartões; 4ª célula vazia); cada cartão: borda 1px, raio ~12, padding 16, ícone em quadrado 40×40 com fundo tingido, número grande (~24px bold **estimado**), rótulo 14px, subrótulo 12px cinza | — |
| R8 | Faixa de período e filtros | x144 y712 · 1232×64 | barra com borda esquerda de destaque (4px **estimado**), fundo tingido da primária; ícone calendário + "Período de análise:" + período em negrito; ícone prédio + nome da unidade; à direita botão-texto "Alterar filtros" [1193,728,167×32] com ícone de ajustes | — |
| R9 | Cartão do mapa de calor | x144 y800 · 1232 de largura, ~y800–1453 (cartão termina ~y1453 pela captura 02) | título [título do gráfico] (22px/22px peso 400) + dois grupos de botões segmentados em y888 h32: grupo "Reservas" (4 botões: 162–267 selecionado 105w, 267 73w, 340 75w, +1 de largura similar) e grupo "Lista de espera" (3 botões: 535 104w, 638 73w, 712 90w), separados por divisor vertical; abaixo o gráfico | — |
| R10 | Gráfico heatmap | dentro de R9, ~x230–1180 · altura ~405 (7 linhas x ~58px, 19 colunas x 50px; células 50×58) | eixo Y: 7 dias (Sáb→Dom, de cima para baixo); eixo X: horas 5h–23h com rótulos rotacionados ~-45°; células coloridas por valor numa escala sequencial de uma só matiz (claro = 0, saturado = máximo) com o valor % impresso na célula; células sem dado = cor mais clara da escala; legenda vertical de gradiente à direita (x~1330–1352, h~140) com extremos "máx" e "0%" | — |
| R11 | Alerta "como interpretar" | x144 y1470 · 1232×242 | alert informativo (fundo azul claro, ícone info 24 à esquerda); título; lista de 10 itens (cada 1128×20, passo 20px) com rótulo em negrito + descrição | — |
| R12 | Barra de ferramentas da tabela | x144 y1744 · 1232×40 | esquerda: campo "filtro amplo" [156,1744,160×40] com ícone de busca (campo largo ~214 na imagem); direita: botão "Exportar" com dropdown [1013,1746,178×36] e botão primário "Filtros aplicados" [1196,1746,180×36] | — |
| R13 | Tabela de dados (grid) | x144 y1794 · 1232; título-faixa [144,1794,1232×50] cinza centralizado; zona de agrupamento [193,1860] "arraste aqui para definir grupos de linhas"; treegrid [145,1893,1230×404] | cabeçalho 48 de altura; linhas 42 de altura (41 de célula); colunas 200/180/180/180/180/… (largura total 1876 → rolagem horizontal interna); rodapé "Linhas: N" à direita; scroll vertical interno, altura visível ~404 | cabeçalho da tabela fixo dentro do grid |
| R14 | Nota de rodapé | x144 ~y2400 | texto pequeno 12px "dados referentes ao período entre [data] e [data]" | — |
| R15 | Toast | x~624 y826 · 192×54 (fora do fluxo) | caixa verde com texto curto + botão fechar 42×42 | fixed, z 9500 |

Altura total da página: 2479px; sem rolagem horizontal da página (a rolagem horizontal existe só dentro da tabela).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de ícones | R1 | custom (Sheet no celular) | item padrão, item ativo, item bloqueado (cadeado, no celular), separador | sim |
| Cabeçalho global | R2 | custom + Select/Combobox (Command+Popover) | combobox vazio com placeholder, botões-ícone, botão desabilitado | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado (aberto não capturado) | sim |
| Barra de busca/rodapé | R3 | custom + Button (pílula pequena) | — | sim |
| Abas de módulos fecháveis | R4 | Tabs (custom com botão fechar) | ativa (mais alta), inativa, com ícone | sim |
| Badge contador | R4 | Badge | "n/12" | sim |
| Banner de título | R6 | custom (Card sem borda, gradiente) | — | sim (todos os relatórios) |
| Card de KPI | R7 | Card | com ícone tingido; com selo colorido de valor (vermelho/verde, ver abaixo); sem selo | sim |
| Selo de valor monetário | R7 | Badge | tons "negativo" (vermelho) e "positivo" (verde) | sim |
| Faixa de período/filtros | R8 | custom (Alert-like) + Button variant link | — | sim |
| Grupo de botões segmentados | R9 | ToggleGroup (type single) | selecionado (preenchido, cor primária), não selecionado (outline) | sim |
| Heatmap | R10 | custom (SVG/canvas, ex.: recharts/visx ou grid CSS) | célula com valor, célula vazia, legenda de gradiente | sim |
| Alerta informativo | R11 | Alert | variante info com ícone | sim |
| Campo de filtro amplo | R12 | Input (com ícone) | vazio com placeholder/label | sim |
| Botão com menu (Exportar) | R12 | DropdownMenu + Button (secondary) | fechado (itens não capturados) | sim |
| Botão primário | R12 | Button | default | sim |
| Data grid com agrupamento | R13 | Table + TanStack Table (custom) | cabeçalho com ícone de filtro e menu de coluna (três pontos) por coluna, divisores verticais; linhas zebradas? (não, brancas com divisor); rolagem horizontal e vertical | sim |
| Toast | R15 | Sonner/Toast | sucesso com botão fechar | sim |
| Modal de aviso desktop-only | (celular) | Dialog | cabeçalho colorido com ícone + título + fechar; corpo com 3 parágrafos; rodapé com botão primário | sim |

## Conteúdo
Somente função e comprimento aproximado:
- Título da página (h1, ~8 chars) e subtítulo descritivo (~45 chars).
- 7 KPIs, cada um com: valor numérico formatado em pt-BR (milhar com ponto, decimal com vírgula; um com sufixo %; um com "Pico: [dia] [hora]"), rótulo (~20-35 chars) e legenda (~25-60 chars). Dois KPIs têm selo monetário abaixo da legenda: um "R$ [valor] de receita não realizada" (tom negativo) e um "R$ [valor] recuperados pela fila" (tom positivo).
- Faixa de período: rótulo + intervalo `dd/mm/aaaa - dd/mm/aaaa` em negrito + nome da unidade + ação "alterar filtros".
- Título do cartão do mapa (~38 chars); rótulos de grupo "Reservas" e "Lista de espera"; rótulos dos botões: Ocupação (%), Checkins, NoShows, mais 1 (a captura mostra "Receita"); Não atendida, Atendida, Desistência.
- Alerta de interpretação: título (~35 chars) + 10 itens "[rótulo em negrito]: [explicação]" (explicação 30-110 chars); o conteúdo literal está mascarado na captura, escreva texto próprio explicando cada métrica/cor/modo.
- Colunas da tabela: Dia da Semana, Hora, Checkins, Ocupação, NoShows, Receita das sessões, Capacidade, Agregadores (8 colunas; as 3 primeiras de 200/180/180 de largura, total 1876).
- Formatos da tabela: dia abreviado de 3 letras, hora "Nh" (1-2 dígitos), inteiros, percentual com 1 decimal e ponto ("00.0%"), receita com separador pt-BR, capacidade inteiro, agregadores inteiro. Rodapé "Linhas: 38" (38 combinações dia/hora com dados).
- Nota final com o intervalo do período.

## Estados e interações
- Aba "Heatmap" ativa na barra de abas; demais abas fecháveis; clique no X fecha a aba (resultado não capturado). Contador "n/12" indica abas abertas (limite 12).
- Toggle de métrica do heatmap: "Ocupação (%)" selecionado por padrão (botão preenchido, cor primária) -> demais métricas trocam os valores e a escala das células (não capturado, ver Pendências). Imagem: `C:\dev\clone-angulare\clone-spec\captura\relatorio-heatmap\1440x900\telas\02.png`.
- Grupo "Lista de espera" (Não atendida / Atendida / Desistência): nenhum selecionado visualmente; provavelmente alterna a métrica para eventos da fila (estimado).
- Heatmap: células mostram o valor impresso; legenda vertical de gradiente de 0% ao máximo observado (96%). Tooltip no hover provável (não capturado).
- "Alterar filtros" abre painel/modal de filtros (período, unidade...) (não capturado). "Filtros aplicados" (botão primário) provavelmente abre o mesmo painel/resumo.
- "Exportar" abre menu dropdown de formatos (não capturado).
- Tabela: ordenar/filtrar por coluna (ícone de filtro + menu de três pontos), arrastar coluna para a zona de agrupamento, rolagem horizontal e vertical internas, "Linhas: N" atualiza com o filtro.
- Toast verde de sucesso ao selecionar o ponto de venda, com botão fechar (aparece na carga).
- Atalho Ctrl/⌘K abre busca de abas e módulos.
- Imagens: `...\1440x900\telas\01.png` (topo, KPIs, faixa de período), `02.png` (heatmap, alerta, barra da tabela), `03.png` (tabela, rodapé).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Resumo do heatmap (KPIs) | total_checkins (int), ocupacao_media (decimal %), pico {dia_semana, hora, checkins}, total_noshows (int), demanda_nao_atendida (int), receita_nao_realizada (decimal), atendidos_fila (int), receita_recuperada_fila (decimal), desistencias_fila (int) | não capturado: GET `<api>/reports/sessions/heatmap/summary?from&to&unit` (**estimado**) |
| Célula do heatmap / linha da tabela | dia_semana (0-6), hora (0-23), checkins (int), ocupacao (decimal %), noshows (int), receita (decimal), capacidade (int), agregadores (int) | não capturado: GET `<api>/reports/sessions/heatmap?from&to&unit` (**estimado**) |
| Usuário atual | id, email, first_name, last_name, mobile_phone, profile_image, is_staff, last_login | GET `<api>/users/users/current/` |
| Permissões do usuário | lista de ~47 strings de permissão | GET `<api>/users/users/:id/permissions/` |
| Configurações do tenant | checkouts{...}, events{days_in_schedule, cancel_tolerance, ...} | GET `<api>/core/settings/` |
| Serviços / atividades / salas / instrutores | id, name, slug, unit, (unit_detail: name, city, state, timezone), is_default, use_as_filter | GET `<api>/events/{services,activities,rooms,instructors}/` (paginados `{count,next,previous,results[]}`) |
| Tipos de crédito | id, name, description, priority, units[] | GET `<api>/events/credit-types/` |
| Contratos / faturas | contract: lista paginada; fatura: late_invoices, current_invoice, max_days_overdue, total_amount_overdue, total_amount_current | GET `<pay-api>/angulare/contract/`, GET `<pay-api>/angulare/invoice/faturas/` |
| Textos i18n do dash | dicionário aninhado por página (pt-BR, pt-PT, es, en) | GET `<static>/dashboard/dash-v3-<locale>.json` |

Os 10 endpoints de eventos/usuário são de contexto do shell; os dados do relatório em si (resumo e células) não aparecem nas requisições capturadas (provável carregamento posterior ao filtro ou endpoint não registrado).

## Celular (390)
- Sidebar vira drawer (largura 200, 844 de altura) aberto sobre o conteúdo, com ícone + rótulo por item (56 de altura); itens bloqueados mostram cadeado. Cabeçalho: botão hambúrguer [6,18,32×34] + toolbar compacta [44,15,152×40] + avatar só com inicial [340,13,44×44]; combobox e botões de usuário somem/encolhem.
- Barra de abas rola horizontalmente (tablist 296 de largura; abas com x negativo = fora de vista), aba ativa centralizada; contador "n/12" ao lado.
- Rodapé: apenas "[unidade - modalidade]" + botão-ícone [359,814,19×19]; sem texto de busca.
- Painel de conteúdo 358 de largura (margem 16), altura total 4278 (vs 2282 no desktop): KPIs empilham em 1 coluna **(estimado: mapeamento direto, não mostrado)**, heatmap e tabela com rolagem horizontal interna.
- Modal obrigatório na carga: "Dash feito para computador" [0,0,390×844] com cartão de ~342 largura (x24, y150–694), cabeçalho colorido com ícone + título + fechar [318,185,24×24], 3 parágrafos (294 de largura) e botão primário "Entendi, continuar" [164,633,182×40] alinhado à direita. Imagem: `C:\dev\clone-angulare\clone-spec\captura\relatorio-heatmap\390x844\telas\01.png`.
- Toast verde [99,780,192×54] aparece acima do rodapé.

## Navegação
- Aba do módulo ativa dentro de `/?tab-active=<id-da-aba>&subtab=<chave>`; as outras abas abertas (dashboard, ocupação geral, rankings) trocam `tab-active`.
- Sidebar: itens para outras seções do app (destinos não observados).
- Menu do usuário e "Alterar" (unidade/ponto de venda) levam a seletores no mesmo shell.
- Busca Ctrl/⌘K abre paleta de abas e módulos.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff.mjs (referência: wireframe <= 20%).
- Não podem faltar: 7 KPIs em grade 4+3 com selos monetários nos dois últimos relevantes; faixa de período com ação de filtros; heatmap 7x19 com legenda de gradiente e valores nas células; dois grupos de botões segmentados; alerta com 10 itens; tabela com 8 colunas, agrupamento por arraste, rolagem horizontal interna e contador de linhas; modal desktop-only no celular.
- Fonte base 14px/20px (peso 400, letter-spacing 0.25px) e 14px/20px peso 700 para negritos; títulos de card 22px; textos auxiliares 11.2-12px (valores medidos no pacote; use a tipografia da marca do usuário).

## Pendências
- Estados do heatmap com as outras métricas (Checkins, NoShows, receita) e do grupo Lista de espera: não capturados (escala e rótulos).
- Painel/modal "Alterar filtros" e "Filtros aplicados", menu "Exportar" (formatos), menu do usuário, menu de coluna e filtro da tabela: não abertos na captura.
- Tooltip das células do heatmap, hover dos KPIs, estados de carregando/vazio/erro: não vistos.
- Endpoints de resumo e de dados do heatmap: não aparecem entre as requisições; contrato real indefinido (aqui estimado).
- Colunas "Capacidade" e "Agregadores" aparecem cortadas na imagem; ordem e formato exatos dos últimos campos inferidos do aria.
- Layout dos KPIs no celular (colunas) e altura/comportamento do heatmap em 390 não visíveis (modal cobre a tela).
- Paleta, tipografia e ícones: usar os da marca do usuário; escala do heatmap deve ser sequencial de uma matiz, com contraste suficiente para o número impresso.
- 10 requisições bloqueadas na captura: podem ocultar dados do próprio relatório.
