# Rota: relatorio-returning

Layout: igual a relatorio-retention (ver rotas/relatorio-retention.md)

## Diferenças medidas (desktop 1440x900, altura 1036)

- **Abas (R3):** a aba ativa é a terceira da fila (inativas: painel e retenção), funde com o painel como na retenção. Contador desktop "3/12". No celular há uma quarta aba fora da vista e o contador vale "4/12".
- **Banner (R5):** mesmo arranjo (título, subtítulo em uma linha, campo de filtro à esquerda; exportar e filtros aplicados à direita). Só os textos mudam.
- **Grade (R6):** 8 colunas, não 7. Largura interna 1493 (retenção: 1553). Ordem: unidade, atividade e profissional (180 cada); contagem de clientes; contagem de retornos; percentual de retorno; início do período; fim do período. As colunas de 4 a 8 somam 953 (média ~191, estimado). Viewport 1230: segue com rolagem horizontal.
- **Zona de grupos de linha (R6):** o elemento de dica mede 288x18 em x193 y416, não é uma barra de largura total como na retenção. Texto de dica curto, alinhado à esquerda, sem ícone de arrastar medido (estimado).
- **Linhas:** 7 linhas de 42 px, mesma altura e mesmo cabeçalho de filtro e menu. Rodapé "Linhas: 7" com a mesma posição.
- **Células:** colunas 1 a 3 texto curto; colunas 4 e 5 inteiros; coluna 6 percentual com 2 casas e vírgula; colunas 7 e 8 datas dd/mm/aaaa.
- **Nota de período (R8):** mesma forma, com duas datas (primeiro e último dia do mês corrente).
- **Celular:** gaveta de menu, cabeçalho 390x70, modal de aviso e barra inferior iguais à retenção.

## Dados

Mesma lista de endpoints de contexto da retenção (usuário, unidades, atividades, instrutores, serviços, créditos, requisitos, configurações, fatura, textos). O endpoint do relatório de retorno também não apareceu na captura (10 requisições bloqueadas).

| entidade | campos usados na tela | origem |
|---|---|---|
| Linha de retorno | unidade, atividade, profissional (texto); clientes (int); retornos (int); retorno (percentual); inicio_periodo, fim_periodo (data) | não capturado (estimado: `GET /api/…/returning/?start=&end=`, lista) |

## Pendências

- Endpoint e forma real do relatório de retorno (nada capturado).
- Largura exata das colunas 4 a 8 (estimada).
- Dica da zona de grupos: barra ou apenas texto (medida só a caixa de texto).
- Opções de Exportar, filtros, menus de coluna, estados vazio, carregando e erro (não vistos).
- Tokens de cor, raio e fonte: usar os do design system do usuário.
