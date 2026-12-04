# Clones de referência

Dois clones feitos com a skill `clonar-web-app` em **modo referência**. Eles copiam o layout e o fluxo dos
originais, com marca neutra: nenhum texto, logo, imagem, cor ou fonte dos originais, e nenhuma chamada aos domínios
ou backends deles. Os dados são fixtures sintéticas.

| pasta | o quê | telas |
|---|---|---|
| `clone-angulare/` | painel administrativo (estúdio/academia) | 31 |
| `clone-mfbike/` | site público de estúdio de bike indoor | 6 |

Cada pasta tem:

- `app/`: Vite 8 + React 19 + TypeScript 7 + Tailwind 4 + shadcn/ui. Para rodar: `cd <pasta>/app`,
  `npm install` e `npm run dev`.
- `clone-spec/`: a especificação. Leia primeiro o `RELATORIO.md` (telas, paridade medida, o que ficou de fora e
  pendências). Depois vêm `DESIGN.md`, `componentes.md`, `rotas/<tela>.md`, `dados.md` e `schema.sql` (modelo de
  banco sugerido, sem dados reais).

## Para quem continua

- O que **não** existe: lógica de servidor (salvar, vender, agendar, pagar, permissões). Os botões só mudam o estado
  local, e os dados vêm de `app/src/dados/`.
- Pendências priorizadas estão no fim de cada `RELATORIO.md`.
- Para aplicar a marca do produto, troque as variáveis de `app/src/index.css` (vindas de `clone-spec/tema.css`) e o
  componente de logo.
