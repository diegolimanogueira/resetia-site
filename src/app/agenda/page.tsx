import type { Metadata } from "next";
import { AgendaLista } from "@/components/sections/shared/AgendaLista";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Botao } from "@/components/ui/botao";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { agenda } from "@/content/agenda";
import { linkPedido } from "@/lib/pedidos";

export const metadata: Metadata = {
  title: agenda.seo.title,
  description: agenda.seo.description,
  alternates: { canonical: "/agenda/" },
};

/** Agenda 2027: a previsão do ano inteiro, o aviso de que é previsão e o pedido de data para a empresa. */
export default function Agenda() {
  const a = agenda;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={a.hero.kicker} titulo={<Linhas itens={a.hero.titulo} />} lead={a.hero.lead} cena={a.cena}>
        <Botao href={linkPedido("lista", { de: "espera-topo" })} origem="espera-topo">
          {a.cta.botao}
        </Botao>
      </HeroPagina>

      <Section>
        <div className="container-site">
          <p className="border-verde text-fg mb-10 max-w-[80ch] border-l-2 pl-4 text-[15px] leading-[1.65]">
            {a.aviso}
          </p>
          <AgendaLista itens={a.itens} />
          <div className="border-verde/40 mt-[50px] flex flex-col gap-6 border p-[26px] md:flex-row md:items-center md:justify-between md:gap-12 md:p-[36px]">
            <div>
              <h2 className="mb-2 text-[22px] font-bold tracking-[-0.02em]">{a.empresa.titulo}</h2>
              <p className="text-fg-2 max-w-[60ch] text-[15px] leading-[1.65]">{a.empresa.texto}</p>
            </div>
            <Botao
              href={linkPedido("empresa", { de: "empresa-agenda" })}
              origem="empresa-agenda"
              tamanho="sm"
              className="shrink-0 self-start md:self-auto"
            >
              {a.empresa.botao}
            </Botao>
          </div>
        </div>
      </Section>

      <CtaFinal
        cta={a.cta}
        origem="agenda"
        primario={{ label: a.cta.botao, href: linkPedido("lista", { de: "espera-final" }), origem: "espera-final" }}
        secundario={{ ...a.cta.secundario, origem: "formacoes-agenda" }}
      />
    </main>
  );
}
