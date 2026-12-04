---
name: Clone Angulare (modo referencia)
colors:
  primary: "#171717"
  on-primary: "#fafafa"
  secondary: "#f5f5f5"
  on-secondary: "#171717"
  background: "#ffffff"
  surface: "#ffffff"
  on-surface: "#0a0a0a"
  muted: "#f5f5f5"
  on-muted: "#737373"
  accent: "#f5f5f5"
  destructive: "#e7000b"
  border: "#e5e5e5"
  ring: "#a1a1a1"
typography:
  display: { fontFamily: "system-ui, sans-serif", fontSize: 32px, fontWeight: 400, lineHeight: 1 }
  headline-md: { fontFamily: "system-ui, sans-serif", fontSize: 24px, fontWeight: 400, lineHeight: 1 }
  title-lg: { fontFamily: "system-ui, sans-serif", fontSize: 20px, fontWeight: 800, lineHeight: 1.6 }
  title-md: { fontFamily: "system-ui, sans-serif", fontSize: 18px, fontWeight: 600, lineHeight: 1.5 }
  body-lg: { fontFamily: "system-ui, sans-serif", fontSize: 16px, fontWeight: 400, lineHeight: 1.5 }
  body-md: { fontFamily: "system-ui, sans-serif", fontSize: 15px, fontWeight: 400, lineHeight: 1.6 }
  label-md: { fontFamily: "system-ui, sans-serif", fontSize: 16px, fontWeight: 500, lineHeight: 1.5 }
  label-sm: { fontFamily: "system-ui, sans-serif", fontSize: 12px, fontWeight: 500, lineHeight: 1.3 }
rounded: { sm: 4px, md: 6px, lg: 9px, xl: 12px, "2xl": 14px, "3xl": 18px, "4xl": 24px, full: 9999px }
spacing: { xxs: 2px, xs: 4px, sm: 8px, md: 16px, lg: 20px, xl: 24px }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.lg}", height: 36px }
  button-icon: { backgroundColor: "{colors.muted}", textColor: "{colors.on-surface}", rounded: "{rounded.xl}", height: 36px }
  input-select: { backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", rounded: "{rounded.xl}", height: 42px }
  card: { backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", rounded: "{rounded.3xl}" }
  tab: { backgroundColor: "{colors.surface}", textColor: "{colors.on-muted}", height: 48px }
  sidebar: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", width: 80px }
---

# Clone Angulare (modo referencia)

Painel administrativo de reservas e vendas. Este documento descreve função, hierarquia e layout do app de
referência com a marca do usuário. Cores e fontes do original NÃO foram copiadas; as cores abaixo são o tema
neutro do shadcn e a fonte é a pilha do sistema. Do original só vêm as escalas medidas (espaçamento, raios,
tipografia, larguras, breakpoints, alturas, z-index).

## Overview

Aplicativo de gestão desktop-first (1440x900 é a referência; o celular é suportado mas avisado como não
ideal). Estrutura fixa em três bordas: barra lateral à esquerda, barra superior, rodapé de status. O miolo
tem uma barra de abas de módulos abertos (como abas de navegador, com contador "n/12") e, dentro de cada
módulo, cabeçalho de página, indicadores e abas internas. Tela sem permissão mostra estado vazio com cadeado.

## Colors

Tema neutro do shadcn (modo claro; escuro definido em `tema.css`). Cor de marca do usuário: não definida,
a trocar em `--primary`. Cores medidas no original: omitidas de propósito (modo referencia).
Cores semânticas por indicador (ícones em tons pastel) existem na referência; use tokens `muted`/`accent` até
o usuário definir a paleta.

## Typography

Fonte: pilha do sistema (fonte do original: não copiada). Escala medida (tamanho/peso/altura de linha, usos):

| Papel | Medido | Usos |
|---|---|---|
| texto base | 15px / 24px, 400 | 4560 |
| texto padrão | 16px / 24px, 400 | 2654 |
| rótulo | 16px / 24px, 500 | 142 |
| subtítulo | 18px / 27px, 600 | 408 |
| título de bloco | 20px / 32px, 800 | 600 |
| título grande | 24px, 400 | 358 (24px e 24.01px) |
| display | 32px / 32px, 400 | 60 |
| outros | 22px, 18px, 17.15px, 20px/20px 400 | 196, 552, 60, 72 |

Por tela: dashboard usa 14.5px/24.94px 400 no corpo e 16px/21.6px 700 com espaçamento de letra -0.32px em
títulos; benefícios usa 12px/15.6px 500 em rótulos de indicador e 15px/25.7px 500 em abas. Letter-spacing
fora esses: não medido.

## Layout

- Casca: sidebar fixa 80px de largura (modo mini, z 1000); no celular vira gaveta de 200px sobreposta (z 3000)
  com área de abertura de 15px na borda (z 2001).
- Header fixo: 70px de altura, começa em x=80, z 2000. Esquerda: seletor de usuário (176px de largura) e três
  botões de ação de 36px; direita: botão de histórico (36px) e menu do usuário (256x50).
- Footer fixo: 40px de altura, z 2000: busca de abas/módulos (atalho Ctrl+K) à esquerda, ponto de venda
  conectado e botão "Alterar" (70x22) à direita.
- Notificações: listas fixas em z 9500 (centro e rodapé). Alerta "PDV selecionado" 192x54 centralizado acima do footer.
- Barra de abas de módulos: 55px de altura, começa em x=96, y=86; aba ativa com botão de fechar de 19px.
- Conteúdo: larguras máximas medidas 760px (feed centralizado), 1600px e 640px (cabeçalho de página).
  Página de benefícios: cabeçalho em card largo, 5 cartões de indicador lado a lado (~250px cada, 1264px
  no total), abas internas de 48px de altura e área de conteúdo com estado vazio centralizado.
- Gaps medidos: 20px (264 usos), 8px, 2px, 4px, 10px, 12px, 16px. Paddings dominantes: 16px (1005), 8px (894), 4px (262).
- Grade de 4px: 16, 12, 8, 4 e -8/-16 aderem; 2, 3, 5, 6, 7, 9, 10, 14, 18 não (usados mesmo assim: 6px 136x, 10px 142x, 3px 194x).
- Breakpoints medidos: 600px (principal, `max-width: 599.98px`), 1024px, 1440px, 1920px; secundários 768px e 520px.
- Larguras fixas vistas: 390px (celular), 202.8px, 370.5px, 520px, 560px.

## Elevation & Depth

Sombras neutras medidas (preto):
- sutil de card: `0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)` (header/rodapé usam a mesma com y invertido no rodapé)
- elevação média: `0 1px 5px rgba(0,0,0,.2), 0 2px 2px rgba(0,0,0,.14), 0 3px 1px -2px rgba(0,0,0,.12)`
- difusa de seção: `0 4px 20px rgba(0,0,0,.03)`
Sombras coloridas com a marca do original (2 ocorrências): omitidas. Header e footer: sem sombra pesada, apenas a sutil.
Transições medidas: cor/fundo 0.3s ease (345), opacidade 0.3s ease (272), fundo+sombra 0.16s ease (96), transform 0.28s ease, entrada com transform+opacidade 1s ease.

## Shapes

Raios medidos por frequência: 4px (580), 12px (152), 50% círculo (143, avatares/indicadores), 9px (96), 6px (52),
24px (27), 18px (22), 14px (22). Cards de indicador e blocos de página usam os raios grandes (18-24px);
controles pequenos 4-9px; botões de ícone 12px.

## Components

- Barra lateral: logo no topo (36x34 em x=8,y=8), itens de 56px de altura com ícone centralizado, separador após o 2º item; item ativo em destaque; módulos bloqueados mostram cadeado.
- Seletor de usuário (combobox, 176x24 de área útil, altura de controle 42px) com botões de ação 36x36.
- Menu do usuário: avatar circular com inicial + nome; menu com seção "Tema" (Claro/Escuro em grupo de botões), idioma e sair.
- Aba de módulo: texto + botão fechar (19px); contador de abas abertas "n/12".
- Cabeçalho de página: título (nível 1), subtítulo, ações à direita (botão de ícone, botão "Expandir" com menu, botão primário 36px de altura).
- Cartão de indicador: ícone em fundo pastel + número + rótulo; 5 por linha.
- Abas internas (tablist) 48px de altura; item ativo com sublinhado/realce.
- Feed: saudação, cartão de artigo de 760px de largura com autor, tempo relativo, título, texto, listas e link de vídeo.
- Estado sem permissão: cadeado cinza grande + frase curta centralizados.
- Diálogo de aviso no celular: modal tela cheia com texto e botão de confirmação de 182x40.
- Alturas de controle medidas: 34px (60), 36px (52), 42px (26), 24px, 19px, 50px.

## Do's and Don'ts

- Faça: usar os raios, espaçamentos e tamanhos de texto medidos; manter header 70px, sidebar 80px, footer 40px.
- Faça: manter `tema.css` e este arquivo sincronizados (mesmos hex).
- Faça: textos genéricos e a marca do usuário em todo conteúdo.
- Não faça: copiar textos, logos, imagens, ícones próprios, cores ou fontes do original.
- Não faça: inventar valores. Não medidos: cores, famílias de fonte, letter-spacing geral, estados hover/focus, cores do modo escuro do original.
