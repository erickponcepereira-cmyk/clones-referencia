# Catálogo de componentes compartilhados

Modo referência: descreve função, hierarquia e layout. Textos, marca, logos, imagens, ícones, cores e fontes do original não entram; usar rótulos genéricos, a marca do usuário e o tema neutro shadcn (`tema.css`, `DESIGN.md`). Ícones: lucide.

Critério: entra aqui só o que aparece em 2+ rotas ou faz parte do shell. O resto fica em `src/components/<slug>/` e não é catalogado (ver "Fica na própria tela").

## Rotas

| slug | caminho no app |
|---|---|
| inicio | `/` |
| planos | `/planos` |
| agenda | `/agenda` (aba 1) |
| agenda__q-a8615f3a | `/agenda?ag-tab=2` (mesma rota, aba 2; estado na query string) |
| my-account | `/minha-conta` |
| trabalhe-conosco | `/trabalhe-conosco` |
| docs__termos-e-condicoes | `/docs/termos-e-condicoes` |

## Shell (repetido em todas as rotas)

Especificado aqui; implementado em `src/components/compartilhados/shell/`.

```
LayoutApp                                   C01
├─ CabecalhoApp (fixed top, h80, z10)       C02
│   └─ gatilho do MenuLateral               C03 (Sheet side=left, 368px, z1050)
├─ <main> (padding-top 80; conteúdo da rota)
├─ Rodape (colunas + barra de crédito 44px) C06
└─ AvisoCookies (fixed, base da viewport)   C04 -> ModalPreferenciasCookies C05
```

- Desktop 1440x900 e celular 390x844. Margem lateral 120px (contêiner 1200) no desktop, 24px no celular.
- Cabeçalho: esquerda = botão de menu (ícone) + logo; direita = [comprar] (primário), [reservar] (secundário), conta (ícone), [cadastrar] (secundário), carrinho (ícone). Celular: só menu + logo.
- Cookies: cápsula 428x42 centralizada, `bottom` ~30px; celular vira cartão 360x82 em x15. Persistência da escolha em localStorage (com try/catch).
- Página de termos usa o mesmo shell; o rodapé dela não foi capturado, mas o shell o inclui.

## Primitivos shadcn usados pelo catálogo

Button (variantes `default`, `secondary`, `outline`, `ghost`, `icon`; tamanhos `default`, `lg` 380x56/64, `sm` 30px, mobile 34px), Sheet, Dialog, Card, Badge, Tabs, Carousel (embla), Alert, Separator, Avatar, ToggleGroup. Customizações ficam em `src/components/ui/` (DESIGN.md: caixa alta e peso 700 nos botões de destaque).

## Catálogo

### C01 LayoutApp
- Primitivo: custom.
- Função: envolve todas as rotas com C02, C06, C04 e o `<Outlet/>`; reserva `padding-top: 80px`.
- Variantes/estados: nenhum.
- Rotas: todas.
- Arquivo: `src/components/compartilhados/shell/LayoutApp.tsx`

### C02 CabecalhoApp
- Primitivo: custom (flex) + Button.
- Layout: 1440x80, fixed, z10, fundo surface; logo 89x42; ações com gap ~12; botões 43-44px de altura.
- Variantes: `desktop` (5 ações), `celular` (menu + logo).
- Estados: hover/focus nos botões; contagem do carrinho opcional (vem do checkout atual).
- Rotas: todas (7).
- Arquivo: `src/components/compartilhados/shell/CabecalhoApp.tsx`

### C03 MenuLateral
- Primitivo: Sheet (`side="left"`).
- Layout: painel 368px (400 desktop / 390 celular conforme DESIGN.md), fixed, z1050, fechado por padrão.
- Conteúdo: grupos "acesso rápido", "segurança/políticas" e "sobre" com links.
- Variantes/estados: `fechado`, `aberto` (aberto não capturado: transição padrão do Sheet).
- Rotas: todas (7).
- Arquivo: `src/components/compartilhados/shell/MenuLateral.tsx`

### C04 AvisoCookies
- Primitivo: custom (cápsula) + Button; Alert como base semântica.
- Layout: fixed na base da viewport; ícone 20x20, texto, botão secundário [preferências] 111x30 e primário [aceitar] 78x30.
- Variantes: `desktop` (pílula 428x42; 399x42 em trabalhe-conosco e termos), `celular` (cartão 360x82).
- Estados: visível / dispensado (persistido).
- Rotas: todas (7).
- Arquivo: `src/components/compartilhados/shell/AvisoCookies.tsx`

### C05 ModalPreferenciasCookies
- Primitivo: Dialog.
- Layout: não capturado (estimado: modal central com interruptores por categoria e botão salvar).
- Variantes/estados: `fechado`, `aberto`.
- Rotas: todas (aberto a partir de C04).
- Arquivo: `src/components/compartilhados/shell/ModalPreferenciasCookies.tsx`

### C06 Rodape
- Primitivo: custom (grid) + Separator.
- Layout: contêiner 1230, 4 colunas no desktop (contato, razão social/documento, páginas, políticas), links com passo vertical 30px, texto 14/21; 1 coluna no celular. Fundo escuro. Barra de crédito 1440x44 abaixo, texto à direita.
- Dados: tabela `empresa` e `links_navegacao` (ver dados.md).
- Variantes: `4 colunas` (agenda, trabalhe-conosco, termos), `3 colunas` (inicio, planos, my-account, sem coluna de razão social).
- Rotas: todas (7).
- Arquivo: `src/components/compartilhados/shell/Rodape.tsx`

### C07 ItemContato
- Primitivo: custom.
- Função: linha com ícone lucide 16px + texto/link (telefone, e-mail, endereço, rede social).
- Variantes: `link`, `texto`.
- Rotas: inicio e my-account (como chegar), trabalhe-conosco, e dentro de C06 (todas).
- Arquivo: `src/components/compartilhados/ItemContato.tsx`

### C08 CabecalhoSecao
- Primitivo: custom (h2 + p).
- Layout: título 40/48 peso 600 + subtítulo 20/24 (tokens `headline-xl` e `lead`).
- Variantes: `padrão`, `com legenda à direita`, `com selo de terceiro` (seção playlist).
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/CabecalhoSecao.tsx`

### C09 BannerHero
- Primitivo: custom (imagem cover; Carousel quando há 2+ banners).
- Layout: `carrossel` 1440x480 (inicio); `estático` 1440x480 (my-account); `com overlay e base curva` ~455px com h1, parágrafo e CTA 380x64 centralizados (trabalhe-conosco). Celular 390x390 nos dois primeiros.
- Dados: `banners`.
- Estados: slide ativo/inativo (indicadores, ver C10).
- Rotas: inicio, my-account, trabalhe-conosco.
- Arquivo: `src/components/compartilhados/BannerHero.tsx`

### C10 CarrosselPaginado
- Primitivo: Carousel (embla).
- Layout: itens 285px, passo 305px (gap 20); indicadores de página em traço 50x10; contêiner 1200 (equipe) ou 1392 (estrutura); 2 e 3 páginas conforme itens.
- Variantes: `itens 285x450`, `itens 285x350`.
- Estados: indicador `ativo`/`inativo`; setas desabilitadas nas pontas.
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/CarrosselPaginado.tsx`

### C11 CartaoPessoa
- Primitivo: Card.
- Layout: foto cover 285x450, etiqueta de nome sobre a imagem, divisor e cargo.
- Variantes: nenhuma. Dados: `instrutores` (equipe).
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/CartaoPessoa.tsx`

### C12 CartaoFoto
- Primitivo: Card.
- Layout: imagem 285x350, cantos 16px.
- Dados: `fotos_estrutura`.
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/CartaoFoto.tsx`

### C13 PassoNumerado
- Primitivo: custom.
- Layout: numeral grande (caixa 28x58), título pequeno e descrição; 3 colunas com passo ~397px no desktop, empilhado no celular.
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/PassoNumerado.tsx`

### C14 CartaoModalidade
- Primitivo: Card + Badge (pílula de modalidade sobre imagem).
- Layout: imagem grande arredondada (inicio: 3 cartões em grade, não medida; my-account: cartão 1136x426 em contêiner 1200).
- Variantes: `em grade`, `destaque único`. Dados: `atividades`.
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/CartaoModalidade.tsx`

### C15 EmbedTerceiro
- Primitivo: custom (iframe com `title`, `loading="lazy"`, raio de borda).
- Layout: `player` 1200x352, `mapa` 570x300.
- Estados: carregando (esqueleto), falha (mensagem). Origens vêm de configuração, nunca fixas no código.
- Rotas: inicio, my-account.
- Arquivo: `src/components/compartilhados/EmbedTerceiro.tsx`

### C16 EstadoVazio
- Primitivo: Card (borda tracejada, raio ~24).
- Layout: 768x280 centralizado; ícone 56x56 em quadrado arredondado, h3 18/27 peso 700, descrição ~300px em 2 linhas.
- Variantes: `vazio`, `carregando` (esqueleto, visto na aba irmã).
- Rotas: agenda, agenda__q-a8615f3a.
- Arquivo: `src/components/compartilhados/EstadoVazio.tsx`

### C17 AbasPagina
- Primitivo: Tabs (estilo sublinhado).
- Layout: faixa com borda inferior 1px; 2 abas (agenda regular, eventos especiais); contêiner 1320 (agenda) ou 800 (aba 2). Aba ativa sincronizada com `?ag-tab=`.
- Variantes/estados: `selecionada`, `não selecionada`.
- Rotas: agenda, agenda__q-a8615f3a.
- Arquivo: `src/components/compartilhados/AbasPagina.tsx`

## Fica na própria tela (fora do catálogo)

- planos (`src/components/planos/`): CartaoDePlano (padrão e promocional), SeloPromocional, PrecoComSufixo, FaixaTituloPagina, grade de 3 colunas com última linha centralizada. BotaoComprarAgora é Button `lg`.
- agenda (`src/components/agenda/`): ChipsDeTurno, GrupoSegmentadoDisponibilidade, SeletorDeDias, CartaoDeSessao (reservável, lista de espera, lotada, finalizado, sala fechada), AvatarInstrutor 22x22, RéguaDeHora e aviso de faixa vazia, grade horária 05h-21h.
- trabalhe-conosco: AreaWidgetChat com Alert de erro.
- docs__termos-e-condicoes: SumarioComLeader, ProsaJuridica.
- inicio: seções institucional, playlist, como chegar e trabalhe conosco (composições dos compartilhados).

## Matriz rotas x componentes

| componente | inicio | planos | agenda | agenda tab2 | minha-conta | trabalhe | termos |
|---|---|---|---|---|---|---|---|
| C01-C06 shell | x | x | x | x | x | x | x |
| C07 ItemContato | x | x (rodapé) | x (rodapé) | x (rodapé) | x | x | x (rodapé) |
| C08 CabecalhoSecao | x | | | | x | | |
| C09 BannerHero | x | | | | x | x | |
| C10 CarrosselPaginado | x | | | | x | | |
| C11 CartaoPessoa | x | | | | x | | |
| C12 CartaoFoto | x | | | | x | | |
| C13 PassoNumerado | x | | | | x | | |
| C14 CartaoModalidade | x | | | | x | | |
| C15 EmbedTerceiro | x | | | | x | | |
| C16 EstadoVazio | | | x | x | | | |
| C17 AbasPagina | | | x | x | | | |
