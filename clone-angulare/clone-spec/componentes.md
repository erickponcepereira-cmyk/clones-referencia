# Catálogo de componentes compartilhados

Modo referencia: só função, hierarquia e layout. Rótulos genéricos e marca do usuário. Medidas vêm de `DESIGN.md`.
Rotas analisadas: `dashboard`, `registers/benefits` e a leva 2 (29 rotas, listadas em "Rotas do shell") e a leva 3 (relatórios: rankings, retention, heatmap, general, debit, details, bookings, returning, evolutive). Critério: entra aqui o que aparece em 2+ rotas ou faz parte do shell.

## Shell (repetido em todas as rotas)

Especificado em `src/components/compartilhados/app-shell.tsx` (C01). Três bordas fixas mais miolo:

| Região | Layout | z | Componente |
|---|---|---|---|
| Barra lateral | x0 y0, 80x900, rail de ícones; itens 79x56 a partir de y58, separador em y186 | 1000 | C02 |
| Barra superior | x80, 70px de altura; esquerda seletor de usuário + 3 botões-ícone, direita histórico (desabilitado) + menu do usuário 256x50 | 2000 | C03 |
| Rodapé de status | x80 y860, 40px; esquerda gatilho da paleta (Ctrl+K), direita unidade conectada + "Alterar" 70x22 | 2000 | C09 |
| Miolo | faixa de abas de módulos (x96 y86, 55px) e painel branco (padding 32) | - | C06 + conteúdo da rota |
| Toasts | lista fixa; alerta 192x54 centralizado acima do rodapé | 9500 | C11 |
| Gaveta (celular, <600px) | sidebar vira gaveta de 200px sobreposta com rótulos, área de abertura de 15px | 3000 / 2001 | C02 |
| Aviso de celular | modal informando app pensado para computador, botão de confirmação 182x40 | - | C12 |

Nota: a faixa de abas de módulos (C06) foi capturada no dashboard; a página de benefícios abre dentro de uma aba do mesmo shell, então C06 é parte do shell mesmo sem ter sido capturada ali.

## Catálogo

| Id | Nome | Primitivo shadcn | Variantes / estados | Rotas | Arquivo sugerido |
|---|---|---|---|---|---|
| C01 | AppShell | custom (compõe Sidebar) | desktop (rail 80), celular (gaveta 200) | todas (shell) | `src/components/compartilhados/app-shell.tsx` |
| C02 | AppSidebar (+ SidebarItem) | Sidebar | item: normal, ativo, bloqueado (cadeado, visível na gaveta do celular); rail, gaveta com rótulos | todas (shell) | `src/components/compartilhados/app-sidebar.tsx` |
| C03 | AppHeader | custom | desktop, celular compacto | todas (shell) | `src/components/compartilhados/app-header.tsx` |
| C04 | UserCombobox | Popover + Command | placeholder, fechado, aberto com busca | todas (shell) | `src/components/compartilhados/user-combobox.tsx` |
| C05 | IconButton (+ grupo de ações) | Button (ghost/icon) + Tooltip | repouso, desabilitado, com tooltip | todas (shell) | `src/components/compartilhados/icon-button.tsx` |
| C06 | ModuleTabs | Tabs + Badge | aba ativa, fechável, contador n/12 | todas (shell) | `src/components/compartilhados/module-tabs.tsx` |
| C07 | UserMenu | DropdownMenu + Avatar + ToggleGroup | fechado, aberto; tema claro/escuro, idioma, sair; celular só inicial com ponto indicador | todas (shell) | `src/components/compartilhados/user-menu.tsx` |
| C08 | PageBanner | Card | degradê com ícone + h1; com subtítulo e ações à direita; desktop, celular empilhado; banner só com título e subtítulo (heatmap, general) | dashboard, registers/benefits, cadastros, relatorios, treinamentos, crm-page, users-add, users-prospecto, financial-instructor-payments, registers-instructors, registers-recurrences-page, registers-autobooks, registers-permissions, relatorio-general, agendar, vender (variantes novas: com busca à direita, com filtros/ações em linha), relatorio-rankings, relatorio-retention, relatorio-heatmap, relatorio-debit, relatorio-returning, relatorio-evolutive | `src/components/compartilhados/page-banner.tsx` |
| C09 | FooterStatusBar | Button + Command (gatilho) | com dica de atalho, com unidade conectada | todas (shell) | `src/components/compartilhados/footer-status-bar.tsx` |
| C10 | CommandPalette | CommandDialog | fechada, aberta; busca de abas e módulos (Ctrl+K) | todas (shell) | `src/components/compartilhados/command-palette.tsx` |
| C11 | Toast | Sonner | sucesso (verde) com fechar | todas (shell) | `src/components/compartilhados/toaster.tsx` |
| C12 | DesktopNoticeDialog | Dialog | só celular | todas (shell) | `src/components/compartilhados/desktop-notice-dialog.tsx` |
| C13 | SubTabs | Tabs (sublinhada, 48px) | ativa, inativa; 1 aba (dashboard) até 5 (benefícios) | dashboard, registers/benefits | `src/components/compartilhados/sub-tabs.tsx` |
| C14 | SearchField | Input (+ ícone de lupa) | placeholder, com valor, largura 184 no banner | cadastros, relatorios | `src/components/compartilhados/search-field.tsx` |
| C15 | HubGroupCard | Card | cabeçalho com ícone e título em caixa alta, divisória em degradê opcional; com itens, item único | cadastros, financeiro, relatorios, clientes, vendas, integracoes | `src/components/compartilhados/hub-group-card.tsx` |
| C16 | HubItem | custom (linha com ícone/tile, título, descrição) | liberado, bloqueado (cadeado), em breve, experimental; compõe C17 | cadastros, financeiro, relatorios, clientes, vendas, integracoes | `src/components/compartilhados/hub-item.tsx` |
| C17 | InlineBadge | Badge | em breve, experimental, tipo por cor (franqueadora, unidade), padrão | cadastros, financeiro, integracoes, registers-permissions | `src/components/compartilhados/inline-badge.tsx` |
| C18 | StatCard | Card | selecionado (pressionado, vira filtro), neutro; ícone tintado, borda esquerda colorida (verde, laranja, cinza); KPI de relatório: com selo monetário ou de variação (verde, vermelho), sem selo; linha única de 4 ou grade 4x2 | relatorio-general, relatorio-debit, registers-instructors, registers-permissions, registers/benefits (promovido do local), relatorio-heatmap, relatorio-evolutive | `src/components/compartilhados/stat-card.tsx` |
| C19 | DataGrid | Table + DropdownMenu + TanStack Table | cabeçalho 48 com filtro e menu por coluna, linhas 42, desabilitada, vazia (usa C25), coluna fixa, seleção, barra de grupos, colunas de medida, rodapé de contagem; virtualizada (~1500 linhas), 2 colunas de checkbox somente leitura, célula de data e hora (traço se vazia), tabela pivô com rolagem horizontal e vertical | relatorio-general, agendar, registers-instructors, financial-instructor-payments, report-prospects, relatorio-debit, operations-auditibility, relatorio-retention, relatorio-rankings, relatorio-heatmap, relatorio-details, relatorio-bookings, relatorio-returning, relatorio-evolutive | `src/components/compartilhados/data-grid.tsx` |
| C20 | FloatingField | Input + Select + Combobox (rótulo flutuante) | vazio, preenchido, obrigatório (asterisco), calculado tracejado, com limpar, multi-seleção | relatorio-general, agendar, users-add, users-prospecto, registers-recurrences-page, registers-autobooks, financial-instructor-payments | `src/components/compartilhados/floating-field.tsx` |
| C21 | PhoneField | Combobox (país com bandeira) + Input emendado | padrão, com limpar | users-add, users-prospecto | `src/components/compartilhados/phone-field.tsx` |
| C22 | SwitchRow | Switch + Label | ligado, desligado, desabilitado; rótulo ou título + subtítulo | relatorio-general, registers-autobooks, users-add, users-prospecto | `src/components/compartilhados/switch-row.tsx` |
| C23 | SegmentedFilter | ToggleGroup | segmentado (visões, Ativo/Inativo) e pílulas com contagem; ativo, inativo; dois grupos de toggles únicos (métrica) | agendar, registers-instructors, registers-permissions, relatorio-heatmap | `src/components/compartilhados/segmented-filter.tsx` |
| C24 | FormSection | Card | barra de seção cinza 50px e cartão com título em caixa alta e ícone; grade de 3 ou 2 colunas | users-add, users-prospecto | `src/components/compartilhados/form-section.tsx` |
| C25 | EmptyState | custom | ícone + frase; acesso negado, lista vazia, sem turmas | registers/benefits (promovido do local), registers-autobooks, financial-instructor-payments, relatorio-general, relatorio-heatmap (grade vazia) | `src/components/compartilhados/empty-state.tsx` |
| C26 | InfoAlert | Alert | informativo, somente leitura (cadeado) | users-prospecto, financial-instructor-payments | `src/components/compartilhados/info-alert.tsx` |
| C27 | PeriodNote | custom (texto pequeno) | rodapé do painel ou da grade | report-prospects, relatorio-debit, operations-auditibility, relatorio-retention, relatorio-rankings, relatorio-returning | `src/components/compartilhados/period-note.tsx` |
| C28 | ExportMenu | DropdownMenu + Button | fechado, aberto com lista de formatos; botão claro com ícone e seta | relatorio-rankings, relatorio-retention, relatorio-heatmap, relatorio-general, relatorio-debit, relatorio-evolutive, relatorio-returning | `src/components/compartilhados/export-menu.tsx` |
| C29 | TableToolbar | Input (C14) + C28 + Button outline | busca ampla à esquerda, Exportar e "Filtros aplicados" à direita; busca dentro do banner (rankings, retention, returning) ou acima da grade | relatorio-rankings, relatorio-retention, relatorio-heatmap, relatorio-general, relatorio-debit, relatorio-evolutive, relatorio-returning | `src/components/compartilhados/table-toolbar.tsx` |
| C30 | FilterSummaryBar | Card | período + unidade com ação "Alterar filtros"; faixa 1232x64 | relatorio-heatmap, relatorio-general, relatorio-evolutive | `src/components/compartilhados/filter-summary-bar.tsx` |
| C31 | GuideAccordion | Collapsible | recolhido, expandido; tingido ou branco; "como ler" / guia rápido | relatorio-general, relatorio-debit | `src/components/compartilhados/guide-accordion.tsx` |

## Ficam na própria tela (fora do catálogo)

- `src/components/dashboard/`: CartaoSaudacao, CartaoPublicacao (selo, tempo, título, listas, link, CTA), BotaoPrimarioExterno. A análise marcou os dois últimos como prováveis compartilhados, mas só aparecem em uma rota.
- `src/components/registers-benefits/`: StatCard seletor (5 contadores sincronizados com as abas), SplitButton "Expandir" (DropdownMenu + Button, menu de 2 itens), EmptyState de acesso negado (cadeado + frase).
  Promover a compartilhado se uma 3a rota usar; EmptyState e StatCard são os candidatos mais prováveis.

### Leva 2: ficam na própria tela

- agendar: RowActions (botão de estado + 4 ícones), DateInput com máscara.
- vender: CategoriaTabs, LinhaProduto, SeloPasso, CarrinhoCard.
- treinamentos: ListaTreinamentos (tabs vertical), PainelVideo.
- crm-page: CartaoAvisoBeta. registers-permissions: CartaoPapel.
- registers-recurrences-page: BarraResultados, GradeSemanal (7x16, 64px), BlocoRecorrencia.
- registers-autobooks: QuadroTurmas com arrastar e soltar (não observado com dados).
- users-add: LinhaConsentimento. relatorio-debit: FaixaAjuda (Collapsible), botão de filtros aplicados. operations-auditibility: atalhos de data.
- integracoes: ItemIntegracao e SubitemLink; clientes e vendas são hubs que compõem C15 e C16.
- relatorio-*, operations-all-subscriptions, report-prospects: só compõem C18, C19, C20, C27 e o shell.

### Leva 3: ficam na própria tela

- relatorio-heatmap: HeatmapMatriz (7x19, escala sequencial, legenda vertical); botões de métrica compõem C23; alerta de interpretação é C26 (variante info).
- relatorio-general: GraficoBarrasHorizontais, GraficoGauge (semicírculo de ocupação), GraficoRosca; tabela pivô é configuração de C19.
- relatorio-details: GradeSessoes (7 colunas, 4912 px) e CheckboxEstado somente leitura; relatorio-bookings: CelulaDataHora.
- relatorio-evolutive usa só C18, C19, C29, C30; relatorio-returning repete o arranjo da retenção, só os textos mudam.
- A barra de agrupamento (zona de soltar colunas) é parte de C19, não componente à parte.

## Rotas do shell

dashboard, registers/benefits, cadastros, relatorio-general, agendar, vender, relatorios, treinamentos, crm-page, users-add, users-prospecto, financial-instructor-payments, registers-instructors, registers-recurrences-page, registers-autobooks, registers-permissions, clientes, vendas, financeiro, integracoes, report-prospects, relatorio-debit, operations-auditibility, operations-all-subscriptions, relatorio-retention, relatorio-returning, relatorio-evolutive, relatorio-details, relatorio-bookings, relatorio-rankings, relatorio-heatmap.

Toast de limite de abas (laranja, com ação) é variante de aviso de C11; a posição varia por rota (y865 a y882), vale DESIGN.md. Toast de sucesso fica em y836 (y886 em treinamentos).

## Regras de uso

- Cores e fontes só por tokens (`tema.css`); marca do usuário em `--primary`.
- Header 70px, sidebar 80px, rodapé 40px não mudam por rota.
- Textos de rótulo são genéricos ("[título da página]"); nada copiado do original.
