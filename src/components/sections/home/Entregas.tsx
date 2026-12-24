import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Peca } from "@/components/ui/peca";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

/**
 * O que a Reset constrói para empresas: seis soluções, cada uma com a tela e o que ela faz. As telas têm
 * identidades visuais diferentes de propósito (são produtos de clientes diferentes) e nenhuma mostra marca.
 * Nunca diz para qual empresa foi cada entrega (regra do Diego) e por isso fica longe da faixa de logos.
 */
export function Entregas() {
  const e = home.entregas;
  return (
    <Section tom="noite" id="entregas">
      <div className="container-site">
        <CabecalhoSecao kicker={e.kicker} titulo={e.titulo} lead={e.lead} />
        <ul className="grid gap-x-[14px] gap-y-10 sm:grid-cols-2 md:grid-cols-3">
          {e.itens.map((item) => (
            <li key={item.id} className="flex flex-col">
              <div className="border-line overflow-hidden border">
                <Peca base={`/entregas/${item.id}`} alt={item.alt} />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-[19px] leading-[1.2] font-bold tracking-[-0.02em]">{item.nome}</h3>
                {item.emProducao ? (
                  <span className="border-verde text-verde border px-2 py-0.5 text-[10px] font-bold tracking-[.1em] uppercase">
                    {e.seloProducao}
                  </span>
                ) : null}
              </div>
              <p className="text-fg-2 mt-2.5 text-[15px] leading-[1.6]">{item.texto}</p>
            </li>
          ))}
        </ul>
        <p className="text-fg-2 mt-10 text-[13px]">{e.nota}</p>
      </div>
    </Section>
  );
}
