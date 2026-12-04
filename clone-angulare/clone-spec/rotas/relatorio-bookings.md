Layout: igual a relatorio-rankings (ver rotas/relatorio-rankings.md)

# Rota: `/?tab-active=reports-hub-sessions-bookings&subtab=reportsHubPage.cards.bookings.title` — relatorio-bookings

Diferenças medidas no pacote (desktop 1440x900, celular 390x844). Tudo o que não está aqui segue a spec do representante.

## Diferenças de região
- R2 (abas): 4 abas de trabalho fecháveis (larguras 179, 117, 253 e 209; a ativa é a 4ª, altura 55). Contador "4/12" (o representante não tem a 4ª aba aberta como ativa; mesmo componente).
- R3a (cabeçalho do relatório): título em 31px de caixa (y187), subtítulo de ~46 caracteres (y224). Linha de ações igual: busca 170x40 em x156, "Exportar" 178x36 em x1010, "Filtros aplicados" 180x36 em x1196.
- R3b (tabela): barra de agrupamento é só uma linha de texto 288x18 em x193, y416 (não é a barra de 48 do representante). Grade continua em x145 y450, 1230x404.
- R3b colunas: 8 colunas, todas medidas em 180 de largura nas três primeiras (Unidade, Atividade, Hora). Demais: nome da sessão, profissional, sala, horário fixo, parceiro (larguras das últimas não medidas). Largura total do rowgroup medida em 5760 (rolagem horizontal interna). Confirmar no diff.
- Corpo virtualizado: altura do rowgroup 63714 px, ou seja, ~1500 linhas de 42 px (o representante tinha ~488).
- R4 e R5: iguais. Toast mobile 192x54 (y780), não 64.

## Diferenças de conteúdo
- Abas: 4 rótulos curtos genéricos, sendo uma ativa com contador. No celular a barra tem 4 abas, 2 delas fora da área visível (x negativo) e rolagem horizontal.
- Sidebar desktop: 9 itens 79x56 (um separador após o 2º item). Celular: 11 itens em gaveta de 200, um deles com ícone de cadeado (bloqueado).
- Células: código curto de unidade; texto curto de atividade; data e hora `dd/mm/aaaa, hh:mm`. Demais colunas: texto curto ou médio.
- Não aparecem no pacote: colunas do representante com "dd/mm" de intervalo no rodapé; o cabeçalho da grade (filtro/menu por coluna) não está detalhado aqui.

## Estados
- Celular: aviso de "use no computador" (modal 390 de largura, mesma estrutura do representante, 3 parágrafos e botão de confirmação).
- Desktop: sem aviso.

## Dados
- Endpoint das linhas de agendamento: não aparece no pacote (pendência; usar mock local).
- Demais endpoints: iguais aos do representante, mais os de serviços de eventos (`events/services`, `service-requirements`, `credit-types`, `instructors`, `activities`, `rooms`) e o de contrato. Forma e valores não copiados.

## Pendências
- Endpoint real das linhas, paginação/virtualização e ordenação padrão.
- Conteúdo do menu de exportação, do painel de filtros e do menu de coluna.
- Estados vazio, carregando e erro da grade.
- Largura das 5 últimas colunas e da barra de grupos.
