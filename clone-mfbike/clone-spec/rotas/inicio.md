# Rota: `/` — inicio

> Spec para reconstrução. Valores vêm do pacote (caixas `[box=x,y,w,h]`, estilos medidos). O que não foi medido
> leva a marca **(estimado)**. Modo `referencia`: função e layout, rótulos genéricos, marca do usuário no lugar da original.

## Propósito
Página inicial institucional e de conversão de um estúdio de treino em grupo (aulas de bicicleta indoor). Apresenta o estúdio, as modalidades, o passo a passo de reserva, a equipe, a estrutura, uma playlist, o endereço e vagas de emprego, com atalhos persistentes para comprar e reservar. Usuário: visitante que ainda não é aluno.

## Regiões (de cima para baixo, desktop 1440; altura total 5894)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | aviso de cookies | x506 y828 · 428×42 (sobre a viewport) | linha: ícone 20×20, texto, botão "Preferências" 111×30, botão "Aceitar" 78×30 | fixed, rodapé da viewport, centralizado |
| R1 | cabeçalho | x0 y0 · 1440×80 | esquerda: botão menu (ícone 24×24 em x24) + logo (x72, 89×42). Direita: "Comprar" 115×43 (x868, destaque), "Reservar" 117×44 (x995), ícone conta 12×16 (x1176), "Cadastrar" 130×44 (x1218), ícone carrinho (x1378). Alinhado ao centro vertical, gap ~12 | fixed top 0, h 80, z 10 |
| R2 | banner hero (carrossel de banners, 2 itens) | x0 y80 · 1440×480 | link de largura total com imagem cover; logo da marca centralizada sobre a imagem (parte da imagem) | — |
| R3 | institucional "sobre" | x0 y560 · 1440×~480 (estimado) | 2 colunas: esquerda imagem/emblema ~257×257 centrada em x~400 (natural 512×512); direita coluna x732 largura 612: título nível 3 (732,666 · 612×48), parágrafo longo de 3 blocos (732,724 · 612×147), botão-link "[CTA equipe]" 145×43 (732,881). Fundo escuro com linha decorativa de batimento cardíaco ao fundo, baixa opacidade | — |
| R4 | modalidades | título x120 y1094 · 300×48; seção de ~y1040 a ~1700 (estimado) | título + subtítulo (1 linha) e grade/lista de cartões de modalidade (cartões não aparecem no aria; captura mostra só o cabeçalho) | — |
| R5 | como reservar | título x120 y1776 · 300×48; seção ~y1730–2330 (estimado) | cabeçalho: título à esquerda, rótulo "[em menos de N minutos]" 160×21 à direita (x1160); subtítulo 1 linha. 3 passos em colunas centradas: numeral grande 28×58 (x309, x706, x1103 → passo ~397), título nível 5 (22px alto), descrição curta. Passo 1 y1983, passos 2–3 y1972 | — |
| R6 | equipe (carrossel) | título x120 y2399 · 1200×48 (centrado); carrossel x120 y2525 · 1200×450 | cartões 285×450, gap 20 (x120, 425, 730, 1035), 5 cartões, 4 visíveis; cada cartão: foto cover + nome + cargo. Paginação: 2 pontos/barras 50×10 em y2995, gap 6, centrados | — |
| R7 | estrutura (carrossel de fotos) | título x130 y3145 · 1180×48 (centrado); carrossel x24 y3229 · 1392×390 | 9 slides 285×350 (x135, 430, 725, 1020…), gap 10, ~4 visíveis; 3 páginas; paginação 50×10 em y3629 (x639, 695, 751) | — |
| R8 | playlist | título x120 y3789 · 300×48; à direita "[ouça no]" + ícone 24×24 + logo de serviço 100×30 (x1099–1320); iframe de player x120 y3915 · 1200×352 | cabeçalho em linha (título esquerda, selo direita), subtítulo, iframe incorporado largura do contêiner | — |
| R9 | como chegar | título x120 y4444 · 448×48; subtítulo 1 linha | 2 colunas: esquerda (x140, w572) nome da unidade (h36), cidade/UF (22px), bloco "Localização" com endereço; direita iframe de mapa x730 y4692 · 570×300 | — |
| R10 | trabalhe conosco | x120 y5212 · título 517×48; texto 517×42 (y5280); botão-link "Ver vagas" 123×43 (y5342) | bloco de texto à esquerda; lado direito provavelmente imagem (não listada no aria) (estimado) | — |
| R11 | rodapé | ~y5560–5850 | 3 colunas: (a) contato: telefone, e-mail, endereço (450×42), rede social, cada um com ícone ~16px + texto, linhas a cada ~30px a partir de y5679; razão social/CNPJ acima; (b) "Páginas principais" x862: 4 links (y5602, passo 30); (c) "Privacidade e termos" x1112: 5 links (y5602, passo 30) | — |
| R12 | faixa de crédito | x0 y5850 · 1440×44 | linha de copyright centralizada/à direita com selo de plataforma 100×15 | — |
| R13 | menu lateral (gaveta) | fora da tela (x -384, largura 368 + fechar) | cabeçalho: botão fechar 18×17, logo 102×48; "Login / Cadastrar-se"; dois botões 179×50 ("Comprar", "Reservar"); seções "Acesso rápido" (5 itens com ícone + chevron), "Segurança e privacidade" (5 itens), "Sobre" (versão e criadores) | fixed top 0, h 900, z 1050, aberta pelo botão menu |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho fixo | R1 | custom (header) | fixo ao rolar; mesma barra no celular com logo centralizado | sim → componentes.md |
| Botão destaque (Comprar) | R1, R13 | Button | default (fundo de destaque, texto escuro, caixa alta, ~43px alto) | sim |
| Botão secundário (Reservar, Cadastrar) | R1, R13 | Button variant secondary | fundo escuro translúcido, texto de destaque, caixa alta | sim |
| Botão ícone (conta, carrinho, menu) | R1 | Button size icon | ~56×44 conta/carrinho; menu só ícone | sim |
| Gaveta de navegação | R13 | Sheet (side left) | fechada/aberta; largura 368 | sim |
| Banner hero | R2 | Carousel | 2 banners, imagem cover 1440×480; link no banner inteiro | não |
| Bloco institucional | R3 | custom (Card sem borda) | título, texto, CTA | não |
| Botão-link CTA | R3, R10 | Button asChild | 145×43 e 123×43, caixa alta | sim |
| Cabeçalho de seção | R4–R10 | custom | título 40px/48px peso 600 + subtítulo 20px/24px peso 400 | sim |
| Cartão de modalidade | R4 | Card | não observado em detalhe | não |
| Passo numerado | R5 | custom | numeral grande, título, descrição; 3 colunas | não |
| Cartão de professor | R6 | Card + AspectRatio | 285×450, foto cover, nome + cargo sobrepostos ou abaixo (estimado) | não |
| Carrossel com paginação | R6, R7 | Carousel | indicadores 50×10, ativo destacado; 2 páginas (equipe) e 3 (estrutura) | sim |
| Cartão de foto | R7 | Card + AspectRatio | 285×350, cover | não |
| Embed (player/mapa) | R8, R9 | custom (iframe) | 1200×352 e 570×300 | sim |
| Bloco de contato | R9, R11 | custom | ícone 14–17px + texto, linhas de ~21px | sim |
| Lista de links do rodapé | R11 | custom | link 14px/21px, passo vertical 30 | sim |
| Aviso de cookies | R0 | Alert / Dialog não modal | 2 botões (preferências, aceitar); some após aceitar (estimado) | sim |

## Conteúdo
- Referência: usar rótulos genéricos e a marca do usuário.
- R2: imagem de ambiente do estúdio, sem texto próprio.
- R3: título curto "[título institucional]" (~10 caracteres); 3 parágrafos de propósito (~440 caracteres no total); CTA "[ver equipe]" que rola até R6 (âncora interna).
- R4: título "[modalidades]", subtítulo de uma frase (~75 car.).
- R5: título "[como reservar]", rótulo "[em poucos minutos]", subtítulo de uma frase; passos: [criar conta], [escolher aula], [pagar], cada um com descrição de 40–90 caracteres.
- R6: título "[nossa equipe]", subtítulo de uma frase; cartões com nome e cargo.
- R7: título "[nossa estrutura]", subtítulo de uma frase.
- R8: título "[playlist]", selo "[ouça no serviço]", subtítulo de uma frase.
- R9: título "[como chegar]", subtítulo convidativo; nome da unidade, cidade-UF, endereço completo em uma linha.
- R10: título "[trabalhe conosco]", frase de chamada (~80 car.), CTA "[ver vagas]".
- R11: razão social, contato (telefone, e-mail, endereço, rede social), 4 links de páginas, 5 links legais (privacidade, cookies, termos, devolução, uso aceitável).
- Tipografia medida: corpo 14px/21px peso 400 (mais usado); 20px/24px peso 400 (subtítulos); 16px/24px; títulos de seção 40px/48px peso 600; textos de ênfase 14px peso 500/700; larguras máximas 1440, 1248 e 1200. Família e cores: usar as do tema do usuário (não copiar).

## Estados e interações
- Rolagem: cabeçalho permanece fixo no topo, a página rola sob ele. Evidência: telas desktop 01 a 04 mostram a barra repetida em posições diferentes por emendas de captura (artefato da captura, não bloco duplicado).
- Carrosséis R2, R6, R7: paginação por indicadores clicáveis (botões 50×10); estado "pressed" no ativo. Setas e autoplay: não observados.
- Menu: botão no cabeçalho abre a gaveta R13 (estado aberto não capturado; apenas a posição fora da tela).
- Cookies: botões "Preferências" e "Aceitar" (resultado não capturado).
- Imagens vistas: C:\dev\clone-mfbike\clone-spec\captura\inicio\1440x900\telas\01.png (topo), 02.png e 04.png (rolagem), 390x844\telas\01.png (celular).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Configurações | checkouts (flags booleanas, métodos de pagamento habilitados), eventos (regras de agenda: dias, tolerância de cancelamento, máx. reservas) — não alimentam visualmente esta rota | GET /api/v1/core/settings/ |
| Banner | id, title, subtitle?, description?, app_page, app_code, category (id, dimensões desktop/mobile, ativo), imagem (url), lista de 2 itens com contagem/paginação | GET /api/v1/cms/banners/ |
| Textos de interface | dicionário aninhado por seção (global, mensagens, nomes de entidades) | GET /web/{versão}/i18n/pt.json e /classes/…-pt-BR.json |
| Professor | nome, cargo, foto (5 itens) | provável CMS (origem não capturada) (estimado) |
| Modalidade | nome, descrição curta, imagem | não capturado |
| Foto da estrutura | imagem (9 itens) | provável CMS (estimado) |
| Embeds | player de música e mapa (terceiros, via iframe) | URLs de embed fixas |

Observação: o app original é um e-commerce de agenda; para a reconstrução, usar dados fictícios locais (mock) com essas formas.

## Celular (390)
- Cabeçalho 390×80: menu à esquerda (x24), logo centralizado (318 de largura de área); botões Comprar/Reservar/Cadastrar/ícones somem do cabeçalho e ficam na gaveta.
- Hero 390×390 (y80), imagem cover.
- Institucional empilha: emblema acima, título centralizado (135×38, x127), parágrafo largo 342×252 (x24), CTA 145×45 centralizado (y1137).
- Títulos de seção 342×38 alinhados à esquerda a partir de x24 (fonte ~32px, estimado), seções empilhadas: modalidades y1254, como reservar y1731, professores y3005.
- Passos empilhados e centralizados em coluna única: numeral y1967, y2307, y2658 (passo ~340).
- Carrossel de professores: 1 cartão por vez (285×450, x53 dentro de contêiner 342), 5 indicadores 50×10 (um por cartão) em y3601.
- Cookies: caixa 360×82 (x15, y747), botões abaixo do texto em linha.
- Demais seções (estrutura, playlist, mapa, rodapé) no celular: tela 02–04 não abertas; assumir 1 coluna, embeds largura total (estimado).

## Navegação
- "Comprar" → página de compra/planos (`/planos`).
- "Reservar" e "Agenda" → `/agenda`.
- "Cadastrar" e ícone conta → cadastro/login (`/cadastro`, `/login`).
- Ícone carrinho → carrinho (`/carrinho`).
- CTA institucional → âncora `#professores` na própria página.
- "Eventos especiais" → `/eventos`; "Ver vagas" → rota de vagas (externa ou `/trabalhe-conosco`).
- Links legais → páginas estáticas (`/politica-de-privacidade`, `/politica-de-cookies`, `/termos-de-uso`, `/politica-de-devolucao`, `/politica-de-uso-aceitavel`).
- Destinos são suposição pelos rótulos; o pacote não registra os hrefs desktop.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Cabeçalho fixo de 80px com os 5 controles à direita e menu à esquerda; hero 1440×480.
- Ordem das seções: hero, institucional, modalidades, como reservar (3 passos), equipe (carrossel de cartões 285×450), estrutura (carrossel 285×350), playlist (iframe 1200×352), como chegar (endereço + mapa 570×300), trabalhe conosco, rodapé em 3 colunas, faixa de crédito 44px.
- Gaveta lateral de navegação presente; aviso de cookies fixo no rodapé da viewport.
- Altura total desktop próxima de 5894px; sem overflow horizontal.

## Pendências
- Cartões de modalidade (R4, y~1140–1700): o aria só traz o cabeçalho; layout (colunas, quantidade, interações) não medido.
- Lado direito de R10 (provável imagem) e tamanho real da seção.
- Telas desktop 05–07 e celular 02–04 não foram abertas aqui; layouts de R7–R11 no celular são estimados.
- Estado aberto da gaveta, hover de botões, foco, e comportamento dos cookies (aceitar/preferências).
- Autoplay, setas e loop dos carrosséis; número de itens visíveis por breakpoint intermediário (tablet).
- Hrefs reais dos links do desktop (só o celular registra alguns).
- Cores e fontes: não registrados por serem proibidos em modo referência; usar tema do usuário.
- Conteúdo do bloco de contato: dados pessoais mascarados no pacote; usar placeholders.
