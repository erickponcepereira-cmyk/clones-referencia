Layout: igual a cadastros (ver rotas/cadastros.md)

# Rota: `/?tab-active=sales-hub` — vendas

Diferenças medidas no pacote (desktop 1440x900; página com altura 1031, contra 1400 em cadastros):

- **Aba ativa**: a 4ª aba ("[rótulo da aba]"), contador "4/12" no canto da faixa. Abas abertas: Dashboard, Vender, Clientes, Vendas.
- **Banner (R5)**: mesmo layout; campo de busca 184×34 com placeholder curto. Subtítulo ~100 caracteres.
- **Grade de grupos (R6)**: só 3 grupos, em 2 colunas ocupadas. Coluna 3 (x982) fica vazia.
  - Coluna 1 (x136): "[grupo de vendas]" (y307, 4 itens); "[grupo de assinaturas]" (y652, 1 item).
  - Coluna 2 (x604): "[grupo de relatórios]" (y307, 9 itens).
  - Total: 14 itens. Nenhum cadeado, selo ou item esmaecido aparece nesta captura.
- **Itens**: mesmo formato de ItemCadastro (ícone, título, descrição de até 2 linhas). Não há selo "em breve" nem "experimental" nesta tela.
- **Celular (390x844)**: painel 358×1607, grupos em 1 coluna (ordem: vendas, assinaturas, relatórios; estimado). Abas: 9 abas com rolagem horizontal; contador "9/12". Modal de aviso e toast iguais a cadastros.
- **Barra inferior**: mesmo conteúdo ("[dica de busca]" + "conectado em [unidade]").

Estados e interações: iguais a cadastros. Pendente: abertura dos 14 itens (destino não capturado).

## Componentes a mais
- Nenhum componente novo. Usa os de cadastros; o grupo "[grupo de relatórios]" tem 9 itens, então precisa de lista rolável apenas se o cartão passar da altura da coluna (estimado).
