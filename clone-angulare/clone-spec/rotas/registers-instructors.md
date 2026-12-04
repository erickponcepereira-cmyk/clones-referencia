# Rota: `/?tab-active=registers-instructors` — registers-instructors

> Spec para reconstrução (modo referência). Medidas vêm do pacote ([box=x,y,w,h], desktop 1440x900). O que não foi medido leva **(estimado)**. Textos genéricos, marca do usuário.

## Propósito
Tela de listagem e gestão de profissionais (instrutores) dentro de um painel administrativo com abas de módulos. Mostra contadores de resumo, filtros e uma grade de dados (agrupável, ordenável) com foto, nome, unidades e atividades de cada profissional. Usada por equipe administrativa em desktop.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | Barra lateral de módulos | x0 y0 · 80×900 | coluna de ícones (itens 79×56, passo 56), logo 36×34 no topo (x8 y8), separador 47×1 em y186; itens com ícone em tile arredondado, gradiente roxo (estimado) | fixed, top 0, z 1000 |
| R2 | Cabeçalho | x80 y0 · 1360×70 | flex: seletor de usuário (combobox 176×24 em x126) + grupo de 3 botões de ação 36×36 (x348, 120×42, fundo suave); à direita: botão de histórico desabilitado (42×42, x1110) e menu do usuário (256×50, x1164) com avatar circular, nome e chevron | fixed, top 0, z 2000 |
| R3 | Faixa de abas de módulos | x96 y86 · 1268×55 | tablist horizontal com rolagem (abas 48px de altura, largura 144 a 374 conforme rótulo, ícone + rótulo caixa-alta + botão fechar 19×19); aba ativa 55px, destacada, cor de acento; setas esquerda/direita nas pontas; contador "7/12" (selo verde) à direita, x1376 | — |
| R4 | Painel da aba (cartão branco) | x96 y141 · 1328×1076 | cartão branco com cantos arredondados (raio ~16, estimado) sobre fundo lavanda claro; padding interno 40 (conteúdo começa em x136/x176) | rola com a página |
| R4a | Banner de título | x136 y177 · 1248×193 (estimado pelas capturas) | gradiente azul para ciano, cantos ~24; h1 "Profissionais" (591×37, x176 y209, branco, negrito ~32px estimado), subtítulo (591×24, y254); linha de botões em y302 altura 36: Filtros (112), Atualizar (131), Exportar com seta (161, x730), Mesclar (contorno), Adicionar (sólido branco, texto de acento) | — |
| R4b | Cartões de resumo | x136 y410 · 1248×76 | 4 cartões iguais em linha (~312 cada), borda esquerda colorida (verde, laranja, laranja, cinza); ícone + número grande + legenda | — |
| R4c | Barra de filtro | x136 y503 · 1248×58 | campo "Filtro amplo" (232×36 em x187 y514, ícone de busca) à esquerda; à direita grupo segmentado Ativo (78×29) / Inativo (87×29), x1203 y518, selecionado em roxo | — |
| R4d | Área de agrupamento de linhas | x136 y577 · 1248×~48 | faixa cinza clara com ícone e texto de dica "arraste colunas aqui" (listbox 288×18) | — |
| R4e | Grade de dados | x137 y626 · 1246×504 | treegrid: cabeçalho 48px, linhas 42px; colunas fixas esquerda (seleção 120, Ativo/Id 155, Foto 124, Apelido 155, Nome 140, Sobrenome 175, Unidades, Atividades, Descrição curta...) e coluna "Ações" fixa à direita (100); rolagem horizontal interna (largura total 1783); rodapé "Linhas: N" alinhado à direita | — |
| R5 | Barra inferior | x80 y860 · 1360×40 | esquerda: dica de busca de abas com atalho Ctrl+K; direita: "Conectado em [unidade]" + botão pílula "Alterar" (70×22, x1350) | fixed, bottom, z 2000 |
| R6 | Toast | x~624 y836 · ~192×54 (por tela) | fundo verde, texto branco "[ponto de venda selecionado]" + botão fechar | fixed, z 9500 |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Shell do painel (sidebar + header + footer) | R1,R2,R5 | custom (Sheet no celular) | sidebar expandida/recolhida (ícone »), item ativo | sim → componentes.md |
| Seletor de usuário | R2 | Command/Combobox | vazio com placeholder | sim |
| Grupo de ícones de ação | R2 | Button (ghost, size icon) em ToggleGroup visual | normal, disabled (histórico) | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Abas de módulos | R3 | Tabs (customizado, fechável, rolável) | ativa, inativa, com botão fechar, setas de rolagem | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Banner de página | R4a | custom (Card com gradiente) | — | sim |
| Botão no banner | R4a | Button | translúcido (Filtros/Atualizar/Exportar), contorno (Mesclar), sólido branco (Adicionar); Exportar com Dropdown | sim |
| Cartão de resumo (KPI) | R4b | Card | 4 cores de borda esquerda | sim |
| Campo de busca | R4c | Input com ícone | placeholder | sim |
| Alternância Ativo/Inativo | R4c | ToggleGroup (type single) | Ativo selecionado | sim |
| Zona de agrupamento | R4d | custom | vazio | não |
| Grade de dados | R4e | Table + TanStack Table (colunas fixas, ordenação, filtro por coluna, menu de coluna, seleção, agrupamento) | cabeçalho com ícones de filtro e menu (⋮), linha, linha selecionável | sim |
| Checkbox | R4e | Checkbox | desmarcado (seleção), marcado azul (Ativo) | sim |
| Avatar de foto | R4e | Avatar | imagem 36×36 circular; vazio mostra "-" | sim |
| Toast | R6 | Sonner/Toast | sucesso (verde) | sim |
| Aviso de uso em celular | celular | Dialog | aberto | sim |

## Conteúdo
- Título da página: nome do módulo (1 palavra); subtítulo de uma frase (~75 caracteres) descrevendo o cadastro.
- Rótulos dos KPIs: "ativos", "sem apelido", "sem foto", "inativos" (1 a 2 palavras cada).
- Colunas: Ativo/Id, Foto, Apelido, Nome, Sobrenome, Unidades, Atividades, Descrição curta, Ações.
- Células de texto: nomes curtos (6 a 14 caracteres), valor vazio mostrado como "-". Unidades e atividades: texto longo truncado na célula (~20 caracteres visíveis).
- Rodapé da grade: "Linhas: [n]". Total capturado: 10 linhas (cabeçalho informa 10 ativos e 3 inativos, a lista mostra só ativos pelo filtro).
- Toast: mensagem curta de confirmação de seleção de ponto de venda.

## Estados e interações
- Carregamento inicial da aba: toast verde de confirmação visível (01.png).
- Rolagem vertical: a página rola até 1273px; rodapé da grade com "Linhas: 10" (02.png).
- Filtro Ativo/Inativo: Ativo selecionado por padrão; Inativo troca o conjunto (não capturado).
- Filtro amplo, filtro por coluna, ordenação, agrupamento por arrastar cabeçalho, seleção de linha (Espaço alterna): presentes por aria, não demonstrados.
- Botão Exportar abre menu (aria "Expandir"); há mais 2 botões iguais no banner (Mesclar, Adicionar).
- Celular: diálogo modal ao abrir (390x844/telas/01.png).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Profissional | id, first_name, last_name (pode ser vazio), nickname, name, small_image (url), gender, show_in_instructors_page, social_instagram, activity[] (lista de Atividade), unidades, ativo (boolean) | GET /api/v1/events/instructors/ (paginado: count, next, previous, results) |
| Atividade | id, name, slug, color_code, use_as_filter | GET /api/v1/events/activities/ |
| Unidade/Sala | id, unit, unit_detail (nome, slug, fuso, endereço) | GET /api/v1/events/rooms/ |
| Serviço | id, name, has_instructor, has_level, allows_deferred_payment | GET /api/v1/events/services/ |
| Tipo de crédito | id, name, priority, units[] | GET /api/v1/events/credit-types/ |
| Usuário atual | id, email, first_name, last_name, mobile_phone | GET /api/v1/users/users/current/ |
| Ponto de venda | id, name, slug, channel_info, unit | GET /api/v1/sales/points-of-sale/ |
| Configurações | checkouts, events (objetos de configuração) | GET /api/v1/core/settings/ |
| Faturas | late_invoices, total_amount_overdue (avisos de cobrança do tenant) | GET /api/v3/.../invoice/faturas/ |
| Textos i18n do dash | dicionário por idioma | GET /dashboard/dash-v3-{locale}.json |
Contagens dos KPIs derivadas da lista de profissionais (ativos, sem apelido, sem foto, inativos). A foto de cada linha vem de small_image.

## Celular (390)
- Sidebar vira gaveta (200 de largura, itens 199×56 com rótulo) aberta por botão "Abrir menu" (32×34, x6 y18); cabeçalho 390×70 reduzido: menu, grupo de ações (152×40), avatar só com inicial (44×44).
- Abas mantêm tablist de 294 de largura (x16) com rolagem; contador "12/12".
- Painel ocupa 358 de largura (x16), altura 1345, conteúdo empilhado (banner, KPIs em coluna, grade com rolagem horizontal - estimado).
- Rodapé 390×40 mostra só a unidade conectada + botão de ícone; dica de busca escondida.
- Modal de aviso (294 de largura de texto, x48) cobre a tela: título com ícone, 3 parágrafos, botão "continuar" (182×40) e fechar (24×24). Toast 192×54 em y780.
- Telas internas da lista em celular não foram capturadas visíveis (cobertas pelo modal).

## Navegação
- Abas de módulos trocam o painel via parâmetro de query `tab-active` (sem mudar de caminho); abas vistas: dashboard, novo cliente, cadastro de prospecto, prospectos, planos de remuneração, reservas pendentes, profissionais, recorrências, turmas, permissões, fechamento de caixa, todas as assinaturas.
- Itens da sidebar abrem módulos como abas (destinos fora do escopo).
- "Alterar" na barra inferior troca o ponto de venda.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff.mjs (referência: wireframe <= 20%).
- Não podem faltar: sidebar fixa 80px, header 70px, abas rolando com contador, banner com 5 botões, 4 KPIs, filtro + alternância Ativo/Inativo, zona de agrupamento, grade com colunas fixas e Ações, rodapé "Linhas", barra inferior fixa de 40px, modal de aviso no celular.

## Pendências
- Colunas além de "Descrição curta" e a coluna Ações (cortadas no pacote); conteúdo do menu Exportar.
- Dialogs/formulários de "Adicionar profissional" e "Mesclar", painel de Filtros e menu de coluna (não abertos).
- Estados vazio, carregando, erro e aba Inativo.
- Cores e fonte exatas: não copiar; definir tokens próprios.
- Comportamento da grade no celular (coberta pelo modal).
- Hover/foco e animações de abas e sidebar.
- Permissões (item com cadeado na sidebar do celular) e regras de exibição por perfil.
