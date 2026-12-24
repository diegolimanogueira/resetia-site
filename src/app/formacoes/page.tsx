import type { Metadata } from "next";
import { CardFormacao, CardSobDemanda } from "@/components/sections/shared/CardFormacao";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { Formatos } from "@/components/sections/shared/Formatos";
import { Produto } from "@/components/sections/shared/Produto";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { Botao } from "@/components/ui/botao";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { type PrateleiraId, formacoes, formacoesDaPrateleira, prateleiras } from "@/content/formacoes";
import { waEmpresa, waListaEspera } from "@/lib/pedidos";

export const metadata: Metadata = {
  title: formacoes.seo.title,
  description: formacoes.seo.description,
  alternates: { canonical: "/formacoes/" },
};

/** Cabeçalho de uma prateleira: o nome em destaque e, ao lado, para que ela serve. */
function Prateleira({ id }: { id: PrateleiraId }) {
  const p = prateleiras[id];
  return (
    <div className="mb-[36px] flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-20">
      <h2 className="display-h2">{p.nome}</h2>
      <p className="text-fg-2 max-w-[420px] text-[16px] leading-[1.6]">{p.texto}</p>
    </div>
  );
}

/** Formações de 2027: as três prateleiras, o produto digital, os formatos, as perguntas e a lista de espera. */
export default function Formacoes() {
  const h = formacoes.hero;
  const c = formacoes.cta;
  const p = formacoes.perguntas;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={h.kicker} titulo={<Linhas itens={h.titulo} />} lead={h.lead} cena="lideres" tituloMenor>
        <div className="flex flex-wrap gap-3">
          <Botao href={waListaEspera()} origem="espera-topo">
            {c.botao}
          </Botao>
          <Botao href={formacoes.rotulos.agenda.href} variante="secundario">
            {formacoes.rotulos.agenda.label}
          </Botao>
        </div>
      </HeroPagina>

      <Section>
        <div className="container-site">
          <Prateleira id="carro-chefe" />
          <div className="grid gap-[14px] md:grid-cols-2">
            {formacoesDaPrateleira("carro-chefe").map((f) => (
              <CardFormacao key={f.slug} f={f} />
            ))}
          </div>
        </div>
      </Section>

      <Section tom="escuro">
        <div className="container-site">
          <Prateleira id="porta-de-entrada" />
          {formacoesDaPrateleira("porta-de-entrada").map((f) => (
            <CardFormacao key={f.slug} f={f} deitado />
          ))}
        </div>
      </Section>

      <Section id="sob-demanda">
        <div className="container-site">
          <Prateleira id="sob-demanda" />
          <div className="grid gap-[14px] md:grid-cols-3">
            {formacoesDaPrateleira("sob-demanda").map((f) => (
              <CardSobDemanda key={f.slug} f={f} />
            ))}
          </div>
        </div>
      </Section>

      <Produto origem="formacoes" />
      <Formatos origem="formacoes" />
      <Perguntas kicker={p.kicker} titulo={p.titulo} itens={p.itens} />
      <CtaFinal
        cta={c}
        origem="formacoes"
        primario={{ label: c.botao, href: waListaEspera(), origem: "espera-final" }}
        secundario={{ label: c.secundario, href: waEmpresa(), origem: "empresa-final" }}
      />
    </main>
  );
}
