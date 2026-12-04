# Rota: `/docs/termos-e-condicoes.html` — docs__termos-e-condicoes

> Spec para reconstrução. Valores vêm do pacote (caixas `[box=x,y,w,h]`). O que não foi medido leva **(estimado)**.
> Modo referencia: função e layout; textos genéricos, marca do usuário, sem cores/fontes/logos do original.

## Propósito
Página jurídica estática de leitura longa (termos de uso do app). Usuário final lê, navega pelo sumário e aceita/ajusta cookies. Sem formulários nem dados dinâmicos.

## Regiões (de cima para baixo, desktop 1440; altura total 7130)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | cabeçalho | x0 y0 · 1440×80 | flex entre-extremos: botão de menu (ícone 24×24 em x24,y28) + logo (link 89×42 em x72,y19) à esquerda; à direita, ações: "Comprar" 115×43 (x868), "Reservar" 117×44 (x995), ícone de conta 12×16 (x1176), "Cadastrar" 130×44 (x1218), ícone de carrinho 16×16 (x1378); gap ~12 | fixed top 0, h 80, z 10 |
| R2 | cabeçalho do documento | x144 y120 · 1152×56 | coluna de 1152 centralizada (max-width 1200 com padding 24); título H5 centralizado 24px de altura e linha de aviso em caixa-alta centralizada (y152, 24px) | — |
| R3 | parágrafo de apresentação | x144 y192 · 1152×96 | parágrafo corrido com termos-chave em negrito (nome do app, empresa licenciada, desenvolvedora, "Aplicativo", "Dispositivo"); contém identificadores legais (CNPJ) que devem virar placeholder | — |
| R4 | parágrafo de vínculo contratual | x144 y304 · 1152×48 | parágrafo corrido, 2 linhas | — |
| R5 | sumário | x144 y408 · 1152×(29+330) | título H4 (29px alt.) + lista de 10 itens, cada 1120×24 a partir de x176, passo vertical 34 (y447, 481, 515…). Cada item: rótulo em caixa-alta à esquerda, linha pontilhada de preenchimento (leader) e número de página à direita; sem sublista | — |
| R6 | pontos importantes | x144 y833 · 1152×~352 | frase de introdução (24px) + lista com marcadores (4 itens, x176, larg. 1120; alturas 72/72/72/96), cada item com rótulo em negrito seguido de texto | — |
| R7 | seções do contrato | x144 y1201 até ~y7000 | sequência de seções: H3 (34px alt., caixa-alta, ~28px/33.6 peso 700) seguido de parágrafos de 1152 de largura, espaçamento vertical 16 entre parágrafos (ex.: y1242→1306→1346); cada parágrafo começa com termo em negrito; sublistas com marcadores recuadas 32 (x176). 10 seções, mesma ordem do sumário (definições, disposições iniciais, propriedade intelectual, direito de imagem, código de conduta, parcerias, isenções, utilização do site/app, disposições finais, foro) | — |
| R8 | rodapé | não medido (estimado: após último parágrafo, largura total) | links para políticas citadas no texto ("todos os links estão no rodapé") | — |
| R9 | aviso de cookies | x520 y828 · 399×42, centrado horizontalmente, a ~30 da base da viewport | pílula (raio total estimado): ícone 20×20, texto curto, botão secundário "Preferências" 102×30 (x731), botão primário "Aceitar" 73×30 (x838), gap ~5 | fixed, top 0 h 900 z 1050 (contêiner da viewport) |

Observação: o bloco magenta nas capturas é redação do pipeline (dado pessoal ocultado), não é elemento de design. Reconstruir como texto normal.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do app (menu, logo, ações) | R1 | custom (Sheet para o menu) | desktop com 2 botões de destaque + 2 ícones; celular só menu + logo | sim |
| Botão de ação (Comprar/Cadastrar) | R1 | Button | primário (preenchido), secundário/tonal, icon-only (conta, carrinho) | sim |
| Menu lateral (hambúrguer) | R1 | Sheet | só o gatilho foi capturado; conteúdo não | sim |
| Título de documento + aviso | R2 | custom (h1/h2 tipografia) | centralizado | não |
| Sumário com leader pontilhado | R5 | custom (ul + flex + borda pontilhada) | item estático; sem link observado | provável |
| Lista com marcadores / parágrafo com rótulo em negrito | R6, R7 | custom (prosa tipográfica, `prose`) | ul, p | sim (layout de documentos) |
| Título de seção | R7 | custom (h3) | caixa-alta, peso 700 | sim |
| Aviso de cookies | R9 | custom (Card/Dialog não modal) + Button | dois botões: outline "Preferências", primário "Aceitar" | sim |
| Modal de preferências de cookies | R9 | Dialog | não capturado | sim |
| Rodapé | R8 | custom | não capturado | sim |

## Conteúdo
- Título curto centralizado ("[título do documento]", ~13 car.) e aviso em caixa-alta de uma frase (~80 car.).
- Parágrafos de contrato: 1 a 4 linhas (~100 a 450 car.), tom formal, termos definidos em negrito.
- Sumário: 10 rótulos em caixa-alta + número de página (1 a 2 dígitos). Os números de página são herança de PDF; na web podem ser trocados por âncoras (decisão).
- Texto do aviso de cookies: uma frase curta + 2 rótulos de botão.
- Tipografia medida: corpo 16/24 peso 400 (dominante) e 700 para termos; H3 28/33.6 peso 700; H4 ~24 peso 700 (estimado); itens de rodapé/auxiliares 14/21; 18/27 peso 700 em subtítulos ocasionais. Use a família da marca do usuário.
- Cores: fundo escuro neutro, texto claro, acento de destaque nos botões do cabeçalho; usar tokens da marca do usuário.

## Estados e interações
- Cookies: visível na carga (telas 01 desktop e 01 celular); "Aceitar" → fecha o aviso (estimado); "Preferências" → abre modal (não capturado).
- Sem acordeões, abas ou rolagem interna (rolagem interna: não; overflow horizontal: não).
- Hover/foco dos botões e itens do sumário: não capturados.
- Vazio/carregando/erro: não aplicáveis ou não vistos.

## Dados
| entidade | campos usados na tela | origem |
|---|---|---|
| Configurações do app (não renderiza na tela) | objetos `checkouts`, `events` com flags e números | GET /api/v1/core/settings/ |
| Textos de interface (i18n) | pares chave → texto curto/médio, pt-BR | GET /static/web/{versão}/i18n/pt.json |
| Textos de componentes | chaves → texto (pt-BR) | GET /static/web/latest/classes/{locale}.json |
| Termos | conteúdo estático no HTML; sem endpoint | — |

A tela em si é estática; as chamadas acima são do shell do app. Reconstruir o texto como conteúdo local (MDX/JSX).

## Celular (390)
- Cabeçalho: só menu (24×24 em x24,y28) e logo (x48, y19, 89×42); "Comprar/Reservar/Cadastrar" e ícones não aparecem no nível superior capturado.
- Coluna única: margens de 24 (conteúdo 342 de largura); título H5 em y120; aviso em caixa-alta quebra em 3 linhas (72px).
- Parágrafo de apresentação ocupa 360px de altura (y240) e o de vínculo 144px (y616); sumário começa em y816 com H4 e lista de 10 itens (itens 310 de largura a partir de x56, 17px de altura, passo ~26.5; fonte menor, ~14).
- Aviso de cookies: cartão arredondado 360×82 em x15,y747 (largura quase total, margem 15), texto em cima e dois botões lado a lado abaixo (y788), sobre o conteúdo.
- Tamanhos de título de seção: menores que 28 (estimado ~24).

## Navegação
- Logo → `/` (index; no pacote o link aponta para o índice, um nível acima).
- Comprar, Reservar, Cadastrar, conta e carrinho → rotas fora do escopo desta página (destinos não capturados).
- Links do rodapé para políticas (cookies, privacidade, devolução, uso aceitável): destinos não capturados.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: título + aviso, 2 parágrafos de abertura, sumário com 10 itens e leader pontilhado, lista de 4 pontos importantes, as 10 seções com H3, aviso de cookies fixo na base, cabeçalho fixo de 80px.
- Largura de leitura 1152 (coluna max 1200) centralizada; sem rolagem horizontal em 390.
- Altura total desktop próxima de 7130 com o mesmo volume de texto (estimado, depende da fonte).

## Pendências
- Rodapé, menu aberto, modal de preferências de cookies e estado pós-"Aceitar" não foram capturados.
- Texto completo das seções 3 a 10 foi cortado no pacote; é preciso conteúdo jurídico próprio do usuário (não copiar o original).
- Identificadores legais (CNPJ, razão social) vêm como placeholder; definir os do usuário.
- Se os itens do sumário são âncoras clicáveis e se há comportamento de scroll-to: não observado.
- Se o cabeçalho esconde ações no celular via menu: não confirmado; telas 02 a 04 de celular não foram abertas.
- Requisição bloqueada (1) não identificada.
- Valores de espaçamento entre H3 e parágrafo e cores dos tokens: só medidos por caixas, não por estilos.

## Nota do orquestrador (rodada 1)

O texto de exemplo ficou muito mais curto que o original (página de 2.888 px contra 7.130 no desktop e 4.516 contra 12.000 no celular). Em modo referência o conteúdo é próprio, mas o **volume** deve ser parecido: as 10 seções com listas de comprimento semelhante ao original (ver as `list` em `faltando`: alturas de 48 a 480 px no desktop). Use texto jurídico genérico de exemplo, nunca o do original.

