import { Simulador } from "@/components/sections/simulador/Simulador";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Section } from "@/components/ui/section";
import { simulador } from "@/content/simulador";

/** O simulador na home, com um processo só: a pessoa mexe nos números antes de ler o resto. */
export function SimuladorHome() {
  const s = simulador.home;
  return (
    <Section tom="escuro" id="simulador">
      <div className="container-site">
        <CabecalhoSecao kicker={s.kicker} titulo={s.titulo} lead={s.lead} />
        <Simulador maximo={1} origem="home" />
      </div>
    </Section>
  );
}
