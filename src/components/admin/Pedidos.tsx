"use client";

import { useEffect, useState } from "react";
import { BotaoAcao } from "@/components/ui/botao";
import { admin } from "@/content/admin";
import { formacaoPorSlug, formatos } from "@/content/formacoes";
import { eAdmin, lerSessao, listarPedidos, sessao, type PedidoLinha } from "@/lib/supabase-admin";

const t = admin.pedidos;

const quando = (iso: string) =>
  new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
const formacao = (slug: string) => formacaoPorSlug(slug)?.nome ?? t.naoSei;
const formato = (id: string | null) => (id && id in formatos ? formatos[id as keyof typeof formatos].nome : null);

/**
 * Lista simples dos pedidos do formulário de /contato/ (vaga, lista de espera e proposta), dos mais recentes para
 * os mais antigos. Só leitura: o atendimento segue pelo e-mail ou pelo WhatsApp de cada linha.
 */
export function Pedidos({ email }: { email: string }) {
  const [dados, setDados] = useState<PedidoLinha[] | null>(null);
  const [falha, setFalha] = useState<string | null>(null);
  const [versao, setVersao] = useState(0);

  // Carrega a cada login e a cada "Atualizar". A sessão é lida na hora (o token pode ter sido renovado).
  useEffect(() => {
    let vivo = true;
    const s = lerSessao(sessao.ler());
    if (!s) return;
    Promise.all([eAdmin(s), listarPedidos(s)]).then(([ok, r]) => {
      if (!vivo || r === "sessao") return;
      if (ok === false) return setFalha(admin.semPermissao);
      if (r === "erro") return setFalha(t.erroCarga);
      setFalha(null);
      setDados(r);
    });
    return () => {
      vivo = false;
    };
  }, [email, versao]);

  return (
    <section className="gutter text-fg pt-[40px] pb-[90px] md:pt-[60px]">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-verde mb-3">{t.kicker}</p>
            <h1 className="text-[40px] leading-none font-bold tracking-[-0.03em]">{t.titulo}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-fg-2 text-[13px]">{email}</span>
            <BotaoAcao type="button" variante="secundario" tamanho="sm" onClick={() => setVersao((n) => n + 1)}>
              {admin.atualizar}
            </BotaoAcao>
            <BotaoAcao type="button" tamanho="sm" onClick={() => sessao.gravar(null)}>
              {admin.sair}
            </BotaoAcao>
          </div>
        </div>

        {falha ? (
          <p role="alert" className="border-fg mb-6 border-l-2 pl-3 font-semibold">
            {falha}
          </p>
        ) : null}

        {!dados && !falha ? (
          <p className="border-line border p-6 text-[14px]" aria-live="polite">
            {admin.carregando}
          </p>
        ) : !dados?.length ? (
          <p className="border-line border p-6 text-[14px]">{t.vazio}</p>
        ) : (
          <div className="border-line overflow-x-auto border">
            <table className="w-full min-w-[860px] border-collapse text-left text-[14px]">
              <thead className="text-fg-2 text-[12px]">
                <tr className="border-line border-b">
                  {Object.values(t.colunas).map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dados.map((p) => (
                  <tr key={p.id} data-pedido={p.tipo} className="border-line border-b align-top">
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      {quando(p.criado_em)}
                      {p.ambiente === "producao" ? null : (
                        <span className="text-fg-2 block text-[12px]">
                          {t.teste} · {p.ambiente}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{t.tipos[p.tipo]}</span>
                      <span className="text-fg-2 block text-[12px]">
                        {[formacao(p.interesse), formato(p.formato)].filter(Boolean).join(" · ")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{p.nome}</span>
                      <span className="text-fg-2 block text-[12px]">{p.cargo}</span>
                    </td>
                    <td className="px-4 py-3">
                      {p.empresa}
                      <span className="text-fg-2 block text-[12px]">{p.cidade}</span>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`mailto:${p.email}`}
                        className="hover:text-verde block break-all underline-offset-4 hover:underline"
                      >
                        {p.email}
                      </a>
                      {p.whatsapp ? (
                        <a
                          href={`https://wa.me/${p.whatsapp}`}
                          target="_blank"
                          rel="noopener"
                          aria-label={t.whatsapp(p.nome)}
                          className="hover:text-verde mt-1 block text-[13px] tabular-nums underline-offset-4 hover:underline"
                        >
                          {p.whatsapp} <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
