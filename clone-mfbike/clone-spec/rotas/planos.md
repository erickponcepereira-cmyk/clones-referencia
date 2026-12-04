# Rota: `/planos.html` — planos

> Spec para reconstrução em modo REFERENCIA. Medidas vêm das caixas `[box=x,y,w,h]` do pacote (desktop 1440x900, celular 390x844). O que não foi medido leva **(estimado)**. Textos, marca, logo, ícones, cores e fontes do original NÃO são copiados: use rótulos genéricos, a marca do usuário e os tokens do tema do usuário (fundo escuro, cor de acento, cor de destaque promocional).

## Propósito
Página de catálogo de planos de aulas (pacotes de créditos) de um estúdio. O visitante compara pacotes em dois grupos (intransferíveis e transferíveis) e inicia a compra pelo botão de cada cartão, que adiciona o pacote ao checkout.

## Regiões (de cima para baixo, desktop 1440; altura total 3245)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | aviso de cookies (dialog) | x506 y828 · 428×42 | pílula flutuante centralizada na base da viewport: ícone 20×20, texto curto (164×20), botão secundário "Preferências" 111×30, botão primário "Aceitar" 78×30 | fixed, base da viewport, sobrepõe o conteúdo |
| R1 | cabeçalho | x0 y0 · 1440×80 | flex entre extremos: à esquerda botão de menu (24×24 em x24) + logo (89×42 em x72); à direita grupo de ações: [Comprar] 115×43 (x868), [Reservar] 117×44 (x995), botão-ícone usuário ~56×44 (x1154, estimado a partir do ícone 12×16 em x1176), [Cadastrar] 130×44 (x1218), botão-ícone carrinho ~60×44 (x1356, estimado; ícone 16×16 em x1378). Gap ~12 | fixed top 0, h80, z10 |
| R2 | faixa de título da página | x0 y80 · 1440×180 (estimado: vai de y80 a y260 na imagem) | h1 "[título da página]" 1440×30 em y150, centrado; fundo um tom mais escuro que o corpo; texto 30px/36px peso 800, letter-spacing 1.5px, caixa alta | — |
| R3 | título do grupo 1 | x13 y277 · 1414×132 | h1 "[grupo de pacotes intransferíveis]" centrado, ~32px peso 700 (estimado) | — |
| R4 | grade de cartões, grupo 1 (4 cartões) | linha 1 y409 (3 cartões), linha 2 y~1081 (1 cartão centralizado) | ver "Grade de cartões" | — |
| R5 | título do grupo 2 | x13 y1557 · 1414×132 | idem R3: "[grupo de pacotes transferíveis]" | — |
| R6 | grade de cartões, grupo 2 (5 cartões) | linha 1 y~1709 (3 cartões), linha 2 y~2281 (2 cartões centralizados) | idem R4 | — |
| R7 | rodapé | x0 ~y2900 · 1440×~300 (estimado; rótulos em y2953..3141) | 3 blocos: (a) contato à esquerda em x120: 4 links com ícone de 14-17px + texto (telefone, e-mail, endereço 450×42 em 2 linhas, rede social), passo vertical ~30, razão social e documento logo abaixo; (b) coluna "[páginas principais]" em x862 com 4 links, passo 30; (c) coluna "[privacidade e termos]" em x1112 com 5 links, passo 30 | — |
| R8 | barra de crédito/copyright | x0 y3201 · 1440×44 | linha cheia, frase de direitos + 2 imagens pequenas (20×20 e 100×15) em x1353..1473 (parte fora da viewport) | — |
| R9 | menu lateral (drawer) | x-384 (fora da tela), largura ~384, altura 900 | fechado por padrão. Botão fechar (18×17), logo 102×48, 2 botões "Comprar"/"Reservar" 179×50 lado a lado, seções com título 368×27: "[acesso rápido]" (5 itens), "[segurança e privacidade]" (5 links de políticas), "[sobre]" (versão + créditos); cada item com ícone à esquerda (~16-20px) e chevron 18×18 à direita; passo vertical ~48-58 | fixed, z1050, off-canvas à esquerda |

### Grade de cartões (R4 e R6)
- Cartão: largura 450 (x15..465, x495..945, x975..1425), gap horizontal 30. Coluna central em x495 (centro 720).
- Conteúdo interno com padding horizontal 35 (conteúdo 380 de largura: x50..430).
- Última linha incompleta é centralizada: grupo 1 tem 1 cartão na 2ª linha (x495); grupo 2 tem 2 cartões na 2ª linha (x255..705 e x735..1185, gap 30).
- Altura do cartão ~572 no grupo 2 (passo entre linhas medido: y1724 -> y2296 no título do cartão); no grupo 1 é igual (y444 -> y1016). Gap vertical entre linhas ~30 (estimado).
- Borda ~3px em cor de acento, raio ~16 (estimado), fundo escuro, sombra suave.
- Cartão promocional (primeiro do grupo 2): borda em cor de destaque promocional (diferente do acento) + selo.

### Anatomia de um cartão (offsets relativos ao topo do título h2; base do cartão = y409 no 1º, título em y444)
| bloco | y (1º cartão) | altura | detalhe |
|---|---|---|---|
| selo (só no promocional) | ~-10 em relação à borda superior | ~26 | etiqueta com raio total, ancorada na borda superior esquerda (x~38), texto caixa alta 12-13px peso 700 |
| título h2 | 444 | 36 | centrado, ~30px peso 700-800 |
| rótulo "Valor da aula" | 496 | 24 | 16px peso 400, atenuado |
| preço por aula | 552 | 48 | número grande 48px/48px peso 700 + sufixo "/aula" ~17px peso 500 na mesma linha de base |
| linha de parcelamento ou "Valor total" | ~612 | ~20 | 14px/20px; no grupo 2 é "em até Nx de [valor]"; no grupo 1 é "Valor total [valor]" |
| quantidade de aulas | 648 | 28 | 16px peso 700 |
| área reservada (vazia) | ~676..~750 | ~75 | altura fixa para alinhar os cartões entre si |
| linhas de regra/validade (1 a 2) | ~760..~810 | 21 cada, passo 30 | 14px atenuadas: validade, "transferível", restrição de primeira compra |
| botão "Comprar agora" | 860 | 56 | largura 380 (full-width do conteúdo), raio ~8 (estimado), fundo de acento, texto escuro peso 600-700 ~16px |
| padding inferior | 916..~960 | ~35-44 | |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do app | R1 | custom (barra) + Button | fixo; sem estado scrolled visto | sim |
| Botão CTA do cabeçalho | R1 | Button | cheio (acento) | sim |
| Botão secundário do cabeçalho | R1 | Button (variant secondary) | tonal escuro com texto de acento | sim |
| Botão-ícone (usuário, carrinho) | R1 | Button size=icon | tonal escuro | sim |
| Menu lateral | R9 | Sheet (side=left) | fechado capturado; aberto não | sim |
| Item de navegação do drawer | R9 | custom (link com ícone + chevron) | default | sim |
| Banner de título de página | R2 | custom | — | sim |
| Título de seção | R3, R5 | custom (tipografia) | — | sim |
| Cartão de plano | R4, R6 | Card (CardHeader/CardContent/CardFooter) | default; promocional (borda de destaque + selo) | provável |
| Selo promocional | R6 | Badge | variante destaque, posição absoluta na borda | sim |
| Preço com sufixo | cartão | custom (tipografia) | com/sem preço antigo riscado | sim |
| Botão "Comprar agora" | cartão | Button size=lg, w-full | default; hover/disabled não vistos | sim |
| Aviso de cookies | R0 | custom (dialog não modal) + Button | Preferências (outline), Aceitar (primário) | sim |
| Rodapé | R7, R8 | custom | — | sim |
| Link com ícone (contato) | R7 | custom | default | sim |

## Conteúdo
Só função e comprimento aproximado:
- R2: título curto da página (1 palavra, caixa alta).
- R3/R5: títulos de grupo, 2-3 palavras.
- Cartão: nome do plano (1-3 palavras, em geral a quantidade de aulas), rótulo fixo do preço unitário, valor unitário em reais com 2 casas, sufixo "/aula", valor total, quantidade de aulas, validade em dias ou meses, indicação de transferível ou restrição (só primeira compra), CTA fixo.
- Cartão promocional: linha "de [preço riscado] por" acima do preço; na linha de parcelamento o valor cheio riscado ao lado do promocional; selo com nome de campanha.
- R0: frase curta + dois botões.
- Rodapé: telefone, e-mail, endereço (1 frase longa quebrando em 2 linhas), perfil de rede social, razão social, documento fiscal (dados do cliente, não copiar), listas de links institucionais e de políticas.
- R8: frase de direitos autorais + crédito de plataforma (usar a marca do usuário).

## Estados e interações
- Aviso de cookies visível ao carregar (R0), sobrepõe o 1º viewport; "Aceitar" fecha; "Preferências" abre painel (não capturado). Imagens: `captura/planos/1440x900/telas/01.png`, `captura/planos/390x844/telas/01.png`.
- Menu lateral: gatilho = botão de menu no cabeçalho → drawer entra da esquerda com overlay (estimado). Só a posição fechada foi capturada (x negativo na árvore).
- Cartão promocional: borda e selo em cor de destaque (`telas/02.png`, `telas/03.png`).
- Grade com última linha centralizada: `telas/02.png` (grupo 1), `telas/03.png` (grupo 2).
- "Comprar agora": adiciona o plano ao checkout; resultado não capturado.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Produto/Plano | id, sku, name, slug, main_category, price_sales_base (numero-em-texto), current_price (number), event_credit_quantity (number), event_credit_validity (number, dias), event_credit_type (number), unavailable (boolean), limites de créditos por dia/semana/mês (number ou null); marcador de transferível (campo não visto) | GET /api/v1/products/catalogue/ (lista paginada: count, next, previous, results[]) |
| Checkout atual | id, status (enum: Open), total_base, total_with_discounts, installments_list[{installment_number, installment_amount, total, description}], payment_method, coupon_code | GET /api/v1/checkouts/checkouts/current/ |
| Configurações | checkouts.{enabled_payment_methods (cartão, pix), minimum_checkout_total, allow_free_orders}, regras de eventos | GET /api/v1/core/settings/ |
| Unidades e locais | id, name, slug, location, address, mobile, email, cnpj (suposição: alimentam o rodapé) | GET /api/v1/events/units/ e /api/v1/events/locations/ |
| Pontos de venda | id, name, channel_info, unit, public_key | GET /api/v1/sales/points-of-sale/ |
| Banners CMS | lista paginada (vazia na captura) | GET /api/v1/cms/banners/ |
| Textos i18n | rótulos de interface | arquivos estáticos de tradução (i18n pt e classes por locale) |

O catálogo traz cerca de 9 produtos, o que bate com os 9 cartões da tela. A separação em grupos e a ordem dos cartões não aparecem na forma capturada.

## Celular (390)
- Cabeçalho: só botão de menu (x24) + logo (x48, 89×42); Comprar/Reservar/Cadastrar/usuário/carrinho somem (vão para o drawer; o carrinho não aparece no cabeçalho móvel).
- R2: título em y110, caixa 390×30; faixa de ~100px de altura (estimado, y~80 a y~180); fonte menor (~28px, estimado).
- Título de grupo: caixa 364×74 (comporta 2 linhas), x13, y197.
- Cartões em coluna única, largura ~270 (estimado pela imagem, x60..330), conteúdo 228 (x81..309); passo vertical entre cartões 371 nos títulos (y315, 686, 1057, 1428), gap ~50.
- Medidas internas: h2 22 de altura (~19px), rótulo 14, preço 29 de altura, linha total ~12px, quantidade 17, botão 228×34 com fonte ~12px.
- Sem linha final centralizada (coluna única); selo promocional mantido.
- Aviso de cookies: 360×82 em x15 y747, cartão claro com texto no topo e dois botões lado a lado centralizados (x98..292).
- Rodapé: empilha em coluna (não capturado; só a parte superior foi aberta).
- Sem overflow horizontal em nenhum viewport.

## Navegação
- Logo: `/` (index.html).
- Cabeçalho: [Comprar] → fluxo de compra/checkout (rota não identificada); [Reservar] → agenda (`/agenda.html`, estimado); [Cadastrar] → cadastro; usuário → login/conta; carrinho → checkout.
- Rodapé: Início → `/`, Planos → `/planos.html`, Agenda → `/agenda.html`, Eventos especiais → página de eventos, 5 políticas → páginas estáticas.
- "Comprar agora" → adiciona ao checkout e leva ao checkout/login.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: título da página, dois grupos com título, grade de 3 colunas (cartão 450, gap 30) com última linha centralizada (grupo 1: 3+1; grupo 2: 3+2), cartão promocional com selo e preço de referência riscado, parcelamento nos cartões do grupo 2, validade e CTA em todos, aviso de cookies, drawer de navegação, rodapé em 3 blocos e barra de copyright.
- Cartões da mesma linha têm a mesma altura e o botão alinhado à base.
- Larguras máximas observadas no pacote: 1440, 1450, 1230 (uso do 1230 não identificado).

## Pendências
- Altura exata, raio, sombra e espessura de borda do cartão (medir via `estilos.json` com Grep).
- Hover, foco e disabled dos botões; efeito de hover nos cartões.
- Drawer aberto, painel de preferências de cookies e o que acontece após "Comprar agora" (o i18n sugere modal de detalhes/regras do plano).
- Rodapé no celular e altura exata do rodapé desktop.
- Critério que separa transferíveis de intransferíveis e a ordem dos cartões; origem do selo e do preço riscado.
- Estados de carregando/erro/vazio do catálogo; comportamento com produto `unavailable`.
- Cabeçalho móvel: onde ficam usuário e carrinho.
- Tipografia exata e tokens: usar os do tema do usuário.
- Duas requisições bloqueadas não identificadas.
