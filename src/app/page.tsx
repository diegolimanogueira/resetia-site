import type { Metadata } from "next";
import { Areas } from "@/components/sections/home/Areas";
import { Hero } from "@/components/sections/home/Hero";
import { Problema } from "@/components/sections/home/Problema";
import { Prova } from "@/components/sections/home/Prova";
import { QuemSomos } from "@/components/sections/home/QuemSomos";
import { Scan } from "@/components/sections/home/Scan";
import { Solucoes } from "@/components/sections/home/Solucoes";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { seo } from "@/content/site";
import { ctaPadrao, perguntasHome, solucoes } from "@/content/solucoes";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  alternates: { canonical: "/" },
};

/**
 * Jornada da home (enxugada em 18/11, conciliada com a abertura pelas dores em 01/12): promessa, com as logos de
 * alguns clientes logo abaixo → demonstração do diagnóstico (RESET AI Score) → reconhecer o problema → ver as cinco
 * soluções → ver exemplos por área → equipe → dúvidas e ação final. O WhatsApp fica como segundo caminho.
 */
export default function Home() {
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Hero />
      <Prova />
      <Scan />
      <Problema />
      <Solucoes />
      <Areas />
      <QuemSomos />
      <Perguntas kicker={solucoes.perguntas.kicker} titulo={solucoes.perguntas.titulo} itens={perguntasHome} />
      <CtaFinal cta={ctaPadrao} origem="final" />
    </main>
  );
}
