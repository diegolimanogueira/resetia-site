import { Eyebrow } from "@/components/ui/eyebrow";
import { Icone } from "@/components/ui/icone";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

/**
 * Dobra pequena, em carvão: o que a Reset já desenvolveu e está em produção em empresas. Nunca diz para qual
 * empresa foi cada entrega (regra do Diego) e por isso fica longe da faixa de logos dos clientes.
 */
export function Entregas() {
  const e = home.entregas;
  return (
    <Section tom="noite" id="entregas" className="py-[60px] md:py-[80px]">
      <div className="container-site grid gap-10 md:grid-cols-[minmax(0,.9fr)_minmax(0,2.1fr)] md:gap-[60px]">
        <div>
          <Eyebrow>{e.kicker}</Eyebrow>
          <h2 className="text-[clamp(28px,3vw,44px)] leading-[1.05] font-bold tracking-[-0.035em]">
            <Linhas itens={e.titulo} />
          </h2>
        </div>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {e.itens.map((item) => (
            <li key={item.nome} className="border-line border-t pt-6">
              <Icone id={item.icone} tamanho={30} />
              <h3 className="mt-5 text-[19px] leading-[1.2] font-bold tracking-[-0.02em]">{item.nome}</h3>
              <p className="text-fg-2 mt-2.5 text-[15px] leading-[1.6]">{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
