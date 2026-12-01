#!/usr/bin/env bash
# Aplica supabase/migrations num Postgres temporário e roda supabase/tests/seguranca.sql (0001 a 0004, o comportamento
# original), captura.sql (a cadeia completa, na ordem de produção) e materiais.sql (papéis anon, authenticated e admin). Precisa de initdb, pg_ctl e psql (ex.: brew install postgresql@17). Não toca no Supabase.
set -euo pipefail
cd "$(dirname "$0")/.."
DIR=$(mktemp -d /tmp/resetia-pg.XXXX)
PORTA=${PORTA:-54329}
trap 'pg_ctl -D "$DIR/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$DIR"' EXIT
initdb -D "$DIR/data" -U postgres -A trust >/dev/null
pg_ctl -D "$DIR/data" -o "-p $PORTA -k $DIR -c listen_addresses=''" -l "$DIR/log" -w start >/dev/null
SAIDA=$(psql -h "$DIR" -p "$PORTA" -U postgres -X -f supabase/tests/seguranca.sql 2>&1)
echo "$SAIDA"
# Cada cenário negativo precisa ter falhado do jeito certo, e nenhum positivo pode ter falhado.
esperar() { grep -q -- "$1" <<<"$SAIDA" || { echo "FALHOU: esperado '$1'"; exit 1; }; }
esperar "Cadastro fechado"
esperar "duplicate key value violates unique constraint \"avaliacoes_pkey\""
esperar "violates foreign key constraint \"leads_avaliacao_id_fkey\""
esperar "violates check constraint \"leads_email_check\""
esperar "violates check constraint \"leads_whatsapp_check\""
esperar "violates check constraint \"avaliacoes_desafios_check\""
esperar "violates check constraint \"leads_status_check\""
[ "$(grep -c 'permission denied for table' <<<"$SAIDA")" -eq 11 ] || { echo "FALHOU: esperadas 11 permissões negadas"; exit 1; }
esperar "permission denied for function eh_admin"
esperar " contatado | Ligar quinta | t"
esperar " Etapa Um | Empresa Etapa | 5511999990000 | t             | novo"
[ "$(grep -c '^ t$' <<<"$SAIDA")" -ge 3 ] || { echo "FALHOU: completar_lead não devolveu true"; exit 1; }
[ "$(grep -c '^ f$' <<<"$SAIDA")" -ge 1 ] || { echo "FALHOU: completar_lead aceitou id inexistente"; exit 1; }
[ "$(grep -c '^ novo   | t' <<<"$SAIDA")" -eq 1 ] || { echo "FALHOU: status/notas forjados pelo anônimo"; exit 1; }
esperar ' {"nome" : "Etapa Um", "empresa" : "Empresa Etapa"}'
esperar " admin@resetia.com.br | ligacao"
esperar " admin@resetia.com.br | 2026-11-05"
esperar "new row violates row-level security policy for table \"atividades\""
echo "Migrações 0001 a 0004: RLS, permissões, CHECKs e gatilhos como esperado."

# A cadeia completa na ordem de produção (0001 a 0010, materiais e, no fim, as pendentes), com asserções que falham
# com exceção, num banco novo do mesmo cluster.
psql -h "$DIR" -p "$PORTA" -U postgres -X -q -d postgres -c "create database atual" >/dev/null
if ! SAIDA2=$(psql -h "$DIR" -p "$PORTA" -U postgres -X -q -d atual -v ON_ERROR_STOP=1 -f supabase/tests/captura.sql 2>&1); then
  echo "$SAIDA2" | tail -25
  echo "FALHOU: supabase/tests/captura.sql"
  exit 1
fi
grep -q "CAPTURA_OK" <<<"$SAIDA2" || { echo "FALHOU: captura.sql não chegou ao fim"; exit 1; }
echo "Asserções da cadeia completa que passaram: $(grep -c 'NOTICE:  ok' <<<"$SAIDA2" || true)"

# Materiais para baixar no estado de produção de hoje (0001 a 0010 e a de materiais, nessa ordem), em outro banco:
# leitura pública só do publicado, escrita só de admin, contadores só pela função, arquivos só de admin.
psql -h "$DIR" -p "$PORTA" -U postgres -X -q -d postgres -c "create database materiais" >/dev/null
SAIDA3=$(psql -h "$DIR" -p "$PORTA" -U postgres -X -d materiais -f supabase/tests/materiais.sql 2>&1) || {
  echo "$SAIDA3" | tail -25
  echo "FALHOU: supabase/tests/materiais.sql parou no preparo"
  exit 1
}
echo "$SAIDA3" | sed -n '/MATERIAIS_PREPARO_OK/,$p'
esperar3() { grep -q -- "$1" <<<"$SAIDA3" || { echo "FALHOU (materiais): esperado '$1'"; exit 1; }; }
esperar3 "MATERIAIS_PREPARO_OK"
esperar3 "MATERIAIS_FIM"
esperar3 " admin ve | 2"
esperar3 "duplicate key value violates unique constraint \"materiais_palavra_key\""
esperar3 "violates check constraint \"materiais_palavra_check\""
esperar3 "violates check constraint \"materiais_arquivo_check\""
esperar3 "new row violates row-level security policy for table \"materiais\""
esperar3 " sem admin ve | 0"
esperar3 " anon ve | 1"
esperar3 " brabo|Guia Brabo|dddddddd-dddd-4ddd-8ddd-dddddddddddd/brabo.pdf"
[ "$(grep -c 'permission denied for table materiais' <<<"$SAIDA3")" -eq 5 ] || { echo "FALHOU: esperadas 5 permissões negadas em materiais"; exit 1; }
[ "$(grep -c '^ acesso=t$' <<<"$SAIDA3")" -eq 2 ] || { echo "FALHOU: registrar_material não contou os dois acessos"; exit 1; }
esperar3 " download=t"
esperar3 " rascunho=f"
esperar3 " invalido=f"
esperar3 " brabo acessos=2 downloads=1 editado=f"
esperar3 " rascunho acessos=0 downloads=0 editado=f"
esperar3 " brabo titulo=Guia Brabo 2 editado=t"
esperar3 " anon ve despublicado | 0"
esperar3 " bucket=materiais publico=t limite=20971520 tipos={application/pdf}"
esperar3 "new row violates row-level security policy for table \"objects\""
esperar3 " sem admin ve arquivos | 0"
esperar3 " admin ve arquivos | 1"
esperar3 " admin apagou, restam | 0"
esperar3 " admin ve depois de excluir | 1"
echo "Banco OK: RLS, permissões, CHECKs, gatilhos, as funções de captura e os materiais como esperado."
