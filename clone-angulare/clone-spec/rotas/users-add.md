# Rota: `/?tab-active=users-add` — users-add

> Spec para reconstrução (modo referência). Medidas vêm do pacote (`[box=x,y,w,h]`, desktop 1440x900, página 2231px de altura). O que não foi medido leva **(estimado)**. Rótulos genéricos entre colchetes; marca, cores, fontes e ícones são os do usuário.

## Propósito
Formulário longo de cadastro de cliente, aberto como uma aba dentro de um painel administrativo multi-abas. O operador de recepção/atendimento preenche dados pessoais, endereço, contatos de emergência, dados de performance e consentimentos, e registra. Escopo da unidade/ponto de venda é fixo no rodapé.

## Regiões (de cima para baixo, desktop 1440)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R1 | sidebar de módulos | x0 y0 · 80×900 | coluna de itens 56px de altura (x0, w79): logo [marca] 36×34 em (8,8); 2 itens, separador horizontal (16,186,47×1), depois ~9 itens; item ativo destacado (fundo claro) | fixed left, z 1000 |
| R2 | cabeçalho | x80 y0 · 1360×70 | flex: seletor de usuário (combobox 176×24 em x126) · grupo de 3 botões-ícone 36×36 (x348, grupo 120×42: cadastrar, editar, créditos) · espaço · botão-ícone de histórico 36×36 desabilitado (x1110) · botão de menu do usuário 256×50 (x1164): avatar circular com inicial + nome + seta | fixed top, z 2000 |
| R3 | barra de abas | x96 y86 · 1267×55 | abas lado a lado: aba inativa 179×48 (y93), aba ativa 192×55 (y86, sobe 7px, fundo igual ao do painel, texto em maiúsculas com ícone à esquerda e botão fechar 19×19 à direita). Contador de abas "n/12" (badge verde pequeno) alinhado à direita em y~113 | — |
| R4 | painel da aba | x96 y141 · 1328×2034 | cartão branco com raio grande (~16, estimado) e fundo da página cinza-azulado; padding interno 16 (conteúdo em x112, largura 1296) | scroll da página |
| R4.1 | banner do formulário | x96..1424 y157 · ~1296×84 (estimado a partir da imagem; título em x192 y175 481×26, subtítulo y203 481×20) | faixa com raio ~16, gradiente da cor primária, ícone em quadrado translúcido 40×40 à esquerda, título (≈24px/700) e subtítulo (≈14px) em branco | — |
| R4.2 | seção "Dados pessoais" | barra x112 y261 · 1296×50; conteúdo y327–766 | barra de título cinza-claro, texto 16–18px peso 500, padding-x 12. Abaixo: switch (250×40, y327) e grade de 3 colunas | — |
| R4.3 | seção "Endereço" | barra y782 · 1296×50; campos y848–1004 | grade 3 colunas | — |
| R4.4 | seção "Contatos de emergência" | barra y1020 · 1296×50; conteúdo y1107–1337 | 2 blocos "Contato 1/2" (rótulo em negrito 13–14px) separados por linha 1264×1 em y1211 | — |
| R4.5 | seção "Dados de performance" | barra y1353 · 1296×50; conteúdo y1427–1607 | switch + grade | — |
| R4.6 | seção "Contratos e Privacidade" | barra y1647 · 1296×50; lista y1737–2078 | lista de 6 linhas (56–57px cada) com título, selo opcional, descrição pequena e switch à direita; divisor entre linhas | — |
| R4.7 | rodapé do formulário | linha divisória ~y2100; botão "Registrar" x1312 y2123 · 96×36 | botão primário alinhado à direita, canto direito do painel | — |
| R5 | barra de status/busca | x80 y860 · 1360×40 | esquerda: ícone de lupa + texto de ajuda com atalho Ctrl/⌘+K (clicável abre busca global); direita: texto "[conectado em] [nome da unidade]" em negrito + botão-pílula "Alterar" 70×22 em x1350 | fixed bottom, z 2000 |
| R6 | toast | x624 y836 · 192×54 | caixa verde com texto "[ponto de venda selecionado]" + botão fechar 42×42; centrado sobre a área de conteúdo, acima do rodapé | fixed bottom, z 9500 |

### Grade do formulário (R4.2 a R4.5)
- Container 1296 de largura, campos com 40px de altura, gap horizontal 8, gap vertical 28 entre linhas de 40 (passo de 68) em Dados pessoais; passo de 48 nas seções Endereço e Performance (campos consecutivos).
- Grade padrão de 3 colunas: x124, x556, x988, cada 400 (coluna 424 pitch 432 com gutter 32 incluindo borda; campos de 400–424 visíveis). Linhas meio-largura: 2 colunas de 616 (x124 e x772).
- Linha larga: 1264 (x124).

### Campos por linha (desktop)
Dados pessoais:
1. y327: switch "[usar CPF como documento]" (ligado por padrão), 250×40.
2. y375: seletor de país com bandeira 25×17 e botão limpar (x124, 272 útil + seta; célula 424) · Nome* (x556, 400×40) · Sobrenome* (x988, 400×40).
3. y443: Gênero* (select, x124) · Email* (x556) · CPF* (x988).
4. y511: Data de nascimento* (x124) · DDI* (select com bandeira + "+55" + limpar, x556, largura ~211) emendado ao Celular* (x767, 188×40) · Usuário de rede social (x988).
5. y593: duas áreas de texto 616×113 (notas públicas x124; notas internas x772), redimensionáveis.
6. y716–764: select "[é dependente de titular]" (x124, 296×24 útil, célula ~350×50) à esquerda; switch "[enviar senha aleatória por email]" (374×40, x976, ligado) à direita.

Endereço (todas as linhas em 3 colunas): CEP*, Rua, Número (y848) · Complemento, Bairro, Cidade (y916) · Estado, Código IBGE (y964; este último com borda tracejada, indicando campo calculado/somente leitura).

Contatos de emergência: Contato 1 — Nome (616) + Telefone (616) em y1107, Relação (1264) em y1155; separador y1211; Contato 2 — mesma estrutura em y1249/y1297.

Dados de performance: switch "[ocultar dados de performance]" (desligado, y1427); Id de dispositivo (614, x124) + Número da sapatilha (614, x782, com texto auxiliar e contador "0 / 16" abaixo) em y1487; Apelido público (395), Altura cm (spinbutton, 395, x563), Peso kg (spinbutton, 395, x1001) em y1567.

Contratos e Privacidade (6 linhas): título (14px/500) + selo pequeno cinza na 1ª linha + descrição (≈11–12px, cor atenuada); switch 56×40 em x1352; todos ligados, o da 1ª linha também desabilitado (obrigatório).

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Sidebar de módulos | R1 | custom (nav + Button ghost) | item normal, item ativo, divisor, versão celular com rótulos (largura 200) e cadeado em item bloqueado | sim |
| Cabeçalho do app | R2 | custom | desktop, celular (hambúrguer) | sim |
| Seletor de usuário | R2 | Combobox (Popover + Command) | vazio com placeholder | sim |
| Grupo de botões-ícone | R2 | Button (variant ghost, size icon) + ToggleGroup | normal, desabilitado (histórico) | sim |
| Menu do usuário | R2 | DropdownMenu + Avatar | fechado | sim |
| Abas de trabalho | R3 | Tabs (custom, com botão fechar) | ativa (elevada), inativa, com overflow horizontal rolável | sim |
| Contador de abas | R3 | Badge | "n/12" | sim |
| Banner de formulário | R4.1 | custom (Card com gradiente) | único | sim |
| Barra de seção | R4.2–R4.6 | custom (h3 em faixa) | único | sim |
| Switch com rótulo | R4 | Switch + Label | ligado, desligado, desabilitado+ligado | sim |
| Campo de texto com rótulo flutuante | R4 | Input (+ Label flutuante) | vazio, obrigatório (asterisco), calculado (borda tracejada) | sim |
| Campo numérico | R4.5 | Input type=number | vazio | não |
| Select / combobox | R4 | Select ou Combobox | vazio; país e DDI com bandeira + botão limpar | sim |
| Telefone com DDI | R4.2 | custom (Combobox + Input emendados) | pais selecionado | sim |
| Área de texto | R4.2 | Textarea | vazia, redimensionável | não |
| Campo com contador | R4.5 | Input + texto auxiliar | "0 / 16" | não |
| Linha de consentimento | R4.6 | custom (li + Switch + Badge) | ligado, obrigatório desabilitado | não |
| Botão primário | R4.7 | Button | default | sim |
| Barra de status | R5 | custom | texto de busca clicável, botão-pílula | sim |
| Toast | R6 | Sonner/Toast | sucesso verde com fechar | sim |
| Diálogo de aviso (celular) | tela inteira | Dialog | aberto, fecha por X ou botão | sim |

## Conteúdo
- Título da página: "[título: novo cadastro]" (~12 caracteres) + subtítulo de uma linha (~70 caracteres) descrevendo o conteúdo.
- Rótulos dos campos seguem a lista acima (nomes funcionais em pt-BR); obrigatórios marcados com asterisco colorido após o rótulo.
- Placeholders vistos no pacote para nome/sobrenome são exemplos de nomes compostos (usar exemplos genéricos do usuário).
- Textos de consentimento: 6 pares título + descrição (título ~25–55 caracteres, descrição ~60–110); conteúdo mascarado na captura, escrever textos próprios.
- Texto auxiliar do campo de 16 caracteres: ~85 caracteres, 11px.

## Estados e interações
- Carregamento inicial (desktop): abas "Dashboard" e "[novo cliente]" abertas, a segunda ativa → `captura/users-add/1440x900/telas/01.png`.
- Rolagem da página (altura total 2231): seções seguintes → `telas/02.png` (Endereço final, Emergência, Performance, início de Contratos) e `telas/03.png` (consentimentos, botão Registrar).
- Toast verde de confirmação do ponto de venda visível sobre o rodapé em todas as telas; botão fechar o dispensa (não capturado fechando).
- Switch "usar CPF como documento" ligado por padrão (provavelmente controla se o campo CPF é exigido; estimado). Switch de senha aleatória ligado por padrão. Switch de ocultar performance desligado.
- Campo "Código IBGE" com borda tracejada: calculado a partir do CEP (estimado).
- Rolagem interna: não; overflow horizontal: não (desktop).
- Celular: diálogo modal de aviso "[experiência otimizada para computador]" sobre tudo, com X e botão "[entendi, continuar]" → `390x844/telas/01.png`. Menu lateral aparece aberto atrás do diálogo.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Usuário atual | id, email, nome, sobrenome, apelido, celular, gênero, data de nascimento, cpf, medidas, contatos de emergência 1/2 (nome, celular, relação), flags de marketing | GET {api}/api/v1/users/users/current/ |
| Pontos de venda | id, nome, slug, canal {id, nome, presencial, online}, unidade | GET {api}/api/v1/sales/points-of-sale/ |
| Configurações do tenant | checkouts (exigir cpf/celular/endereço), eventos, políticas | GET {api}/api/v1/core/settings/ |
| Contratos | lista paginada (vazia) | GET {pay}/api/v3/.../contract/ |
| Faturas (resumo) | atrasadas, valor em aberto, URLs | GET {pay}/api/v3/.../invoice/faturas/ |
| Catálogos de eventos | serviços, tipos de crédito, instrutores, salas, atividades, requisitos | GET {api}/api/v1/events/{services,credit-types,instructors,rooms,activities,service-requirements}/ — carregados pelo shell, não por esta tela (provável) |
| Textos do painel | arquivos de tradução por idioma | GET {static}/dashboard/dash-v3-{locale}.json |
| Cliente (novo) | nome, sobrenome, gênero (enum), email, cpf, nascimento, celular (ddi+numero), rede social, notas públicas/internas, titular (opcional), endereço (cep, rua, número, complemento, bairro, cidade, estado, ibge), emergência ×2, id dispositivo, nº sapatilha (≤16), apelido, altura, peso, consentimentos[6] | POST (endpoint de criação não capturado) |

Todas as listas vêm paginadas `{count, next, previous, results[]}`.

## Celular (390)
- Cabeçalho 390×70: botão hambúrguer (6,18, 32×34), seletor de usuário reduzido (toolbar 152×40 em x44), avatar-botão 44×44 em x340; menu do usuário vira só avatar.
- Sidebar vira gaveta de 200px de largura sobre conteúdo, itens 56px de altura com rótulos visíveis; fecha ao tocar fora (estimado).
- Barra de abas rola horizontalmente (abas 144–374 de largura, tablist 294 visível em x16); contador "n/12" ao lado.
- Painel x16 y141 · 358 de largura, 1 coluna (altura total 2835 em vez de 2034); campos presumivelmente empilham em largura total (conteúdo do painel não detalhado no pacote, estimado).
- Rodapé 390×40 (y804): só nome da unidade + botão-ícone 19×19 (sem texto de busca).
- Toast 192×54 em x99 y780.
- Diálogo modal 390×844 sobreposto: cartão com raio ~24, margens 24, cabeçalho com gradiente da cor primária (ícone de computador + título em 2 linhas + X em x318 y185), 3 parágrafos em x48 w294, rodapé com botão primário "Entendi, continuar" 182×40 em x164 y633.

## Navegação
- Query `?tab-active=users-add` seleciona a aba; abas irmãs: dashboard e outras (prospectos, planos, reservas pendentes, profissionais, recorrências, turmas, permissões, fechamento de caixa, assinaturas) — rotas fora deste escopo.
- Botões do cabeçalho: cadastrar usuário (esta própria tela), editar usuário, créditos disponíveis.
- "Alterar" na barra de status troca a unidade/ponto de venda (modal, não capturado).
- Atalho Ctrl/⌘+K abre busca de abas e módulos.
- "Registrar": envia o formulário; destino pós-sucesso não capturado.

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Obrigatório: shell fixo (sidebar 80, cabeçalho 70, rodapé 40 com z-index acima do conteúdo), aba ativa elevada, banner, 5 seções com barras de 50px, grade de 3 colunas com campos de 40px, linhas de consentimento com switch, botão Registrar alinhado à direita, toast, diálogo de aviso no celular.
- Campos obrigatórios com asterisco; switch desabilitado+ligado na 1ª linha de consentimento.

## Pendências
- Validações, máscaras (CPF, CEP, telefone) e mensagens de erro: não capturadas.
- Estados de foco, hover, erro, carregando e sucesso do envio.
- Opções dos selects (país, gênero, dependente de titular, DDI): lista não aberta.
- Autopreenchimento por CEP e cálculo do código IBGE: comportamento inferido.
- Comportamento do select "dependente de titular" (provavelmente abre busca de cliente titular).
- Campo Email aparece com rótulo "Email *" mas acessível sem asterisco: confirmar se é obrigatório quando o switch de CPF/documento muda.
- Layout do formulário no celular (campos empilhados): só o shell foi medido.
- Textos reais dos consentimentos: mascarados na captura.
- Dropdown do menu do usuário, painel de histórico de abas, gaveta do menu desktop expandida, fechamento do toast.
- Medidas exatas do banner (largura/altura) e raios: estimadas pela imagem.
