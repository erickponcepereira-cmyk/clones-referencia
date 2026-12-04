# Rota: `/registers/benefits` — registers__benefits

> Spec para reconstrução (modo referência). Medidas vêm das caixas `[box=...]` do pacote; o que foi lido só nas imagens leva **(estimado)**. Textos, marca, ícones, cores e fontes do original NÃO devem ser copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Tela administrativa de gestão de campanhas promocionais: cupons de desconto, catálogo de benefícios, regras de carrinho, renovação automática e indicação. Mostra um resumo em cinco contadores e, abaixo, um painel com abas. Na captura o usuário não tinha permissão, então todas as abas exibem o mesmo estado de acesso negado.

## Regiões (de cima para baixo, desktop 1440x900; altura total do documento 1010)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral (rail de ícones) | x0 y0 · 80×900 | coluna: logo da marca do usuário 36×34 em (8,8); itens de 79×56 empilhados a partir de y58; separador horizontal 47×1 em y186 (x16) separando 2 itens de grupo superior dos demais (~9 itens); 1 item ativo destacado (preenchimento claro, 40×40 estimado) | fixed top 0, h 900, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex, alinhado ao centro. Esquerda: combobox de busca de usuário 176×24 em x126 (campo visual ~224×42 estimado) + grupo de 3 botões de ícone (36×36, gap 2) em x348, y14, 120×42. Direita: botão de histórico de abas 36×36 (desabilitado) em x1113 + botão de menu do usuário 256×50 em x1164 (avatar circular com inicial, nome, linha de subtexto sensível, chevron). Borda inferior 1px | fixed top 0, h 70, z 2000 |
| R3 | banner de título (hero) | x104 y94 · 1312×199 (estimado nas bordas; título em x144 y126) | cartão arredondado (raio ~24 estimado) com fundo em degradê diagonal. Esquerda: h1 624×37 em (144,126) e parágrafo 624×24 em (144,171). Direita, alinhado à base: botão de ícone 42×42 em x1058 y219, botão split "Expandir" 64×32 em x1108 y224 (ícone de download + chevron), botão "Novo [item]" 196×36 em x1180 y222 (branco, com ícone "+") | — |
| R4 | linha de 5 contadores | y317 · altura 88 (estimado), de x104 a x1416; 5 colunas iguais ~250 (estimado) com gap ~16 | cada cartão: ícone em quadrado arredondado 48×48 colorido (estimado) + número grande + rótulo (2 linhas no 3º). O primeiro vem selecionado com borda 2px destacada e fundo levemente tingido | — |
| R5 | painel de abas | x104 y429 · 1312×343 (estimado) | cartão branco raio ~24. Tablist em x128 y453, 1264×48, borda inferior 1px; 5 abas com larguras 90, 197, 178, 209, 106 (gap 2) e texto 16px; aba ativa com sublinhado 2px e cor da marca. Abaixo, área de conteúdo | — |
| R5a | estado "sem permissão" | centro do painel, parágrafo 353×23 em (583,666) | coluna centralizada: ícone de cadeado cinza ~44×56 (estimado) em y~588 + frase de uma linha em cinza | — |
| R6 | rodapé de status | x80 y860 · 1360×40 | flex, space-between. Esquerda: ícone de busca + texto de atalho "buscar abas e módulos" com trecho clicável (atalho Ctrl+K / ⌘K). Direita: "Conectado em" + nome da unidade em negrito + botão pílula 70×22 "Alterar" em x1350 y869. Borda superior 1px | fixed top 860, h 40, z 2000 |
| R7 | toast / alerta | x624 y836 · 192×54 | cartão verde de sucesso, raio ~8, texto + botão de fechar 42×42 (x766) | fixed, z 9500, centrado no conteúdo (estimado: bottom ~10) |

Larguras máximas medidas: 1600px (container de página) e 640px (diálogo/menus). Conteúdo principal tem margem de 24 (estimado) em relação à barra lateral e ao cabeçalho. Sem rolagem interna, sem overflow horizontal.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| AppSidebar (rail de ícones com cadeado em itens bloqueados) | R1 | custom (Sidebar do shadcn, modo ícone) | item ativo, inativo, bloqueado (cadeado só no celular com rótulo) | sim |
| AppHeader | R2 | custom | fixo; com/sem usuário selecionado | sim |
| UserCombobox "Selecione o usuário" | R2 | Combobox (Popover + Command) | fechado/placeholder; aberto (captura de estado existe, não lida) | sim |
| IconButton (cadastrar, editar, créditos, histórico) | R2, R3 | Button (variant ghost, size icon) + Tooltip | normal, desabilitado (histórico) | sim |
| UserMenu | R2 | DropdownMenu | itens: identidade, 2 links, grupo "Tema" com alternância claro/escuro (ToggleGroup, "claro" pressionado), item de idioma/região, item de sair; separadores entre blocos | sim |
| PageHero (título + subtítulo + ações) | R3 | custom (Card) | degradê de marca | sim |
| SplitButton "Expandir" (exportar) | R3 | DropdownMenu + Button | fechado (chevron para baixo); aberto (chevron para cima, menu de 2 itens ~175×96 abaixo, `04-expandir.png`) | sim |
| Button primário claro "Novo [item]" | R3 | Button (variant secondary sobre fundo colorido) | normal | sim |
| StatCard seletor | R4 | Card (como botão/radio) | normal, selecionado (borda destacada + fundo tingido); sincroniza com a aba ativa | sim |
| Tabs com sublinhado | R5 | Tabs (TabsList/TabsTrigger) | ativa, inativa; 5 abas, cada uma corresponde a um StatCard | sim |
| EmptyState "acesso negado" | R5a | custom | ícone + frase | sim |
| FooterStatusBar | R6 | custom | — | sim |
| Toast de sucesso com fechar | R7 | Sonner/Toast | visível ao carregar | sim |
| Diálogo de aviso "uso em computador" (só celular) | overlay | Dialog | cabeçalho colorido com ícone e fechar, 3 parágrafos, botão primário "[confirmar]" | sim |

## Conteúdo
Função e comprimento aproximado, sem copiar o original:
- h1: nome da área de benefícios e cupons (~20 caracteres). Parágrafo: uma frase descritiva de gestão de campanhas (~75 caracteres).
- Contadores (5): número (todos 0 na captura) + rótulo curto (15–40 caracteres): cupons ativos, itens no catálogo, itens dependentes do carrinho, renovação automática, indicação. Seus nomes coincidem com os das 5 abas.
- Abas (5): cupons, catálogo de produtos, regras de carrinho, renovação automática, indicação (rótulos de 8 a 20 caracteres).
- Estado vazio: frase única de ~45 caracteres informando falta de permissão.
- Toast: 2 palavras ("[ponto de venda] selecionado") + botão fechar.
- Rodapé: dica de busca/atalho e "conectado em [unidade]" + ação de trocar.

## Estados e interações
- Carga inicial: aba "cupons" e primeiro contador selecionados; painel mostra acesso negado; toast verde visível. (`telas/01.png`)
- Rolagem: `telas/02.png` existe; página tem altura 1010 contra 900 de viewport, sem rolagem interna, e cabeçalho/rodapé permanecem fixos.
- Combobox de usuário: clique abre lista de seleção. (`interacoes/01-selecione-o-usuario.png`, não aberta nesta análise)
- Menu do usuário: clique abre menu com identidade, dois itens, seção de preferências com alternância de tema (claro/escuro), item de idioma/região e item final de saída. (`interacoes/03-menu-do-usuario.png`)
- Botão "Expandir": abre menu com 2 itens de exportação; chevron inverte. (`interacoes/04-expandir.png`)
- Aba "catálogo": a aba ganha sublinhado/cor ativa, o StatCard correspondente (2º) recebe a seleção e o 1º perde; conteúdo permanece o mesmo estado de acesso negado. (`interacoes/05-catalogo-de-produtos.png`) Ao clicar o contador ocorre o mesmo em sentido inverso (supõe-se, estimado).
- Aba "regras de carrinho": mesmo padrão (3º cartão). (`interacoes/06-regras-de-carrinho.png`, não lida)
- Histórico de abas: botão desabilitado; clique por script falhou por timeout (esperado).
- Hover/focus/pressed: não medidos.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, nome, sobrenome, e-mail, foto (null), is_staff | GET {api}/users/users/current/ |
| Permissões do usuário | lista de permissões (vazia na captura) — define se mostra conteúdo ou acesso negado | GET {api}/users/users/:id/permissions/ |
| Configurações da unidade | checkouts (meios de pagamento, ponto de venda), eventos (agenda) | GET {api}/core/settings/ |
| Serviços / instrutores / salas / atividades / tipos de crédito | carregados pelo shell, não renderizados nesta tela | GET {api}/events/services/, /instructors/, /rooms/, /activities/, /credit-types/, /service-requirements/ |
| Contratos e faturas | contagem de faturas em atraso, valores (shell, possível aviso de cobrança) | GET {pay}/contract/, /invoice/faturas/ |
| Textos do dashboard | traduções por idioma (pt-BR, pt-PT, en, es) | GET {static}/dashboard/dash-v3-{locale}.json |
| Contadores de benefícios | cinco inteiros (cupons ativos, catálogo, dependem do carrinho, renovação, indicação) | **não capturado** (nenhuma chamada específica de benefícios; todos 0 por falta de permissão) |

4 requisições foram bloqueadas na captura (não identificadas).

## Celular (390x844)
- Barra lateral vira gaveta de 200×844 com rótulos de texto (itens 199×56, cadeado nos bloqueados), aberta por botão "Abrir menu" 32×34 em x6 y18. Rail fixo de 80px some.
- Cabeçalho 390×70: hambúrguer + toolbar compacta (152×40) + botão de avatar 44×44 (só inicial); esconde nome do usuário e botão de histórico.
- Rodapé 390×40 mostra só a unidade e um botão de troca 19×19; esconde o texto de atalho de busca.
- Hero: coluna única; h1 318×28 em (36,110), parágrafo 318×72 (3 linhas), botões empilhados em x36: ícone 42×42 (y234), "Expandir" 64×32 ao lado, "Novo [item]" 196×36 abaixo (y284). Textos com fonte menor (h1 ~28px estimado).
- Contadores: provavelmente rolagem horizontal ou grade; **não confirmado** (no pacote da altura 912 em diante).
- Abas: tablist 326 de largura com larguras originais (90, 197, 178, 209, 106) → rolagem horizontal interna (soma ~800). Posição y912 reflete empilhamento dos contadores acima (cerca de 5 linhas).
- Mensagem de acesso negado 286×45 em x52, quebrada em 2 linhas.
- Ao entrar abre diálogo modal de tela cheia (overlay 390×844, cartão ~342×544 estimado, raio ~24) alertando que o painel é pensado para desktop; fecha por "x" 24×24 ou botão primário 182×40 "[entendi]". Toast 192×54 em y780.
- Overlay do modal + gaveta lateral aberta simultaneamente na captura (estado inicial já com gaveta aberta, estimado por scrim).

## Navegação
- Itens da barra lateral: levam a outras rotas do painel (caminhos não capturados; item ativo desta rota é o 3º).
- "Novo [item]": abre fluxo de criação (modal ou rota; não capturado).
- Botões de cadastrar/editar usuário e créditos (cabeçalho): abrem fluxos de usuário (não capturados).
- "Alterar" no rodapé: troca de unidade/PDV (não capturado).
- Atalho Ctrl+K / ⌘K: abre paleta de busca de abas e módulos.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Cabeçalho, rail e rodapé fixos com as alturas/larguras acima; z-index na ordem rodapé/cabeçalho 2000 > rail 1000.
- 5 StatCards e 5 abas sincronizados: selecionar um troca o outro.
- Banner com degradê e três controles à direita alinhados à base.
- Estado "sem permissão" centralizado em cada aba.
- Menu split "Expandir" com 2 itens e inversão do chevron.
- No celular: gaveta, avatar compacto, diálogo de aviso de desktop e abas roláveis.

## Pendências
- Conteúdo real de cada aba quando há permissão (tabelas, filtros, busca, paginação, botões de ação): a captura só mostrou acesso negado.
- Fluxo "Novo [item]" e formulários de cupom/benefício/regra.
- Rótulos e comportamento dos 2 itens do menu "Expandir" (texto mascarado; supõe-se exportar).
- Lista do combobox de usuário (imagem existe, não analisada) e fluxos dos 3 botões de usuário do cabeçalho.
- Origem dos 5 contadores e regra de permissão exata; origem dos 4 bloqueios de requisição.
- Hover, focus, loading (skeleton) e erro de rede.
- Layout dos contadores no celular e se há rolagem horizontal; se o diálogo de aviso reaparece a cada visita (persistência não observada).
- Cores, fontes e raios exatos: seguir tokens da marca do usuário (modo referência).
- Itens do menu do usuário e do rodapé "Alterar" (seleção de unidade).
