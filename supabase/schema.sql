-- =========================================================================
-- TOMA — Schema inicial
-- Como rodar:
--   1. Abra o painel do seu projeto no Supabase
--   2. Vá em "SQL Editor" no menu lateral
--   3. Cole TODO este arquivo e clique em "Run"
-- =========================================================================

-- 1) Tabela de transações
create table if not exists public.transacoes (
  id          uuid          primary key default gen_random_uuid(),
  user_id     uuid          not null references auth.users(id) on delete cascade,
  descricao   text          not null check (char_length(descricao) between 1 and 200),
  valor       numeric(14,2) not null check (valor > 0),
  data        date          not null,
  tipo        text          not null check (tipo in ('receita', 'despesa')),
  categoria   text          not null,
  created_at  timestamptz   not null default now()
);

create index if not exists transacoes_user_data_idx
  on public.transacoes (user_id, data desc);

create index if not exists transacoes_user_categoria_idx
  on public.transacoes (user_id, categoria);

-- 2) Row Level Security: cada usuário só enxerga as próprias linhas
alter table public.transacoes enable row level security;

-- Limpar policies anteriores (idempotente)
drop policy if exists "transacoes_select_proprias" on public.transacoes;
drop policy if exists "transacoes_insert_proprias" on public.transacoes;
drop policy if exists "transacoes_update_proprias" on public.transacoes;
drop policy if exists "transacoes_delete_proprias" on public.transacoes;

create policy "transacoes_select_proprias"
  on public.transacoes for select
  to authenticated
  using (auth.uid() = user_id);

create policy "transacoes_insert_proprias"
  on public.transacoes for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "transacoes_update_proprias"
  on public.transacoes for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "transacoes_delete_proprias"
  on public.transacoes for delete
  to authenticated
  using (auth.uid() = user_id);
