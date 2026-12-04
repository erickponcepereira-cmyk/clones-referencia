# Rota: `/trabalhe-conosco.html` — trabalhe-conosco

> Spec para reconstrução. Valores vêm do pacote (caixas `[box=x,y,w,h]`, estilos medidos). O que não foi medido
> leva a marca **(estimado)**. Modo `referencia`: função e layout, rótulos genéricos, marca do usuário.
> Cores: o original usa tema escuro com um único tom de destaque quente; use os tokens da marca do usuário (não copiar valores).

## Propósito
Página de recrutamento: apresenta uma chamada para candidatura e um chamado para conversar com um assistente (chatbot) que indica vagas. Usada por candidatos a trabalhar na empresa. Página de conteúdo curto, sem formulário próprio.

## Regiões (de cima para baixo, desktop 1440; altura total 1679)
| id | papel | posição e tamanho | layout interno | fixo/sticky |
|---|---|---|---|---|
| R0 | aviso de cookies | x520 y828 · 399×42 (sobre a viewport) | flex em linha: ícone 20×20 (x531), texto, botão secundário 102×30 (x731), botão primário 73×30 (x838); pílula arredondada, fundo claro | fixo na base da viewport (y828 em 900), z alto (estimado) |
| R1 | cabeçalho | x0 y0 · 1440×80 | flex, itens centralizados na vertical. Esquerda: botão de menu (ícone 24×24 em x24,y28) + logo 89×42 (x72,y19). Direita: botão "Comprar" 115×43 (x868), botão "Reservar" 117×44 (x995), vão de ~64, botão só-ícone usuário 56×44 (x1154 estimado, ícone 12×16), botão "Cadastrar" 130×44 (x1218), botão só-ícone carrinho ~60×44 (x1356 estimado, ícone 16×16). Gap entre botões ~8-12 | fixed top 0, h 80, z 10 |
| R2 | hero | x0 y80 · 1440×~455 (termina ~y535; base cortada em curva côncava suave, ~110px de flecha, estimado) | fundo: foto de pessoas sorrindo com sobreposição de cor de destaque semitransparente; conteúdo centralizado. H1 (box 392,277 · 656×58) peso 700, 48px estimado; parágrafo 2 linhas (~16-18px, centralizado, largura ~490, y≈385-430); botão largo "Candidate-se agora" 380×64 em x530,y471 | — |
| R3 | chamada do chatbot | x0 y590 · 1440×~90 | centralizado: H4 (box 0,590 · 1440×36) peso 700 ~30px/36px; abaixo, linha de apoio pequena (~14px, tom atenuado) em y≈650-668 | — |
| R4 | área do widget de chat | y~700 → ~1310 · 1440×~610 (estimado) | contêiner vazio com altura grande; o widget de chat externo não carregou na captura; no seu lugar aparece mensagem de erro centralizada: parágrafo box 438,994 · 563×32 (~24px, cor clara) | — |
| R5 | rodapé | y~1310 → 1635 · 1440×~325 | fundo ligeiramente mais escuro que o corpo; conteúdo em contêiner máx 1230 (x120→1320); grid de 4 colunas: col1 x120 (logo ~90×90 + 4 linhas de contato com ícone 16px: telefone/WhatsApp, e-mail, endereço 2 linhas box 120,1524 · 450×42, rede social), col2 x612 ("razão social" + nome + documento), col3 x862 ("páginas principais" com 4 links, passo vertical 30), col4 x1112 ("privacidade e termos" com 5 links, passo 30) | — |
| R6 | barra de copyright | x0 y1635 · 1440×44 | linha alinhada à direita (ícone 8×20 em x1232, imagem 100×15 em x1247, texto de copyright); texto "todos os direitos reservados + powered by" | — |
| R7 | menu lateral (gaveta) | fora da tela (x negativo; h 900, z 1050) | painel ~368 de largura ancorado à esquerda, fixo; **não visto aberto** | fixed top 0, z 1050 |

Largura máxima de conteúdo: 1440 (hero/faixas), 1230 (rodapé). Sem rolagem interna, sem overflow horizontal.

## Componentes
| componente | região | primitivo shadcn | variantes/estados vistos | compartilhado? |
|---|---|---|---|---|
| Cabeçalho do app | R1 | custom (barra) | fundo escuro, fixo | sim → componentes.md |
| Botão de destaque (preenchido) | R1 "Comprar", R2 CTA | Button | default (preenchido, texto escuro caixa-alta, peso 700, raio pequeno); CTA do hero tamanho lg 380×64 | sim |
| Botão tonal (sutil) | R1 "Reservar", "Cadastrar", ícones | Button variant="secondary" | fundo translúcido, texto de destaque, caixa-alta | sim |
| Botão só-ícone | R1 (menu, usuário, carrinho) | Button size="icon" variant="ghost"/secondary | default | sim |
| Logo | R1, R5 | custom (img) | 89×42 no topo; ~90×90 no rodapé | sim |
| Hero com imagem e sobreposição | R2 | custom (div com bg-image + overlay + clip curvo) | desktop/celular | não |
| Títulos | R2 H1, R3 H4 | tipografia (h1/h4) | H1 peso 700; H4 30/36 peso 700 | sim |
| Mensagem de erro/estado do widget | R4 | Alert (ou texto simples) | estado de erro | não |
| Colunas de links do rodapé | R5 | custom (ul + a) | links 14/21 peso 400; títulos caixa-alta peso 700 | sim |
| Item de contato com ícone | R5 | custom (a + ícone lucide) | link com ícone amarelo-destaque 16px | sim |
| Banner de cookies | R0 | custom (pílula) + Button | botão secundário (contorno) + primário (preenchido) | sim |
| Gaveta de navegação | R7 | Sheet (side="left") | fechada (não vista aberta) | sim |

## Conteúdo (referência: função e comprimento)
- H1: [título de chamada para recrutamento], ~30 caracteres, 1 linha no desktop, 2 no celular.
- Parágrafo: [texto de apoio convidando a se candidatar], ~110 caracteres, 2 linhas desktop / 3 celular.
- CTA: [rótulo "candidatar-se"], ~18 caracteres, caixa-alta; leva à âncora do widget de chat na mesma página.
- H4: [pergunta convidando a achar a vaga ideal], ~55 caracteres.
- Linha de apoio: [convite a falar com o assistente], ~45 caracteres.
- Erro do widget: [mensagem de falha de conexão com o servidor], em inglês no original; no clone use mensagem própria.
- Rodapé: [razão social], [documento fiscal], [telefone], [e-mail], [endereço completo], [perfil de rede social]; títulos de coluna: [páginas principais], [privacidade e termos], [razão social]. Dados pessoais e de contato vêm de configuração, não hard-code.
- Copyright: [ano + direitos reservados + crédito da plataforma].
- Aviso de cookies: [frase curta], [botão preferências], [botão aceitar].

## Estados e interações
- Banner de cookies visível na carga, dispensável por "aceitar" ou "preferências" — captura: `1440x900/telas/01.png`. Resultado dos botões não observado.
- Widget de chat em estado de erro (sem servidor) — captura: `1440x900/telas/02.png`. O estado normal não foi visto.
- CTA do hero: rola/foca a região R4 (âncora para `#chatbot-...` na mesma página, conforme link do celular).
- Menu (hambúrguer) abre gaveta lateral: **sem imagem de estado aberto** — itens vistos só na árvore (ver Navegação).
- Hover/foco/ativo dos botões: não capturados.

## Dados
| entidade | campos usados na tela | origem (endpoint em template) |
|---|---|---|
| Configurações do tenant | blocos `checkouts` (flags booleanas, métodos de pagamento habilitados com id/code/name), `events` (números e flags de agenda) — nesta tela só confirmam o app carregado; não renderizam nada visível | GET `{api}/api/v1/core/settings/` |
| Traduções (i18n) | dicionário `global.*` com textos curtos/médios | GET `{static}/web/{versão}/i18n/pt.json` |
| Traduções de módulos | dicionário por módulo (ex.: `accessBlocked`, `addToCheckout`, `appointmentCalendar`...) com textos curtos/médios | GET `{static}/web/latest/classes/{locale}.json` |
| Chat de recrutamento | fornecido por script/serviço externo; resposta não capturada (falhou) | serviço de chatbot de terceiro (a definir) |
| Perfil da empresa (rodapé) | razão social, documento, telefone, e-mail, endereço, usuário de rede social, links legais | configuração estática do clone |

Nada nesta tela depende de dados por usuário.

## Celular (390x844; altura total ~2200+ estimada, rodapé até ~y2200)
- Cabeçalho: ícone de menu x24 + logo (box 48,19 · 89×42) à esquerda; botões Comprar/Reservar/Cadastrar/usuário/carrinho **somem** (migram para a gaveta, que lista login/cadastrar, comprar/reservar, "acesso rápido", segurança e privacidade).
- Hero: H1 quebra em 2 linhas (box 15,185 · 360×91), ~36px estimado, centralizado; parágrafo em 3 linhas; hero sem curva visível, altura ~380 (y80→460, estimado).
- CTA: largura total do contêiner, 360×64, x15,y496 (fora do hero, sobre o fundo escuro).
- H4: 2 linhas, box 15,600 · 360×48, ~20-22px estimado; linha de apoio abaixo.
- Erro do widget: box 0,1000 · 390×64, centralizado, 2 linhas.
- Rodapé: colunas empilham em coluna única, gutter 24 (x24); ordem: logo, contatos (passo 30), endereço (342×42), rede social, razão social, páginas principais (passo 30), privacidade e termos (passo 30).
- Banner de cookies: cartão 360×82 em x15,y747, texto em cima e dois botões lado a lado centralizados abaixo; ancorado na base.

## Navegação
- Logo → `/` (início). Rodapé "Início" → `/`.
- "Planos" → `/planos.html`; "Agenda" → `/agenda.html`; "Eventos especiais" → agenda com aba 2 (`/agenda?ag-tab=2`).
- Legais → `/docs/politica-uso-aceitavel.html`, `/docs/politica-de-cookies.html`, `/docs/politica-de-privacidade.html`, `/docs/politica-de-devolucao.html`, `/docs/termos-e-condicoes.html`.
- Comprar, Reservar, Cadastrar, usuário, carrinho: destinos não capturados (provavelmente planos/agenda/cadastro/login/carrinho) — ver Pendências.
- CTA → âncora interna do chat. Contatos: WhatsApp externo, e-mail, mapa externo, rede social externa (configuráveis).

## Critério de aceite
- Paridade de estrutura ≥ 90% e pixels ≤ 8% no diff.mjs (referência: wireframe ≤ 20%).
- Não podem faltar: cabeçalho fixo 80px com menu + logo + 3 botões + 2 ícones; hero com H1, parágrafo e CTA; título + subtítulo do chat; área do widget com estado de erro; rodapé de 4 colunas (desktop) e coluna única (celular); barra de copyright; banner de cookies.
- Sem textos, logo, foto ou cores do original: usar marca e imagem do usuário.

## Pendências
- Estado normal do widget de chat (não carregou; saber se é iframe, script injetado ou componente próprio) — decidir integração ou formulário simples de candidatura.
- Gaveta de menu aberta (largura ~368, itens vistos só na árvore: login/cadastrar, comprar/reservar, acesso rápido, segurança e privacidade, sobre/versão) — sem captura visual.
- Destinos de Comprar, Reservar, Cadastrar, usuário e carrinho.
- Resultado dos botões do banner de cookies (modal de preferências) e persistência da escolha.
- Hover/foco/ativo; transições; curva exata do recorte do hero (estimado) e tamanho real de fontes do hero.
- Altura exata e cor do fundo do rodapé; medidas de seção do rodapé no celular além das listadas; imagem do hero (usar ativo próprio).
- Se o clone terá formulário real de candidatura (nome, contato, vaga, currículo): não existe no original.
