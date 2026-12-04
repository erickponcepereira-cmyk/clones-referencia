# Rota: `/?tab-active=dashboard-page` — dashboard

> Spec para reconstrução em modo **referencia**. Medidas vêm do pacote (caixas `[box=x,y,w,h]`). O que não foi medido leva **(estimado)**. Textos, marca, ícones, cores e fontes do original NÃO são copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Tela inicial de um painel administrativo multi-aba (shell com menu lateral, barra superior, abas de módulos e rodapé de contexto). A aba "Dashboard" mostra um feed de comunicados da plataforma para o operador logado, com saudação e data.

## Regiões (de cima para baixo, desktop 1440x900; altura total da página 1453)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | menu lateral (rail de ícones) | x0 y0 · 80×900 | logo no topo (36×34 em x8 y8) com controle de expandir ao lado; itens de 56px de altura (listitem 79×56) empilhados a partir de y58; separador horizontal 47×1 em x16 y186 entre o 2º e o 3º item; cerca de 11 itens; item ativo com fundo claro (estimado); itens de módulo bloqueado exibem cadeado (visto no celular) | fixed top 0, z 1000 |
| R2 | barra superior | x80 y0 · 1360×70 | flex, espaço entre esquerda e direita. Esquerda: seletor de usuário (combobox 176×24 dentro de campo ~224×42, x112) + grupo de 3 botões-ícone 36×36 (x351..465, em pílula 120×42). Direita: botão-ícone de histórico (36×36, desabilitado, x1113) + botão de menu do usuário 256×50 em x1164 y10 (avatar circular com inicial, nome, linha secundária de dado pessoal, chevron) | fixed top 0, z 2000 |
| R3 | faixa de abas abertas | x96 y86 · 1269×55 (+ contador à direita) | tablist; aba ativa 179×55 com ícone, rótulo em caixa alta e botão fechar 19×19 (x240 y104); aba ativa "gruda" no painel (mesmo fundo); faixa de fundo lilás claro (estimado). À direita, selo de contador "n/12" (abas abertas / limite), verde, ~42×14 em x1377 y106 (estimado) | não |
| R4 | painel da aba | x96 y141 · 1328×1256 | cartão branco com cantos arredondados (raio ~16, estimado), padding interno 32 (conteúdo começa em x128) | não |
| R4a | banner de título da página | x128 y173 · 1264×76 (estimado pelo wireframe) | faixa em gradiente da cor da marca, cantos ~24 (estimado); ícone em quadrado arredondado 40×40 + h1 (125×26, x208 y197) | não |
| R4b | sub-abas internas | x128 y269 · 1264×56 | tablist com uma única aba "Feed" (72×56): ícone sobre rótulo em caixa alta, sublinhado na aba ativa | não |
| R4c | área do feed | x128 y341 · 1264×1024 | coluna de conteúdo centralizada, largura máxima 760 (x380..1140); gap vertical 24 entre blocos | não |
| R4c-1 | cabeçalho de saudação | x380 y341 · 760×92 | cartão em gradiente, raio ~24 (estimado), ícone de chat em quadrado 48×48 (x406), h2 (187×24, x470 y366) + subtítulo com data por extenso (187×20, y393); círculos decorativos translúcidos no canto direito | não |
| R4c-2 | cartão de publicação (artigo) | x380 y457 · 760×884 | borda fina lilás, raio ~16 (estimado), filete de gradiente no topo, sombra suave; padding 23. Linha de meta: selo de autoria (pílula) à esquerda + tempo relativo à direita (x1100); h3 título (714×22, y509); divisor horizontal; parágrafo (714×50); h3 de subseção (y633); lista com bolinhas (6 itens, 50–75 de altura cada, recuo 22); h3 de subseção (y1031); lista (1 item, 75); linha com h3 contendo emoji + link (492×19); parágrafo curto (25); botão primário de link externo 269×40 com ícone de seta (y1282) | não |
| R5 | rodapé de contexto | x80 y860 · 1360×40 | flex, espaço entre: esquerda ícone de busca + texto "buscar abas e módulos" com atalho Ctrl+K/Cmd+K em destaque; direita "Conectado em [unidade] - [modalidade]" com nome em negrito + botão pílula "Alterar" 70×22 (x1350 y869) | fixed top 860, z 2000 |
| R6 | toast "PDV selecionado" | x624 y836 · 192×54 | verde sólido, texto + botão fechar 42×42; centralizado horizontalmente, sobrepõe o rodapé | fixed, z 9500 |
| R7 | overlays vazios | 1440×890 (x3) | três contêineres fixos de tela cheia, z 9500 (provavelmente portais de modal/menu, fechados no desktop) | fixed |

Fundo da página: lilás muito claro (estimado) atrás do painel R4. Rolagem: da página (sem rolagem interna); sem overflow horizontal.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| AppShell (rail + topbar + rodapé + área de abas) | R1,R2,R3,R5 | custom (Sidebar) | desktop rail 80; celular drawer 200 | sim |
| SidebarRail / SidebarItem | R1 | Sidebar (ou custom) + Tooltip | normal, ativo, bloqueado (cadeado, visto no celular), separador | sim |
| SeletorUsuario | R2 | Select / Combobox (Command + Popover) | placeholder "selecione o usuário" | sim |
| GrupoBotoesIcone (cadastrar, editar, créditos) | R2 | Button variant ghost size icon | repouso; hover não capturado | sim |
| BotaoHistoricoAbas | R2 | Button ghost icon | desabilitado | sim |
| MenuUsuario | R2 | DropdownMenu + Avatar | fechado (aberto não capturado) | sim |
| TabsDeModulos (abas abertas, fechável, contador n/12) | R3 | Tabs + Badge | ativa com botão fechar; segunda aba vista só no celular | sim |
| BannerPagina | R4a | custom (Card com gradiente) | — | sim |
| SubAbas | R4b | Tabs (underline) | ativa | sim |
| CartaoSaudacao | R4c-1 | Card | — | não |
| CartaoPublicacao (meta, título, corpo rico, listas, link, CTA) | R4c-2 | Card + Badge + Separator + Button | — | provável |
| Selo de autoria | R4c-2 | Badge | com ícone de verificado | sim |
| BotaoPrimarioExterno | R4c-2 | Button default + ícone | repouso (sombra colorida); hover não capturado | sim |
| BarraRodape (busca de módulos, contexto, "Alterar") | R5 | Button + gatilho de Command | — | sim |
| Toast verde | R6 | Sonner / Toast | com fechar | sim |
| PaletaDeComandos (Ctrl+K) | R5 (gatilho) | CommandDialog | só o gatilho visto | sim |
| ModalAvisoCelular | celular | Dialog | aberto no celular | não |

## Conteúdo
- Saudação: "[saudação conforme horário], [primeiro nome]" + data por extenso em pt-BR com dia da semana.
- Banner: título da página ("[título da página]", curto).
- Publicação: selo de autoria [curto], tempo relativo ("3d"), título [~45 car.], parágrafo introdutório [~170 car.], subtítulo em negrito terminado em dois-pontos, lista de 6 itens [80–230 car. cada] com prefixo curto em destaque seguido de ":", segundo subtítulo, lista de 1 item [~230 car.], linha "[emoji] [rótulo]: [URL de documentação]" (link), frase de fechamento [~40 car.], botão CTA "[rótulo curto do vídeo]" com seta de link externo.
- Rodapé: dica de atalho de busca, "Conectado em [unidade] - [modalidade]".
- Toast: "[PDV] selecionado".
- Locale: pt-BR (existem dicionários pt-PT, pt-BR, en e es; a tela usou pt-BR).

## Estados e interações
- Carregamento inicial (desktop): `telas/01.png` mostra o topo; `telas/02.png` mostra o fim do artigo (CTA e fim do painel, margem inferior ~56 abaixo do cartão).
- Aba ativa "Dashboard" com fechar; contador 1/12. No celular o contador é 2/12 e há uma 2ª aba, indicando que abas abrem em fila e são limitadas a 12.
- Toast "PDV selecionado" aparece ao entrar, sobreposto ao rodapé; fechável pelo X.
- Atalho Ctrl+K / Cmd+K e clique no texto do rodapé abrem a busca de abas e módulos (estado aberto não capturado).
- Botão "Alterar" no rodapé troca a unidade/PDV conectado (resultado não capturado).
- Links do artigo e CTA levam a destinos externos.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, nome, sobrenome, e-mail, foto (nullable), is_staff | GET /api/v1/users/users/current/ |
| Pontos de venda | id, nome, canal {nome, presencial/online}, unidade, habilitado | GET /api/v1/sales/points-of-sale/ |
| Configurações | blocos checkouts e events (flags e inteiros de regras) | GET /api/v1/core/settings/ |
| Catálogos (serviços, atividades, salas, instrutores, tipos de crédito, requisitos) | listas paginadas `{count,next,previous,results[]}`; pré-carga, não exibidas nesta tela | GET /api/v1/events/{services,activities,rooms,instructors,credit-types,service-requirements}/ |
| Faturas | late_invoices (número), current_invoice (boolean), valores em texto numérico, URLs (possível aviso de cobrança, não visto) | GET [serviço de pagamento]/api/v3/.../invoice/faturas/ |
| Contratos | lista paginada (vazia) | GET [serviço de pagamento]/api/v3/.../contract/ |
| Textos de dashboard | dicionário de rótulos por idioma (não usado nesta aba) | GET [CDN estático]/dashboard/dash-v3-{locale}.json |
| Publicação do feed | selo/autor, data, título, corpo rico (parágrafos, listas, links), CTA {rótulo, URL} | não identificada nas requisições capturadas — ver Pendências |

## Celular (390)
- Barra superior 390×70: botão hambúrguer (32×34 em x6), grupo de ferramentas reduzido (152×40), indicador 6×6 e avatar-botão 44×44 (só a inicial).
- Menu lateral vira drawer de 200×844, itens 199×56 com ícone e rótulo; módulos sem acesso mostram cadeado; sobrepõe o conteúdo com escurecimento.
- Abas: tablist 297×55 com rolagem horizontal, 2 abas visíveis; contador "2/12" separado.
- Painel da aba: x16, largura 358, altura 2208; coluna única, feed na largura toda.
- Rodapé 390×40 em y804: só "[unidade] - [modalidade]" e botão 19×19 (sem texto de busca e sem "Alterar" em pílula).
- Modal "[aviso: feito para computador]" ocupa 390×844 como overlay: cartão com cabeçalho em gradiente (ícone de notebook, título em 2 linhas, fechar 24×24), 3 parágrafos de aviso, divisor e botão primário "[entendi, continuar]" 182×40 alinhado à direita. Fecha pelo X ou pelo botão. Ver `390x844/telas/01.png`.
- Toast verde 192×54 em x99 y780, centrado sobre o rodapé.

## Navegação
- Rail lateral: cada item abre um módulo como nova aba na faixa R3 (destino por query `tab-active=[slug]`; rotas internas não mapeadas aqui). O item ativo é "dashboard".
- Menu do usuário: [perfil/sair] (não capturado).
- Links do artigo: URLs externas (nova aba, estimado).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: rail 80px fixo, topbar 70px fixa, rodapé 40px fixo, faixa de abas com contador n/12, banner de título, sub-aba única, coluna do feed centralizada com largura máxima 760, cartão de saudação 760×92, cartão de publicação com meta/título/listas/CTA, toast verde sobre o rodapé, modal de aviso no celular.
- Tipografia medida: corpo 14.5px/24.94px peso 400; subtítulos 14.5px peso 700; título do cartão 16px peso 700; rótulos pequenos 13px peso 400/600; sans geométrica (família do original não copiada; escolher equivalente livre).

## Pendências
- Cores, raios e sombras exatos (o pacote não os mediu): definir tokens próprios da marca do usuário.
- Estados não capturados: hover/focus de itens do rail e botões, menu do usuário aberto, combobox de usuário aberto, paleta Ctrl+K aberta, diálogos de cadastrar/editar usuário e créditos, troca de PDV ("Alterar"), fechar aba, limite de 12 abas, histórico de abas (desabilitado: quando habilita?).
- Estados vazio, carregando (skeleton) e erro do feed: não vistos.
- Origem do conteúdo do feed e paginação/rolagem infinita: não identificadas.
- Rótulos dos ~11 itens do rail no desktop (só ícones) e quais são bloqueados por permissão.
- Regra do modal de aviso no celular (por viewport ou user agent; persistência do "entendi").
- Aviso de fatura (late_invoices/current_invoice): provável banner condicional não visto.
- Conteúdo dos três overlays fixos z 9500 de 1440×890.
- Troca de idioma (pt-PT/pt-BR/en/es): não vista.
