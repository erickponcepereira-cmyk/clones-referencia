# Rota: `/?tab-active=reports-hub-sessions-rankings&subtab=...rankings` — relatorio-rankings

> Spec para reconstrução em modo referência. Medidas vêm das caixas `[box=x,y,w,h]` do pacote (desktop 1440x900, celular 390x844). Sem medida = **(estimado)**. Textos, marca, ícones e cores do original não são copiados; use rótulos genéricos e a marca do usuário.

## Propósito
Tela de relatório dentro de um painel administrativo com abas de trabalho (estilo navegador). Mostra uma tabela agrupável/filtrável/exportável que ranqueia usuários por engajamento (quantidade de check-ins, frequência semanal, último e próximo check-in). Usada por gestores da unidade.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | barra lateral de módulos | x0 y0 · 80×900 | logo no topo (36×34 em x8 y8), colunas de itens 79×56 (ícone centralizado); separador 47×1 em y186 entre 2 itens superiores e o grupo principal; itens extras (~6+) com um item bloqueado/sem ícone no fim | fixed left, z 1000 |
| R1 | cabeçalho | x80 y0 · 1360×70 | flex: seletor de usuário (combobox 176×24 em x126) + grupo de 3 botões-ícone 36×36 (x348, largura do grupo 120×42); à direita botão desabilitado de histórico (36×36, x1113) e menu de usuário 256×50 (x1164): avatar circular com inicial + nome + e-mail + seta | fixed top, z 2000 |
| R2 | faixa de abas de trabalho | x96 y86 · 1267×55 | tablist: abas 179, 219 e 160 de largura, altura 48 (ativa 55, encosta no painel), cada uma com ícone, rótulo em caixa alta e botão fechar 19×19; contador "n/12" (badge verde) alinhado à direita em x~1375 | — |
| R3 | painel branco do conteúdo | x96 y141 · 1328×~839 | cartão com cantos arredondados (~16 estimado), padding 16; dentro, container 1296 de largura (x112) | — |
| R3a | cabeçalho do relatório (banner em gradiente) | x112 y157 · 1296×~182 (estimado pela imagem) | cantos ~20 (estimado); padding-left 32 (conteúdo em x144); h1 31px de altura em y187, subtítulo 23px em y224; linha de ações em y271–311: campo de busca 160→~214×40 à esquerda (x156–358 na imagem) e, à direita, botão "Exportar" com dropdown 178×36 (x1010) e botão contorno "Filtros aplicados" 180×36 (x1196), gap 8 | — |
| R3b | tabela | x145 y450 · 1230×404 (viewport da grade); barra "arraste aqui para agrupar" 1230×~48 em y~402–449 (x193 o texto) | treegrid com cabeçalho 48 de altura; linhas 42 (41 + 1 de borda); largura total das colunas 1683 (rolagem horizontal interna da grade); corpo virtualizado (rowgroup de 20496 de altura ≈ 488 linhas) | cabeçalho da grade fixo no topo da grade |
| R4 | barra de status inferior | x80 y860 · 1360×40 | esquerda: ícone de busca + texto de atalho (Ctrl/⌘+K) que abre busca de abas; direita: texto "conectado em [unidade]" + botão pílula "Alterar" 70×22 | fixed bottom, z 2000 |
| R5 | toast | x~624 y826 · 192×64 (centro-inferior) | mensagem curta + botão fechar 42×42; fundo verde | fixed, z 9500 |

Colunas da grade (larguras medidas): Usuário 318, Nome 316, Qtde Checkins 196, Checkins por semana (~245 estimado), Último Checkin (~320 estimado), Próximo Checkin (resto até 1683, estimado). Cada cabeçalho tem texto + ícone de filtro + menu de 3 pontos; divisor vertical entre colunas.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de módulos | R0 | custom (Sidebar do shadcn) | item normal, item ativo (fundo claro destacado), item bloqueado (cadeado no celular) | sim |
| Cabeçalho global | R1 | custom | — | sim |
| Seletor de usuário | R1 | Combobox (Popover+Command) | placeholder, aberto (não visto) | sim |
| Botão-ícone em grupo | R1 | Button variant ghost size icon + ToggleGroup | default, disabled (histórico) | sim |
| Menu do usuário | R1 | DropdownMenu + Avatar | fechado (aberto não visto) | sim |
| Abas de trabalho com fechar | R2 | Tabs (custom, fechável) | ativa (fundo branco, ícone de estrela), inativa (fundo cinza-claro) | sim |
| Contador de abas | R2 | Badge | verde | sim |
| Banner de relatório | R3a | custom (Card com gradiente) | — | sim |
| Campo de busca ampla | R3a | Input + ícone | placeholder; translúcido sobre o gradiente | sim |
| Exportar (dropdown) | R3a | DropdownMenu + Button | fechado (opções não vistas) | sim |
| Filtros aplicados | R3a | Button variant outline (abre Sheet/Popover de filtros) | contorno claro sobre gradiente | sim |
| Grade de dados (treegrid) | R3b | Table + TanStack Table (agrupamento, filtro por coluna, virtualização) | linha normal, cabeçalho com menu de coluna | sim |
| Barra de agrupamento | R3b | custom (drop zone) | vazia | não |
| Barra de status/atalho | R4 | custom | — | sim |
| Toast | R5 | Sonner/Toast | sucesso (verde) com fechar | sim |
| Modal de aviso de desktop (só celular) | overlay | Dialog | aberto no carregamento | sim |

## Conteúdo (referência: função e comprimento)
- Título da página: [título do relatório], 1 palavra, ~24px/peso alto (h1 31px de caixa).
- Subtítulo: [descrição curta do relatório], ~40 caracteres.
- Busca: placeholder [filtro amplo], curto.
- Botões: [exportar], [filtros aplicados].
- Barra de agrupamento: [instrução para arrastar colunas], ~40 caracteres.
- Cabeçalhos: [usuário], [nome], [quantidade de check-ins], [check-ins por semana], [último check-in], [próximo check-in].
- Células: usuário = identificador pessoal (e-mail, mascarado na captura); nome = texto até ~45 caracteres; quantidade = inteiro (1–2 dígitos); por semana = decimal com 2 casas; datas = dd/mm/aaaa, hh:mm ou "-" quando inexistente.
- Tipografia: corpo 14px/peso 400, linhas da grade 14px com line-height 41px; rótulos de botão 14–15px peso 500; título 24px.
- Rodapé da página: linha de texto de intervalo de datas aparece após o fim da grade (visto na tela 02, "...e dd/mm/aaaa" – provável resumo do período do filtro, estimado).

## Estados e interações
- Carregamento padrão: aba "Rankings" ativa, outras duas abas abertas → `captura/relatorio-rankings/1440x900/telas/01.png`.
- Toast de confirmação aparece sobre a barra inferior ao abrir a tela e tem botão de fechar → 01.png.
- Rolagem vertical da página: fim do cartão branco em y~80 da segunda tela; fundo da página cinza-azulado claro → `telas/02.png`.
- Modal informativo no celular com botão de confirmação e fechar → `390x844/telas/01.png`.
- Botão de histórico de abas desabilitado (sem histórico).
- Abas fecháveis; clique no "x" remove a aba (comportamento inferido).
- Cabeçalho de coluna: ícone de filtro e menu de 3 pontos (conteúdo não visto).

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Ranking de engajamento (linha) | usuário (e-mail), nome, qtde_checkins (number), checkins_por_semana (decimal), ultimo_checkin (datetime|null), proximo_checkin (datetime|null) | não apareceu no pacote; provável `GET /api/v1/.../rankings/?filtros` (a definir) — usar mock local |
| Usuário atual | id, nome, sobrenome, e-mail, inicial do avatar | `GET /api/v1/users/users/current/` |
| Permissões do usuário | lista de strings (~47) que controla itens bloqueados do menu | `GET /api/v1/users/users/:id/permissions/` |
| Configurações do tenant | flags de checkout/eventos | `GET /api/v1/core/settings/` |
| Unidade conectada | nome da unidade (rótulo da barra inferior) | não identificado (estimado: settings/unidades) |
| Textos do painel (i18n) | JSON por idioma (pt-BR, pt-PT, es, en) | `GET static/.../dash-v3-{locale}.json` |
| Apoio de eventos | serviços, instrutores, salas, atividades, tipos de crédito (carregados em segundo plano, não usados visivelmente aqui) | `GET /api/v1/events/{services,instructors,rooms,activities,credit-types}/` |
| Faturas/contrato | situação de faturas (avisos globais) | `GET /api/v3/.../invoice/faturas/`, `.../contract/` |

## Celular (390)
- Cabeçalho 390×70: botão hambúrguer 32×34 (x6), grupo de ações compacto (152×40 em x44), avatar-botão 44×44 só com inicial (x340); sem nome/e-mail.
- Sidebar vira gaveta de 200 de largura com ícone + rótulo por item (altura 56); aparece aberta por cima do conteúdo no carregamento.
- Barra de abas: tablist 296 de largura com rolagem horizontal (abas ficam parcialmente fora, x negativo), seta de avanço, contador "n/12" (aqui 4/12, inclui uma aba a mais).
- Painel de conteúdo ocupa 358 (x16), altura 988; o relatório em si não ficou visível (coberto pelo modal).
- Barra inferior 390×40: apenas nome da unidade + botão-ícone 19×19.
- Toast de confirmação 192×54 em y780.
- Modal central 390 de largura, cabeçalho em gradiente com ícone de computador + título (2 linhas) + fechar 24×24; corpo com 3 parágrafos (96, 168 e 48 de altura) e botão primário "continuar" 182×40 alinhado à direita; cantos ~24 (estimado). Texto: aviso de que o painel é pensado para desktop e que mobile é suportado sem garantias.

## Navegação
- Abas irmãs: "Dashboard", "Ocupação Geral" (rotas do mesmo hub de relatórios, mesmo padrão `?tab-active=<id>`); no celular também "Heatmap".
- Barra lateral leva a outros módulos (fora do escopo desta rota).
- Menu do usuário, "Alterar" unidade, busca de abas (Ctrl/⌘+K): comportamento não capturado.
- A rota usa query string para aba ativa e subaba; reproduzir estado de abas na URL.

## Critério de aceite
- Paridade de estrutura >= 90% e pixels <= 8% no diff.mjs (referência: wireframe <= 20%).
- Não podem faltar: sidebar fixa 80, cabeçalho fixo 70, barra de abas fecháveis com contador, banner com busca + exportar + filtros, barra de agrupamento, grade com 6 colunas, cabeçalhos com filtro/menu, rolagem horizontal da grade, barra de status inferior fixa 40, toast, modal de aviso no celular.
- Dados reais mascarados: usar valores fictícios.

## Pendências
- Cores, fonte e logo: usar a identidade do usuário; gradiente do banner e da sidebar a definir.
- Endpoint real do ranking, paginação/virtualização (≈488 linhas) e ordenação padrão não vistos.
- Conteúdo do dropdown Exportar, do painel de Filtros aplicados e do menu de coluna não capturados.
- Comportamento do agrupamento por arraste (barra vazia apenas).
- Estados vazio, carregando e erro da grade; hover/seleção de linha; foco do campo de busca.
- Larguras exatas das 3 últimas colunas e da barra de grupos (cortadas no pacote).
- Menu do usuário aberto, seletor de usuário aberto, busca de abas (Ctrl+K), troca de unidade.
- Layout do relatório no celular (coberto pelo modal) não visível.
- Texto de intervalo de datas ao fim da grade: origem e função incertas.
