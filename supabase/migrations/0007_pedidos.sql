-- Pedidos do site (29/12/2026): quem pede vaga em turma, entra na lista de espera ou pede proposta para a empresa
-- pelo formulário de /contato/. Fica no mesmo banco dos contatos do RESET AI Score, em tabela própria, porque um
-- lead do AI Score exige uma avaliação e este pedido não tem.
-- O número 0006 é da contagem de uso do Laboratório de IA, que está em outro branch.
--
-- Mesmo desenho dos leads: o anônimo só insere; data e ambiente de servidor; só admin lê.

create table public.site_pedidos (
  id uuid primary key,
  criado_em timestamptz not null default now(),
  tipo text not null check (tipo in ('vaga', 'lista', 'empresa')),
  nome text not null check (length(nome) between 2 and 120),
  email text not null check (length(email) <= 200 and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'),
  whatsapp text check (whatsapp ~ '^55[0-9]{10,11}$'),
  empresa text not null check (length(empresa) between 1 and 160),
  cargo text not null check (length(cargo) between 1 and 120),
  cidade text not null check (length(cidade) between 1 and 120),
  -- Slug da formação escolhida, ou "nao-sei".
  interesse text not null check (interesse ~ '^[a-z0-9-]{1,80}$'),
  formato text check (formato ~ '^[a-z-]{1,40}$'),
  -- De onde a pessoa veio: UTM, página de entrada e o botão clicado.
  origem jsonb not null default '{}'::jsonb check (pg_column_size(origem) <= 2048),
  ambiente text not null default 'producao' check (ambiente in ('producao', 'staging', 'dev'))
);

create index site_pedidos_criado_em on public.site_pedidos (criado_em desc);

-- A data é sempre a do servidor: o anônimo não escolhe criado_em.
create function public.site_pedido_ao_inserir() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.criado_em := now();
  return new;
end $$;

create trigger pedidos_ao_inserir before insert on public.site_pedidos
  for each row execute function public.site_pedido_ao_inserir();

revoke all on public.site_pedidos from anon, authenticated;
grant insert on public.site_pedidos to anon;
grant select on public.site_pedidos to authenticated;
revoke execute on function public.site_pedido_ao_inserir() from public, anon, authenticated;

alter table public.site_pedidos enable row level security;

create policy "anon insere pedido" on public.site_pedidos for insert to anon with check (ambiente is not null);
create policy "admin le pedidos" on public.site_pedidos for select to authenticated using ((select public.site_eh_admin()));
