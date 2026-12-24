import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgendaLista } from "@/components/sections/shared/AgendaLista";
import { CardFormacao } from "@/components/sections/shared/CardFormacao";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LinkSeta } from "@/components/ui/link-seta";
import { Peca } from "@/components/ui/peca";
import { Section } from "@/components/ui/section";
import { agenda } from "@/content/agenda";
import {
  formacaoPorSlug,
  formacoes,
  formacoesComPagina,
  formatos,
  mensagemFormacao,
  prateleiras,
} from "@/content/formacoes";
import { waEmpresa, waListaEspera } from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

// Export estático: só as formações com página própria existem; qualquer outro slug é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return formacoesComPagina.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/formacoes/[slug]">): Promise<Metadata> {
  const f = formacaoPorSlug((await params).slug);
  if (!f?.seo) return {};
  return { title: f.seo.title, description: f.seo.description, alternates: { canonical: `/formacoes/${f.slug}/` } };
}

/**
 * Página de uma formação: o ponto de partida (a dor), para quem é, o que se trabalha, o que se leva, os formatos
 * com o pedido de vaga, a previsão na agenda e as outras formações.
 */
export default async function PaginaFormacao({ params }: PageProps<"/formacoes/[slug]">) {
  const f = formacaoPorSlug((await params).slug);
  if (!f?.seo) notFound();
  const r = formacoes.rotulos;
  const d = formacoes.detalhe;
  const c = formacoes.cta;
  const naAgenda = agenda.itens.filter((i) => "formacao" in i && i.formacao === f.slug);
  const outras = formacoesComPagina.filter((o) => o.slug !== f.slug);
  const empresa = f.ofertas.find((o) => o.formato === "in-company");

  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina
        antes={
          <LinkSeta href={r.todas.href} voltar>
            {r.todas.label}
          </LinkSeta>
        }
        kicker={prateleiras[f.prateleira].nome}
        titulo={f.nome}
        lead={f.subtitulo}
        figura={<Peca base={`/cursos/${f.slug}`} alt={f.imagem} prioridade />}
      >
        <p className="text-fg mb-8 max-w-[640px] text-[18px] leading-[1.7]">{f.promessa}</p>
        <div className="flex flex-wrap gap-3">
          <Botao href={waUrl(mensagemFormacao(f))} origem={`lista-${f.slug}`}>
            {c.botao}
          </Botao>
          {empresa ? (
            <Botao
              href={waUrl(mensagemFormacao(f, "in-company"))}
              origem={`lista-${f.slug}-in-company-topo`}
              variante="secundario"
            >
              {c.secundario}
            </Botao>
          ) : null}
        </div>
      </HeroPagina>

      <Section tom="escuro">
        <div className="container-site grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] md:gap-[90px]">
          <div>
            <Eyebrow>{d.dor}</Eyebrow>
            <blockquote className="text-[clamp(32px,4.4vw,64px)] leading-[1.04] font-bold tracking-[-0.035em]">
              <span aria-hidden="true" className="text-verde">
                “
              </span>
              {f.dor}
              <span aria-hidden="true" className="text-verde">
                ”
              </span>
            </blockquote>
          </div>
          <div className="md:pt-[52px]">
            <p className="eyebrow text-fg-2 mb-4 text-[11px]">{r.paraQuem}</p>
            <p className="text-fg text-[20px] leading-[1.6]">{f.paraQuem}</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-site grid gap-10 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-[90px]">
          <div>
            <Eyebrow>{r.temas}</Eyebrow>
            <div className="border-verde/40 mt-2 border bg-[radial-gradient(circle_at_100%_0%,rgba(0,230,118,0.14)_0%,rgba(0,230,118,0)_60%)] p-[26px] md:p-[32px]">
              <p className="eyebrow text-verde mb-3 text-[11px]">{r.leva}</p>
              <p className="text-[clamp(22px,2.2vw,30px)] leading-[1.2] font-bold tracking-[-0.025em]">{f.leva}</p>
            </div>
            <p className="text-fg-2 mt-6 text-[14px] font-semibold">{formacoes.assinatura}</p>
          </div>
          <ol className="border-line border-t">
            {f.temas.map((t, i) => (
              <li key={t} className="border-line flex items-baseline gap-6 border-b py-5">
                <span className="text-verde text-[13px] font-bold tracking-[.12em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(19px,1.9vw,24px)] leading-[1.25] font-semibold tracking-[-0.015em]">
                  {t}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tom="contraste" id="formatos">
        <div className="container-site">
          <CabecalhoSecao kicker={d.formatos.kicker} titulo={d.formatos.titulo} />
          <div className={f.ofertas.length === 3 ? "grid gap-[14px] md:grid-cols-3" : "grid gap-[14px] md:grid-cols-2"}>
            {f.ofertas.map((o) => {
              const fmt = formatos[o.formato];
              return (
                <article key={o.formato} className="border-line bg-painel flex flex-col border p-[26px] md:p-[36px]">
                  <p className="eyebrow text-verde text-[11px]">{fmt.resumo}</p>
                  <h3 className="mt-4 mb-4 text-[28px] leading-[1.1] font-bold tracking-[-0.025em]">{fmt.nome}</h3>
                  <p className="text-fg mb-3 text-[16px] leading-[1.6] font-semibold">{o.detalhe}</p>
                  <p className="text-fg-2 mb-8 text-[15px] leading-[1.7]">{fmt.texto}</p>
                  <div className="border-line mt-auto border-t pt-6">
                    <Botao
                      href={waUrl(mensagemFormacao(f, o.formato))}
                      origem={`lista-${f.slug}-${o.formato}`}
                      variante={o.formato === "in-company" ? "primario" : "secundario"}
                      tamanho="sm"
                    >
                      {fmt.cta}
                    </Botao>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {naAgenda.length ? (
        <Section id="agenda">
          <div className="container-site">
            <CabecalhoSecao kicker={d.agenda.kicker} titulo={d.agenda.titulo} lead={agenda.aviso} />
            <AgendaLista itens={naAgenda} />
            <LinkSeta href={agenda.link.href} seta="→" className="mt-8">
              {agenda.link.label}
            </LinkSeta>
          </div>
        </Section>
      ) : null}

      <Section tom="escuro">
        <div className="container-site">
          <CabecalhoSecao kicker={d.outras.kicker} titulo={d.outras.titulo} />
          <div className="grid gap-[14px] md:grid-cols-2">
            {outras.map((o) => (
              <CardFormacao key={o.slug} f={o} />
            ))}
          </div>
        </div>
      </Section>

      <CtaFinal
        cta={c}
        origem={`formacao-${f.slug}`}
        primario={{ label: c.botao, href: waListaEspera(), origem: "espera-final" }}
        secundario={{ label: c.secundario, href: waEmpresa(), origem: "empresa-final" }}
      />
    </main>
  );
}
