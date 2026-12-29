import type { Metadata } from "next";
import { Entregas } from "@/components/sections/home/Entregas";
import { Fecho } from "@/components/sections/home/Fecho";
import { Formacoes } from "@/components/sections/home/Formacoes";
import { Hero } from "@/components/sections/home/Hero";
import { Prova } from "@/components/sections/home/Prova";
import { QuemConduz } from "@/components/sections/home/QuemConduz";
import { SimuladorHome } from "@/components/sections/home/SimuladorHome";
import { Scan } from "@/components/sections/home/Scan";
import { Camadas } from "@/components/sections/shared/Camadas";
import { Depoimentos } from "@/components/sections/shared/Depoimentos";
import { seo } from "@/content/site";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  alternates: { canonical: "/" },
};

/**
 * Home enxuta, institucional (pedido do Diego em 24/12: "nada de site gigante"): a bandeira do ano → os
 * clientes → o que a Reset faz (três camadas) → o simulador para a pessoa mexer → o que já está em produção →
 * o que dizem os participantes → as formações → quem está por trás → o diagnóstico (RESET AI Score) → a lista de espera. O resto mora nas
 * páginas próprias.
 */
export default function Home() {
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Hero />
      <Prova />
      <Camadas />
      <SimuladorHome />
      <Entregas />
      <Depoimentos tom="carvao" destaque />
      <Formacoes />
      <QuemConduz />
      <Scan />
      <Fecho />
    </main>
  );
}
