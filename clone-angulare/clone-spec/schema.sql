-- Rascunho Supabase. Sem dados reais. RLS ligado em todas as tabelas.
-- Políticas estão comentadas: habilitar depois de definir o modelo de acesso.

create table perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text, sobrenome text, email text, foto_url text,
  is_staff boolean not null default false,
  tema text not null default 'claro', idioma text not null default 'pt-BR'
);
alter table perfis enable row level security;
-- create policy perfis_self on perfis for select using (id = auth.uid());

create table unidades (
  id uuid primary key default gen_random_uuid(),
  nome text not null, canal text, habilitado boolean not null default true
);
alter table unidades enable row level security;
-- create policy unidades_membro on unidades for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = unidades.id and u.usuario_id = auth.uid()));

create table usuarios_unidades (
  usuario_id uuid references perfis on delete cascade,
  unidade_id uuid references unidades on delete cascade,
  papel text not null default 'membro',
  primary key (usuario_id, unidade_id)
);
alter table usuarios_unidades enable row level security;
-- create policy uu_self on usuarios_unidades for select using (usuario_id = auth.uid());

create table permissoes (
  usuario_id uuid references perfis on delete cascade,
  codigo text not null,
  primary key (usuario_id, codigo)
);
alter table permissoes enable row level security;
-- create policy permissoes_self on permissoes for select using (usuario_id = auth.uid());

create table configuracoes_unidade (
  unidade_id uuid primary key references unidades on delete cascade,
  checkouts jsonb not null default '{}', events jsonb not null default '{}'
);
alter table configuracoes_unidade enable row level security;
-- create policy cfg_membro on configuracoes_unidade for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = configuracoes_unidade.unidade_id and u.usuario_id = auth.uid()));

create table catalogo_eventos (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  tipo text not null check (tipo in ('servico','atividade','sala','instrutor','tipo_credito','requisito_servico')),
  nome text not null, dados jsonb not null default '{}'
);
alter table catalogo_eventos enable row level security;
-- create policy cat_membro on catalogo_eventos for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = catalogo_eventos.unidade_id and u.usuario_id = auth.uid()));

create table contratos (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  dados jsonb not null default '{}'
);
alter table contratos enable row level security;
-- create policy contratos_membro on contratos for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = contratos.unidade_id and u.usuario_id = auth.uid()));

create table faturas (
  id uuid primary key default gen_random_uuid(),
  contrato_id uuid not null references contratos on delete cascade,
  valor numeric(12,2), vencimento date, em_atraso boolean not null default false, url text
);
alter table faturas enable row level security;
-- create policy faturas_membro on faturas for select using (
--   exists (select 1 from contratos c join usuarios_unidades u on u.unidade_id = c.unidade_id
--           where c.id = faturas.contrato_id and u.usuario_id = auth.uid()));

create table publicacoes (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid references unidades on delete cascade, -- nulo = global
  selo text, titulo text not null, corpo jsonb, cta_rotulo text, cta_url text,
  publicado_em timestamptz not null default now()
);
alter table publicacoes enable row level security;
-- create policy pub_leitura on publicacoes for select using (auth.uid() is not null);

create table beneficios (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  tipo text not null check (tipo in ('cupom_ativo','catalogo','depende_carrinho','renovacao_automatica','indicacao')),
  nome text not null, dados jsonb not null default '{}'
);
alter table beneficios enable row level security;
-- create policy benef_leitura on beneficios for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'beneficios:ler'));

create table abas_abertas (
  usuario_id uuid references perfis on delete cascade,
  rota text not null, ordem int not null check (ordem between 0 and 11),
  primary key (usuario_id, rota)
);
alter table abas_abertas enable row level security;
-- create policy abas_self on abas_abertas for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());

-- ===== Leva 2 (rascunho; políticas comentadas) =====
-- Padrão: membro da unidade lê; escrita e dados pessoais exigem permissão em permissoes.

create table profissionais (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  nome text not null, sobrenome text, apelido text, foto_url text, cor text,
  ativo boolean not null default true, mostrar_na_pagina boolean not null default false
);
alter table profissionais enable row level security;
-- create policy prof_membro on profissionais for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = profissionais.unidade_id and u.usuario_id = auth.uid()));

create table profissionais_atividades (
  profissional_id uuid references profissionais on delete cascade,
  atividade_id uuid references catalogo_eventos on delete cascade,
  primary key (profissional_id, atividade_id)
);
alter table profissionais_atividades enable row level security;
-- create policy prof_ativ_membro on profissionais_atividades for select using (
--   exists (select 1 from profissionais p join usuarios_unidades u on u.unidade_id = p.unidade_id
--           where p.id = profissionais_atividades.profissional_id and u.usuario_id = auth.uid()));

create table planos_remuneracao (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  nome text not null, gatilho text, valor_sessao numeric(12,2),
  unidades uuid[] not null default '{}', faixas jsonb not null default '[]'
);
alter table planos_remuneracao enable row level security;
-- create policy plano_rem_leitura on planos_remuneracao for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'financeiro:ler'));

create table planos_remuneracao_profissionais (
  plano_id uuid references planos_remuneracao on delete cascade,
  profissional_id uuid references profissionais on delete cascade,
  primary key (plano_id, profissional_id)
);
alter table planos_remuneracao_profissionais enable row level security;
-- create policy plano_prof_leitura on planos_remuneracao_profissionais for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'financeiro:ler'));

create table sessoes (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  servico_id uuid references catalogo_eventos, atividade_id uuid references catalogo_eventos,
  sala_id uuid references catalogo_eventos, profissional_id uuid references profissionais,
  inicio timestamptz not null, fim timestamptz, capacidade int,
  status text not null default 'aberta', visivel_apos timestamptz
);
alter table sessoes enable row level security;
-- create policy sessoes_membro on sessoes for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = sessoes.unidade_id and u.usuario_id = auth.uid()));

create table recorrencias (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  dia_semana int not null check (dia_semana between 0 and 6),
  hora_inicio time not null, hora_fim time not null,
  servico_id uuid references catalogo_eventos, atividade_id uuid references catalogo_eventos,
  sala_id uuid references catalogo_eventos, profissional_id uuid references profissionais,
  ativo boolean not null default true
);
alter table recorrencias enable row level security;
-- create policy recorr_membro on recorrencias for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = recorrencias.unidade_id and u.usuario_id = auth.uid()));

create table clientes (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  nome text not null, sobrenome text, email text, ddi text, celular text, cpf text,
  genero text, nascimento date,
  endereco jsonb not null default '{}', emergencia jsonb not null default '[]',
  performance jsonb not null default '{}', consentimentos jsonb not null default '{}',
  criado_em timestamptz not null default now()
);
alter table clientes enable row level security;
-- create policy clientes_leitura on clientes for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = clientes.unidade_id and u.usuario_id = auth.uid())
--   and exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'clientes:ler'));
-- create policy clientes_criar on clientes for insert with check (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'clientes:criar'));

create table prospectos (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  nome text not null, cpf text, ddi text, celular text, email text, notas text,
  enviar_link_email boolean not null default false, criado_em timestamptz not null default now()
);
alter table prospectos enable row level security;
-- create policy prosp_leitura on prospectos for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'clientes:ler'));

create table turmas (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  nome text not null, atividade_id uuid references catalogo_eventos, servico_id uuid references catalogo_eventos,
  profissional_id uuid references profissionais, ativo boolean not null default true
);
alter table turmas enable row level security;
-- create policy turmas_membro on turmas for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = turmas.unidade_id and u.usuario_id = auth.uid()));

create table turmas_membros (
  turma_id uuid references turmas on delete cascade,
  cliente_id uuid references clientes on delete cascade,
  ordem int not null default 0,
  primary key (turma_id, cliente_id)
);
alter table turmas_membros enable row level security;
-- create policy turmas_membros_leitura on turmas_membros for select using (
--   exists (select 1 from turmas t join usuarios_unidades u on u.unidade_id = t.unidade_id
--           where t.id = turmas_membros.turma_id and u.usuario_id = auth.uid()));

create table produtos_plano (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  categoria text not null, nome text not null, preco numeric(12,2) not null,
  creditos int, validade_dias int, ativo boolean not null default true
);
alter table produtos_plano enable row level security;
-- create policy produtos_membro on produtos_plano for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = produtos_plano.unidade_id and u.usuario_id = auth.uid()));

create table pedidos (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  cliente_id uuid references clientes, total numeric(12,2) not null default 0,
  criado_por uuid references perfis, criado_em timestamptz not null default now()
);
alter table pedidos enable row level security;
-- create policy pedidos_membro on pedidos for select using (
--   exists (select 1 from usuarios_unidades u where u.unidade_id = pedidos.unidade_id and u.usuario_id = auth.uid()));

create table pedido_itens (
  id uuid primary key default gen_random_uuid(),
  pedido_id uuid not null references pedidos on delete cascade,
  produto_id uuid references produtos_plano, quantidade int not null default 1, preco numeric(12,2) not null
);
alter table pedido_itens enable row level security;
-- create policy pedido_itens_membro on pedido_itens for select using (
--   exists (select 1 from pedidos p join usuarios_unidades u on u.unidade_id = p.unidade_id
--           where p.id = pedido_itens.pedido_id and u.usuario_id = auth.uid()));

create table assinaturas (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  cliente_id uuid references clientes, produto_id uuid references produtos_plano,
  status text not null default 'ativa', inicio date, fim date,
  valor numeric(12,2), em_debito boolean not null default false
);
alter table assinaturas enable row level security;
-- create policy assin_leitura on assinaturas for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'relatorios:ler'));

create table reservas (
  id uuid primary key default gen_random_uuid(),
  sessao_id uuid not null references sessoes on delete cascade,
  cliente_id uuid references clientes, status text not null default 'confirmada',
  criado_em timestamptz not null default now()
);
alter table reservas enable row level security;
-- create policy reservas_leitura on reservas for select using (
--   exists (select 1 from sessoes s join usuarios_unidades u on u.unidade_id = s.unidade_id
--           where s.id = reservas.sessao_id and u.usuario_id = auth.uid()));

create table papeis (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid references unidades on delete cascade, -- nulo = papel da franqueadora
  nome text not null, slug text not null,
  tipo text not null check (tipo in ('franqueadora','unidade')),
  padrao boolean not null default false
);
alter table papeis enable row level security;
-- create policy papeis_leitura on papeis for select using (auth.uid() is not null);

create table papeis_permissoes (
  papel_id uuid references papeis on delete cascade,
  codigo text not null,
  primary key (papel_id, codigo)
);
alter table papeis_permissoes enable row level security;
-- create policy papeis_perm_leitura on papeis_permissoes for select using (auth.uid() is not null);

create table usuarios_papeis (
  usuario_id uuid references perfis on delete cascade,
  papel_id uuid references papeis on delete cascade,
  primary key (usuario_id, papel_id)
);
alter table usuarios_papeis enable row level security;
-- create policy usuarios_papeis_self on usuarios_papeis for select using (usuario_id = auth.uid());

create table treinamentos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null, categoria text, video_titulo text, descricao text, video_url text,
  ordem int not null default 0
);
alter table treinamentos enable row level security;
-- create policy treinamentos_leitura on treinamentos for select using (auth.uid() is not null);

create table catalogo_modulos (
  id uuid primary key default gen_random_uuid(),
  hub text not null check (hub in ('cadastros','relatorios','financeiro','clientes','vendas','integracoes')),
  grupo text not null, ordem int not null default 0,
  nome text not null, descricao text, rota text, icone text,
  estado text not null default 'liberado' check (estado in ('liberado','bloqueado','em_breve','experimental')),
  permissao_codigo text
);
alter table catalogo_modulos enable row level security;
-- create policy modulos_leitura on catalogo_modulos for select using (auth.uid() is not null);

create table registros_auditoria (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades on delete cascade,
  usuario_id uuid references perfis, acao text not null, entidade text, valor numeric(12,2),
  ocorrido_em timestamptz not null default now()
);
alter table registros_auditoria enable row level security;
-- create policy auditoria_leitura on registros_auditoria for select using (
--   exists (select 1 from permissoes p where p.usuario_id = auth.uid() and p.codigo = 'auditoria:ler'));

-- ===== Leva 3 (relatórios; rascunho, políticas comentadas) =====
-- Check-in e no-show passam a viver na reserva; os relatórios são views derivadas.
alter table reservas add column if not exists checkin_em timestamptz;
alter table reservas add column if not exists no_show boolean not null default false;

-- security_invoker faz a view respeitar o RLS das tabelas de origem.
create view v_ranking_engajamento with (security_invoker = true) as
  select s.unidade_id, r.cliente_id,
         count(r.checkin_em) as qtde_checkins,
         max(r.checkin_em) as ultimo_checkin
  from reservas r join sessoes s on s.id = r.sessao_id
  group by s.unidade_id, r.cliente_id;

create view v_heatmap_sessoes with (security_invoker = true) as
  select s.unidade_id, extract(dow from s.inicio)::int as dia_semana,
         extract(hour from s.inicio)::int as hora,
         count(r.checkin_em) as checkins,
         count(*) filter (where r.no_show) as noshows
  from sessoes s left join reservas r on r.sessao_id = s.id
  group by s.unidade_id, 2, 3;

create view v_ocupacao_sessoes with (security_invoker = true) as
  select s.unidade_id, s.atividade_id, s.profissional_id,
         count(distinct s.id) as total_sessoes, count(r.checkin_em) as checkins
  from sessoes s left join reservas r on r.sessao_id = s.id
  group by s.unidade_id, s.atividade_id, s.profissional_id;

-- Views herdam as políticas de reservas e sessoes (permissão 'relatorios:ler').
