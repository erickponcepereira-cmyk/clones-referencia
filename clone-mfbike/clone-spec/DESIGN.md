---
name: Clone MF Bike (referência de layout)
colors:
  primary: "#171717"
  on-primary: "#fafafa"
  secondary: "#f5f5f5"
  on-secondary: "#171717"
  surface: "#ffffff"
  background: "#ffffff"
  on-surface: "#0a0a0a"
  muted: "#f5f5f5"
  on-muted: "#737373"
  border: "#e5e5e5"
  destructive: "#ef4444"
  ring: "#a3a3a3"
typography:
  display: { fontFamily: "system-ui", fontSize: 48px, fontWeight: 700, lineHeight: 48px }
  headline-xl: { fontFamily: "system-ui", fontSize: 40px, fontWeight: 600, lineHeight: 48px }
  headline-lg: { fontFamily: "system-ui", fontSize: 32px, fontWeight: 600, lineHeight: 38.4px }
  headline-md: { fontFamily: "system-ui", fontSize: 30px, fontWeight: 800, lineHeight: 36px }
  headline-sm: { fontFamily: "system-ui", fontSize: 28px, fontWeight: 700, lineHeight: 33.6px }
  lead: { fontFamily: "system-ui", fontSize: 20px, fontWeight: 400, lineHeight: 24px }
  title-md: { fontFamily: "system-ui", fontSize: 18px, fontWeight: 700, lineHeight: 27px }
  label-md: { fontFamily: "system-ui", fontSize: 18px, fontWeight: 600, lineHeight: 21.6px }
  body-md: { fontFamily: "system-ui", fontSize: 16px, fontWeight: 400, lineHeight: 24px }
  body-sm: { fontFamily: "system-ui", fontSize: 14px, fontWeight: 400, lineHeight: 21px }
rounded: { xs: 2px, sm: 4px, md: 6px, lg: 8px, xl: 12px, 2xl: 16px, 3xl: 20px, full: 9999px }
spacing: { xs: 4px, sm: 8px, md: 12px, lg: 16px, xl: 24px, 2xl: 40px }
components:
  header: { backgroundColor: "{colors.surface}", height: 80px }
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}", height: 56px }
  button-primary-mobile: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}", height: 34px }
  plan-card: { backgroundColor: "{colors.surface}", rounded: "{rounded.2xl}", width: 380px }
  chip-cookie: { backgroundColor: "{colors.surface}", rounded: "{rounded.full}", height: 42px }
---

# Clone MF Bike (referência de layout)

Modo referencia: do original só entram as escalas medidas (espaçamento, raios, tamanhos de texto, larguras, breakpoints, sombras de elevação). Cores, fontes, marca, textos e imagens são do usuário; sem marca definida, vale o tema neutro do shadcn. Valores sem medição estão marcados "não medido".

## Overview

Site institucional e de vendas de um estúdio de ciclismo indoor, com duas rotas analisadas:

- Início (altura 5894px no desktop): cabeçalho fixo; faixa de destaque de largura total (1440x480); bloco de apresentação em duas colunas (título pequeno, texto longo, botão de ação); seção de modalidades (título, subtítulo, abas/filtros, três cartões); "como reservar" com três passos numerados; carrossel de professores (cartões 285x450, 5 itens, paginação em barras); carrossel de estrutura (9 itens, 3 páginas); seção de playlist com player embutido (1200x352); seção de localização com mapa embutido (570x300) e endereço; chamada para vagas com botão; rodapé escuro em colunas (contato, páginas principais, políticas) e linha de crédito.
- Planos (altura 3245px): título da página; duas seções de pacotes (intransferíveis: 4 cartões; transferíveis: 5 cartões), grade de 3 colunas com a última linha centralizada. Cada cartão: nome do plano, rótulo de valor unitário, preço por unidade em destaque, valor total, quantidade, validade/regras, botão de compra de largura total.
- Elementos globais: banner de cookies centralizado, fixo na base (428x42 no desktop; 360x82 no celular) com botões "preferências" e "aceitar"; menu lateral (drawer) fora da tela, 400px desktop / 390px celular, z 1050.

## Colors

Cores do original não foram copiadas (modo referencia). Tema do usuário = neutro shadcn: primary #171717 sobre #fafafa, fundo #ffffff, texto #0a0a0a, texto secundário #737373, superfícies suaves #f5f5f5, borda #e5e5e5, erro #ef4444, anel de foco #a3a3a3. Modo escuro definido em tema.css. Cor de destaque da marca do usuário: não definida.

## Typography

Família: do usuário; padrão system-ui (a do original não é usada e não foi medida). Escala medida (tamanho/peso/altura de linha): 48/700/48 (título principal), 40/600/48 (título de seção), 32/600/38.4, 30/800/36 (com espaçamento de letras 1.5px em planos), 30/700/36, 30/600/36, 28/700/33.6, 20/400/24 e 20/400/30 (texto de apoio), 20/700/24, 18/700/27, 18/500/21.6, 18/600/21.6, 18/700/21.6. Texto corrido mais comum: 14/21/400, 16/24/400, 14/16.8/400, 14/20/400. Tamanho exato dos títulos no celular: não medido (a caixa cai de 48px para 38px de altura).

## Layout

- Contêineres: 1440px (página), 1248px, 1230px, 1200px (conteúdo de seção; margem lateral de 120px no desktop). Celular: margem lateral de 24px.
- Cabeçalho fixo, altura 80px, z-index 10, largura total; logo à esquerda, ações à direita (comprar, reservar, cadastrar, conta).
- Breakpoints medidos (min-width): 576, 768, 992, 1200, 1400; (max-width): 479, 575.98, 767, 767.98, 991.98, 1199.98, 1399.98. Viewports capturados: 1440x900 e 390x844.
- Espaçamento: base de 4px (grade 4/8; 8px tem 1148 usos); também 10px (245 usos) e 6px. Gaps medidos: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12px; o mais comum é 10px, depois 8px e 4px.
- Cartões de plano: 380px de largura, três por linha no desktop (colunas em x=50, 530, 1010 dentro de 1440); no celular, uma coluna com conteúdo de 228px.
- Carrosséis: itens de 285px, passo de 305px (espaço de 20px); indicadores de página 50x10px.
- Alturas de controles: 56 (botão principal desktop), 50, 44, 34 (botão celular), 32.

## Elevation & Depth

Sombras medidas: (1) média: 0 10px 15px -3px rgba(0,0,0,.1) + 0 4px 6px -4px rgba(0,0,0,.1); (2) alta, para overlays e cartões: 0 16px 48px rgba(0,0,0,.176). Um brilho colorido da marca original foi omitido de propósito. Transições medidas: cor/fundo 0.1s ease; fundo/borda 0.2s ease; all 0.3s ease-in-out; transform/box-shadow 0.3s ease-out; max-height/box-shadow/fundo 0.3s cubic-bezier(0.4,0,0.2,1); all/transform 0.5s ease.

## Shapes

Raios medidos por frequência: 6px (147), 16px (134, cartões grandes), 2px (66), 8px (48), 9999px (28, pílulas e cookies), 20px (26), 4px (25), 12px (24). Mapeados em xs 2, sm 4, md 6, lg 8, xl 12, 2xl 16, 3xl 20, full 9999.

## Components

- Cabeçalho: logo, dois botões principais e acesso de conta; drawer lateral no celular com atalhos e links legais.
- Banner de destaque: imagem de largura total 1440x480 (390x390 no celular), cover.
- Cartão de plano: ver Layout; título de 2º nível, preço em destaque, botão 380x56 (228x34 no celular).
- Passo numerado: número grande (caixa 28x58), título pequeno, descrição curta; três colunas no desktop, empilhado no celular.
- Cartão de professor: imagem 285x450 cover, nome e cargo.
- Banner de cookies: pílula com ícone, texto, botão secundário e primário.
- Rodapé: fundo escuro, colunas (contato, páginas, políticas), faixa final de 44px com créditos.
- Ícones: biblioteca do usuário (lucide sugerida); ícones do original não são copiados.

## Do's and Don'ts

- Faça: usar as escalas medidas e as variáveis de tema.css; manter grade de 4px/8px; manter cartões de plano em 3 colunas com última linha centralizada; testar 1440x900 e 390x844.
- Não faça: copiar textos, marca, logo, imagens, cores ou fontes do original.
- Não faça: inventar valores não medidos (família e peso da fonte original, cores, tamanho exato de texto no celular).
