-- Mini CRM, e-mails e dicas por IA do RESET AI Score (28/10).
--   leads: responsável, próximo contato e quando o relatório foi enviado por e-mail.
--   atividades: linha do tempo do lead (notas, ligações, WhatsApp, e-mails, mudanças de status), só para admins.
--   emails: registro de cada e-mail enviado pela função ai-score (relatório ao lead, e-mail da Reset pelo admin).
--   dicas: dicas de evolução geradas por IA por avaliação (cache), lidas e escritas só pela função (service role)
--          e lidas por admins.
--   lead_liberado(): o link do e-mail do relatório abre o relatório completo em outro aparelho, só com o par
--          (lead, avaliação) certo, que só existe no e-mail.

alter table public.site_leads
  add column responsavel text check (length(responsavel) <= 200),
  add column proximo_contato date,
  add column relatorio_enviado_em timestamptz;

grant update (responsavel, proximo_contato) on public.site_leads to authenticated;

-- Atividades ---------------------------------------------------------------------------------------------------

create table public.site_atividades (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.site_leads (id) on delete cascade,
  criado_em timestamptz not null default now(),
  autor text not null default 'sistema' check (length(autor) <= 200),
  tipo text not null check (tipo in ('nota', 'ligacao', 'whatsapp', 'email', 'reuniao', 'status', 'sistema')),
  texto text not null check (length(texto) between 1 and 4000)
);

create index site_atividades_lead on public.site_atividades (lead_id, criado_em desc);

-- Autor e data do servidor: o e-mail de quem está logado; a função (service role, sem usuário) informa o autor.
create function public.site_atividade_ao_inserir() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.criado_em := now();
  new.autor := coalesce((select email from auth.users where id = (select auth.uid())), nullif(new.autor, ''), 'sistema');
  return new;
end $$;

create trigger atividades_ao_inserir before insert on public.site_atividades
  for each row execute function public.site_atividade_ao_inserir();

-- E-mails enviados -----------------------------------------------------------------------------------------------

create table public.site_emails (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.site_leads (id) on delete cascade,
  criado_em timestamptz not null default now(),
  tipo text not null check (tipo in ('relatorio', 'reset')),
  assunto text not null check (length(assunto) <= 300),
  status text not null check (status in ('enviado', 'falhou', 'nao-configurado')),
  erro text check (length(erro) <= 1000),
  autor text not null default 'sistema' check (length(autor) <= 200)
);

create index site_emails_lead on public.site_emails (lead_id, criado_em desc);

-- Dicas por IA (cache por avaliação) ----------------------------------------------------------------------------

create table public.site_dicas (
  avaliacao_id uuid primary key references public.site_avaliacoes (id) on delete cascade,
  criado_em timestamptz not null default now(),
  -- 'gerando' é a trava enquanto a função escreve (evita gerar duas vezes a mesma avaliação).
  fonte text not null check (fonte in ('gerando', 'ia', 'biblioteca')),
  modelo text check (length(modelo) <= 100),
  conteudo jsonb check (conteudo is null or (jsonb_typeof(conteudo) = 'object' and length(conteudo::text) <= 20000))
);

-- Permissões ---------------------------------------------------------------------------------------------------

revoke all on public.site_atividades, public.site_emails, public.site_dicas from anon, authenticated;
grant select, insert on public.site_atividades to authenticated;
grant select on public.site_emails, public.site_dicas to authenticated;
revoke execute on function public.site_atividade_ao_inserir() from public, anon, authenticated;

alter table public.site_atividades enable row level security;
alter table public.site_emails enable row level security;
alter table public.site_dicas enable row level security;

create policy "admin le atividades" on public.site_atividades for select to authenticated using ((select public.site_eh_admin()));
create policy "admin registra atividade" on public.site_atividades for insert to authenticated
  with check ((select public.site_eh_admin()));
create policy "admin le emails" on public.site_emails for select to authenticated using ((select public.site_eh_admin()));
create policy "admin le dicas" on public.site_dicas for select to authenticated using ((select public.site_eh_admin()));

-- Link do e-mail do relatório ---------------------------------------------------------------------------------

create function public.site_lead_liberado(p_lead uuid, p_avaliacao uuid) returns json
language sql stable security definer set search_path = '' as $$
  select json_build_object('nome', nome, 'empresa', empresa)
  from public.site_leads
  where id = p_lead and avaliacao_id = p_avaliacao and empresa is not null;
$$;

revoke execute on function public.site_lead_liberado(uuid, uuid) from public;
grant execute on function public.site_lead_liberado(uuid, uuid) to anon, authenticated;
