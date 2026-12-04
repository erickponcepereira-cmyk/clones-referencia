-- Rascunho Supabase (Postgres). Sem dados reais. Revisar antes de aplicar.
-- RLS ligado em todas as tabelas; políticas comentadas até definir papéis.

create extension if not exists pgcrypto;

create table configuracoes (
  id int primary key default 1 check (id = 1),
  metodos_pagamento text[] not null default '{}',
  total_minimo numeric(10,2) not null default 0,
  permite_pedido_gratis boolean not null default false,
  dias_na_agenda int not null default 7,
  semanas_na_agenda int not null default 1,
  tolerancia_cancelamento_min int not null default 0,
  max_reservas_usuario int
);

create table empresa (
  id int primary key default 1 check (id = 1),
  razao_social text, documento text, telefone text, email text, endereco text, rede_social text
);

create table links_navegacao (
  id uuid primary key default gen_random_uuid(),
  grupo text not null check (grupo in ('acesso_rapido','politicas','sobre','rodape_paginas','rodape_politicas')),
  rotulo text not null,
  destino text not null,
  ordem int not null default 0
);

create table banners (
  id uuid primary key default gen_random_uuid(),
  titulo text, subtitulo text, descricao text,
  pagina text not null, codigo_app text, categoria text,
  imagem text, largura int, altura int,
  ativo boolean not null default true,
  ordem int not null default 0
);

create table unidades (
  id uuid primary key default gen_random_uuid(),
  nome text not null, endereco text, celular text, email text, cnpj text
);

create table salas (
  id uuid primary key default gen_random_uuid(),
  unidade_id uuid not null references unidades(id) on delete cascade,
  nome text not null
);

create table atividades (
  id uuid primary key default gen_random_uuid(),
  nome text not null, cor text,
  e_ciclismo boolean not null default false,
  imagem text, descricao text
);

create table servicos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  tem_instrutor boolean not null default true
);

create table instrutores (
  id uuid primary key default gen_random_uuid(),
  nome text not null, apelido text, foto text, cargo text,
  atividade_id uuid references atividades(id),
  exibir_na_equipe boolean not null default true,
  ordem int not null default 0
);

create table fotos_estrutura (
  id uuid primary key default gen_random_uuid(),
  imagem text not null, legenda text,
  ordem int not null default 0
);

create table agenda_configs (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  ativo boolean not null default true,
  ordem int not null default 0,
  agrupar_por text,
  mostrar_regulares boolean not null default true,
  mostrar_especiais boolean not null default true,
  dia_inicial_desktop int,
  campos_widget_desktop text[],
  campos_widget_mobile text[]
);

create table sessoes (
  id uuid primary key default gen_random_uuid(),
  token text unique not null,
  atividade_id uuid references atividades(id),
  instrutor_id uuid references instrutores(id),
  sala_id uuid references salas(id),
  servico_id uuid references servicos(id),
  nome text,
  tipo text not null default 'regular' check (tipo in ('regular','especial')),
  inicio timestamptz not null,
  fim timestamptz not null,
  duracao_min int,
  vagas_max int not null,
  vagas_bloqueadas int not null default 0,
  fechada_em timestamptz,
  lista_espera boolean not null default false,
  exibir_instrutor boolean not null default true,
  cor text,
  tags text[]
);
create index sessoes_inicio_idx on sessoes (inicio);

create table perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text, telefone text
);

create table reservas (
  id uuid primary key default gen_random_uuid(),
  sessao_id uuid not null references sessoes(id) on delete cascade,
  usuario_id uuid not null references perfis(id) on delete cascade,
  status text not null default 'confirmada' check (status in ('confirmada','espera','cancelada')),
  criada_em timestamptz not null default now(),
  unique (sessao_id, usuario_id)
);

create table produtos (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  nome text not null,
  slug text unique not null,
  categoria text,
  preco_base numeric(10,2) not null,
  preco_atual numeric(10,2) not null,
  creditos_qtd int,
  creditos_validade_dias int,
  creditos_tipo text,
  transferivel boolean not null default false,
  indisponivel boolean not null default false,
  promocional boolean not null default false,
  limites_periodo jsonb
);

create table pontos_venda (
  id uuid primary key default gen_random_uuid(),
  nome text not null, canal text,
  unidade_id uuid references unidades(id),
  chave_publica text
);

create table checkouts (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references perfis(id) on delete cascade,
  status text not null default 'aberto',
  total_base numeric(10,2) not null default 0,
  total_com_desconto numeric(10,2) not null default 0,
  parcelas jsonb,
  metodo_pagamento text,
  cupom text
);

create table checkout_itens (
  id uuid primary key default gen_random_uuid(),
  checkout_id uuid not null references checkouts(id) on delete cascade,
  produto_id uuid not null references produtos(id),
  quantidade int not null default 1,
  preco_unitario numeric(10,2) not null
);

create table candidaturas (
  id uuid primary key default gen_random_uuid(),
  nome text, email text, mensagem text,
  criada_em timestamptz not null default now()
);

-- RLS ligado em todas
alter table configuracoes enable row level security;
alter table empresa enable row level security;
alter table links_navegacao enable row level security;
alter table banners enable row level security;
alter table unidades enable row level security;
alter table salas enable row level security;
alter table atividades enable row level security;
alter table servicos enable row level security;
alter table instrutores enable row level security;
alter table fotos_estrutura enable row level security;
alter table agenda_configs enable row level security;
alter table sessoes enable row level security;
alter table perfis enable row level security;
alter table reservas enable row level security;
alter table produtos enable row level security;
alter table pontos_venda enable row level security;
alter table checkouts enable row level security;
alter table checkout_itens enable row level security;
alter table candidaturas enable row level security;

-- Políticas (comentadas: ativar após definir papéis)
-- Conteúdo público: leitura anônima; escrita só admin (claim app_metadata.role = 'admin').
-- create policy "leitura publica" on banners for select using (ativo);
-- create policy "leitura publica" on configuracoes for select using (true);
-- create policy "leitura publica" on empresa for select using (true);
-- create policy "leitura publica" on links_navegacao for select using (true);
-- create policy "leitura publica" on unidades for select using (true);
-- create policy "leitura publica" on salas for select using (true);
-- create policy "leitura publica" on atividades for select using (true);
-- create policy "leitura publica" on servicos for select using (true);
-- create policy "leitura publica" on instrutores for select using (true);
-- create policy "leitura publica" on fotos_estrutura for select using (true);
-- create policy "leitura publica" on agenda_configs for select using (ativo);
-- create policy "leitura publica" on sessoes for select using (true);
-- create policy "leitura publica" on produtos for select using (not indisponivel);
-- create policy "admin escreve" on banners for all
--   using ((auth.jwt()->'app_metadata'->>'role') = 'admin');
-- (repetir "admin escreve" nas demais tabelas de conteúdo)
--
-- pontos_venda: sem leitura anônima (chave_publica só via backend).
--
-- Dados do usuário:
-- create policy "perfil proprio" on perfis for all
--   using (id = auth.uid()) with check (id = auth.uid());
-- create policy "reservas proprias" on reservas for all
--   using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
-- create policy "checkout proprio" on checkouts for all
--   using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
-- create policy "itens do proprio checkout" on checkout_itens for all
--   using (exists (select 1 from checkouts c where c.id = checkout_id and c.usuario_id = auth.uid()));
--
-- candidaturas: só inserção anônima, leitura por admin.
-- create policy "enviar candidatura" on candidaturas for insert with check (true);
-- create policy "admin le candidaturas" on candidaturas for select
--   using ((auth.jwt()->'app_metadata'->>'role') = 'admin');
