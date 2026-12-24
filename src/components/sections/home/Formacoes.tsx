import Link from "next/link";
import { CardFormacao } from "@/components/sections/shared/CardFormacao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { formacoesDaPrateleira, prateleiras } from "@/content/formacoes";
import { home } from "@/content/home";

/** As seis formações em três prateleiras: as duas do carro-chefe, a porta de entrada e as sob demanda. */
export function Formacoes() {
  const s = home.formacoes;
  const sobDemanda = prateleiras["sob-demanda"];
  return (
    <Section tom="escuro" id="formacoes">
      <div className="container-site">
        <CabecalhoSecao kicker={s.kicker} titulo={s.titulo} lead={s.lead} />
        <div className="grid gap-[14px] md:grid-cols-2">
          {formacoesDaPrateleira("carro-chefe").map((f) => (
            <CardFormacao key={f.slug} f={f} />
          ))}
          {formacoesDaPrateleira("porta-de-entrada").map((f) => (
            <div key={f.slug} className="md:col-span-2">
              <CardFormacao f={f} deitado />
            </div>
          ))}
        </div>
        <div className="border-line mt-[14px] grid gap-x-10 gap-y-6 border p-[26px] md:grid-cols-[minmax(0,.7fr)_minmax(0,2fr)] md:p-[36px]">
          <div>
            <p className="eyebrow text-verde text-[11px]">{sobDemanda.nome}</p>
            <p className="text-fg-2 mt-3 text-[15px] leading-[1.6]">{sobDemanda.texto}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-3">
            {formacoesDaPrateleira("sob-demanda").map((f) => (
              <li key={f.slug}>
                <Link href={`/formacoes/#${f.slug}`} className="group block">
                  <span className="group-hover:text-verde block text-[17px] leading-[1.25] font-bold transition-colors">
                    {f.nome}
                  </span>
                  <span className="text-fg-2 mt-1 block text-[13px] leading-[1.5]">{f.subtitulo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <LinkSeta href={s.link.href} seta="→" className="mt-8">
          {s.link.label}
        </LinkSeta>
      </div>
    </Section>
  );
}
