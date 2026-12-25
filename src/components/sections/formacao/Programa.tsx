import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { type Formacao, formacoes } from "@/content/formacoes";

/**
 * Programa: os temas da formação em itens que abrem e fecham (<details> nativo, sem JS), as ferramentas e como é
 * a formação. Fica no nível de tema: o detalhe de cada encontro não vai para o site.
 */
export function Programa({ f }: { f: Formacao }) {
  const p = f.pagina!;
  const d = formacoes.detalhe;
  return (
    <Section tom="marinho" id="programa" className="scroll-mt-[130px]">
      <div className="container-site grid gap-12 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-[90px]">
        <div>
          <Eyebrow className="text-azul">{d.programa.kicker}</Eyebrow>
          <h2 className="text-[clamp(32px,3.6vw,52px)] leading-[1.05] font-bold tracking-[-0.03em]">
            <Linhas itens={d.programa.titulo} />
          </h2>
          <p className="text-fg-2 mt-6 max-w-[380px] text-[17px] leading-[1.6]">{d.programa.lead}</p>
          <p className="eyebrow text-fg-2 mt-10 mb-4 text-[11px]">{d.programa.ferramentas}</p>
          <ul className="flex flex-wrap gap-2">
            {p.ferramentas.map((nome) => (
              <li key={nome} className="border-azul/45 text-fg border px-3 py-1.5 text-[13px] font-semibold">
                {nome}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-line border-t">
          {f.temas.map((tema, i) => (
            <details key={tema} open={i === 0} className="group border-line border-b">
              <summary className="hover:text-azul flex cursor-pointer list-none items-start gap-5 py-6 transition-colors [&::-webkit-details-marker]:hidden">
                <span className="text-azul mt-[5px] w-7 shrink-0 text-[13px] font-bold tracking-[.1em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[clamp(19px,1.8vw,23px)] leading-[1.25] font-bold tracking-[-0.02em]">
                  {tema}
                </span>
                <span
                  aria-hidden="true"
                  className="text-azul mt-0.5 text-[22px] leading-none transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-fg-2 max-w-[60ch] pb-6 pl-12 text-[16px] leading-[1.7]">{p.temas[i]}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="container-site border-line mt-[60px] border-t pt-[44px] md:mt-[84px]">
        <p className="eyebrow text-azul mb-8">{d.comoE.kicker}</p>
        <ul className="grid gap-x-12 gap-y-8 md:grid-cols-3">
          {d.comoE.itens.map((item) => (
            <li key={item.titulo} className="border-verde border-l-2 pl-5">
              <h3 className="text-[20px] leading-[1.2] font-bold tracking-[-0.02em]">{item.titulo}</h3>
              <p className="text-fg-2 mt-2.5 text-[15px] leading-[1.65]">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
