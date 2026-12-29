import Link from "next/link";
import { Bancada } from "@/components/sections/simulador/Bancada";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Icone } from "@/components/ui/icone";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { nomeDaArea } from "@/content/agentes";
import { home } from "@/content/home";
import { simulador } from "@/content/simulador";

/**
 * O laboratório na home, só com a bancada de montar e rodar: a pessoa mexe no fluxo antes de ler o resto. O prompt
 * do agente, a conta de tempo e o criador de prompt ficam na página do laboratório. Logo abaixo, o chamado
 * para os agentes por área (Marketing, Vendas e Customer Success): a Reset também desenvolve as soluções.
 */
export function SimuladorHome() {
  const s = simulador.home;
  const a = home.agentes;
  return (
    <Section tom="escuro" id="simulador" espaco="fimCurto">
      <div className="container-site">
        <CabecalhoSecao kicker={s.kicker} titulo={s.titulo} lead={s.lead} />
        <Bancada origem="home" />

        <div id="agentes" className="border-line mt-[60px] border-t pt-[45px] md:mt-[80px]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="eyebrow text-verde mb-3 text-[11px]">{a.kicker}</p>
              <h3 className="max-w-[26ch] text-[clamp(24px,2.6vw,36px)] leading-[1.1] font-bold tracking-[-0.03em]">
                {a.titulo}
              </h3>
            </div>
            <LinkSeta href={a.link.href} seta="→">
              {a.link.label}
            </LinkSeta>
          </div>
          <ul className="mt-[30px] grid gap-[15px] md:grid-cols-3">
            {a.itens.map((item) => (
              <li key={item.area}>
                <Link
                  href={`/agentes-de-ia/?area=${item.area}`}
                  className="group border-line bg-painel hover:border-verde flex h-full items-start gap-4 border p-[22px] transition-[transform,border-color] duration-200 motion-safe:hover:-translate-y-0.5"
                >
                  <Icone id={item.area} tamanho={30} className="text-verde mt-0.5 shrink-0" />
                  <span>
                    <span className="block text-[19px] leading-[1.2] font-bold tracking-[-0.02em]">
                      {nomeDaArea(item.area)}
                    </span>
                    <span className="text-verde mt-1 block text-[13px] font-semibold">{item.papel}</span>
                    <span className="text-fg-2 mt-2 block text-[14px] leading-[1.55]">{item.texto}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
