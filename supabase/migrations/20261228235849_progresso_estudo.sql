create table public.progresso_estudo (
  user_id uuid primary key references auth.users (id) on delete cascade,
  dados jsonb not null,
  atualizado_em timestamptz not null default now(),
  constraint progresso_estudo_dados_objeto check (jsonb_typeof(dados) = 'object'),
  constraint progresso_estudo_dados_tamanho check (pg_column_size(dados) <= 1000000)
);

grant select, insert, update, delete on public.progresso_estudo to authenticated;
revoke all on public.progresso_estudo from anon;

alter table public.progresso_estudo enable row level security;

create policy progresso_estudo_select
  on public.progresso_estudo
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy progresso_estudo_insert
  on public.progresso_estudo
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy progresso_estudo_update
  on public.progresso_estudo
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy progresso_estudo_delete
  on public.progresso_estudo
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
