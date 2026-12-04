# Rota: `/my-account.html` — my-account

> Spec para reconstrução. Valores vêm do pacote (caixas `[box=x,y,w,h]`, estilos medidos). O que não foi medido
> leva a marca **(estimado)**. Modo referência: função e layout, rótulos genéricos, marca do usuário.

## Propósito
Página institucional única (landing de estúdio de bike indoor) com rolagem longa (5894px no desktop): apresenta o estúdio, modalidades, passo a passo de reserva, equipe, estrutura, playlist, localização e vagas. Serve visitantes que ainda não são alunos e os leva a comprar plano, reservar aula ou se cadastrar. Apesar do nome da rota, não há área logada visível na captura.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | aviso de cookies | x506 y828 · 428×42 | cápsula flutuante centrada na base da viewport: ícone 20×20, texto, botão secundário 111×30, botão primário 78×30 | fixed, sobre o conteúdo |
| R1 | cabeçalho | x0 y0 · 1440×80 | flex: hambúrguer (24×24 em x24) e logo (89×42 em x72) à esquerda; à direita botão "comprar" 115×43 (x868), "reservar" 117×44 (x995), botão-ícone de conta, botão "cadastrar" 130×44 (x1218), botão-ícone de carrinho (x1378); gaps ~12 | fixed top 0, h 80, z 10 |
| R2 | hero (banner) | x0 y80 · 1440×480 | imagem cover de largura total, inteira clicável (link) | — |
| R3 | sobre | y560–~1000 (estimado) · conteúdo x732–1344 (612 de largura) | duas colunas: esquerda imagem de marca ~257×257 (x~283); direita título h3 612×48 (y666), texto longo 612×147 (y724), botão CTA 145×43 (y881). Fundo com ondas decorativas em linha | — |
| R4 | modalidades | título x120 y1094 · 300×48; subtítulo logo abaixo | cabeçalho de seção à esquerda (container 1200, margem 120) e card grande de imagem 1136×426 (x152) com cantos arredondados (~16, estimado) e etiqueta em pílula no canto superior esquerdo | — |
| R5 | como reservar | título x120 y1776 · 300×48; legenda à direita x1160 y1790 · 160×21 | cabeçalho em duas pontas (título à esquerda, legenda curta à direita) + subtítulo; abaixo 3 passos em 3 colunas centradas em x≈323, 720, 1117 (passo 1 em y1983; 2 e 3 em y1972): numeral 28×58, título h5 (116–149×22) e descrição; fundo com círculos concêntricos decorativos | — |
| R6 | professores | título x120 y2399 · 1200×48 | título + subtítulo; carrossel x120 y2525 · 1200×450, cards 285×450 (passo 305, gap 20), 4 visíveis; paginação por traços 50×10 em y2995 (2 páginas, centrada) | — |
| R7 | estrutura | título x130 y3145 · 1180×48 | título + subtítulo; carrossel x24 y3229 · 1392×390, cards 285×350 (x135, 430, 725…, passo 295, gap 10), 9 itens em 3 páginas; traços 50×10 em y3629 | — |
| R8 | playlist | título x120 y3789 · 300×48 | à direita da linha de título (x1099–1320): ícone 24, texto curto "[ouça no]" e logotipo de terceiro 100×30; subtítulo; iframe de player x120 y3915 · 1200×352 | — |
| R9 | como chegar | título x120 y4444 · 448×48 | título + subtítulo; duas colunas: esquerda (x140) nome da unidade 572×36, cidade 572×22 e endereço; direita iframe de mapa x730 y4692 · 570×300 | — |
| R10 | trabalhe conosco | título x120 y5212 · 517×48 | bloco à esquerda: título, parágrafo 517×42 (y5280), botão "[ver vagas]" 123×43 (y5342) | — |
| R11 | rodapé | y~5560–5850 (estimado) | 3 colunas: contatos com ícone (telefone, e-mail, endereço 450×42, rede social; x120, y5679–5811), "páginas principais" (x862: 4 links, passo 30, y5602), "privacidade e termos" (x1112: 5 links, passo 30); razão social e documento acima dos contatos | — |
| R12 | assinatura | x0 y5850 · 1440×44 | linha de largura total; à direita (x1232–1345) copyright com selo de plataforma 100×15 | — |
| R13 | menu lateral (off-canvas) | fechado, x-384, largura 368 | gaveta da esquerda: fechar, logo, atalhos comprar/reservar (179×50 cada), "acesso rápido" com 5 itens (passo ~58), "segurança e privacidade" com 5 itens (passo 48), "sobre"; chevrons à direita | fixed top 0, h 900, z 1050 |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do app | R1 | custom (flex) | desktop com botões; celular só hambúrguer + logo centralizada | sim → componentes.md |
| Botão primário (preenchido, caixa alta) | R1, R3 | Button | default; "comprar" e CTA de equipe | sim |
| Botão secundário (tom discreto) | R1 | Button variant secondary | "reservar", "cadastrar" | sim |
| Botão-ícone | R1 | Button size icon | conta, carrinho, hambúrguer | sim |
| Gaveta de navegação | R13 | Sheet (side left) | fechada; aberta não capturada | sim |
| Aviso de cookies | R0 | custom (cápsula fixa) + Button | preferências (outline), aceitar (primário) | sim |
| Cabeçalho de seção | R4–R10 | custom | título 40/48 peso 600 + subtítulo 20/24; variante com legenda à direita (R5) e com selo de terceiro (R8) | sim |
| Card de imagem com etiqueta | R4 | Card + Badge | etiqueta em pílula sobre a imagem | não |
| Passo numerado | R5 | custom | 3 instâncias: numeral, título, descrição | não |
| Card de pessoa | R6 | Card + Badge | foto cover 285×450, etiqueta com nome, divisor, cargo | sim |
| Carrossel com paginação em traços | R6, R7 | Carousel (embla) | traço ativo em cor de destaque, inativos cinza; setas não vistas | sim |
| Card de foto | R7 | Card / AspectRatio | imagem cover 285×350, cantos arredondados | sim |
| Embed de player | R8 | custom (iframe) | iframe 1200×352 | não |
| Embed de mapa | R9 | custom (iframe) | iframe 570×300 | não |
| Item de contato (ícone + texto) | R11 | custom (link) | linha ~21px, ícone 14–17px | não |
| Lista de links de rodapé | R11 | custom | link 14/21 | sim |

## Conteúdo
Referência: só função e comprimento aproximado, com a marca do usuário.
- Hero: sem texto próprio, só imagem com marca.
- R3: título curto "[nome da marca]", parágrafo institucional de 3 blocos (~480 car.), botão "[ir para equipe]" (âncora para R6).
- R4: "[título da seção]" (1 palavra) + subtítulo de uma linha (~70 car.); etiqueta com nome da modalidade.
- R5: título + legenda curta "[em X minutos]"; passos "[criar conta]", "[escolher aula]", "[pagar]", cada um com descrição de uma frase (~50–90 car.).
- R6: título + subtítulo (~80 car.); cada card com "[nome]" e "[cargo]".
- R7: título + subtítulo (~80 car.).
- R8: título, "[ouça no]" + logotipo do serviço de música, subtítulo (~75 car.).
- R9: título, subtítulo (~90 car.), nome da unidade, cidade/UF, endereço completo.
- R10: título, chamada de uma frase (~75 car.), botão "[ver vagas]".
- R11: razão social, documento fiscal, telefone, e-mail, endereço, perfil social; 4 links de páginas principais e 5 de políticas/termos.
- R12: copyright com ano e crédito da plataforma.

## Estados e interações
- Banner de cookies: visível sobre R3 na carga (desktop telas/01.png e celular telas/01.png); clique em aceitar/preferências não capturado.
- Carrossel de professores: página 2 de 2 com traço direito ativo (desktop telas/04.png); no celular, 5 traços e slide 3 ativo, 1 card visível por vez.
- Carrossel de estrutura: página 1 de 3 (desktop telas/04.png); 9 slides.
- Gaveta lateral: só a posição fechada (x-384) está no pacote; aberta não capturada.
- Hover, foco, carregamento, vazio, erro: não capturados.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Banner | id, título, subtítulo (opcional), descrição (opcional), página, categoria, dimensões desktop/celular, ativo; lista de 2 | GET /api/v1/cms/banners/ |
| Configuração da loja | booleanos de checkout, métodos de pagamento habilitados, regras de agenda (dias, tolerância de cancelamento, máximo de reservas) | GET /api/v1/core/settings/ |
| Textos de interface | dicionário aninhado de textos curtos/médios (pt-BR) | GET /web/<versão>/i18n/pt.json e /classes/<app>-pt-BR.json |
| Professor (card) | foto, nome, cargo; 5 itens | provavelmente CMS; endpoint não visto (estimado) |
| Fotos da estrutura | imagem; 9 itens | provavelmente CMS; endpoint não visto (estimado) |
| Playlist / mapa | iframes de terceiros, sem dados próprios | embed externo |

## Celular (390)
- Cabeçalho: hambúrguer (x24, 24×24) + logo centralizada (link x48, largura 318); comprar, reservar, conta, cadastrar e carrinho somem do cabeçalho e ficam na gaveta.
- Hero: 390×390 (y80), cover.
- R3 empilha: imagem de marca centralizada acima, título centralizado (135×38 em y827), texto 342×252 (x24), CTA 145×45 centralizado em y1137.
- Títulos de seção com altura de caixa 38 (fonte ~28–30px, estimado), à esquerda em x24, largura 342; legenda "em X minutos" passa para linha abaixo do título (y1777).
- Passos empilham em coluna única centrada, ~340px entre passos (y1967, 2307, 2658).
- Professores: carrossel 342×450 com 1 card (285) visível, 5 traços de paginação.
- Cookies: cartão 360×82 em x15 y747, texto acima e os dois botões lado a lado.
- Estrutura, playlist, mapa e rodapé no celular: não vistos (pacote cortado); esperado empilhamento em coluna única (estimado).

## Navegação
- Logo → início (`index.html`).
- CTA de R3 → âncora `#professores` (R6), mesma página.
- Comprar → planos; Reservar → agenda; Conta/Cadastrar → login/cadastro; Carrinho → carrinho (destinos exatos não medidos).
- Gaveta: início, agenda, planos, eventos especiais, "[quero fazer parte do time]"; políticas de uso aceitável, cookies, privacidade, devolução e termos de uso.
- "Ver vagas" → página de vagas (destino não medido).
- Rodapé repete páginas principais e políticas.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Cabeçalho fixo de 80px, hero 1440×480, seções com container de 1200px (margem 120), altura total ≈ 5894px no desktop.
- Dois carrosséis com paginação em traços 50×10 e cards 285×450 e 285×350.
- Gaveta lateral, aviso de cookies fixo e dois iframes (player 1200×352, mapa 570×300) presentes.
- Sem overflow horizontal em 1440 e 390.
- Nenhum texto, logo, imagem, cor ou fonte do original: usar marca e paleta do usuário.

## Pendências
- Gaveta lateral aberta, hover/foco e ações dos botões de cookies não capturados.
- Destinos reais de conta, carrinho, comprar e reservar não aparecem no pacote.
- Não se sabe se `/my-account.html` teria conteúdo logado (captura sem sessão).
- Fonte de dados dos cards de professores e fotos da estrutura não identificada.
- Telas desktop 03, 05, 06, 07 e celular 02–04 não foram abertas; alturas de R3, início do rodapé e rodapé mobile são estimados.
- Autoplay, setas e arrastar nos carrosséis não verificados.
- 9 requisições bloqueadas na captura (conteúdo de terceiros possivelmente incompleto).
