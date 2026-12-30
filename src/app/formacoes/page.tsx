import type { Metadata } from "next";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { Depoimentos } from "@/components/sections/shared/Depoimentos";
import { Formatos } from "@/components/sections/shared/Formatos";
import { Produto } from "@/components/sections/shared/Produto";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { CardFormacao, CardSobDemanda } from "@/components/sections/shared/CardFormacao";
import { type ItemVitrine, Vitrine } from "@/components/sections/shared/Vitrine";
import { Botao } from "@/components/ui/botao";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { type FormatoId, formacoes, formatos, publicos } from "@/content/formacoes";
import { linkPedido } from "@/lib/pedidos";

export const metadata: Metadata = {
  title: formacoes.seo.title,
  description: formacoes.seo.description,
  alternates: { canonical: "/formacoes/" },
};

/**
 * Formações de 2027: a vitrine com filtro (as seis formações), o produto digital, os formatos, os depoimentos, as
 * perguntas e a lista de espera.
 */
export default function Formacoes() {
  const h = formacoes.hero;
  const c = formacoes.cta;
  const p = formacoes.perguntas;
  // Os cards são montados aqui, no servidor; a vitrine só guarda o filtro e esconde os que não entram.
  const itens: ItemVitrine[] = formacoes.lista.map((f) => ({
    slug: f.slug,
    publico: f.publico,
    formatos: f.ofertas.map((o) => o.formato),
    cartao: f.seo ? <CardFormacao f={f} /> : <CardSobDemanda f={f} />,
  }));
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={h.kicker} titulo={<Linhas itens={h.titulo} />} lead={h.lead} cena="lideres" tituloMenor>
        <div className="flex flex-wrap gap-3">
          <Botao href={linkPedido("lista", { de: "espera-topo" })} origem="espera-topo">
            {c.botao}
          </Botao>
          <Botao href={formacoes.rotulos.agenda.href} variante="secundario">
            {formacoes.rotulos.agenda.label}
          </Botao>
        </div>
      </HeroPagina>

      <Section id="vitrine">
        <div className="container-site">
          <Vitrine
            textos={formacoes.vitrine}
            publicos={Object.entries(publicos)}
            formatos={(Object.keys(formatos) as FormatoId[]).map((id) => [id, formatos[id].nome])}
            itens={itens}
          />
        </div>
      </Section>

      <Produto origem="formacoes" />
      <Formatos origem="formacoes" />
      <Depoimentos tom="carvao" />
      <Perguntas kicker={p.kicker} titulo={p.titulo} itens={p.itens} tom="escuro" />
      <CtaFinal
        cta={c}
        origem="formacoes"
        primario={{ label: c.botao, href: linkPedido("lista", { de: "espera-final" }), origem: "espera-final" }}
        secundario={{
          label: c.secundario,
          href: linkPedido("empresa", { de: "empresa-final" }),
          origem: "empresa-final",
        }}
      />
    </main>
  );
}
