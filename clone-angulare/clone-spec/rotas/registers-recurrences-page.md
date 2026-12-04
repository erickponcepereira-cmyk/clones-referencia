# Rota: `/?tab-active=registers-recurrences-page` — registers-recurrences-page

> Spec para reconstrução (modo referencia). Medidas vêm das caixas do pacote; o que não foi medido leva **(estimado)**. Textos, marca, ícones e cores do original não são copiados: usar rótulos genéricos e a marca do usuário.

## Propósito
Tela de gestão de recorrências de sessões (aulas/horários repetidos) de uma unidade: o operador filtra por sala, atividade, profissional e serviço, vê uma grade semanal (dias x horas) com os blocos de recorrência e cria ou edita um horário. Usada pela equipe da unidade, dentro de um shell de painel com abas.

## Regiões (de cima para baixo, desktop 1440x900)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | menu lateral (rail de ícones) | x0 y0 · 80×900 | logo 36×34 em (8,8); itens 79×56 empilhados a partir de y58; separador horizontal 47×1 em y186; ~11 itens, um bloqueado no celular | fixed, z 1000 |
| R1 | barra superior | x80 y0 · 1360×70 | esquerda: seletor de usuário (176×24 de texto, x126) + grupo de 3 botões ícone 36×36 (x348, grupo 120×42); direita: botão de histórico (36×36, desabilitado, x1110) e menu do usuário (256×50, x1164: avatar circular + nome + linha secundária + seta) | fixed top 0, z 2000 |
| R2 | faixa de abas | x96 y86 · 1267×55 | abas rolável horizontal com setas ←/→ nas pontas; aba = ícone + rótulo caixa-alta + botão fechar 19×19; alturas 48 (inativa, y93) e 55 (ativa, y86); ativa mais larga (198) e com fundo igual ao do painel; contador "n/12" à direita (x~1375) | — |
| R3 | painel da aba (cartão branco) | x96 y141 · 1328×1357 (altura total da página 1554) | cartão com cantos arredondados (~16, estimado) e padding 16 (estimado); contém R3a-R3d | — |
| R3a | cabeçalho da página (banner em gradiente) | x112 y157 · 1296×133 (estimado pela imagem) | título h1 (419×37, x152 y189, ~32px bold, estimado) + subtítulo (419×24, y234, ~16px); gradiente horizontal em tom verde-azulado, cantos ~24 | — |
| R3b | filtros | y~330-470 | rótulo de seção "Filtros" com ícone de funil (x130 y336, 10.5px caixa-alta, peso 700, ls 0.2px). Linha 1: 4 selects de 310×40 (x128, 446, 764, 1082; gap 8; y364-404), os 2 primeiros preenchidos com rótulo flutuante + botão limpar 24×24 + seta. Linha 2 (y~422-462): grupo de rádio "Visualização" (318×22, x120 y446) com 2 opções + select "Ativo" 310×40 em x446 | grid de 4 colunas | — |
| R3c | barra de resultados | x112 y500 · 1296×116 (cartão com borda 1px, cantos ~12) | linha 1: badge numérico (~40×36, fundo lilás claro) + texto de contagem 14px + dica 12px com ícone de lâmpada. Linha 2 (y563-603): campo de busca 154×40 (x163) com lupa e placeholder, botão texto "Selecionar todas da tela" 207×32 (x335), botão primário "Nova recorrência" 188×36 (x552 y565) com ícone +, 2 botões ícone 34×34 (x750 atualizar, ~x808 engrenagem/config) | flex, gap 8-12 | — |
| R3d | grade semanal | x112 y632 · 1296×~950 | coluna de horas 80 de largura (x112-192), 7 colunas de ~172 (x192-1396): domingo a sábado. Cabeçalho de dias com 38 de altura. Linhas de 64 de altura de 05:00 a 20:00 (16 linhas, 1024 no total), linhas finas cinza claro. Coluna do dia atual com cabeçalho destacado (cor de acento). Blocos posicionados na célula: largura ~168 (célula-4), altura proporcional à duração (~58 para 45 min), margem 2-3, canto 8 | cabeçalho dos dias sticky top 0 h 38 z 10; camada de blocos sticky/absoluta h 1024 z 5 | cabeçalho sticky |
| R4 | rodapé | x80 y860 · 1360×40 | esquerda: ícone de busca + texto "Buscar abas e módulos — clique aqui ou ⌘K / Ctrl+K" (atalho em cor de acento); direita: "Conectado em [nome da unidade]" + botão pílula "Alterar" 70×22 (x1350 y869) | fixed bottom, z 2000 |
| R5 | toast | x624 y836 · 192×54 | fundo verde sólido, texto "[unidade/PDV selecionado]" + botão fechar 42×42; centralizado horizontalmente, sobre o rodapé | fixed, z 9500 |

Blocos da grade (R3d): cada um mostra horário "hh:mm - hh:mm" (12px/14.4px peso 600/700), nome da atividade em negrito 14px (12px/18px) com ícone de agenda, nome do profissional 10-12px com ícone de pessoa, e engrenagem no canto superior direito. Cor de fundo varia por profissional (roxo, laranja, verde, amarelo-limão observados), com borda cinza 1-2px. Observado: 24 blocos no total (domingo e sábado com blocos das 08:00 e 09:00; segunda, quarta e sexta 05:10-05:55 e 18:00-20:45; terça e quinta 07:30, 16:00, 19:00, 20:00).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Shell: rail lateral | R0 | custom (Sidebar) | item normal, item com cadeado (bloqueado) | sim |
| Seletor de usuário | R1 | Combobox (Popover+Command) | vazio com placeholder | sim |
| Botão ícone | R1, R3c | Button variant ghost/secondary size icon | normal, desabilitado | sim |
| Menu do usuário | R1 | DropdownMenu | avatar + nome + seta | sim |
| Abas de página (fecháveis, com setas e contador) | R2 | Tabs (custom, scroll horizontal) | ativa, inativa, com botão fechar | sim |
| Cabeçalho de página em gradiente | R3a | custom (Card) | título + subtítulo | sim |
| Select com rótulo flutuante e botão limpar | R3b | Select / Combobox | preenchido (com limpar), vazio | sim |
| Grupo de rádio horizontal | R3b | RadioGroup | marcado, desmarcado | sim |
| Cartão de resultados | R3c | Card | — | não |
| Badge de contagem | R3c | Badge | — | não |
| Campo de busca com ícone | R3c | Input | placeholder | sim |
| Botão texto | R3c | Button variant ghost | normal | sim |
| Botão primário | R3c | Button | default | sim |
| Grade semanal | R3d | custom (Table/grid CSS) | cabeçalho do dia atual destacado, célula vazia clicável | não |
| Bloco de recorrência | R3d | custom (Card/Button) | cor por profissional, com engrenagem | não |
| Barra de busca global/rodapé | R4 | custom (Command trigger) | — | sim |
| Pílula "Alterar" | R4 | Button size sm | — | sim |
| Toast | R5 | Sonner / Toast | sucesso (verde), com fechar | sim |
| Modal de aviso de dispositivo | celular | Dialog | cabeçalho colorido + corpo + botão de confirmar | sim |

## Conteúdo
- Título da página: [título curto, 1 palavra]; subtítulo: [frase de ~55 caracteres explicando a função].
- Seção de filtros com 4 selects (sala, atividade, profissional, serviço), cada um com rótulo-placeholder "Selecione [entidade]"; rádio de visualização com 2 opções ([recorrências] / [avulsas]); select de status ativo (opções sim/não, estimado).
- Contagem: "[n] [itens] encontrados para a configuração acima" + dica de uso em 2 partes (criar em célula vazia, editar na engrenagem).
- Ação em lote: [selecionar todas as n da tela]. Ação principal: [nova recorrência].
- Dias da semana em caixa-alta (domingo a sábado); horas "hh:00" de 05:00 a 20:00.
- Rodapé: dica de busca global com atalho; indicação de unidade conectada.

## Estados e interações
- Estado capturado: filtros sala e atividade pré-preenchidos, 24 blocos, dia atual (quinta) destacado → `captura/registers-recurrences-page/1440x900/telas/01.png` e `02.png` (segunda tela mostra a metade inferior da grade com fim em 17:00 visível e padding inferior ~56).
- Clicar em célula vazia: cria horário (descrito pela dica; não capturado).
- Clicar na engrenagem do bloco: edita recorrência existente (descrito; não capturado).
- Limpar filtro (botão cancelar 24×24): zera o select (não capturado).
- Toast de seleção de PDV: visível no carregamento, com botão fechar.
- Modal no celular → `390x844/telas/01.png`.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Serviço | id, nome, tem_instrutor, tem_nível, permite_pagamento_diferido | GET /api/v1/events/services/ |
| Instrutor/Profissional | id, nome, apelido, cor, atividades[] | GET /api/v1/events/instructors/ |
| Sala | id, nome, unidade (id, nome, local), cidade/estado | GET /api/v1/events/rooms/ |
| Atividade | id, nome, slug, cor, regras (idade, gênero, ciclismo) | GET /api/v1/events/activities/ |
| Tipo de crédito | id, nome, prioridade, unidades[] | GET /api/v1/events/credit-types/ |
| Requisitos de serviço | lista (vazia na captura) | GET /api/v1/events/service-requirements/ |
| Configurações | checkouts, events (dias na agenda, políticas) | GET /api/v1/core/settings/ |
| Usuário atual | id, nome, e-mail, flags | GET /api/v1/users/users/current/ |
| Ponto de venda | id, nome, canal, unidade | GET /api/v1/sales/points-of-sale/ |
| Recorrência (inferida) | id, dia da semana, hora início/fim, atividade, profissional, sala, ativo | endpoint não observado — pendência |
Todas as listas vêm paginadas `{count, next, previous, results[]}`.

## Celular (390x844)
- Rail lateral vira gaveta de 200×844 aberta por botão "abrir menu" (32×34 em x6 y18); itens 199×56 com ícone + rótulo.
- Barra superior 390×70: hambúrguer, toolbar 152×40, indicador de ponto 6×6 e avatar 44×44 só com inicial.
- Abas rolam horizontalmente (tablist 294 de largura, x16); contador mostra "12/12".
- Painel ocupa x16, 358 de largura e 1682 de altura (conteúdo empilhado em coluna; grade provavelmente rola horizontal ou comprime, estimado).
- Rodapé 390×40 só com nome da unidade e um botão ícone (19×19).
- Ao abrir: modal central de 342 de largura (x24) com cabeçalho colorido (ícone de computador + título + fechar 24×24), 3 parágrafos de aviso e botão "Entendi, continuar" 182×40 alinhado à direita; fundo escurecido. O toast fica abaixo (192×54 em x99 y780).

## Navegação
- Abas irmãs no shell: [dashboard], [novo cliente], [cadastro de prospecto], [prospectos], [planos de remuneração], [reservas pendentes de pagamento], [profissionais], [turmas], [permissões], [fechamento de caixa], [todas as assinaturas]. A rota ativa é selecionada via parâmetro de query `tab-active`.
- Itens do rail lateral levam a módulos do painel (destinos não capturados).
- "Alterar" no rodapé troca a unidade/PDV conectado.

## Critério de aceite
- Paridade de estrutura ≥ 90%; wireframe ≤ 20% de diff de pixels.
- Não podem faltar: shell (rail, topo, abas, rodapé), banner de título, 4 filtros + rádio + select de ativo, barra de resultados com busca/ação em lote/nova recorrência, grade 7×16 com blocos posicionados por horário e duração, destaque do dia atual, toast, modal no celular.

## Pendências
- Não capturados: estados vazio, carregando e erro; selects abertos; clique em célula vazia (criação) e engrenagem (edição); modo "Avulsas"; seleção em lote (checkbox nos blocos?).
- Regra de cor do bloco (por profissional ou atividade) não confirmada; paleta deve ser definida pelo usuário.
- Endpoint de recorrências e formato do bloco não aparecem na captura.
- Comportamento exato da grade no celular e do rail recolhido/expandido (a imagem mostra um ícone de expandir) não observados.
- Larguras máximas não medidas; raios e paddings marcados "estimado".
