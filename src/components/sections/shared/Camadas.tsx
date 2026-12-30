import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Cena } from "@/components/ui/cena";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

/**
 * Uma oferta, três camadas: a ilustração mostra os três andares (liderança, time e agentes) e a lista ao lado
 * explica cada um, com o programa que o atende. Em carvão nos dois temas, por causa da ilustração. No desktop a
 * ilustração acompanha a rolagem da lista (overflow-clip no lugar de hidden, para o sticky funcionar).
 */
export function Camadas({ comLink = true }: { comLink?: boolean }) {
  const c = home.camadas;
  return (
    <Section tom="noite" id="camadas" espaco="fimCurto" className="overflow-clip">
      <div className="container-site">
        <CabecalhoSecao kicker={c.kicker} titulo={c.titulo} lead={c.lead} />
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-[70px]">
          {/* A ilustração tem os três andares: fica presa abaixo do cabeçalho enquanto a pessoa lê os três itens. */}
          <div className="mx-auto w-full max-w-[340px] md:sticky md:top-[96px] md:max-w-none">
            <Cena id={c.cena} fundir />
          </div>
          <div>
            <ol className="border-line border-t">
              {c.itens.map((item) => (
                <li
                  key={item.num}
                  className="border-line grid gap-x-8 gap-y-3 border-b py-8 md:grid-cols-[150px_minmax(0,1fr)]"
                >
                  <p className="eyebrow text-verde pt-1.5 text-[11px]">
                    {item.num} <span aria-hidden="true">·</span> {item.nome}
                  </p>
                  <div>
                    <h3 className="mb-3 text-[clamp(24px,2.5vw,34px)] leading-[1.1] font-bold tracking-[-0.03em]">
                      {item.frase}
                    </h3>
                    <p className="text-fg-2 mb-4 max-w-[52ch] text-[16px] leading-[1.65]">{item.texto}</p>
                    <p className="text-fg text-[13px] font-semibold">
                      <span className="text-fg-2 font-normal">{c.rotuloPrograma}</span> {item.programa}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            {comLink ? (
              <LinkSeta href={c.link.href} seta="→" className="mt-8">
                {c.link.label}
              </LinkSeta>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
