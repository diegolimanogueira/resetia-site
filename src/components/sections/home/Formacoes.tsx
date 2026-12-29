import Link from "next/link";
import { DetalhesTurma } from "@/components/sections/shared/DetalhesTurma";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Peca } from "@/components/ui/peca";
import { Section } from "@/components/ui/section";
import { type ItemAgenda, agenda } from "@/content/agenda";
import { formacaoPorSlug, formacoes, mensagemFormacao } from "@/content/formacoes";
import { home } from "@/content/home";
import { slugCta } from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

type Turma = Extract<ItemAgenda, { formacao: string }>;

/**
 * Formações na home: a entrada "Qual é o seu desafio?" (cada desafio leva à sua formação) e as próximas turmas
 * previstas, com o pedido de vaga. O catálogo completo, com filtro, fica na página Formações.
 */
export function Formacoes() {
  const s = home.formacoes;
  const turmas = agenda.itens.filter((i): i is Turma => "formacao" in i).slice(0, 4);
  return (
    <Section tom="escuro" id="formacoes">
      <div className="container-site">
        <CabecalhoSecao kicker={s.kicker} titulo={s.titulo} lead={s.lead} />
        <ul className="grid gap-[14px] md:grid-cols-2">
          {formacoes.lista.map((f) => (
            <li key={f.slug}>
              <Link
                href={f.seo ? `/formacoes/${f.slug}` : `/formacoes/#${f.slug}`}
                className="group border-line bg-painel hover:border-azul hover:text-fg grid h-full grid-cols-[112px_minmax(0,1fr)_auto] items-center gap-5 border p-[14px] transition-colors md:grid-cols-[168px_minmax(0,1fr)_auto] md:gap-6 md:pr-[26px]"
              >
                <span className="block bg-[#0b0f0e]">
                  <Peca base={`/cursos/${f.slug}`} alt="" />
                </span>
                <span className="block py-1">
                  <span className="block text-[clamp(17px,1.6vw,21px)] leading-[1.22] font-bold tracking-[-0.02em]">
                    {f.desafio}
                  </span>
                  <span className="text-fg-2 mt-2 block text-[13px] leading-[1.45]">
                    {s.formacao}: <span className="text-azul font-semibold">{f.nome}</span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-azul text-[22px] transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-[56px] flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-[clamp(24px,2.4vw,32px)] leading-[1.1] font-bold tracking-[-0.025em]">
            {s.turmas.titulo}
          </h3>
          <p className="border-azul/50 text-azul border px-2.5 py-1 text-[11px] font-semibold tracking-[.1em] uppercase">
            {s.turmas.selo}
          </p>
        </div>
        <ol className="mt-6 grid gap-[14px] sm:grid-cols-2 md:grid-cols-4">
          {turmas.map((i) => (
            <li
              key={`${i.mes}-${i.formacao}`}
              className="border-line bg-painel flex flex-col border p-[22px] md:p-[26px]"
            >
              <p className="text-azul text-[12px] font-bold tracking-[.12em] uppercase">{i.mes}</p>
              <p className="mt-4 text-[20px] leading-[1.2] font-bold tracking-[-0.02em]">{i.nome}</p>
              <p className="text-fg-2 mt-2 text-[14px] leading-[1.5]">
                {i.tipo} <span aria-hidden="true">·</span> {i.local}
              </p>
              <DetalhesTurma item={i} className="mt-3" />
              <span aria-hidden="true" className="block h-6" />
              <a
                href={waUrl(mensagemFormacao(formacaoPorSlug(i.formacao)!, i.formato))}
                target="_blank"
                rel="noopener"
                data-cta={`lista-${i.formacao}-${i.formato}-${slugCta(i.mes)}-home`}
                className="text-verde hover:text-fg mt-auto text-[14px] font-bold whitespace-nowrap"
              >
                {s.turmas.vaga} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="text-fg-2 mt-5 text-[13px] leading-[1.6]">{agenda.aviso}</p>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <LinkSeta href={s.link.href} seta="→">
            {s.link.label}
          </LinkSeta>
          <LinkSeta href={s.turmas.link.href} seta="→">
            {s.turmas.link.label}
          </LinkSeta>
        </div>
      </div>
    </Section>
  );
}
