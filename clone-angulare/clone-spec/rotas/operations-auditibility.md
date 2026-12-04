Layout: igual a operations-all-subscriptions (ver rotas/operations-all-subscriptions.md)

## Diferenças (desktop 1440x900, altura da página 1034)
- Cabeçalho da página (R4a): sem cartão de acento e sem linhas de seletores. Título (h1, y185) e subtítulo (y222) em área simples dentro do painel.
- Filtros: 1 campo de busca amplo (170x40) e 2 botões à direita: [exportar] com menu (178x36) e [atalho de data] (148x36, contorno). Sem selects, sem switches e sem grupo de botões-ícone.
- Sem cartões-resumo (R4b). A grade sobe para y448.
- Faixa de abas (R3): 11 abas abertas, contador "11/12". A aba ativa é a última da faixa, já rolada até ela.
- Grade (R4c): tabela agregada (treegrid). Acima dela, barra de chips de agrupamento com 3 grupos já definidos (listbox 604x24, y411). Cabeçalho com 3 colunas de agrupamento e 2 colunas de medida ([soma de valor], [contagem]), todas com 250 px. Sem coluna de ações. Corpo vazio com [mensagem de lista vazia] centralizada. Sem linhas de grupo.
- Rodapé da grade (h45): contador "[linhas]: N" à direita. Abaixo dele, uma nota de período em texto pequeno (y899).
- Toasts: só o verde (R7, 192x54 em x624 y836). Sem toast laranja (R6) na captura.
- Barra de status global (R5) e sidebar: iguais.

## Celular (390x844, altura da página 977 no painel)
- Painel com 358 de largura e 977 de altura (no representante, 1642).
- Sidebar: 11 itens (2, separador, 9). Um item tem ícone de cadeado (estado: módulo sem permissão). Drawer aberto na captura.
- Faixa de abas: 12 abas, contador "12/12" (o 12º é a aba extra de assinaturas).
- Filtros: 1 campo e 2 botões, empilhados.
- Toast verde centralizado (x99, y780). Modal de aviso de uso em dispositivo móvel: igual.

## Componentes a mais (só o que esta tela tem a mais)
- Chips de agrupamento: custom; chip com rótulo e ação de remover; estado vazio ou com 3 grupos.
- Cabeçalho de medida agregada: Table (variante de colunas de agrupamento e de medida).
- Nota de período do rodapé: custom; texto pequeno abaixo do rodapé da grade.
- Atalho de data: Button (outline).

## Dados
- Mesmos endpoints do representante. A grade não tem endpoint próprio identificado no pacote (lista vazia, count 0). Assumir o mesmo padrão de paginação {count, next, previous, results[]}.

## Pendências
- Linhas reais, formatos de medida e ordenação da grade (captura vazia).
- Opções dos chips de agrupamento, menu de exportação, menu de colunas e de atalho de data (nenhum aberto).
- Estado de carregamento e de erro.
- Nota de período: origem e formato da data (valor não capturado).
- Cores, tipografia e ícones: usar tokens da marca do usuário (modo referencia).
