# Rota: `/?tab-active=reports-hub-sessions-general` — relatorio-general

> Spec para reconstrução. Modo referencia: função e layout; rótulos genéricos; marca do usuário. Medidas vêm das caixas do pacote; o que não foi medido leva **(estimado)**.

## Propósito
Tela de listagem de assinaturas/recorrências de clientes, dentro de um painel administrativo com várias abas de trabalho abertas ao mesmo tempo (limite de 12). Mostra filtros, cartões-resumo de contagem e uma tabela agrupável (vazia na captura). Usada por operadores da unidade.

## Regiões (de cima para baixo, desktop 1440x900; altura total da página 1186)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | barra lateral de módulos | x0 y0 · 80×900 | coluna; logo [marca do usuário] 36×34 em (8,8); itens 79×56 em y58 e y114; separador 47×1 em y186; depois itens 56 de altura a cada 56 (y203, 259, 315 … 9 itens); item ativo com fundo claro; fundo em cor de acento sólida (estimado: gradiente leve vertical) | fixed top 0, h 900, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex, alinhado ao centro. Esquerda: seletor de usuário (combobox 176×24, em x126) + grupo de 3 botões de ícone 36×36 (x348–468, gap 2). Direita: botão de histórico de abas 36×36 (desabilitado, x1113) e botão de menu do usuário 256×50 (x1164): avatar circular com inicial, nome, chevron | fixed top 0, h 70, z 2000 |
| R3 | faixa de abas de trabalho | x96 y86 · 1264×55 | tablist com rolagem horizontal; abas 48 de altura (aba ativa 55, sobe 7px), larguras 144–374 conforme o rótulo; cada aba: ícone + rótulo em caixa alta + botão fechar 19×19; seta de rolagem esquerda e direita nas pontas; contador "12/12" em selo vermelho no canto direito (x~1372, y~113) | — |
| R4 | painel da aba (fundo branco, canto arredondado ~16 estimado) | x96 y141 · 1328×989 | conteúdo vertical; padding interno ~16 (estimado) | — |
| R4a | cartão de cabeçalho e filtros | x112 y157 · ~1296×217 (estimado a partir das telas) | cartão com fundo de acento e raio ~24 (estimado). Linha 1: tile de ícone 40×40 + título h1 (308×26, 24px) + subtítulo (308×20, 14px). Linha 2 (y239, altura 40): filtro de texto com ícone de busca (170 de largura de input; campo visível ~218), 3 selects (≈180, 172, 220) e select de produto (170×24 de input; ~224 visível), gap 12. Linha 3 (y287, h21): 2 switches com rótulo (303 e 178 de largura). Linha 4 (y320, h36), alinhada à direita: botão-ícone 34×34 (atualizar), botão "exportar" com menu 178×36, botão "filtros aplicados" 180×36 (contorno) | — |
| R4b | cartões-resumo (5 contadores) | x145 y440 · 1230×~104 | grid 5 colunas iguais (~232 cada, gap ~16); cada cartão: raio ~12, borda 1px, padding 20; tile de ícone 48×48 com fundo suave tintado + número grande (~24px, peso 600/700) + rótulo (14px). Os dois primeiros têm borda de acento (selecionado/filtro ativo), os demais borda neutra | — |
| R4c | grade de dados | x145 y572 · 1230×~500 (treegrid 145,621 · 1230×404) | barra "arraste aqui para definir grupos" (h~48, ícone + texto, listbox 288×18) acima; cabeçalho de colunas h48 (y621); colunas de 180 (Ações 220), largura total das colunas 2740 com rolagem horizontal interna; cada cabeçalho: rótulo + ícone de filtro + menu de coluna (3 pontos) + divisor vertical; área de corpo vazia com texto central "nenhum registro" (y~847); rodapé h45 (y1026) com contagem de linhas à direita ("[rótulo]: N", ~78 de largura em x1265) | — |
| R5 | rodapé global | x80 y860 · 1360×40 | esquerda: ícone de busca + texto de dica de atalho (Ctrl+K) com trecho em cor de acento; direita: "conectado em [unidade]" com nome em negrito + botão pílula pequeno 70×22 (x1350, y869) para trocar | fixed top 860, h 40, z 2000 |
| R6 | toast de aviso (laranja) | x502 y882 · 436×56 (sobrepõe o rodapé; posição pelo pacote) | texto de 2 linhas (título + descrição) com ícone "!" à esquerda e botão de texto "ver abas" 105×36 à direita; fundo laranja, texto branco | fixed, z 9500 |
| R7 | toast de sucesso (verde) | x624 y836 · 192×54 | texto + botão fechar 42×42; fundo verde, texto branco | fixed top 826 (contêiner h64), z 9500 |

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de módulos | R1 | custom (Sidebar) | item normal, item ativo, separador; no celular vira drawer | sim → componentes.md |
| Seletor de usuário | R2 | Combobox (Popover+Command) | placeholder | sim |
| Botão de ícone com tooltip | R2, R4a | Button (size icon) + Tooltip | normal, desabilitado | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Abas de trabalho (com fechar e rolagem) | R3 | Tabs (custom, rolável) | ativa, inativa; limite 12/12 | sim |
| Selo contador de abas | R3 | Badge | vermelho | sim |
| Cabeçalho de página em cartão de acento | R4a | Card | com ícone, título, subtítulo | sim |
| Campo de filtro com ícone de busca | R4a | Input | placeholder | sim |
| Select com rótulo flutuante | R4a | Select | valor "todas"/"ativas" com rótulo pequeno acima; sem valor (placeholder) | sim |
| Switch com rótulo | R4a | Switch | desligado (único estado visto) | sim |
| Botão de exportação com menu | R4a | DropdownMenu + Button | fechado | não |
| Botão contorno "filtros aplicados" | R4a | Button (outline) | normal | não |
| Cartão-resumo de contador | R4b | Card | selecionado (borda de acento), neutro; 5 tons de ícone (acento, verde, âmbar, verde-dinheiro, azul) | sim |
| Grade de dados com agrupamento de linhas | R4c | Table (+ TanStack Table) | vazia; cabeçalho com filtro e menu por coluna | sim |
| Área de arrastar grupos | R4c | custom | vazia | não |
| Rodapé de contagem | R4c | custom | "0" | não |
| Barra de status global | R5 | custom | — | sim |
| Toast | R6, R7 | Sonner/Toast | aviso (laranja, com ação), sucesso (verde, com fechar) | sim |
| Modal de aviso de uso em dispositivo móvel | celular | Dialog | aberto | sim |

## Conteúdo (referência: só função e comprimento)
- Título da página: [título curto, ~20 car.]; subtítulo: [frase descritiva, ~48 car.].
- Rótulos dos filtros: [busca ampla], [cobrança no mês], [status], [tipo de recorrência], [produto]; switches: [somente com pendências] (~32 car.), [somente sem saldo] (~18 car.).
- Botões: [exportar], [filtros aplicados]. Cartões: [total], [ativas], [com pendências], [cobradas no mês], [pendentes no mês].
- Colunas da grade (8 visíveis/total no DOM): ações, número, status, cliente, produto, unidade, valor, parcela atual.
- Vazio da grade: [mensagem de lista vazia, ~25 car.]. Toast laranja: [título de limite de abas] + [instrução, ~45 car.] + [ação ver abas]. Toast verde: [confirmação de ponto de venda selecionado].
- Aba da tela: [nome da tela], com ícone próprio; 12 abas abertas (nomes de outros módulos).

## Estados e interações
- Aba ativa: aba em R3 com fundo do painel, 7px mais alta, sem borda inferior → mostra o painel R4 (`telas/01.png`).
- Abas inativas: cinza claro; clique troca de aba; X fecha; setas rolam a faixa (estado só observado parado).
- Cartões-resumo "total" e "ativas" aparecem destacados (borda de acento); o rótulo do select de status ("ativas") coincide com o segundo cartão, sugerindo que o cartão reflete/aplica o filtro (estimado).
- Grade vazia: sem linhas, rodapé "0" (`telas/02.png`, rolagem para o fim da página 1186px).
- Toasts R6 e R7 visíveis na carga; fecham por botão (R7) ou levam à lista de abas (R6) (comportamento estimado).
- Estados hover/foco/aberto de selects e menus: não capturados (ver pendências).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, nome, sobrenome, e-mail, avatar, flags de permissão | GET /api/v1/users/users/current/ |
| Configurações da loja | opções de checkout, eventos, formas de pagamento | GET /api/v1/core/settings/ |
| Pontos de venda | id, nome, canal, unidade | GET /api/v1/sales/points-of-sale/ |
| Contratos/assinaturas | lista paginada (count, next, previous, results[]) — vazia | GET /api/v3/[tenant]/contract/ |
| Faturas da conta | atrasadas, valor em atraso, valor corrente | GET /api/v3/[tenant]/invoice/faturas/ |
| Catálogos auxiliares (instrutores, serviços, tipos de crédito, salas, atividades, requisitos) | id, nome, relações; usados para filtros/produto | GET /api/v1/events/{instructors,services,credit-types,rooms,activities,service-requirements}/ |
| Textos do dashboard | dicionário i18n por idioma (pt-BR, pt-PT, es, en) | GET /dashboard/dash-v3-{idioma}.json |

Todas as listas seguem paginação `{count, next, previous, results[]}`. A lista de assinaturas retornou 0 itens, então os campos das linhas da grade só são inferidos pelos cabeçalhos.

## Celular (390)
- Cabeçalho (390×70): hambúrguer 32×34 à esquerda, grupo de ícones 152×40, avatar 44×44 à direita; seletor de usuário some.
- Sidebar vira drawer de 200 de largura sobre a página, itens 56 de altura com ícone + rótulo; aparece aberto na captura.
- Faixa de abas: 294 de largura (x16), rolável; contador 12/12 mantido.
- Painel da aba: 358 de largura, altura 1642 (conteúdo empilha em coluna única; cartões e filtros em coluna, estimado).
- Rodapé 390×40: só o nome da unidade + botão-ícone 19×19; some a dica de atalho.
- Modal central de aviso (x24–366, ~370×545 estimado): cabeçalho de acento com ícone de notebook, título de 2 linhas e botão fechar 24×24; corpo com 3 parágrafos; rodapé com botão "[entendi, continuar]" 182×40 à direita. Fundo escurecido, abre ao carregar em tela pequena (`390x844/telas/01.png`).
- Toast verde permanece, centralizado (192×54 em x99, y780).

## Navegação
- Itens da sidebar e abas levam a outros módulos (rotas do escopo não definidas aqui).
- Botão de histórico de abas e "ver abas" do toast abrem a lista de abas abertas (destino não capturado).
- Parâmetro de URL `tab-active` seleciona a aba; `subtab` seleciona sub-aba (valor não necessário para esta tela).

## Critério de aceite
- Paridade de estrutura ≥ 90% e wireframe ≤ 20% de diff.
- Presentes: shell com sidebar, cabeçalho, faixa de abas com contador 12/12, cartão de filtros com 5 filtros + 2 switches + 3 botões, 5 cartões-resumo, grade com barra de agrupamento, cabeçalhos com filtro/menu, estado vazio e rodapé de contagem, dois toasts, rodapé global, modal móvel.
- Sem horizontal overflow na página; rolagem horizontal só dentro da grade e da faixa de abas.

## Pendências
- Linhas reais da grade, formatos de células e ações da primeira coluna (captura vazia).
- Opções de selects, menu de exportação, menu de colunas, menu do usuário, tooltips (nenhum aberto).
- Comportamento do filtro por cartão, ordenação, agrupamento por arrastar, paginação e rolagem interna.
- Estado de carregamento e de erro.
- Cores, tipografia e ícones exatos: usar tokens da marca do usuário (modo referencia).
- Raios, paddings e larguras dos cartões marcados "estimado".
- Layout do painel em 390 além do modal (coberto pelo overlay).
- Regra do limite de 12 abas e persistência das abas.
