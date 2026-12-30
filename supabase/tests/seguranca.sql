-- Teste de segurança da migração do RESET AI Score num Postgres local (sem Supabase).
-- Rodar com: npm run test:banco (sobe um cluster temporário; precisa de initdb/pg_ctl/psql no PATH).
-- Simula o que o Supabase já traz: os papéis da API (anon, authenticated) com tudo concedido por padrão
-- nas tabelas novas, auth.users e auth.uid() lendo o sub do JWT. Saída esperada nos comentários "esperado".
\set ON_ERROR_STOP 1
\set VERBOSITY terse
create role anon nologin;
create role authenticated nologin;
grant usage on schema public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on functions to anon, authenticated;
create schema auth;
grant usage on schema auth to anon, authenticated;
create table auth.users (id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant execute on function auth.uid() to anon, authenticated;
-- Storage do Supabase, só o que a migração de materiais usa: buckets e objects (com RLS, como no Supabase).
create schema storage;
grant usage on schema storage to anon, authenticated;
create table storage.buckets (id text primary key, name text not null, public boolean default false, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text references storage.buckets (id), name text);
alter table storage.objects enable row level security;
grant all on storage.objects to anon, authenticated;

\i supabase/migrations/0001_ai_score.sql
\i supabase/migrations/0003_captura_em_duas_etapas.sql
\i supabase/migrations/0004_crm_email_dicas.sql
\i supabase/migrations/0005_materiais.sql
\i supabase/migrations/0007_pedidos.sql

\set ON_ERROR_STOP 0
\set VERBOSITY terse
\echo '--- usuarios do projeto: um admin do site e uma conta qualquer (o projeto e dividido com outro sistema)'
begin;
insert into auth.users values ('11111111-1111-4111-8111-111111111111', 'admin@resetia.com.br'), ('22222222-2222-4222-8222-222222222222', 'outro@x.com');
insert into public.site_admins (user_id) select id from auth.users where email = 'admin@resetia.com.br';
commit;
select count(*) as usuarios from auth.users;

\echo '--- anon: insere avaliacao (com criada_em forjado) e lead (com status forjado)'
set role anon;
insert into public.site_avaliacoes (id, criada_em, escopo, papel, porte, segmento, respostas, desafios, horizonte, indice, nivel, parcial, dimensoes, areas, codigo, versao, origem, ambiente)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', '2000-01-01', 'empresa', 'ceo', '50-199', 'tecnologia', '{"centrais":[3,3,2,2,2,1,2,2,1,1,2,1],"areas":{}}', array['comecar'], '3-meses', 46, 'desenvolvimento', false, '{"estrategia":75}', '{}', 'v=1&e=empresa', '1', '{"utm_source":"linkedin"}', 'producao');
insert into public.site_leads (id, avaliacao_id, nome, email, email_pessoal, empresa, whatsapp, pediu_contato, consentimento_marketing, status, notas, ambiente)
values ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Maria Teste', 'maria@empresa.com.br', false, 'Empresa', '5585999990000', true, false, 'cliente', 'hack', 'producao');
\echo '--- anon: etapa 1 (lead sem empresa) e etapa 2 pela funcao completar_lead'
insert into public.site_leads (id, avaliacao_id, nome, email) values ('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Etapa Um', 'etapa@empresa.com.br');
select public.site_completar_lead('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'Empresa Etapa', '5511999990000', true, false) as completou;
select public.site_completar_lead(gen_random_uuid(), 'Ninguem') as id_inexistente;
\echo '--- anon: completar_lead nao muda nome nem status e nao apaga (esperado: whatsapp mantido)'
select public.site_completar_lead('cccccccc-cccc-4ccc-8ccc-cccccccccccc', '', '', false, false) as segunda_vez;
\echo '--- anon: reenviar a mesma avaliacao (esperado: 23505 duplicate key)'
insert into public.site_avaliacoes (id, escopo, papel, porte, segmento, respostas, desafios, horizonte, indice, nivel, parcial, dimensoes, codigo, versao)
values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'empresa', 'ceo', '50-199', 'tecnologia', '{}', array['comecar'], '3-meses', 46, 'desenvolvimento', false, '{}', 'x', '1');
\echo '--- anon: lead de avaliacao inexistente (esperado: 23503 FK)'
insert into public.site_leads (id, avaliacao_id, nome, email, empresa) values (gen_random_uuid(), gen_random_uuid(), 'Fulano', 'f@x.com', 'X');
\echo '--- anon: dados invalidos (esperado: check violation x4)'
insert into public.site_leads (id, avaliacao_id, nome, email, empresa) values (gen_random_uuid(), 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Fulano', 'sem-arroba', 'X');
insert into public.site_leads (id, avaliacao_id, nome, email, empresa, whatsapp) values (gen_random_uuid(), 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Fulano', 'f@x.com', 'X', '123');
insert into public.site_avaliacoes (id, escopo, papel, porte, segmento, respostas, desafios, horizonte, indice, nivel, parcial, dimensoes, codigo, versao)
values (gen_random_uuid(), 'empresa', 'ceo', '50-199', 'tecnologia', '{}', array['comecar','medir','agentes'], '3-meses', 46, 'desenvolvimento', false, '{}', 'x', '1');
insert into public.site_avaliacoes (id, escopo, papel, porte, segmento, respostas, desafios, horizonte, indice, nivel, parcial, dimensoes, codigo, versao)
values (gen_random_uuid(), 'empresa', 'ceo', '50-199', 'tecnologia', '{}', array['comecar'], '3-meses', 46, null, false, '{}', 'x', '1');
\echo '--- anon: ler, alterar, apagar (esperado: permission denied x4)'
select count(*) from public.site_avaliacoes;
select count(*) from public.site_leads;
update public.site_leads set status = 'cliente';
delete from public.site_avaliacoes;
\echo '--- anon: ping (esperado: t)'
select public.site_ping();
\echo '--- anon: eh_admin (esperado: permission denied)'
select public.site_eh_admin();
reset role;

\echo '--- trigger: datas e status do servidor (esperado: criada_em hoje, status novo, notas vazio)'
select criada_em::date = current_date as criada_hoje from public.site_avaliacoes;
select status, notas is null as sem_notas from public.site_leads where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
select nome, empresa, whatsapp, pediu_contato, status from public.site_leads where id = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';

\echo '--- authenticated sem ser admin: nada visivel, update sem efeito'
set role authenticated;
set request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
select count(*) as avaliacoes_visiveis from public.site_avaliacoes;
select count(*) as leads_visiveis from public.site_leads;
update public.site_leads set status = 'cliente';
select count(*) as admins_visiveis from public.site_admins;

\echo '--- admin: le tudo, atualiza status/notas, nao altera nome'
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
select count(*) as avaliacoes_visiveis from public.site_avaliacoes;
select l.nome, a.indice from public.site_leads l join public.site_avaliacoes a on a.id = l.avaliacao_id order by l.nome;
update public.site_leads set status = 'contatado', notas = 'Ligar quinta' where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
update public.site_leads set nome = 'Outro';
update public.site_leads set status = 'inventado';
select status, notas, atualizado_em > criado_em as atualizado from public.site_leads where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
\echo '--- admin: insert pela API (esperado: permission denied)'
insert into public.site_leads (id, avaliacao_id, nome, email, empresa) values (gen_random_uuid(), 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'Fulano', 'f@x.com', 'X');
reset role;

\echo '--- crm: anon nao le nem escreve atividades, emails e dicas (esperado: permission denied x4)'
set role anon;
select count(*) from public.site_atividades;
insert into public.site_atividades (lead_id, tipo, texto) values ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'nota', 'x');
select count(*) from public.site_dicas;
select count(*) from public.site_emails;
\echo '--- crm: link do e-mail so com o par certo e relatorio completo (esperado: json, nulo, nulo)'
select public.site_lead_liberado('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa') as liberado;
select public.site_lead_liberado('cccccccc-cccc-4ccc-8ccc-cccccccccccc', gen_random_uuid()) is null as par_errado;
reset role;
\echo '--- crm: admin registra atividade com autor do servidor e atualiza responsavel e proximo contato'
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
insert into public.site_atividades (lead_id, tipo, texto, autor) values ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'ligacao', 'Ligou e pediu proposta', 'forjado@x.com');
select autor, tipo from public.site_atividades;
update public.site_leads set responsavel = 'admin@resetia.com.br', proximo_contato = date '2026-11-05' where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
select responsavel, proximo_contato from public.site_leads where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
\echo '--- crm: logado sem ser admin nao registra atividade (esperado: violates row-level security)'
set request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
insert into public.site_atividades (lead_id, tipo, texto) values ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'nota', 'x');
reset role;

\echo '--- materiais: admin cria um publicado e um rascunho'
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
insert into public.site_materiais (palavra, titulo, descricao, arquivo, tamanho, publicado) values
  ('brabo', 'Guia Brabo', 'Descricao', 'dddddddd-dddd-4ddd-8ddd-dddddddddddd/brabo.pdf', 1234, true),
  ('rascunho', 'Ainda nao', null, 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee/rascunho.pdf', 10, false);
select 'admin ve' as quem, count(*)::text as n from public.site_materiais;
\echo '--- materiais: palavra repetida, palavra invalida e arquivo que nao e PDF (esperado: unique, check x2)'
insert into public.site_materiais (palavra, titulo, arquivo) values ('brabo', 'Outro', 'x/brabo.pdf');
insert into public.site_materiais (palavra, titulo, arquivo) values ('Com Espaco', 'Outro', 'x/y.pdf');
insert into public.site_materiais (palavra, titulo, arquivo) values ('planilha', 'Outro', 'x/planilha.xlsx');
\echo '--- materiais: admin nao forja contador (esperado: permission denied)'
update public.site_materiais set acessos = 999;
\echo '--- materiais: logado sem ser admin nao cria nem le (esperado: violates row-level security, 0)'
set request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
insert into public.site_materiais (palavra, titulo, arquivo) values ('intruso', 'Intruso', 'x/intruso.pdf');
select 'sem admin ve' as quem, count(*)::text as n from public.site_materiais;
reset role;
\echo '--- materiais: anon le so o publicado, sem contadores, e nao escreve (esperado: 1, permission denied x4)'
set role anon;
select 'anon ve' as quem, count(*)::text as n from public.site_materiais;
select format('%s|%s|%s', palavra, titulo, arquivo) as publicado_para_anon from public.site_materiais;
select acessos from public.site_materiais;
insert into public.site_materiais (palavra, titulo, arquivo) values ('anonimo', 'Anonimo', 'x/anonimo.pdf');
update public.site_materiais set titulo = 'x';
delete from public.site_materiais;
\echo '--- materiais: contadores so pela funcao e so nos publicados'
select format('acesso=%s', public.site_registrar_material('brabo', 'acesso')) as contou;
select format('acesso=%s', public.site_registrar_material('brabo', 'acesso')) as contou;
select format('download=%s', public.site_registrar_material('brabo', 'download')) as contou;
select format('rascunho=%s', public.site_registrar_material('rascunho', 'acesso')) as contou;
select format('invalido=%s', public.site_registrar_material('brabo', 'outro')) as contou;
reset role;
select format('%s acessos=%s downloads=%s editado=%s', palavra, acessos, downloads, atualizado_em > criado_em) as contadores
from public.site_materiais order by palavra;
\echo '--- materiais: admin edita (a data de alteracao anda) e despublica'
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
update public.site_materiais set titulo = 'Guia Brabo 2', publicado = false where palavra = 'brabo';
select format('%s titulo=%s editado=%s', palavra, titulo, atualizado_em > criado_em) as depois_de_editar
from public.site_materiais where palavra = 'brabo';
reset role;
set role anon;
select 'anon ve despublicado' as quem, count(*)::text as n from public.site_materiais;
reset role;
\echo '--- materiais: arquivos, so admin envia e apaga (esperado: violates row-level security em objects)'
select format('bucket=%s publico=%s limite=%s tipos=%s', id, public, file_size_limit, allowed_mime_types) as bucket from storage.buckets;
set role authenticated;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
insert into storage.objects (bucket_id, name) values ('site-materiais', 'dddddddd-dddd-4ddd-8ddd-dddddddddddd/brabo.pdf');
set request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
insert into storage.objects (bucket_id, name) values ('site-materiais', 'x/intruso.pdf');
delete from storage.objects;
select 'sem admin ve arquivos' as quem, count(*)::text as n from storage.objects;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
select 'admin ve arquivos' as quem, count(*)::text as n from storage.objects;
delete from storage.objects;
select 'admin apagou, restam' as quem, count(*)::text as n from storage.objects;
reset role;
\echo '--- materiais: admin exclui'
set role authenticated;
delete from public.site_materiais where palavra = 'rascunho';
select 'admin ve depois de excluir' as quem, count(*)::text as n from public.site_materiais;
reset role;

-- Pedidos do site (0007): o anônimo só insere, a data é do servidor e só admin lê.
\echo '--- pedidos: anon insere, com a data do servidor'
set role anon;
insert into public.site_pedidos (id, criado_em, tipo, nome, email, whatsapp, empresa, cargo, cidade, interesse, formato, origem, ambiente)
  values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', '2020-01-01', 'vaga', 'Pessoa Teste', 'pessoa@empresa.com.br',
          '5511999990000', 'Empresa Teste', 'Gerente', 'Campinas', 'ia-para-lideres', 'turma-aberta',
          '{"botao": "lista-ia-para-lideres-turma-aberta"}', 'dev');
\echo '--- pedidos: anon nao le, nao altera, nao apaga (esperado: permission denied x3)'
select count(*) from public.site_pedidos;
update public.site_pedidos set nome = 'Outro';
delete from public.site_pedidos;
\echo '--- pedidos: tipo, e-mail, WhatsApp e interesse invalidos (esperado: check x4)'
insert into public.site_pedidos (id, tipo, nome, email, empresa, cargo, cidade, interesse)
  values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeee01', 'outro', 'Pessoa Teste', 'pessoa@empresa.com.br', 'E', 'C', 'Cidade', 'nao-sei');
insert into public.site_pedidos (id, tipo, nome, email, empresa, cargo, cidade, interesse)
  values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeee02', 'lista', 'Pessoa Teste', 'sem-arroba', 'E', 'C', 'Cidade', 'nao-sei');
insert into public.site_pedidos (id, tipo, nome, email, whatsapp, empresa, cargo, cidade, interesse)
  values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeee03', 'lista', 'Pessoa Teste', 'pessoa@empresa.com.br', '123', 'E', 'C', 'Cidade', 'nao-sei');
insert into public.site_pedidos (id, tipo, nome, email, empresa, cargo, cidade, interesse)
  values ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeee04', 'lista', 'Pessoa Teste', 'pessoa@empresa.com.br', 'E', 'C', 'Cidade', 'Texto livre <b>');
reset role;
set role authenticated;
set request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
select 'sem admin ve pedidos' as quem, count(*)::text as n from public.site_pedidos;
set request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
select 'admin ve pedidos' as quem, count(*)::text as n, bool_and(criado_em > now() - interval '1 minute') as data_do_servidor
  from public.site_pedidos;
\echo '--- pedidos: admin nao altera (esperado: permission denied)'
update public.site_pedidos set nome = 'Outro';
reset role;

