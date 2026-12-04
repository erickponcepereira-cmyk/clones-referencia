# Relatório — clone de mfbike.com.br

Entregue em 19/11/2026 pela skill `clonar-web-app`.

## Modo: referência
O site é de terceiro. O clone copia **layout e fluxo**, com marca neutra (marcador "Marca", fonte do sistema e
cores neutras do shadcn). Nenhum texto, logo, imagem, cor ou fonte do original foi reaproveitado, e as imagens
são blocos neutros. A checagem de proveniência dá 0 achados: o clone não chama o domínio nem o backend do original
(`mfbike.com.br`, `angulare.app`, Spotify, Google Maps).

## Onde está
- App: `C:\dev\clone-mfbike\app`, com Vite 8, React 19, TypeScript 7, Tailwind 4 e shadcn/ui. Para rodar:
  `npm run dev` (ou `npm run build`).
- Especificação: `C:\dev\clone-mfbike\clone-spec`, com `DESIGN.md`, `tema.css`, `componentes.md` e `rotas/*.md`.
- Dados: `dados.md` e `schema.sql`, com 19 tabelas (configurações, unidades, salas, atividades, instrutores, sessões
  da agenda, reservas, produtos/planos, checkouts, candidaturas…). O app usa os dados de exemplo de `src/dados/`
  e ainda não tem banco.

## Telas clonadas e paridade final
O diff compara o wireframe do original com o do clone. A estrutura é a posição dos elementos da árvore de
acessibilidade; texto e altura do conteúdo não contam, porque o conteúdo é próprio. Limites: pixels ≤ 20%,
estrutura ≥ 80%.

| tela | caminho no clone | desktop pixels / estrutura | celular pixels / estrutura |
|---|---|---|---|
| Início | `/` | 3,7% / 90% ✓ | 5,3% / 62% |
| Planos | `/planos` | 8,3% / 78% | 11,8% / 83% ✓ |
| Agenda (grade de aulas) | `/agenda` | 19,9% / 69% | 32,5% / 73% |
| Agenda (eventos especiais) | `/agenda?ag-tab=2` | 7,2% / 67% | 10,7% / 75% |
| Trabalhe conosco | `/trabalhe-conosco` | 5,0% / 60% | 12,0% / 76% |
| Termos e condições | `/docs/termos-e-condicoes` | 7,6% / 84% ✓ | 3,5% / 81% ✓ |

Evolução da estrutura média: 31% depois de construir → 39% → 64% → **75%** nas 3 rodadas de correção (o teto da
skill). `tsc` limpo, build ok.

## O que não foi clonado
- **Minha conta / área do cliente:** deslogado, `/my-account` mostra a home. Para clonar, é preciso login de
  cliente no mfbike.
- **Lógica de servidor:** compra de planos, checkout e pagamento, reserva de aula, lista de espera e candidatura.
  Os botões só mudam o estado local. O desenho do banco para isso está em `schema.sql`.
- **Integrações:** o chatbot de vagas (ficou o estado de erro), o player de playlist e o mapa (URLs vazias em
  `src/dados/configuracoes.ts`).
- **Estados não vistos:** menu lateral aberto, painel de preferências de cookies, carregamento e erro da grade,
  eventos especiais com dados.

## Pendências conhecidas
1. **Carrossel do topo da Início:** na 2ª rodada, o corretor trocou o carrossel de banners por um banner fixo, e a
   seção de modalidades passou a mostrar só a primeira atividade. Isso melhorou o diff, mas tirou funcionalidade.
   Vale devolver os dois carrosséis (slides inativos com `aria-hidden`).
2. **Agenda:** a grade sintética tem uma semana, com aulas a partir das 06h. O original tem mais sessões por dia e
   começa às 05h, por isso a diferença de 20% a 32% em pixels.
3. **Rodapé no celular:** ainda ~270 px mais baixo que o original. **Abas da agenda:** a largura das abas depende
   da fonte da marca.
4. **Textos:** os textos de exemplo estão em parte sem acento (padrão das fixtures). O texto jurídico dos termos é
   sintético: troque pelo seu.
5. **Marca:** quando houver a sua (logo, cores, fonte), aplique em `src/index.css` (variáveis do `tema.css`) e no
   componente `Logo`.

## Limpeza
As capturas do original e do clone (`captura*`, `diff`, `pacotes`) estão fora do git pelo `.gitignore` e podem ser
apagadas com `limpar.mjs`, quando você decidir. Este site não exigiu login, então não há sessão salva para ele.
