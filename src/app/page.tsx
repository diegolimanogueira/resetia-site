import type { Metadata } from "next";
import { Agenda } from "@/components/sections/home/Agenda";
import { Dores } from "@/components/sections/home/Dores";
import { Fecho } from "@/components/sections/home/Fecho";
import { Formacoes } from "@/components/sections/home/Formacoes";
import { Hero } from "@/components/sections/home/Hero";
import { MentoriasPalestra } from "@/components/sections/home/MentoriasPalestra";
import { Produto } from "@/components/sections/home/Produto";
import { Prova } from "@/components/sections/home/Prova";
import { QuemConduz } from "@/components/sections/home/QuemConduz";
import { SimuladorHome } from "@/components/sections/home/SimuladorHome";
import { Scan } from "@/components/sections/home/Scan";
import { Camadas } from "@/components/sections/shared/Camadas";
import { Formatos } from "@/components/sections/shared/Formatos";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { formacoes } from "@/content/formacoes";
import { seo } from "@/content/site";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  alternates: { canonical: "/" },
};

/**
 * Jornada da home de 2027: a bandeira (liderar pessoas e agentes de IA) → quem já passou pela Reset → as duas
 * dores → as três camadas da oferta → o simulador de automações (um processo) → as formações → os formatos → a agenda prevista →
 * mentorias e palestra → o produto digital → quem conduz → AI Score para quem não sabe por onde começar →
 * perguntas → lista de espera.
 */
export default function Home() {
  const p = formacoes.perguntas;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Hero />
      <Prova />
      <Dores />
      <Camadas />
      <SimuladorHome />
      <Formacoes />
      <Formatos tom="carvao" origem="home" />
      <Agenda />
      <MentoriasPalestra />
      <Produto />
      <QuemConduz />
      <Scan />
      <Perguntas kicker={p.kicker} titulo={p.titulo} itens={p.itens} tom="escuro" />
      <Fecho />
    </main>
  );
}
