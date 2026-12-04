# Rota: `/?tab-active=pdv` — vender

> Spec para reconstrução em modo **referencia**. Medidas vêm das caixas do pacote (desktop 1440x900, altura de página 935). O que não foi medido leva **(estimado)**. Textos, marca, ícones, cores e fontes do original NÃO são copiados: usar rótulos genéricos e a marca do usuário.

## Propósito
Tela de PDV (ponto de venda) de um painel administrativo multi-aba: o operador escolhe um cliente, uma categoria de produto, adiciona itens ao carrinho e finaliza a venda. Usada por atendentes de balcão.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | sidebar de navegação (só ícones) | x0 y0 · 80×900 | logo 36×34 em (8,8); itens 79×56 empilhados a partir de y58; separador 47×1 em y186 após o 2º item; ~11 itens; um item ativo destacado | fixed left, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | esquerda: seletor de cliente (combobox 176×24 em x126) + barra de 3 botões de ação 36×36 (x348, largura 120); direita: botão desabilitado de histórico 36×36 (x1113) + menu de usuário 256×50 (x1164: avatar circular + nome + chevron) | fixed top, z 2000 |
| R3 | barra de abas de trabalho | x96 y86 · 1267×55 | abas 145-179 de largura, cada uma com rótulo e botão fechar 19×19; aba ativa 55 de altura (fundida ao painel), inativa 48; à direita contador "n/limite" de abas abertas (x~1375, y~113) | — |
| R4 | painel da aba | x96 y141 · 1328×738 | fundo claro, cantos arredondados; padding ~16 | — |
| R4a | banner da página | x112 y157 · 1296×84 | faixa de destaque arredondada (~16, estimado), chip de ícone 40×40 (x137) à esquerda, h1 (398×26 em x192 y175) e subtítulo (398×20 em y203) | — |
| R4b1 | passo 01 "escolha a categoria" | x112 y305-395 · 851 | selo numérico circular 34×34 (x128 y305) + h3 (240×32 em x174); abaixo tablist segmentada 833×32 em (129,363) com 5 abas (larguras 202, 191, 107, … separadores finos) | — |
| R4b2 | passo 02 "planos e produtos" | x112 y428-818 · 851 | cabeçalho: selo 34×34 (y433) + h3 224×32; à direita input de busca 164×40 (x650 y429, com lupa) e botão secundário 124×42 (x839 y428). Abaixo, cartão de lista ~835×335 (x129 y484) com 4 linhas de ~83 de altura divididas por linhas finas | — |
| R4c | coluna direita, passo 03 carrinho | x984 y286 · 424×~553 | cartão com borda fina e raio pequeno; selo 34×34 (x1004 y326) + h3 107×32; área do carrinho 383×117 (x1004 y415) com texto centralizado de vazio; botão largo 383×36 (x1004 y588), desabilitado | — |
| R5 | barra inferior | x80 y860 · 1360×40 | esquerda: lupa + texto de atalho (⌘K / Ctrl+K); direita: texto "conectado em [unidade]" + botão pill 70×22 (x1350 y869) | fixed bottom, z 2000 |
| R6 | toast de confirmação | x624 y836 · 192×54 | caixa verde sólida, texto curto + botão fechar 42×42; centralizado horizontalmente | fixed, z 9500 |

Grade: coluna esquerda ~851 + gap ~21 + coluna direita ~424 dentro de 1296 úteis (estimado, ~2/3 e 1/3).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de ícones | R1 | Sidebar (modo icon) | item ativo com fundo claro; alguns com cadeado; botão expandir no topo | sim |
| Seletor de cliente | R2 | Popover + Command (combobox) | placeholder, seta | sim |
| Grupo de botões de ação | R2 | Button ghost icon + Tooltip | 3 botões 36×36 sobre fundo agrupado | sim |
| Menu de usuário | R2 | DropdownMenu + Avatar | avatar com inicial, nome, chevron | sim |
| Botão de histórico | R2 | Button ghost icon | disabled | sim |
| Aba de trabalho fechável | R3 | Tabs (custom com botão fechar) | ativa, inativa | sim |
| Contador de abas | R3 | Badge | verde, "n/12" | sim |
| Banner de página | R4a | custom (Card) | fundo de destaque com token de marca do usuário | sim |
| Selo de passo | R4b/R4c | Badge circular custom | numerado 01/02/03 | sim |
| Tabs de categoria segmentadas | R4b1 | Tabs | selecionada preenchida; demais só texto com separador; 5 itens | não |
| Campo de busca | R4b2 | Input + ícone | placeholder | sim |
| Botão secundário | R4b2 | Button outline | default | não |
| Linha de produto | R4b2 | custom (item em Card) | miniatura circular ~48 (placeholder), 2 ícones de atributo, nome, preço, metadados (créditos, validade), botão à direita | não |
| Botão Adicionar | R4b2 | Button | 153×44, ícone de carrinho + rótulo; hover estimado: escurece | sim |
| Carrinho | R4c | Card | vazio (cheio não observado) | não |
| Botão Finalizar | R4c | Button | disabled, largura total, altura 36 | sim |
| Busca global | R5 | Command (CommandDialog) com trigger | texto + atalho | sim |
| Botão Alterar unidade | R5 | Button size sm, pill | default | sim |
| Toast | R6 | Sonner | sucesso com fechar | sim |
| Aviso de uso no celular | overlay | Dialog | ver Celular | sim |

## Conteúdo
Referência: só função e comprimento aproximado.
- Banner: título curto (~6 car.) e subtítulo descritivo (~55 car.).
- Passo 01: título (~20 car.); 5 rótulos de categoria (10 a 25 car.); a primeira selecionada.
- Passo 02: título (~18 car.); placeholder de busca (~9 car.); botão secundário (~10 car.).
- Linha de produto: nome (~10-20 car.), preço "R$ 0,00", quantidade de créditos (inteiro), validade ("n mês/dias").
- Carrinho: título (~8 car.), texto de vazio (~13 car.), botão final (~9 car.).
- Rodapé: dica de busca global com atalho; "conectado em [unidade - canal]".
- Toast: "[ponto de venda] selecionado" (~15 car.).

## Estados e interações
- Padrão (`captura/vender/1440x900/telas/01.png`): categoria 1 ativa, 4 produtos, carrinho vazio, finalizar desabilitado, toast verde visível.
- Trocar categoria filtra a lista do passo 02 (inferido; só a primeira foi capturada).
- Busca filtra por nome (inferido).
- Adicionar insere item no carrinho e habilita finalizar (inferido, não capturado).
- Toast tem botão fechar.
- Abas de trabalho: clicar troca de módulo; X fecha; contador limita a 12 abas.
- Ctrl/⌘+K abre busca global de abas e módulos.
- Celular: aviso modal (`captura/vender/390x844/telas/01.png`).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Serviço | id, name, has_instructor, has_level, allows_deferred_payment, brand_list[] | GET /api/v1/events/services/ |
| Tipo de crédito | id, name, description, priority, units[], tags[] | GET /api/v1/events/credit-types/ |
| Ponto de venda | id, enabled, name, slug, channel, channel_info{is_presential,is_online}, unit, can_sell_products_on_categories[] (6 ids, provável ligação com as categorias), pay_customer, public_key | GET /api/v1/sales/points-of-sale/ |
| Configurações de checkout | allow_free_orders, require_cpf_on_purchase, require_mobile_on_purchase, require_address_on_purchase, minimum_checkout_total, enabled_payment_methods{creditcard,pix}, point_of_sale, giftcard | GET /api/v1/core/settings/ |
| Usuário atual | id, email, first_name, last_name, is_staff | GET /api/v1/users/users/current/ |
| Unidade/sala | id, unit, unit_detail{name, slug, timezone, is_default, address} | GET /api/v1/events/rooms/ |
| Atividade, instrutor | id, name, slug (carregados, não visíveis na tela) | GET /api/v1/events/activities/ , /instructors/ |
| Contrato, fatura | late_invoices, current_invoice, total_amount_overdue (não visíveis) | GET /api/v3/.../contract/ , /invoice/faturas/ |
| Produto do plano | forma NÃO capturada: nome, preço (decimal), créditos (int), validade (dias), categoria, imagem opcional, 2 flags | endpoint não aparece no pacote |
| Carrinho | itens[], total | estado local (estimado) |

Há também JSONs estáticos de textos por idioma (pt-BR, pt-PT, en, es): apenas i18n.

## Celular (390)
- Cabeçalho 390×70: hambúrguer 32×34 (x6), barra de ações 152×40 (x44), indicador pequeno, avatar 44×44 à direita (x340); seletor de cliente e nome do usuário somem.
- Sidebar vira drawer 200×844 (itens 199×56, ícone + rótulo) sobre overlay escurecido.
- Barra de abas rola horizontalmente (297 visíveis; 8 abas, contador 8/12). Aba ativa 145×55.
- Painel de aba 358 de largura, altura 1488: colunas empilham (banner, passos 01-02, carrinho abaixo; estimado).
- Rodapé 390×40: só nome da unidade + botão ícone 19×19.
- Dialog de aviso 390×844 (cartão ~342×540 centralizado; cabeçalho com ícone de computador, título e fechar 24×24; 3 parágrafos de 48 a 168 de altura; botão de confirmar 182×40 à direita). Aparece ao abrir no celular.
- Toast 192×54 em y780.

## Navegação
- Abas de trabalho (Dashboard, Vender e, no celular, mais 6 módulos) → rotas irmãs `/?tab-active=<slug>` (slugs exatos não capturados).
- Itens da sidebar → módulos do painel.
- Botão "Alterar" → troca de unidade (destino não capturado).
- Menu de usuário → perfil/sair (conteúdo não capturado).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: sidebar de ícones, cabeçalho com seletor de cliente, abas fecháveis com contador, banner, 3 passos numerados, 5 categorias, lista de 4 produtos com botão de adicionar, carrinho vazio com finalizar desabilitado, barra inferior fixa, toast, aviso modal no celular.

## Pendências
- Carrinho com itens, totais, remoção e fluxo de finalizar (pagamento, cliente obrigatório) não capturados.
- Conteúdo das outras 4 categorias; busca sem resultado; carregando/erro.
- Endpoint e forma dos produtos/planos (não está entre as requisições listadas).
- Significado exato dos 2 ícones de atributo e do ícone de crédito por linha.
- Dropdown do seletor de cliente, menu de usuário, modais de cadastrar/editar usuário e créditos.
- Hover/focus, animações, sombras e raios exatos (estimado).
- `telas/02.png` desktop e segunda tela de celular não foram abertas.
- Regras de permissão (itens com cadeado na sidebar) e limite de 12 abas.
