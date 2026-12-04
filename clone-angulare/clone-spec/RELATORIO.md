# Relatório — clone do painel dash.angulare.app

Primeira entrega em 20/11/2026 (dashboard e benefícios). Ampliado em 29/11/2026 com tudo o que a conta liberou:
**31 telas**, pela skill `clonar-web-app`.

## Modo: referência
O painel é de terceiro. O clone copia **layout e fluxo**, com marca neutra: tema neutro do shadcn, fonte do
sistema, ícones genéricos (lucide) e textos próprios. Não reaproveita cor, logo, fonte nem texto do original.
A tela de login do original **não** foi clonada (regra de não imitar login de terceiro). A checagem de
proveniência dá 0 achados: o clone não chama `angulare.app`, `angulare.net`, o CDN de vídeo nem o backend deles.

## Onde está
- App: `C:\dev\clone-angulare\app`, com Vite 8, React 19, TypeScript 7, Tailwind 4 e shadcn/ui. Para rodar:
  `npm run dev`. `tsc` limpo, build ok.
- Telas: abrem pelo mesmo mecanismo do original, `/?tab-active=<nome>`. O menu lateral (gaveta no celular) tem as
  11 áreas; Marketing fica com cadeado.
- Especificação: `C:\dev\clone-angulare\clone-spec`, com `DESIGN.md`, `tema.css`, `componentes.md` e `rotas/*.md`.
  Os relatórios de mesmo layout têm spec "de diferenças" apontando para o modelo.
- Dados: `dados.md` e `schema.sql`, com fixtures sintéticas em `src/dados/`, sem dado real.

## Telas clonadas e paridade final
O diff compara o wireframe do original com o do clone. A estrutura é a posição dos elementos da árvore de
acessibilidade. Limites: pixels ≤ 20%, estrutura ≥ 80%.

| área | tela (tab-active) | desktop px / estrutura | celular px / estrutura |
|---|---|---|---|
| Dashboard | dashboard-page | 9,9% / 78% | 11,3% / 74% |
| Cadastros | Benefícios (`/registers/benefits`) | 16,2% / 83% ✓ | 13,0% / 61% |
| Agendar | session | 12,9% / 58% | 15,4% / 29% |
| Vender | pdv | 11,3% / 68% | 12,2% / 44% |
| Clientes | clients-hub | 15,1% / 73% | 12,1% / 29% |
| Clientes | CRM (crm-page) | 4,0% / 91% ✓ | 10,4% / 92% ✓ |
| Clientes | Novo cliente (users-add) | 10,2% / 58% | 14,0% / 43% |
| Clientes | Cadastro de prospecto (users-prospecto) | 8,6% / 52% | 12,8% / 47% |
| Clientes | Prospectos (report-prospects) | 15,5% / 62% | 12,4% / 64% |
| Vendas | sales-hub | 8,0% / 74% | 11,4% / 30% |
| Vendas | Fechamento de caixa (operations-auditibility) | 12,0% / 41% | 11,8% / 52% |
| Vendas | Todas as assinaturas (operations-all-subscriptions) | 9,0% / 27% | 12,9% / 17% |
| Financeiro | financial-hub | 9,5% / 50% | 10,5% / 57% |
| Financeiro | Planos de remuneração (financial-instructor-payments) | 6,5% / 55% | 12,4% / 54% |
| Cadastros | registers-hub | 12,2% / 58% | 10,9% / 50% |
| Cadastros | Profissionais (registers-instructors) | 16,2% / 12% | 12,5% / 14% |
| Cadastros | Recorrências (registers-recurrences-page) | 10,3% / 20% | 13,5% / 35% |
| Cadastros | Turmas (registers-autobooks) | 5,2% / 44% | 11,2% / 71% |
| Cadastros | Permissões (registers-permissions) | 9,2% / 46% | 13,2% / 67% |
| Relatórios | reports (catálogo) | 9,6% / 57% | 10,9% / 80% ✓ |
| Relatórios | Ocupação geral | 8,7% / 64% | 12,7% / 46% |
| Relatórios | Ocupação evolutivo | 14,2% / 41% | 12,2% / 50% |
| Relatórios | Heatmap | 11,6% / 29% | 12,2% / 42% |
| Relatórios | Detalhes de sessões | 16,2% / 81% ✓ | 13,7% / 11% |
| Relatórios | Agendamentos | 21,8% / 69% | 13,6% / 67% |
| Relatórios | Rankings | 12,9% / 50% | 13,4% / 27% |
| Relatórios | Retenção | 20,8% / 100% | 13,9% / 50% |
| Relatórios | Retorno | 14,4% / 71% | 14,1% / 52% |
| Relatórios | Reservas pendentes de pagamento | 8,4% / 47% | 11,9% / 72% |
| Treinamentos | video-page | 8,9% / 38% | 11,1% / 47% |
| Integrações | integrations-hub | 10,3% / 37% | 11,3% / 21% |

Nas 29 telas novas, a estrutura média foi de 41% → 46% → 49% → **51%** em 3 rodadas de correção, e os pixels de
14,9% para **12,0%**. A 3ª rodada atacou só as 16 telas mais distantes. Os pixels ficam abaixo de 20% em quase
todas; o que segura a nota é a estrutura no celular e em listagens com grade de dados.

**Sobre o dashboard (84% → 78%):** a captura original dele é de 19/11, quando 7 áreas do menu estavam trancadas.
A casca nova reproduz o menu de hoje, com as 11 áreas, e por isso diverge da captura antiga. Não é perda de
fidelidade da tela.

## O que não foi clonado
- **Ainda bloqueado na conta**, mesmo depois do login novo de 28/11:
  - Gestão de Treinos: 9 telas com "módulo desabilitado". É outro módulo, diferente de "Treinamentos".
  - Marketing: cadeado no menu.
  - Conversas do WhatsApp: "sem permissão".
  - A maioria dos cartões dos hubs: 10 de 18 em Clientes, 16 de 19 em Financeiro, 25 de 30 em Cadastros,
    11 de 14 em Vendas, 10 de 10 em Integrações e 31 de 48 em Relatórios.
- **Cartões sem endereço próprio:** Créditos ativos e inativos, Pedidos, Assinaturas (Clientes), Lista de espera,
  Participantes únicos e Avaliações (Relatórios). Eles abrem painéis dentro do hub, que não foram capturados.
- **"Faltas e cancelamentos":** pulado pelo filtro de segurança, por causa da palavra "cancelar".
- **"Importar repasses":** é escrita, ficou fora.
- **Toda lógica de servidor:** vender, agendar, cadastrar cliente e prospecto, exportar, filtros reais,
  permissões e créditos. Os botões só mudam o estado local.
- **Interações:** menus, selects abertos, paleta Ctrl+K e diálogos. A etapa de cliques travava o painel e foi
  desligada.

## Pendências conhecidas
1. **Grade de dados** (Profissionais, Recorrências, Todas as assinaturas, Rankings, Heatmap): o original usa
   treegrid com cabeçalho fixo, rolagem interna, filtro e menu por coluna e coluna de ações fixa à direita. É o
   maior ponto de estrutura baixa.
2. **Celular:** a gaveta aberta, o aviso de computador e a barra de status ainda não batem em algumas telas
   (Agendar, Clientes, Vendas, Integrações, Detalhes de sessões).
3. **Faixa de abas:** o clone abre só Dashboard + tela atual. O original acumula até 12 abas e mostra setas de
   rolagem.
4. **Banner de página:** variantes com título em cima e ações embaixo; título maior nas listagens.
5. **Marca:** aplique a sua em `src/index.css` (variáveis do `tema.css`) e no espaço da logo do menu.

## Limpeza
- A **sessão de login** do painel (`%LOCALAPPDATA%\clonar-web-app\dash.angulare.app\`) vale como senha. Apague
  com `limpar.mjs --host dash.angulare.app --confirmar` quando não for liberar mais nada.
- As capturas (`captura*`, `diff*`, `pacotes`, `menu-*.json`) estão fora do git e podem sair junto.
