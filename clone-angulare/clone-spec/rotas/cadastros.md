# Rota: `/?tab-active=registers-hub` — cadastros

> Spec para reconstrução em modo REFERENCIA. Medidas vêm do pacote (caixas `[box=x,y,w,h]`) e das telas de captura; o que não foi medido leva **(estimado)**. Textos, marca, ícones, cores e fontes do original não são copiados: use rótulos genéricos e a marca do usuário.

## Propósito
Hub de cadastros do painel administrativo: uma página de atalhos agrupados por assunto (estrutura, oferta, catálogo, sessões, treinos, financeiro, administração) que leva o gestor a cada tela de configuração do negócio. Itens sem permissão aparecem esmaecidos com cadeado.

## Regiões (de cima para baixo, desktop 1440x900)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | coluna: logo (36×34 em x8,y8), 2 itens, separador (47×1 em y186), ~9 itens; cada item 79×56, ícone em quadrado arredondado ~40×40 (estimado); item ativo com fundo claro | fixed top 0, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex, esquerda: select de usuário (176×24 em x126,y23) + grupo de 3 botões-ícone 36×36 (x351/389/427, y17) num contêiner 120×42; direita: botão de histórico desabilitado 36×36 (x1113) e botão de menu do usuário 256×50 (x1164,y10) com avatar redondo, nome e seta | fixed top 0, z 2000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | tablist horizontal; abas de 144–179 de largura e 48 de altura (y93), cada uma com ícone, rótulo em caixa alta e botão fechar 19×19; aba ativa 172×55 (y86) encostada no painel, com fundo igual ao do painel | rola junto com a página |
| R3b | contador de abas | canto direito da faixa, ~x1375 y113 (estimado) | selo pequeno com ícone e "n/12" (abas abertas / limite) | — |
| R4 | painel da aba | x96 y141 · 1328×1203 (altura total do conteúdo; página 1400) | cartão branco, cantos arredondados (~16, estimado), padding lateral ~40 (conteúdo de x136 a x1384) | — |
| R5 | banner de título | x136 y181 · 1248×105 (medido na imagem) | fundo escuro com gradiente, cantos ~16; à esquerda: ícone em quadrado 40×40, h1 (539×26 em x220,y211) e parágrafo de apoio (539×18 em y238); à direita: campo de busca 184×34 (x1172,y217) com ícone de lupa e placeholder | — |
| R6 | grade de grupos | x136 y310 · 1248×~1000 | 3 colunas de largura igual (~403 cada: x136, x559, x982), gap ~20; dentro de cada coluna os cartões de grupo empilham com gap ~20 e altura conforme o conteúdo (masonry por coluna, não grade de linhas) | — |
| R7 | barra inferior | x80 y860 · 1360×40 | flex space-between: à esquerda lupa + texto "buscar abas e módulos" com atalho Ctrl/Cmd+K em destaque (link); à direita "conectado em [unidade]" (nome em negrito) + botão pílula "Alterar" 70×22 | fixed bottom, z 2000 |
| R8 | toast de confirmação | x624 y836 · 192×54 | verde, texto + botão fechar 42×42, centralizado sobre o painel, acima da barra inferior | fixed, z 9500 |

### Distribuição dos grupos na grade (R6)
- Coluna 1 (x136): "Estrutura: espaços" (y310, ~340 alto, 4 itens) e "Estrutura: oferta" (y672, 5 itens).
- Coluna 2 (x559): "Produtos & catálogo" (y310, 6 itens), "Sessões & agenda" (y795, 4 itens), "Treinos" (y~1157, 1 item).
- Coluna 3 (x982): "Financeiro" (y310, 7 itens), "Administração" (y~880, 3 itens).
- Cabeçalho de cada grupo: h2 de ~347×60 (x181/604/1026), com ícone colorido + título em caixa alta, peso alto (800), 12px, letter-spacing ~0.8px, e linha divisória fina com degradê abaixo.
- Item: linha de ~70 de altura (passo medido ~70–80 conforme o número de linhas da descrição): ícone em quadrado arredondado ~32×32 à esquerda (x+16), título 15px/19.5px peso 600, descrição 12px/16.8px peso 400 em até 3 linhas, cadeado pequeno alinhado ao topo direito quando bloqueado. Itens livres: título e descrição em cor escura plena; bloqueados: opacidade ~0.4 (estimado).
- Cartão de grupo: borda 1px bege claro, cantos ~14, padding ~16 (estimado).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| ShellLateral (sidebar de módulos) | R1 | custom (Sidebar) | item normal, ativo, com cadeado; no celular vira gaveta | sim |
| ShellCabecalho | R2 | custom | desktop; celular reduzido | sim |
| SeletorUsuario | R2 | Select / Combobox | vazio com placeholder | sim |
| BotaoIcone | R2 | Button (variant ghost, size icon) | default, desabilitado | sim |
| MenuUsuario | R2 | DropdownMenu + Avatar | fechado (aberto não visto) | sim |
| AbasDoPainel | R3 | Tabs (customizada, abas fecháveis) | normal, ativa (selecionada, maior), com botão fechar | sim |
| ContadorAbas | R3b | Badge | "n/12" | sim |
| BannerHub | R5 | custom (Card) | com campo de busca embutido | provável (outros hubs) |
| CampoBusca | R5 | Input com ícone | vazio com placeholder; digitado não visto | sim |
| GrupoCadastros | R6 | Card (+ CardHeader) | título com ícone; lista de itens | sim |
| ItemCadastro | R6 | custom (link/botão em linha) | liberado, bloqueado (esmaecido + cadeado), com selo "Em breve", com selo "Experimental" | sim |
| SeloInline | R6 | Badge (outline) | "em breve", "experimental" | sim |
| BarraInferior | R7 | custom | com busca global e unidade ativa | sim |
| BotaoPilula | R7 | Button (size sm, rounded-full) | default | sim |
| ToastSucesso | R8 | Sonner / Toast | sucesso com botão fechar | sim |
| ModalAviso | celular | Dialog | aberto no carregamento | sim |

## Conteúdo
Referência: só função e comprimento aproximado.
- h1: [título da página], 1 palavra. Subtítulo: [frase de apoio], ~90 caracteres.
- Placeholder da busca: [rótulo curto de busca].
- 7 grupos: [título do grupo] em caixa alta, 1–3 palavras; ao todo 30 itens: 4 + 5 + 6 + 4 + 1 + 7 + 3.
- Cada item: [nome do cadastro] (1–4 palavras) + [descrição de uma frase, 40–110 caracteres].
- Itens com selo: 1 "em breve" (grupo espaços), 1 "experimental" (grupo treinos).
- Itens liberados no usuário capturado: 4 (um em oferta, um em sessões, um em financeiro, um em administração); os demais bloqueados. O reconstrutor deve tornar isso função de permissões, não fixo.
- Barra inferior: [dica de busca global] + atalho; [rótulo "conectado em"] + [nome da unidade/PDV ativo].
- Toast: [mensagem de ponto de venda selecionado].

## Estados e interações
- Carregamento padrão (captura): aba "Cadastros" selecionada, hub visível, toast verde presente. Imagens: `captura/cadastros/1440x900/telas/01.png` (topo) e `02.png` (fim da página, rolada).
- Clique em item liberado → abre o módulo correspondente (provavelmente como nova aba na faixa R3 — a faixa tem limite 12, aqui 5/12). Destino não observado.
- Item bloqueado → cadeado; comportamento ao clicar não observado.
- Aba fechável pelo "x"; histórico de abas (botão desabilitado nesta captura).
- Busca (R5) filtra os itens dos grupos (função inferida pelo placeholder; não exercitada).
- Atalho Ctrl/Cmd+K abre busca global de abas e módulos (R7).
- Toast fecha pelo botão; auto-fechar não observado.
- Rolagem: é a página que rola (altura 1400), sem rolagem interna; barra lateral, cabeçalho e barra inferior ficam fixos.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, email, first_name, last_name, is_staff (nome mostrado no menu; inicial no avatar) | GET {api}/users/users/current/ |
| Configurações do negócio | blocos checkouts, events (flags e parâmetros; provável condicionante de itens) | GET {api}/core/settings/ |
| Pontos de venda | id, enabled, name, slug, channel_info{is_presential,is_online}, unit | GET {api}/sales/points-of-sale/ |
| Unidades/salas | id, unit_detail{name, location_detail{name}, timezone, city, state} | GET {api}/events/rooms/ |
| Atividades | id, name, slug, use_as_filter | GET {api}/events/activities/ |
| Serviços | id, name, has_instructor, has_level, allows_deferred_payment | GET {api}/events/services/ |
| Profissionais | id, name, activity[], show_in_instructors_page | GET {api}/events/instructors/ |
| Tipos de crédito | id, name, priority, units[] | GET {api}/events/credit-types/ |
| Requisitos de serviço | lista (vazia na captura) | GET {api}/events/service-requirements/ |
| Contratos | lista (vazia) | GET {pay-api}/contract/ |
| Faturas do tenant | late_invoices, current_invoice, max_days_overdue, total_amount_overdue, total_amount_current | GET {pay-api}/invoice/faturas/ |
| Textos do dashboard | dicionário i18n por idioma (pt-BR, pt-PT, es, en) | GET {static}/dashboard/dash-v3-{locale}.json |

Observação: os dados acima são carregados pelo shell (e pelo painel vizinho "Dashboard"); a lista de 30 itens do hub é estática, mas os cadeados dependem de permissão/plano — a fonte dessa permissão não aparece nas respostas capturadas (pendência). Formato de listas: paginado `{count, next, previous, results[]}`.

## Celular (390x844)
- Barra lateral vira gaveta oculta (200×844) aberta por botão hambúrguer (32×34 em x6,y18) no cabeçalho de 70 de altura; itens 199×56, só ícone + rótulo.
- Cabeçalho: hambúrguer, barra de ferramentas, indicador pequeno e avatar-botão 44×44 (x340); o seletor de usuário some.
- Abas: faixa 293 de largura com rolagem horizontal (abas fora da tela em x negativo); contador "10/12".
- Painel R4: x16 w358, altura 3288 — banner e grupos empilham em **1 coluna** (ordem: espaços, oferta, produtos, sessões, treinos, financeiro, administração — ordem exata não vista, estimado).
- Barra inferior reduzida a 390×40 (y804): só nome da unidade e botão-ícone 19×19; sem texto de busca.
- Toast 192×54 centralizado (x99,y780).
- Modal bloqueante ao abrir (dialog 390×844, cartão ~342 de largura com cantos ~24): cabeçalho colorido com ícone de computador, título (2 linhas) e botão fechar 24×24; corpo com 3 parágrafos (aviso de que o produto é pensado para desktop); rodapé com divisor e botão primário "[confirmar e continuar]" 182×40 alinhado à direita. Fundo escurecido, sidebar visível atrás. Imagem: `captura/cadastros/390x844/telas/01.png`.

## Navegação
- Item de cadastro liberado → rota do módulo (destinos não capturados; abrem como aba interna). Mapeamento 1:1 a decidir fora desta rota.
- Abas Dashboard, Vender, Clientes, Vendas → outras abas do mesmo shell (query `tab-active`).
- Itens da barra lateral → módulos principais.
- Botão "Alterar" (R7) → troca de unidade/PDV ativo.
- Menu do usuário → perfil/sair (não visto).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Shell fixo (lateral 80, cabeçalho 70, barra inferior 40) com painel branco arredondado entre eles.
- Banner + 3 colunas de grupos com os 7 grupos e 30 itens, na distribuição acima, com ordem dos itens preservada.
- Itens liberados vs bloqueados (cadeado + esmaecido) guiados por dado, selos "em breve"/"experimental".
- Mobile: 1 coluna, gaveta lateral, modal de aviso na primeira abertura.

## Pendências
- Hover, foco e clique em itens (liberado e bloqueado) não foram capturados.
- Busca digitada, estado vazio de busca e comportamento de filtro.
- Menu do usuário aberto, seletor de usuário aberto, busca global Ctrl+K.
- Destinos de cada item e como abrem (nova aba vs rota).
- Regra exata de permissão/plano que gera os cadeados (não visível nas respostas).
- Cores, gradiente do banner e tipografia: não copiar; definir pelo design da marca do usuário.
- Ordem exata dos grupos no celular e medidas dos cartões em 390.
- Auto-dismiss do toast; persistência do modal de aviso após "continuar".
- Tema escuro e idiomas (o app tem dicionários pt-BR, pt-PT, es, en).
