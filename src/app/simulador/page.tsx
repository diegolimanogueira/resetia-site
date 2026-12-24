import type { Metadata } from "next";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { FaixaAiScore } from "@/components/sections/shared/FaixaAiScore";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Simulador } from "@/components/sections/simulador/Simulador";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { simulador } from "@/content/simulador";

export const metadata: Metadata = {
  title: simulador.seo.title,
  description: simulador.seo.description,
  alternates: { canonical: "/simulador/" },
};

/** Simulador de automações: até três processos, o antes e depois de cada um e o tempo que volta para o time. */
export default function PaginaSimulador() {
  const s = simulador;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={s.hero.kicker} titulo={<Linhas itens={s.hero.titulo} />} lead={s.hero.lead} cena={s.cena} />

      <Section id="simular">
        <div className="container-site">
          <Simulador origem="pagina" />
        </div>
      </Section>

      <Section tom="escuro">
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
