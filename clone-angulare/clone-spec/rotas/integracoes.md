# Rota: `/?tab-active=integrations-hub` — integracoes

Layout: igual a cadastros (ver rotas/cadastros.md)

Diferenças medidas no pacote (desktop 1440x900 e celular 390x844):

## Regiões
- R3: 8 abas (5 de módulos + abas de sessão/financeiro fora do desktop no celular), aba ativa "[aba de integrações]", contador "8/12" no desktop e "10/12" no celular.
- R5: banner com h1 de 1 palavra, subtítulo de ~55 caracteres, busca com placeholder [rótulo de busca de integração].
- R6: 6 grupos (não 7), distribuição por coluna:
  - Coluna 1 (x136): [grupo de pesquisa] com 1 item (y307); [grupo de sessões online] com 1 item (y458).
  - Coluna 2 (x559): [grupo de agregadores] com 3 itens (y307); [grupo de ERP/financeiro] com 1 item (y632).
  - Coluna 3 (x982): [grupo de webhooks/API] com 1 item (y307); [grupo de catraca/acesso] com 3 subitens (y458).
- Total: 10 itens. Sem itens de "em breve". Selo "experimental" em 5 itens.
- Cada item tem descrição mais longa (2 a 3 linhas) e, no grupo de catraca, subitens em linha com links de texto em vez de cards.
- R7: texto da barra inferior é o mesmo; no celular a barra mostra só [unidade] e botão-ícone.
- R8: toast "PDV selecionado" igual.

## Celular
- Gaveta lateral com 12 itens (contra ~9 em cadastros); um item com cadeado no pacote.
- Painel com 1 coluna e altura 1373 (menor que cadastros, 3288): banner, grupos, sem ordem medida além da do desktop.
- Modal de aviso igual.

## Componentes a mais
Só o que esta tela tem além do de cadastros.

## Estados
- Carregamento padrão: aba "Integrações" selecionada, toast verde presente.
- Clique em item: destino não observado.
- Cadeado: o pacote não mostra cadeado nos itens desktop; no celular aparece em 1 item da gaveta.

## Dados
- Mesmos endpoints de cadastros (ver rotas/cadastros.md). Nenhum endpoint novo medido.
- Pendência: estado de conexão de cada integração (conectado ou não, credenciais) não aparece nas respostas capturadas. O hub é estático.

## Pendências
- Destino de cada item e se abre como aba ou rota.
- Estado de conexão e origem das permissões que decidem se um item está disponível.
- Sub-links do grupo de catraca: destinos não capturados.
