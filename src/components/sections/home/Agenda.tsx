import { AgendaLista } from "@/components/sections/shared/AgendaLista";
import { Cena } from "@/components/ui/cena";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { agenda } from "@/content/agenda";

/** Agenda 2027 na home: o mapa ligando Fortaleza e Campinas e os próximos itens da previsão. */
export function Agenda() {
  const a = agenda.home;
  return (
    <Section tom="noite" id="agenda" className="overflow-hidden">
      <div className="container-site grid items-start gap-10 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] md:gap-[70px]">
        <div>
          <Eyebrow>{a.kicker}</Eyebrow>
          <h2 className="display-h2 mb-6">
            <Linhas itens={a.titulo} />
          </h2>
          <p className="text-fg-2 max-w-[440px] text-[17px] leading-[1.65]">{a.lead}</p>
          <div className="mt-6 -mb-6 md:-ml-[12%]">
            <Cena id={agenda.cena} fundir />
          </div>
        </div>
        <div>
          <AgendaLista itens={agenda.itens.slice(0, a.quantos)} compacta />
          <p className="text-fg-2 mt-6 max-w-[60ch] text-[13px] leading-[1.6]">{agenda.aviso}</p>
          <LinkSeta href={a.link.href} seta="→" className="mt-6">
            {a.link.label}
          </LinkSeta>
        </div>
      </div>
    </Section>
  );
}
