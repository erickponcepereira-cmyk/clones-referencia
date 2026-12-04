# Rota: `/?tab-active=reports-hub-sessions-evolutive&subtab=reportsHubPage.cards.evolutiveOccupancy.title` — relatorio-evolutive

Layout: igual a relatorio-heatmap (ver rotas/relatorio-heatmap.md)

Diferenças medidas no pacote (desktop 1440x900, altura total 2226px; celular 390x844, painel 3119px):

- **Sem o mapa de calor (R9 e R10)** e sem o grupo de botões segmentados "Reservas / Lista de espera". No lugar, não há gráfico no aria: a região de gráfico é pendência (ver wireframe, não aberto).
- **KPIs (R7) em uma linha só de 4 cartões** (estimado: a grade 4+3 do representante não existe). Rótulos: total de sessões, total de checkins, ocupação média (%), valor de créditos utilizados (moeda). **Sem selos monetários** de receita não realizada e recuperada.
- **Sem alerta "como interpretar" (R11).**
- **Faixa de período (R8) sobe**: fica logo abaixo dos KPIs, em y505 (não y712). Contém rótulo, intervalo de datas em negrito, filtro de unidade ("Todas as unidades") e botão "Alterar filtros" [1209,505,167×32].
- **Barra de ferramentas da tabela (R12)** em y1541: campo "Filtro amplo" [156,1541,170×40], botão "Exportar" com dropdown [1013,1543,178×36] e botão primário "Filtros aplicados" [1196,1543,180×36].
- **Faixa de agrupamento** [193,1607] "arraste para definir grupos de linhas", acima do treegrid [145,1640,1230×404]. Título-faixa cinza não aparece no aria (pendência).
- **Tabela com 8 colunas**: Unidade, Nome da Atividade, Subatividade, Nome do Profissional, Capacidade, Ocupação, Receita das sessões, Checkins. Larguras medidas: 180, 229, 186; largura total 4130 (rolagem horizontal interna). Linhas de 42px, rolagem vertical interna em 404px. Cabeçalho de 48px fixo.
- **Formatos de célula**: textos curtos de unidade/atividade/profissional; ocupação com 1 decimal e ponto ("00.0%"); receita em moeda pt-BR; capacidade e checkins inteiros. Uma linha por combinação de unidade, atividade, subatividade e profissional, sem coluna de dia ou hora.
- **Celular**: mesmo padrão do representante (drawer de 200px, abas com rolagem horizontal, rodapé só com unidade e botão-ícone, toast e modal desktop-only). Sem o alerta de interpretação.
- **Abas**: quatro abas abertas (Dashboard, Retenção, Retorno, Ocupação Evolutivo ativa), contador "4/12".
- **Dados**: a tela carrega a lista de serviços, instrutores, atividades, salas e tipos de crédito, além de contrato e fatura. Os dados do próprio relatório (resumo e linhas) não aparecem nas requisições capturadas. Pendência.

Estados e interações não capturados: menus de "Exportar", "Alterar filtros", "Filtros aplicados", filtro e menu das colunas, ordenação, agrupamento arrastado, estados de carregamento, vazio e erro, tooltip. Pendência: 10 requisições bloqueadas na captura podem ocultar dados do relatório.

Telas: `C:\dev\clone-angulare\clone-spec\captura\relatorio-evolutive\1440x900\telas\01.png` (não aberta).
