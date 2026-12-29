import { RetratoFundador } from "@/components/sections/shared/RetratoFundador";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { sobre } from "@/content/sobre";

/**
 * Quem está por trás da Reset: o Diego e a Élida lado a lado, com foto, cargo e a bio da página Sobre. Abaixo, os
 * três números da bio autorizada do Diego e o link para a página Sobre.
 */
export function QuemConduz() {
  const q = home.quemConduz;
  const f = sobre.fundadores;
  return (
    <Section id="quem-conduz" espaco="fimCurto">
      <div className="container-site">
        <CabecalhoSecao kicker={f.kicker} titulo={f.titulo} />
        <ul className="grid gap-[15px] md:grid-cols-2">
          {f.pessoas.map((p) => (
            <li key={p.nome} className="border-line bg-painel border p-[26px] md:p-[35px]">
              <div className="flex items-center gap-5">
                <RetratoFundador
                  foto={p.foto}
                  monograma={p.monograma}
                  className="size-[88px] shrink-0 text-[26px] md:size-[120px]"
                />
                <div>
                  <h3 className="text-[22px] leading-tight font-bold tracking-[-0.02em]">{p.nome}</h3>
                  <p className="text-verde mt-1.5 text-[14px] font-semibold">{p.cargo}</p>
                </div>
              </div>
              <p className="text-fg-2 mt-6 text-[16px] leading-[1.65]">{p.descricao}</p>
            </li>
          ))}
        </ul>
        <dl className="border-line mt-10 grid gap-x-8 gap-y-8 border-t pt-8 sm:grid-cols-3">
          {q.numeros.map((n) => (
            <div key={n.rotulo} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-fg-2 text-[14px] leading-[1.5]">{n.rotulo}</dt>
              <dd className="text-verde text-[clamp(40px,4.2vw,60px)] leading-none font-bold tracking-[-0.04em]">
                {n.valor}
              </dd>
            </div>
          ))}
        </dl>
        <LinkSeta href={q.link.href} seta="→" className="mt-10">
          {q.link.label}
        </LinkSeta>
      </div>
    </Section>
  );
}
