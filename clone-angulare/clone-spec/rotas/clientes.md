Layout: igual a cadastros (ver rotas/cadastros.md)

# Rota: `/?tab-active=clients-hub` — clientes

Diferenças medidas no pacote (desktop 1440x900, altura da página 1205; cadastros tem 1400):

## Regiões
- **R3 (faixa de abas)**: 3 abas abertas (Dashboard, Vender, Clientes), aba ativa "Clientes" em 153×55. Contador "3/12" (cadastros: 5/12). Mobile: 9 abas em rolagem horizontal, contador "9/12".
- **R4 (painel)**: 1328×1008 (cadastros 1203), sem os 7 grupos.
- **R6 (grade de grupos)**: **2 colunas**, não 3. Coluna 1 em x181 com 3 grupos empilhados; coluna 2 em x604 com 1 grupo. Cada coluna tem largura de 347 e gap de ~76 entre elas.
  - Coluna 1: "Gestão de clientes" (y307, 1 item), "Planos & financeiro" (y458, 4 itens), "Cadastro & prospecção" (y820, 2 itens).
  - Coluna 2: "Relatórios" (y307, 11 itens, o cartão mais alto da tela).
- **Mobile**: banner e grupos em 1 coluna (painel 358×2052). Ordem dos grupos: gestão, planos, cadastro, relatórios (estimado pela ordem do DOM).
- Demais regiões (R1, R2, R5, R7, R8, modal de aviso no celular) iguais a cadastros.

## Itens
- Total: 18 itens em 4 grupos (1 + 4 + 2 + 11).
- Cada item tem nome curto e descrição de uma frase. Descrições ocupam 1 a 2 linhas.
- Sem selos "em breve" ou "experimental" nesta captura.
- Cadeados não aparecem na área principal desta captura. Na gaveta do celular há 1 item com cadeado (sidebar).

## Filtros e ações
- Campo de busca no banner (placeholder genérico). Mesmo comportamento de cadastros.
- Sem filtros de tabela: a tela não tem tabela de dados.
- Sem botões de ação além dos itens de navegação.

## Estados
- Carregamento padrão: aba "Clientes" selecionada, hub visível, toast "PDV selecionado" presente.
- Captura de rolagem: a página rola, sem rolagem interna.

## Dados (forma, nunca valores)
- Mesmos endpoints de cadastros, exceto que esta tela não usa "Pontos de venda", "Sessões" nem "Requisitos".
- Novo: `GET {api}/users/users/:id/permissions/` retorna lista de textos (aprox. 47 itens). Candidato forte para a regra dos cadeados (ver pendências).
- `GET {api}/events/services/`, `activities/`, `rooms/`, `instructors/`, `credit-types/` e `core/settings/`: já listados em cadastros.
- Contratos e requisitos: listas vazias na captura.

## Componentes a mais
Nenhum componente novo. Reutiliza GrupoCadastros, ItemCadastro e BannerHub de cadastros. O que muda é a grade de 2 colunas em vez de 3.

## Pendências
- Cadeados: nesta captura nenhum item de desktop aparece bloqueado. Verificar se a permissão vem do endpoint `permissions/` ou de cadastros.
- Ordem dos grupos no celular.
- Demais pendências de cadastros (hover, clique, busca digitada, auto-dismiss do toast) valem aqui também.
