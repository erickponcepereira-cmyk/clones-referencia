# Rota: `/?tab-active=video-page` — treinamentos

> Spec para reconstrução (modo referencia). Medidas vêm das caixas `[box=x,y,w,h]` do pacote desktop 1440x900 (altura total 963). O que não foi medido leva **(estimado)**. Textos, marca, ícones e cores do original não são copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Tela de biblioteca de vídeos de treinamento dentro de um painel administrativo multi-aba. Uma lista vertical de módulos à esquerda seleciona qual vídeo (título, descrição curta e player embutido) aparece à direita. Usada por operadores, coordenadores e gestores da unidade.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos (ícones) | x0 y0 · 80×900 | coluna; logo da marca 36×34 em (8,8); itens 56 de altura (y58, 114), separador 47×1 em y186, itens a partir de y203 passo 56 (≥9 itens); item ativo destacado; último item é placeholder vazio | fixed top 0, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex, espaço entre grupos. Esquerda: seletor de usuário (combobox 176×24 em x126) + grupo de 3 botões-ícone 36×36 (x351, 389, 427). Direita: botão desabilitado "histórico" 36×36 em x1113 e botão de menu do usuário 256×50 em x1164 (avatar circular com inicial, nome, linha de subtítulo, seta) | fixed top 0, z 2000 |
| R3 | abas de módulos | x96 y86 · 1268×55 | tablist horizontal; abas de 144 a 200 de largura, altura 48 (ativa 55, sobe 7px); cada aba: ícone + rótulo em caixa alta + botão fechar 19×19. 7 abas visíveis, ativa é a última. À direita (x~1376) contador de abas "n/12" em pílula | — |
| R4 | banner do título | x96 y141 · 1328×76 | cantos arredondados (~24 estimado), fundo de destaque; ícone em quadrado translúcido ~40×40 em x120 + h1 (159×26, 30px/36px) em x176 y165 | — |
| R5 | corpo em duas colunas | x96 y237 · 1328×~670, cartão branco com cantos inferiores arredondados | grid de 2 colunas: lista 266 + divisória 1px + painel 1061 | — |
| R5a | lista de treinamentos (tablist vertical) | x96 y237 · 266×670 | itens 266×70 empilhados em y273, 343, 413… passo 70 (10 itens; os 2 últimos em y831 e y901 ficam cortados pela barra inferior); cada item: ícone play circular ~28 + título 14px e subtítulo de categoria menor (11-12px estimado); item selecionado tem barra vertical de realce na borda direita e texto em cor de destaque | rolagem própria estimada |
| R5b | painel do vídeo | x363 y273 · 1061×634 | padding ~64 à esquerda; h2 ~30px/36px (título do vídeo), parágrafo 18px/28px (descrição, 2 linhas), iframe 931×498 em x428 y414 com borda/moldura preta | — |
| R6 | barra inferior | x80 y860 · 1360×40 | flex, espaço entre: esquerda ícone de busca + texto "buscar abas e módulos" com atalho Ctrl+K; direita "Conectado em [nome da unidade]" em negrito + botão pílula "Alterar" 70×22 em x1350 | fixed bottom, z 2000 |
| R7 | toast de confirmação | x624 y886 · 192×54 | pílula/retângulo arredondado de cor de sucesso, texto "[PDV selecionado]" + botão fechar 42×42 | fixed, z 9500 |

Altura total 963 contra viewport 900: a página rola ~63px até um respiro de fundo (tela 02 só mostra a base do cartão e fundo lavanda claro). Sem overflow horizontal.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Barra lateral de módulos | R1 | custom (nav) | item default, item ativo (fundo claro), item bloqueado com cadeado (celular), item vazio | sim → componentes.md |
| Item de módulo da barra | R1 | Button (ghost) / Tooltip | default, ativo | sim |
| Seletor de usuário | R2 | Combobox (Popover + Command) | vazio com placeholder | sim |
| Grupo de ações do usuário | R2 | ToggleGroup / Button icon | 3 botões, hover estimado | sim |
| Botão histórico de abas | R2 | Button (ghost, icon) | disabled | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado; aberto não visto | sim |
| Barra de abas do app | R3 | Tabs (custom, fechável) | aba default, aba ativa (maior, fundo branco), botão fechar | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Banner de página | R4 | custom (Card-like) | único | sim |
| Lista vertical de treinamentos | R5a | Tabs orientation vertical | item default, item selecionado | não |
| Item de treinamento | R5a | custom (TabsTrigger) | ícone play + título + categoria | não |
| Painel de vídeo | R5b | TabsContent + AspectRatio | título, descrição, iframe | não |
| Player embutido | R5b | custom (iframe) | com overlay play e miniatura; reprodução não vista | não |
| Barra inferior com busca | R6 | custom + Button (pílula) | default | sim |
| Toast de sucesso | R7 | Sonner / Toast | com botão fechar | sim |
| Modal de aviso de uso em desktop | celular | Dialog | aberto, botão primário "entendi" | sim |

## Conteúdo
Somente função e comprimento aproximado:
- h1 de página: nome da seção, 1 palavra longa (~13 caracteres).
- Cada item da lista: título curto (10-30 caracteres) + categoria em 1 palavra (nível: operacional, coordenação, gerencial). Há 10 itens; os dois últimos têm sufixo numérico (#1, #2).
- Título do vídeo: número sequencial + hífen + nome do tema (~35 caracteres).
- Descrição: 1 frase de ~100 caracteres explicando o conteúdo do vídeo.
- Contador de abas: "7/12" no desktop, "10/12" no celular.
- Barra inferior: dica de busca (~50 caracteres), rótulo de conexão + nome da unidade, botão curto "[alterar]".
- Toast: confirmação de seleção de ponto de venda (~20 caracteres).

## Estados e interações
- Item 1 da lista selecionado por padrão → painel mostra seu título, descrição e vídeo → `telas/01.png`.
- Clicar em outro item da lista troca o painel (tabpanel) — comportamento esperado por ser tablist; não capturado.
- Aba "treinamentos" ativa na barra de abas; outras abas têm botão fechar. Navegação por `?tab-active=video-page`.
- Player mostra miniatura com botão play central e overlay de rosto no canto; estado tocando não visto.
- Toast permanece visível na parte inferior central (provavelmente temporário) → `telas/01.png`.
- Rolagem da página: ~63px até o fim → `telas/02.png` (base do cartão e fundo claro).
- Celular: modal sobre toda a tela bloqueando o conteúdo → `390x844/telas/01.png`.
- Estados vazio/carregando/erro da lista: não vistos.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Treinamento (estático no front, provável) | id, título, categoria (enum: operacional, coordenação, gerencial), título do vídeo, descrição, url do vídeo | provável constante local; não há endpoint específico no pacote |
| Usuário atual | nome, e-mail, inicial do avatar | GET /api/v1/users/users/current/ |
| Configurações do tenant | flags gerais do painel | GET /api/v1/core/settings/ |
| Pontos de venda | id, nome, canal, unidade (alimenta "[unidade]" e o toast) | GET /api/v1/sales/points-of-sale/ |
| Unidades/salas, atividades, instrutores, tipos de crédito, serviços | carregados pelo shell do app, não usados diretamente nesta tela | GET /api/v1/events/{rooms,activities,instructors,credit-types,services,service-requirements}/ |
| Faturamento do tenant | atraso, fatura corrente (provável aviso global) | GET /api/v3/.../invoice/faturas/ e /contract/ |
| Textos do dashboard por idioma | blocos de tradução pt-BR, pt-PT, es, en | GET /dashboard/dash-v3-{locale}.json |

Listas de resposta seguem `{count, next, previous, results[]}`.

## Celular (390)
- Barra lateral vira gaveta de 200px de largura, aberta por botão "abrir menu" (32×34 em x6 y18); itens de texto 199×56 com ícone, um com cadeado.
- Cabeçalho 390×70: botão de menu, toolbar curta, indicador pequeno 6×6, botão de usuário só com inicial 44×44 em x340.
- Barra de abas rola horizontalmente (abas fora da viewport com x negativo), com seta de avanço; contador "10/12" (10 abas, incluindo mais abas além das 7 do desktop).
- Banner h1 menor (137×23, ~24px estimado); a lista de treinamentos vira trilho estreito de 72px (x16) só com ícones e títulos quebrados em até 3 linhas (alturas 70-112), painel de vídeo ocupa x89–374 (285 de largura).
- Barra inferior 390×40 só com nome da unidade e botão-ícone de troca (19×19 em x359).
- Modal de tela cheia sobre overlay escuro ao abrir: cartão com cantos arredondados (~24), cabeçalho de destaque com ícone de computador e título de 2 linhas (largura ~294 do texto), botão fechar 24×24, 3 parágrafos orientando usar o computador, rodapé com botão primário pílula "[entendi, continuar]" alinhado à direita → `390x844/telas/01.png`. Toast continua visível sobre o overlay.
- Fotografia da tela 02 do celular não foi aberta; assuma rolagem vertical.

## Navegação
- Barra lateral de módulos e abas levam às outras rotas do shell (dashboard, vender, clientes, vendas, cadastros, relatórios, treinamentos, integrações, agendamento, financeiro) via `?tab-active=<slug>-page`; os destinos fora do escopo desta spec.
- Menu do usuário: perfil/sair (não visto aberto).
- "[alterar]" na barra inferior: troca o ponto de venda/unidade (modal não visto).
- Ctrl+K abre busca de abas e módulos (não visto).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (wireframe ≤ 20%).
- Obrigatórios: barra lateral 80px fixa; cabeçalho 70px; abas com ativa elevada; banner de título; lista vertical de 10 itens com seleção que troca o painel; iframe 931×498 em moldura; barra inferior 40px com busca e unidade; toast; modal de aviso no celular.
- Tipografia: corpo 14px/21px; h1 30px/36px; descrição 18px/28px; rótulos auxiliares ~11.2px/16.8px; peso 400 predominante.

## Pendências
- Cores, fontes e raios exatos: não repassados (modo referencia); definir com os tokens da marca do usuário.
- Fonte dos dados dos treinamentos (lista e URLs dos vídeos) não aparece nas requisições; definir como constante ou tabela.
- Comportamento ao clicar nos itens, estado de vídeo tocando, fullscreen do player.
- Menu do usuário aberto, seletor de usuário aberto, busca Ctrl+K, aba fechada e limite de 12 abas.
- Duração e posição do toast; se auto-fecha.
- Fechamento do modal do celular e se reaparece a cada visita (persistência).
- Estados vazio, carregando e erro da lista; comportamento da rolagem interna da lista no desktop (itens 9 e 10 cortados pela barra inferior).
- Tela 02 do celular e estados de abas além do 390: não inspecionados.
- 10 requisições foram bloqueadas na captura (domínios externos, possivelmente o vídeo e analytics): o conteúdo do iframe real é desconhecido.
