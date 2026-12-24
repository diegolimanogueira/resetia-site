import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";

/** As duas dores que abrem o ano, nas palavras de quem sente, cada uma com a formação que responde. */
export function Dores() {
  const d = home.dores;
  return (
    <Section tom="escuro">
      <div className="container-site">
        <CabecalhoSecao kicker={d.kicker} titulo={d.titulo} />
        <div className="grid gap-[14px] md:grid-cols-2">
          {d.itens.map((item) => (
            <article key={item.frase} className="border-line bg-painel flex flex-col border p-[30px] md:p-[46px]">
              <p className="eyebrow text-fg-2 text-[11px]">{item.quem}</p>
              <blockquote className="mt-6 text-[clamp(28px,3.1vw,46px)] leading-[1.08] font-bold tracking-[-0.03em]">
                <span aria-hidden="true" className="text-verde">
                  “
                </span>
                {item.frase}
                <span aria-hidden="true" className="text-verde">
                  ”
                </span>
              </blockquote>
              <p className="text-fg-2 mt-7 mb-8 max-w-[46ch] text-[17px] leading-[1.65]">{item.resposta}</p>
              <LinkSeta href={item.link.href} seta="→" className="mt-auto">
                {item.link.label}
              </LinkSeta>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
