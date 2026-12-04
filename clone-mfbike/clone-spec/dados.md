# Dados inferidos

Fonte: formas de resposta de rede capturadas (somente estrutura). Sem dados reais: só nomes de campos e relações. Tabelas Supabase em `schema.sql`.

## Entidades

| entidade | tabela | campos principais | origem observada | rotas |
|---|---|---|---|---|
| Configuração do tenant | `configuracoes` | pagamento (métodos, total mínimo, pedido gratuito), agenda (dias, semanas, tolerância de cancelamento, máx. reservas) | `/core/settings/` | todas (shell) |
| Banner | `banners` | titulo, subtitulo, descricao, pagina, codigo_app, categoria, imagem, largura, altura, ativo, ordem | `/cms/banners/` | inicio, my-account, trabalhe-conosco |
| Empresa (rodapé) | `empresa` | razao_social, documento, telefone, email, endereco, rede_social | estática no clone | todas |
| Link de navegação | `links_navegacao` | grupo, rotulo, destino, ordem | estática | todas |
| Unidade | `unidades` | nome, endereco, celular, email, cnpj | `/events/units/` | planos, agenda |
| Sala | `salas` | unidade_id, nome | `/events/rooms/` | agenda |
| Atividade | `atividades` | nome, cor, e_ciclismo, imagem, descricao | `/events/activities/` | agenda, inicio |
| Serviço | `servicos` | nome, tem_instrutor | `/events/services/` | agenda |
| Instrutor / equipe | `instrutores` | nome, apelido, foto, cargo, atividade_id, exibir_na_equipe, ordem | `/events/instructors/` + equipe (não capturada) | agenda, inicio, my-account |
| Foto da estrutura | `fotos_estrutura` | imagem, legenda, ordem | não capturada (provável CMS) | inicio, my-account |
| Configuração de agenda | `agenda_configs` | titulo, ativo, ordem, agrupar_por, mostrar_regulares, mostrar_especiais, dia_inicial_desktop, campos_widget_desktop/mobile | `/events/schedule-configs/` | agenda |
| Sessão | `sessoes` | token, atividade_id, instrutor_id, sala_id, servico_id, nome, tipo, inicio, fim, duracao_min, vagas_max, vagas_bloqueadas, fechada_em, lista_espera, exibir_instrutor, cor, tags | `/events/schedule/` | agenda |
| Produto / plano | `produtos` | sku, nome, slug, categoria, preco_base, preco_atual, creditos_qtd, creditos_validade_dias, creditos_tipo, transferivel, indisponivel, promocional, limites_periodo | `/products/catalogue/` | planos |
| Ponto de venda | `pontos_venda` | nome, canal, unidade_id, chave_publica | `/sales/points-of-sale/` | planos |
| Checkout | `checkouts` | usuario_id, status, total_base, total_com_desconto, parcelas, metodo_pagamento, cupom | `/checkouts/checkouts/current/` | planos, shell (carrinho) |
| Item de checkout | `checkout_itens` | checkout_id, produto_id, quantidade, preco_unitario | derivado | planos |
| Perfil | `perfis` | id (auth.users), nome, telefone | derivado | shell, my-account |
| Reserva | `reservas` | sessao_id, usuario_id, status, criada_em | derivado da ação "reservar" | agenda |
| Candidatura | `candidaturas` | nome, email, mensagem | chat externo, não capturado (estimado) | trabalhe-conosco |

Textos de interface (i18n pt-BR) e termos legais são estáticos: ficam em arquivos do app, não no banco.

## Relações

```
unidades 1-N salas
atividades 1-N instrutores   atividades 1-N sessoes
instrutores 1-N sessoes   salas 1-N sessoes   servicos 1-N sessoes
unidades 1-N pontos_venda
produtos 1-N checkout_itens N-1 checkouts N-1 perfis
sessoes 1-N reservas N-1 perfis
```

## Observações

- Agenda: `tipo` é regular ou especial; a aba 2 (`?ag-tab=2`) filtra `especial` e mostra estado vazio quando não há.
- Vagas livres = `vagas_max - vagas_bloqueadas - reservas confirmadas`. O estado do cartão (reservável, lista de espera, lotada, finalizado, sala fechada) deriva de vagas, `lista_espera`, `fim` e `fechada_em`.
- Planos: dois grupos pela flag `transferivel`; `promocional` liga borda de destaque e selo; `preco_atual < preco_base` mostra preço riscado.
- Pagamento real está fora do escopo; `checkouts` guarda só estado.
- Estimados (não capturados): `candidaturas`, `fotos_estrutura`, equipe.
