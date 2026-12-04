Layout: igual a operations-all-subscriptions (ver rotas/operations-all-subscriptions.md)

# report-prospects — listagem de prospectos (leads)

Rota: `/?tab-active=report-prospects&subtab=Prospectos`. Tela de listagem de prospectos dentro do painel, com a mesma
casca e a mesma estrutura de operations-all-subscriptions: barra lateral, cabeçalho, faixa de abas de trabalho, cartão
de filtros, grade vazia com agrupamento e rodapé de contagem.

## Diferenças em relação ao representante
- **Sem cartões-resumo** (a região R4b do representante não existe aqui).
- **Cartão de filtros** só com um campo de busca e dois botões: exportar (com menu) e filtros aplicados. Sem selects,
  sem switches e sem botão de atualizar.
- **Avisos:** sem o toast laranja (R6); só o toast verde (R7).
- **Faixa de abas:** na captura, 4 abas abertas no desktop (contador 4/12). No celular o aria listou 12/12 (estado de
  abas acumuladas da sessão de captura; usar o comportamento do representante).

## Dados
- Entidade prospecto (forma, sem valores reais): nome, contato, origem, data de cadastro, status (convertido ou não),
  observação de CRM. Linhas da grade não foram observadas (captura vazia): usar fixture sintética.

## Pendências
- Endpoint da lista de prospectos não capturado; células e ações da grade não observadas.
- Não medido: selects/switches com dados, menus de exportação e de colunas, hover/foco, carregamento e erro,
  agrupamento por arraste.
- Modo referência: cores, tipografia e ícones da marca do usuário; medidas "estimado" do representante valem aqui.
