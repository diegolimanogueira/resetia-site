import type { Metadata } from "next";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { FaixaAiScore } from "@/components/sections/shared/FaixaAiScore";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Bancada } from "@/components/sections/simulador/Bancada";
import { CriadorPrompt } from "@/components/sections/simulador/CriadorPrompt";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { simulador } from "@/content/simulador";

export const metadata: Metadata = {
  title: simulador.seo.title,
  description: simulador.seo.description,
  alternates: { canonical: "/simulador/" },
};

/**
 * Laboratório de IA: o construtor de fluxo (montar, rodar um caso, prompt do agente e conta de tempo) e o criador
 * de prompt. O endereço continua /simulador/, que já está no ar e nos links.
 */
export default function PaginaSimulador() {
  const s = simulador;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={s.hero.kicker} titulo={<Linhas itens={s.hero.titulo} />} lead={s.hero.lead} cena={s.cena} />

      <Section id="fluxo" className="scroll-mt-[72px]">
        <div className="container-site">
          <CabecalhoSecao kicker={s.fluxo.kicker} titulo={s.fluxo.titulo} lead={s.fluxo.lead} />
          <Bancada completo origem="pagina" />
        </div>
      </Section>

      <Section tom="escuro" id="prompt" className="scroll-mt-[72px]">
        <div className="container-site">
          <CabecalhoSecao kicker={s.criador.kicker} titulo={s.criador.titulo} lead={s.criador.lead} />
          <CriadorPrompt />
        </div>
      </Section>

      <Section>
        <div className="container-site">
          <CabecalhoSecao kicker={s.comoLer.kicker} titulo={s.comoLer.titulo} />
          <ol className="mb-[14px] grid gap-[14px] md:grid-cols-3">
            {s.comoLer.itens.map((item, i) => (
              <li key={item.titulo} className="border-line bg-painel border p-[26px] md:p-[36px]">
                <p className="text-verde text-[13px] font-bold tracking-[.12em]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 mb-3 text-[24px] leading-[1.15] font-bold tracking-[-0.02em]">{item.titulo}</h3>
                <p className="text-fg-2 text-[15px] leading-[1.7]">{item.texto}</p>
              </li>
            ))}
          </ol>
          <FaixaAiScore texto={s.aiScore.texto} apoio={s.aiScore.apoio} origem="simulador-faixa" />
        </div>
      </Section>

      <CtaFinal cta={s.cta} origem="simulador" />
    </main>
  );
}
