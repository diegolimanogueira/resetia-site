import { RetratoFundador } from "@/components/sections/shared/RetratoFundador";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { formacoes } from "@/content/formacoes";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { sobre } from "@/content/sobre";

/** Quem conduz as formações: o Diego, com a bio autorizada e os três números dela. */
export function QuemConduz() {
  const q = home.quemConduz;
  const diego = sobre.fundadores.pessoas.find((p) => p.nome === site.fundadores.diego.nome)!;
  return (
    <Section id="quem-conduz">
      <div className="container-site">
        <CabecalhoSecao kicker={q.kicker} titulo={q.titulo} />
        <div className="grid gap-10 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-[70px]">
          <div className="flex items-center gap-6 md:flex-col md:items-start">
            <RetratoFundador foto={diego.foto} monograma={diego.monograma} className="size-[120px] md:size-[220px]" />
            <div>
              <p className="text-[22px] font-bold tracking-[-0.02em]">{diego.nome}</p>
              <p className="text-fg-2 mt-1 text-[14px]">{diego.cargo}</p>
              <p className="text-verde mt-3 text-[13px] font-semibold">{formacoes.assinatura}</p>
            </div>
          </div>
          <div>
            <p className="text-fg text-[clamp(18px,1.7vw,22px)] leading-[1.65]">{diego.descricao}</p>
            <dl className="border-line mt-10 grid gap-x-8 gap-y-8 border-t pt-8 sm:grid-cols-3">
              {q.numeros.map((n) => (
                <div key={n.rotulo} className="flex flex-col-reverse gap-2">
                  <dt className="text-fg-2 text-[14px] leading-[1.5]">{n.rotulo}</dt>
                  <dd className="text-verde text-[clamp(44px,4.6vw,68px)] leading-none font-bold tracking-[-0.04em]">
                    {n.valor}
                  </dd>
                </div>
              ))}
            </dl>
            <LinkSeta href={q.link.href} seta="→" className="mt-10">
              {q.link.label}
            </LinkSeta>
          </div>
        </div>
      </div>
    </Section>
  );
}
