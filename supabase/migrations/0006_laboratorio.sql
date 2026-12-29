-- Laboratório de IA com o agente de verdade: uma linha por rodada pedida à função ai-score (ação "laboratorio").
-- Serve para o limite contra abuso (por hora e por dia) e para acompanhar o custo. Não guarda o que a pessoa
-- escreveu, nem o que o agente respondeu, nem quem pediu: só o processo, o tamanho do fluxo e o consumo.

create table public.laboratorio_usos (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  cenario text not null check (cenario in ('atendimento', 'relatorio', 'documentos', 'contatos')),
  passos smallint not null check (passos between 1 and 16),
  -- 'pedido' enquanto a função espera o modelo.
  situacao text not null default 'pedido' check (situacao in ('pedido', 'ok', 'falhou')),
  tokens_entrada integer check (tokens_entrada is null or tokens_entrada >= 0),
  tokens_saida integer check (tokens_saida is null or tokens_saida >= 0)
);
create index laboratorio_usos_criado_em_idx on public.laboratorio_usos (criado_em);

-- Só a função (chave de serviço) escreve. O admin lê, para ver uso e custo; o anônimo não enxerga nada.
revoke all on public.laboratorio_usos from anon, authenticated;
grant select on public.laboratorio_usos to authenticated;
alter table public.laboratorio_usos enable row level security;
create policy "admin le usos do laboratorio" on public.laboratorio_usos for select to authenticated
  using ((select public.eh_admin()));
