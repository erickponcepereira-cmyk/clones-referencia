Layout: igual a cadastros (ver rotas/cadastros.md)

# Rota: `/?tab-active=financial-hub` — financeiro

Diferenças medidas no pacote (desktop 1440x900, altura da página 1086; celular 390x844):

- **Banner (R5):** título de 1 palavra e subtítulo de ~90 caracteres; campo de busca na mesma posição. Sem selo nem ícone extra.
- **Grade (R6):** 6 grupos e 20 itens, não 7 e 30.
  - Coluna 1: 1 grupo (6 itens).
  - Coluna 2: 3 grupos (3, 3 e 1 itens).
  - Coluna 3: 2 grupos (6 e 1 itens).
  - Os cabeçalhos de grupo e os itens seguem a mesma regra do representante.
- **Selos:** 4 itens com "em breve" (grupo de 3 itens da coluna 2 e um do grupo principal); nenhum "experimental". Nenhum cadeado visível no desktop; no celular há 1 item com cadeado (estimado: bloqueio por permissão).
- **Abas (R3):** 5 abas abertas, aba "[aba financeiro]" selecionada, contador "5/12". No celular são 10 abas com rolagem horizontal.
- **Barra inferior (R7):** mesma estrutura; no celular só nome da unidade e botão-ícone.
- **Toast (R8):** mesma função, mensagem de PDV selecionado.
- **Modal de aviso no celular:** mesmo comportamento da rota de cadastros.
- **Sem rolagem interna**, página rola inteira; shell fixo igual.

## Dados (forma)
Mesmos endpoints do shell, mais:
- `events/rooms/`, `events/activities/`, `events/instructors/`, `events/services/`, `events/credit-types/` (listas paginadas, usadas pelo shell).
- `pay/.../contract/` (lista) e `pay/.../invoice/faturas/` (objeto com contagem de faturas em atraso e valores).

## Pendências
- Destinos dos itens e se abrem como aba ou rota.
- Regra de permissão que gera os cadeados.
- Itens "em breve": comportamento ao clicar.
