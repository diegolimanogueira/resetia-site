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
import { ctaPadrao, palestra, perguntas, solucoes } from "@/content/solucoes";
import { linkPedido } from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: seo.solucoes.title,
  description: seo.solucoes.description,
  alternates: { canonical: "/solucoes/" },
};

/** Para empresas: as três camadas da oferta, as cinco soluções (sozinhas ou combinadas) e a palestra do ano. */
export default function Solucoes() {
  const h = solucoes.hero;
  const e = solucoes.entrada;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={h.kicker} titulo={<Linhas itens={h.titulo} />} lead={h.lead} cena="sala" tituloMenor>
        <div className="flex flex-wrap gap-3">
          <Botao href={linkPedido("empresa", { de: "empresa-topo" })} origem="empresa-topo">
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

      <Section>
        <div className="container-site">
          <div className="border-verde/40 flex flex-col gap-6 border p-[26px] md:flex-row md:items-center md:justify-between md:gap-14 md:p-[40px]">
            <div>
              <p className="eyebrow text-verde text-[11px]">{palestra.kicker}</p>
              <h2 className="mt-4 mb-3 max-w-[26ch] text-[clamp(26px,2.6vw,38px)] leading-[1.1] font-bold tracking-[-0.03em]">
                {palestra.titulo}
              </h2>
              <p className="text-fg-2 max-w-[62ch] text-[16px] leading-[1.7]">{palestra.texto}</p>
            </div>
            <Botao
              href={waUrl(palestra.mensagem)}
              origem="palestra-empresas"
              variante="secundario"
              className="shrink-0"
            >
              {palestra.botao}
            </Botao>
          </div>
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
