# Rota: `/?tab-active=users-prospecto` — users-prospecto

> Spec para reconstrução em modo referência. Medidas vêm das caixas do pacote (desktop 1440x900, celular 390x844). O que não foi medido leva **(estimado)**. Textos, marca, ícones e cores do original não são copiados; use rótulos genéricos e a marca do usuário.

## Propósito
Formulário de cadastro rápido de prospecto (lead) dentro de um painel administrativo com abas internas. O operador informa dados de contato, escreve uma nota para o CRM e, opcionalmente, envia um link de autocadastro. A tela é uma aba dentro de um shell multi-abas.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | logo no topo (36×34 em x8 y8); itens de 79×56 empilhados a partir de y58; separador horizontal 47×1 em y186 (x16) dividindo 2 itens fixos de 9 itens de módulo; ~11 itens no total, item ativo destacado | fixed top 0, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex: seletor de usuário (combobox 176×24 em x126) + grupo de 3 botões de ícone (36×36, toolbar 120×42 em x348) à esquerda; à direita botão de histórico desabilitado (36×36, x1113) e botão de menu do usuário 256×50 em x1164 (avatar circular + nome + chevron) | fixed top 0, z 2000 |
| R3 | faixa de abas | x96 y86 · 1267×55 | abas lado a lado: 179, 191 e 282 px de largura, altura 48 (selecionada 55, sobe 7px e se funde ao painel); cada aba: ícone + rótulo em caixa alta + botão fechar 19×19; à direita contador de abas "n/12" (badge pequeno, estimado ~45×14 em x1375 y106) | — |
| R4 | painel da aba | x96 y141 · 1328×659 | cartão branco com raio ~12 (estimado), padding interno 16; conteúdo em coluna | — |
| R4a | banner de título | x112 y157 · 1296×84 (estimado a partir do wireframe) | faixa com gradiente roxo e raio ~16; ícone em quadrado arredondado 40×40 em x136; h1 (421×26 em x192 y175) + parágrafo de apoio (421×20 em y203), texto claro | — |
| R4b | alerta informativo | x112 y277 · 1296×44 | linha com ícone de info circular à esquerda, fundo azul claro, texto de uma linha | — |
| R4c | cartão "Dados" | x112 y337 · 1296×238 (estimado) | título de seção em caixa alta com ícone (y~367); grade de 2 colunas de 593 px, gap ~42 (colunas em x146 e x781); linha 1: Nome / CPF (altura 40, y391); linha 2: [DDI 188 + Celular 384 = 593] / E-mail (y451); linha 3: Notas, largura total 1228, y511 | — |
| R4d | cartão "Enviar link" | x112 y591 · 1296×193 (estimado) | título de seção em caixa alta com ícone; linha de opção (switch 32×20 em x140 y661 + título + subtítulo) ocupa a metade esquerda (~593×52, x133 y645); linha divisória em y714; rodapé de ações alinhado à direita | — |
| R4e | ações | y727 · botões à direita | "Limpar" 83×36 (x1121, contorno) e "Cadastrar prospecto" 176×36 (x1211, preenchido), gap 7 | — |
| R5 | rodapé de status | x80 y860 · 1360×40 | esquerda: ícone de busca + texto de atalho (⌘K / Ctrl+K) abre a busca de abas; direita: texto "Conectado em [unidade]" + botão pílula "Alterar" 70×22 (x1350 y869) | fixed bottom, z 2000 |
| R6 | toast | x624 y836 · 192×54 | caixa verde com texto de confirmação e botão fechar 42×42 (x766) | fixed, z 9500, centralizado (estimado) |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de módulos | R1 | custom (Sheet no celular) | item padrão, item ativo (fundo claro), item bloqueado com cadeado, separador | sim |
| Cabeçalho do app | R2 | custom | desktop; celular com hambúrguer | sim |
| Seletor de usuário | R2 | Combobox (Popover+Command) | vazio com placeholder | sim |
| Botão de ícone em grupo | R2 | Button (size icon) + ToggleGroup visual | default; desabilitado (histórico) | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado (aberto não visto) | sim |
| Abas internas fecháveis | R3 | Tabs (custom, com botão fechar) | selecionada, não selecionada, hover (não visto) | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Banner de título de página | R4a | custom (Card) | gradiente, ícone, título, subtítulo | sim |
| Alerta informativo | R4b | Alert | variante info | sim |
| Cartão de seção com título | R4c, R4d | Card | título em caixa alta com ícone | sim |
| Campo de texto com rótulo flutuante | R4c | Input (+ Label) | vazio (placeholder = rótulo); foco/erro não vistos | sim |
| Campo de telefone com DDI | R4c | Select/Combobox + Input | bandeira + prefixo, botão limpar (24×24), seta; celular ao lado | sim |
| Campo de notas | R4c | Input ou Textarea de 1 linha (24 px de área útil, estimado) | vazio | não |
| Linha de opção com switch | R4d | Switch + Label | desligado e desabilitado | não |
| Botões de ação | R4e | Button | outline ("Limpar"), default ("Cadastrar") | sim |
| Rodapé de status | R5 | custom | texto + botão pílula | sim |
| Toast com fechar | R6 | Sonner/Toast | sucesso (verde) | sim |
| Diálogo de aviso de dispositivo | celular | Dialog | cabeçalho colorido, corpo em 3 parágrafos, botão de confirmação | sim |

## Conteúdo
- h1: nome da página (curto, ~21 caracteres) e subtítulo de uma linha (~65 caracteres) explicando a função.
- Alerta: uma frase (~110 caracteres) dizendo que o prospecto entra no CRM como lead e é marcado convertido na primeira compra.
- Títulos de seção: [dados do prospecto], [enviar link de cadastro], em caixa alta.
- Campos: [nome], [CPF], [DDI], [celular], [e-mail], [notas para CRM]; opção [e-mail] com subtítulo curto ("para o e-mail informado").
- Botões: [limpar], [cadastrar prospecto]. Toast: [confirmação de PDV selecionado].
- Tipografia dominante medida: 14/20 peso 400 (letter-spacing 0.25), 13/19.5 peso 500, 12/18 peso 700 caixa alta com letter-spacing 0.72 (títulos de seção e abas), 14/21 peso 700.

## Estados e interações
- Estado observado: formulário vazio, aba "Cadastro" ativa entre outras duas abas abertas; switch de e-mail desligado e desabilitado (provável habilitação quando o e-mail for preenchido, não confirmado). Imagem: `captura/users-prospecto/1440x900/telas/01.png`.
- Fechar aba: botão 19×19 em cada aba; clicar na aba troca o painel (URL usa `tab-active`).
- Busca de abas e módulos: atalho Ctrl/⌘+K ou clique no rodapé.
- Toast "PDV selecionado" aparece ao carregar, com botão fechar.
- Limpar: zera os campos (estimado). Cadastrar: envia o formulário (resposta não capturada).
- Celular: diálogo modal de aviso na entrada com botão de confirmar e botão fechar; sidebar aparece como gaveta de 200 px (imagem `390x844/telas/01.png`).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, email, first_name, last_name, mobile_phone, cpf, is_staff | GET /api/v1/users/users/current/ |
| Configurações | checkouts.require_cpf_on_purchase, require_mobile_on_purchase, point_of_sale, enabled_payment_methods | GET /api/v1/core/settings/ |
| Ponto de venda | id, enabled, name, slug, unit, channel_info{is_presential,is_online} | GET /api/v1/sales/points-of-sale/ |
| Unidade/sala | id, unit_detail{name,city,state,timezone} (exibe unidade atual no rodapé) | GET /api/v1/events/rooms/ |
| Faturas do tenant | late_invoices, current_invoice, total_amount_overdue | GET /api/v3/.../invoice/faturas/ |
| Catálogos do dashboard (não usados diretamente na tela) | serviços, instrutores, atividades, tipos de crédito | GET /api/v1/events/{services,instructors,activities,credit-types}/ |
| Textos i18n | dicionários por idioma (pt-BR, pt-PT, en, es) | GET /dashboard/dash-v3-{locale}.json |
| Prospecto (a criar) | nome, cpf, ddi, celular, email, notas, enviar_link_email (boolean) | POST (endpoint não capturado) |

## Celular (390)
- Cabeçalho 390×70: botão hambúrguer 32×34 em x6, toolbar compacta, avatar-botão 44×44 à direita (sem nome).
- Sidebar vira gaveta 200×844 com rótulos ao lado dos ícones (itens 199×56).
- Rodapé 390×40: só a unidade conectada + botão de ação 19×19; atalho de busca some.
- Faixa de abas rola horizontalmente (abas fora da vista em x negativo; contador "12/12"); painel 358 de largura (x16).
- Diálogo bloqueante 342 de largura cobrindo a tela: cabeçalho colorido com ícone, título e fechar (24×24), 3 parágrafos (294 px de largura), botão primário 182×40. O formulário atrás não foi capturado em celular (estimado: colunas empilham em 1).
- Toast 192×54 centralizado em y780.

## Navegação
- Aba "Dashboard" e "Novo Cliente" (abas irmãs abertas); demais abas vistas no celular: lista de prospectos, planos, reservas pendentes, profissionais, recorrências, turmas, permissões, fechamento de caixa, assinaturas. Destinos não capturados; rotas por `?tab-active=<slug>`.
- Itens da sidebar levam a módulos (destinos não mapeados).
- "Alterar" no rodapé troca a unidade conectada.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff.mjs (referência: wireframe <= 20%).
- Obrigatórios: sidebar 80 px, cabeçalho 70, rodapé 40, faixa de abas com selecionada fundida ao painel, banner, alerta, dois cartões, grade 2 colunas com DDI+celular na mesma linha, notas em largura total, switch desabilitado, dois botões alinhados à direita, toast fixo, diálogo no celular.

## Pendências
- Estados de foco, erro, validação (CPF, e-mail) e preenchido não capturados.
- Quando o switch habilita; efeito do "Limpar"; resposta/erro do cadastro.
- Menu do usuário, seletor de usuário, DDI e menus abertos; comportamento de hover.
- Endpoint de criação de prospecto e regras (CPF obrigatório?).
- Layout do formulário no celular sem o diálogo; cores/tokens (não copiar; definir da marca do usuário).
- Altura exata dos cartões e banner (estimados do wireframe).
