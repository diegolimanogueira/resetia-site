import type { ReactNode } from "react";
import { Cena } from "@/components/ui/cena";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icone } from "@/components/ui/icone";
import { Section } from "@/components/ui/section";
import type { CenaId, IconeId } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Topo das páginas internas: glow à direita, kicker (com ícone opcional), H1, lead e um extra (CTAs).
 * `tituloMenor` para headlines longas (landing pages das soluções). Com `cena`, o topo vira carvão nos dois
 * temas e a ilustração ocupa a direita no desktop. Com `figura` (a peça de uma formação), também: a diferença é
 * que a figura explica algo, então aparece no celular, abaixo do texto.
 */
export function HeroPagina({
  antes,
  kicker,
  icone,
  titulo,
  tituloMenor = false,
  lead,
  cena,
  figura,
  children,
}: {
  antes?: ReactNode;
  kicker: string;
  icone?: IconeId;
  titulo: ReactNode;
  tituloMenor?: boolean;
  lead: string;
  cena?: CenaId;
  figura?: ReactNode;
  children?: ReactNode;
}) {
  const texto = (
    <>
      {antes ? <div className="mb-[30px]">{antes}</div> : null}
      <Eyebrow className={icone ? "flex items-center gap-2.5" : undefined}>
        {icone ? <Icone id={icone} tamanho={20} /> : null}
        {kicker}
      </Eyebrow>
      <h1
        className={cn(
          "mb-[30px] max-w-[1050px]",
          tituloMenor ? "text-[clamp(34px,4.6vw,66px)] leading-[1.06] font-bold tracking-[-0.03em]" : "display-h1",
        )}
      >
        {titulo}
      </h1>
      <p className="text-fg-2 mb-6 max-w-[800px] text-[clamp(19px,2.2vw,24px)] leading-[1.5]">{lead}</p>
      {children ? <div className="mt-8">{children}</div> : null}
    </>
  );
  return (
    <Section
      tom={cena || figura ? "noite" : "carvao"}
      espaco="nenhum"
      className={cn(
        "border-line overflow-hidden border-b pt-[70px] pb-[70px] md:pt-[110px] md:pb-[90px]",
        !cena && !figura && "bg-[radial-gradient(circle_at_85%_40%,rgba(0,230,118,0.12)_0%,rgba(0,230,118,0)_45%)]",
      )}
    >
      {figura ? (
        <div className="container-site grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-12">
          <div>{texto}</div>
          <div className="border-line border">{figura}</div>
        </div>
      ) : cena ? (
        <div className="container-site grid items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:gap-10">
          <div>{texto}</div>
          <div className="hidden md:-mr-[8%] md:block">
            <Cena id={cena} fundir />
          </div>
        </div>
      ) : (
        <div className="container-site">{texto}</div>
      )}
    </Section>
  );
}
