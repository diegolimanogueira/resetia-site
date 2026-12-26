import { RetratoFundador } from "@/components/sections/shared/RetratoFundador";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { formacoes } from "@/content/formacoes";
import { home } from "@/content/home";
import { sobre } from "@/content/sobre";

/**
 * Quem ensina: o Diego, com o mesmo retrato do resto do site, a bio autorizada da página Sobre e os três números
 * de quem conduz. Nada de foto falsa de aula.
 */
export function QuemEnsina() {
  const q = formacoes.detalhe.quemEnsina;
  const diego = sobre.fundadores.pessoas[0]!;
  return (
    <Section tom="marinho" id="quem-ensina" className="scroll-mt-[130px]">
      <div className="container-site grid gap-12 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-[90px]">
        <div>
          <Eyebrow>{q.kicker}</Eyebrow>
          <h2 className="text-[clamp(30px,3.4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em]">
            <Linhas itens={q.titulo} />
          </h2>
        </div>
        <div>
          <div className="flex items-center gap-6">
            <RetratoFundador
              foto={diego.foto}
              monograma={diego.monograma}
              className="border-azul/50 size-[104px] shrink-0 text-[28px] md:size-[136px]"
            />
            <div>
              <h3 className="text-[26px] leading-tight font-bold tracking-[-0.025em]">{diego.nome}</h3>
              <p className="text-azul mt-1.5 text-[14px] font-semibold">{diego.cargo}</p>
            </div>
          </div>
          <p className="text-fg-2 mt-7 text-[17px] leading-[1.7]">{diego.descricao}</p>
          <LinkSeta href={diego.link.href} className="mt-6">
            {diego.link.label}
          </LinkSeta>
        </div>
      </div>
      <dl className="container-site border-line mt-[56px] grid gap-x-8 gap-y-8 border-t pt-9 sm:grid-cols-3">
        {home.quemConduz.numeros.map((n) => (
          <div key={n.rotulo} className="flex flex-col-reverse justify-end gap-2">
            <dt className="text-fg-2 text-[14px] leading-[1.5]">{n.rotulo}</dt>
            <dd className="text-azul text-[clamp(40px,4.2vw,60px)] leading-none font-bold tracking-[-0.04em]">
              {n.valor}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
