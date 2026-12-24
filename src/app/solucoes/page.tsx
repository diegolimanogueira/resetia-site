import type { Metadata } from "next";
import { GradeSolucoes } from "@/components/sections/shared/CardSolucao";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { FaixaAiScore } from "@/components/sections/shared/FaixaAiScore";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { Camadas } from "@/components/sections/shared/Camadas";
import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { formacoes } from "@/content/formacoes";
import { seo, site } from "@/content/site";
import { ctaPadrao, perguntas, solucoes } from "@/content/solucoes";
import { waEmpresa } from "@/lib/pedidos";

export const metadata: Metadata = {
  title: seo.solucoes.title,
  description: seo.solucoes.description,
  alternates: { canonical: "/solucoes/" },
};

/** Para empresas: as três camadas da oferta e as cinco soluções, contratadas sozinhas ou combinadas. */
export default function Solucoes() {
  const h = solucoes.hero;
  const e = solucoes.entrada;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={h.kicker} titulo={<Linhas itens={h.titulo} />} lead={h.lead} cena="sala" tituloMenor>
        <div className="flex flex-wrap gap-3">
          <Botao href={waEmpresa()} origem="empresa-topo">
            {formacoes.cta.secundario}
          </Botao>
          <Botao href="/ai-score/" origem="ai-score-solucoes-topo" variante="secundario">
            {site.ctaAiScore}
          </Botao>
        </div>
      </HeroPagina>

      <Camadas comLink={false} />

      <Section tom="escuro">
        <div className="container-site">
          <CabecalhoSecao kicker={solucoes.grade.kicker} titulo={solucoes.grade.titulo} lead={solucoes.grade.lead} />
          <GradeSolucoes itens={solucoes.lista} detalhado />
        </div>
      </Section>

      <Section tom="contraste">
        <div className="container-site grid gap-[30px] md:grid-cols-2 md:gap-[90px]">
          <div>
            <Eyebrow>{e.kicker}</Eyebrow>
            <h2 className="display-h2">
              <Linhas itens={e.titulo} />
            </h2>
          </div>
          <div>
            <p className="text-fg-2 mb-8 text-[19px] leading-[1.8]">{e.texto}</p>
            <FaixaAiScore
              texto={solucoes.detalhe.diagnostico.titulo}
              apoio={solucoes.detalhe.diagnostico.texto}
              origem="solucoes-entrada"
            />
          </div>
        </div>
      </Section>

      <Perguntas kicker={solucoes.perguntas.kicker} titulo={solucoes.perguntas.titulo} itens={perguntas} />

      <CtaFinal cta={ctaPadrao} origem="solucoes" />
    </main>
  );
}
