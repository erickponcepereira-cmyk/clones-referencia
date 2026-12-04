# Dados inferidos

Inferido das formas de rede capturadas (só nomes de campo, nenhum valor real). Os endpoints são padrões da referência e não serão chamados.
O backend do clone é Supabase; as tabelas estão em `schema.sql`.

## Entidades

| Entidade | Campos | Origem na referência | Usada em |
|---|---|---|---|
| Usuário atual | id, nome, sobrenome, email, foto, is_staff | users/current | shell (menu, seletor) |
| Permissão do usuário | usuário, código (lista vazia na captura gera o estado de acesso negado) | users/:id/permissions | benefits |
| Unidade / ponto de venda | id, nome, canal, unidade, habilitado | sales/points-of-sale | rodapé (unidade conectada) |
| Configuração da unidade | checkouts, events | core/settings | shell |
| Catálogos de eventos | serviços, atividades, salas, instrutores, tipos de crédito, requisitos de serviço; cada um com count + results[] | events/* | carregados no shell, não renderizados nas 2 telas |
| Contrato | forma não capturada | pagamento contract | shell |
| Fatura | late_invoices, current_invoice, valores, urls | pagamento invoice/faturas | shell (alerta de atraso) |
| Publicação do feed | selo, data, título, corpo rico, CTA | não identificada | dashboard |
| Benefícios (contadores) | cupons ativos, catálogo, dependem do carrinho, renovação automática, indicação | não capturado | benefits |
| Abas abertas | usuário, rota, ordem (máx. 12) | estado do cliente | shell |
| Preferências | tema (claro/escuro), idioma | estado do cliente | menu do usuário |

## Relações

- usuário 1:N permissão; usuário N:N unidade (via vínculo com papel).
- unidade 1:1 configuração; unidade 1:N catálogos de eventos.
- unidade 1:N contrato 1:N fatura.
- unidade 1:N publicação do feed (nulo = global).
- unidade 1:N benefício; os 5 contadores são contagens por tipo.

## Lacunas

Forma de contrato, publicação e benefícios não foi capturada; o schema é rascunho e deve ser revisado ao especificar as telas seguintes. Nenhum dado real foi usado.

## Leva 2 (29 rotas)

Só nomes de campo; nenhum valor real. Endpoints da referência não são chamados.

| Entidade | Campos | Origem na referência | Usada em |
|---|---|---|---|
| Profissional | id, nome, sobrenome, apelido, foto, atividades[], unidades, ativo, cor, mostrar na página pública | events/instructors | registers-instructors, registers-recurrences-page, financial-instructor-payments, registers-autobooks |
| Plano de remuneração | id, nome, gatilho, valor por sessão, unidades, faixas, profissionais (lista vazia na captura) | não capturado | financial-instructor-payments |
| Sessão | status, início, profissional, atividade, sala, ocupação, visível após | estimado events/events | agendar, relatórios de reservas |
| Recorrência | dia da semana, hora início/fim, atividade, profissional, sala, ativo | não observado | registers-recurrences-page |
| Turma | nome, atividade, serviço, profissional, membros (vazio na captura) | events/class-groups | registers-autobooks |
| Cliente | dados pessoais, celular com DDI, cpf, gênero, nascimento, endereço, emergência x2, performance, consentimentos x6 | POST não capturado | users-add |
| Prospecto | nome, cpf, ddi, celular, email, notas, enviar link por email | POST não capturado | users-prospecto, report-prospects |
| Produto de plano | nome, preço, créditos, validade, categoria | não capturado | vender |
| Pedido / carrinho | itens, total, ponto de venda | não capturado | vender |
| Papel (função) | nome, slug, tipo (franqueadora ou unidade), qtd permissões, qtd usuários, padrão | não capturado | registers-permissions |
| Treinamento | título, categoria, título do vídeo, descrição, url do vídeo | constante local | treinamentos |
| Item de hub (catálogo de módulos) | hub, grupo, ordem, nome, descrição, rota, ícone, estado (liberado, bloqueado, em breve, experimental), permissão | constante no front | cadastros, relatorios, financeiro, clientes, vendas, integracoes |
| Assinatura | cliente, produto, status, início, fim, valor, em débito | query_subscriptions (relatório) | relatorio-retention, relatorio-debit, operations-all-subscriptions |
| Reserva | sessão, cliente, status, criada em | não capturado | relatorio-bookings, relatorio-heatmap, relatorio-rankings, relatorio-details |
| Registro de auditoria | usuário, ação, entidade, valor, quando | não capturado | operations-auditibility |

Relações novas: unidade 1:N profissional, sessão, recorrência, turma, cliente, prospecto, produto, papel, assinatura. Profissional N:N atividade. Plano de remuneração N:N profissional. Turma N:N cliente. Papel N:N permissão e N:N usuário. Sessão 1:N reserva. Assinatura N:1 cliente e produto.

Lacunas: os relatórios (retention, returning, evolutive, details, bookings, rankings, heatmap, debit, prospects) são visões derivadas de assinatura, reserva e prospecto, sem tabela própria. `clientes`, `vendas`, `integracoes` e `crm-page` são só navegação (CRM é link externo).

## Leva 3 (9 relatórios)

Só nomes de campo; nenhum valor real. Os endpoints dos relatórios não foram capturados.

| Entidade | Campos | Origem na referência | Usada em |
|---|---|---|---|
| Ranking de engajamento | usuário (e-mail), nome, qtde de check-ins, check-ins por semana, último check-in, próximo check-in | não capturado | relatorio-rankings |
| Linha de retenção / retorno | unidade, atividade, profissional, primeiras visitas (clientes), segundas visitas (retornos), percentual, início e fim do período | não capturado | relatorio-retention, relatorio-returning |
| Resumo do heatmap | total de check-ins, ocupação média, pico (dia, hora, check-ins), no-shows, demanda não atendida, receita não realizada, atendidos da fila, receita recuperada, desistências | não capturado | relatorio-heatmap |
| Célula do heatmap | dia da semana, hora, check-ins, ocupação, no-shows, receita, capacidade | não capturado | relatorio-heatmap |
| Resumo de ocupação | total de sessões, check-ins, ocupação média, valor de créditos utilizados, indicadores de risco | não capturado | relatorio-general, relatorio-evolutive |
| Linha de ocupação | unidade, atividade, subatividade, profissional, capacidade, ocupação, receita das sessões, check-ins | não capturado | relatorio-general, relatorio-evolutive |
| Sessão (detalhe) | visível, cancelada, mais 5 campos de texto | não capturado | relatorio-details |
| Agendamento | unidade, atividade, data e hora, nome da sessão, profissional, sala, horário fixo, parceiro | não identificado | relatorio-bookings |
| Reserva em débito | unidade, e-mail, status, em débito, parceiro, planos usados, atividade | não capturado | relatorio-debit |

Relações novas: check-in é uma reserva com presença (campos `checkin_em` e `no_show` em `reservas`). Ranking, retenção, retorno, heatmap, ocupação e evolutivo são visões derivadas de `reservas`, `sessoes` e `assinaturas`; ficam como views em `schema.sql`, sem tabela própria. Ponto de venda reaproveita "Unidade / ponto de venda".

Lacunas: as formas de resposta dos relatórios foram estimadas; revisar quando houver captura.
