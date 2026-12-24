import { Botao } from "@/components/ui/botao";
import { Cena } from "@/components/ui/cena";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { home } from "@/content/home";
import { waUrl } from "@/lib/whatsapp";

/** Depois das formações: as mentorias e a palestra-âncora do ano, lado a lado. */
export function MentoriasPalestra() {
  const m = home.mentorias;
  const p = home.palestra;
  const titulo = "mt-4 mb-4 text-[clamp(26px,2.5vw,36px)] leading-[1.1] font-bold tracking-[-0.03em]";
  return (
    <Section id="mentorias-e-palestra">
      <div className="container-site grid gap-[14px] md:grid-cols-2">
        <article className="border-line bg-painel flex flex-col border">
          <div className="aspect-[2/1] overflow-hidden bg-[#0b0f0e]">
            <Cena id={m.cena} className="size-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col p-[26px] md:p-[40px]">
            <p className="eyebrow text-verde text-[11px]">{m.kicker}</p>
            <h2 className={titulo}>{m.titulo}</h2>
            <p className="text-fg-2 mb-8 text-[16px] leading-[1.7]">{m.texto}</p>
            <LinkSeta href={m.link.href} seta="→" className="mt-auto">
              {m.link.label}
            </LinkSeta>
          </div>
        </article>
        <article className="border-line bg-painel flex flex-col border">
          <div className="aspect-[2/1] overflow-hidden bg-[#0b0f0e]">
            <Cena id={p.cena} className="size-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col p-[26px] md:p-[40px]">
            <p className="eyebrow text-verde text-[11px]">{p.kicker}</p>
            <h2 className={titulo}>{p.titulo}</h2>
            <p className="text-fg-2 mb-8 text-[16px] leading-[1.7]">{p.texto}</p>
            <div className="mt-auto">
              <Botao href={waUrl(p.mensagem)} origem="palestra-home" variante="secundario" tamanho="sm">
                {p.botao}
              </Botao>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
