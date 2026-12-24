import type { Metadata } from "next";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { HeroPagina } from "@/components/sections/shared/HeroPagina";
import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Linhas } from "@/components/ui/linhas";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { mensagemMentoria, mentorias } from "@/content/mentorias";
import { waUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: mentorias.seo.title,
  description: mentorias.seo.description,
  alternates: { canonical: "/mentorias/" },
};

/** Mentorias de 2027: os quatro tipos, como a conversa começa e o caminho para a empresa inteira. */
export default function Mentorias() {
  const m = mentorias;
  const r = m.rotulos;
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <HeroPagina kicker={m.hero.kicker} titulo={<Linhas itens={m.hero.titulo} />} lead={m.hero.lead} cena={m.cena}>
        <Botao href={waUrl(mensagemMentoria())} origem="mentorias-topo">
          {m.cta.botao}
        </Botao>
      </HeroPagina>

      <Section>
        <div className="container-site">
          <ol className="border-line border-t">
            {m.lista.map((item, i) => (
              <li
                key={item.id}
                id={item.id}
                className="border-line grid scroll-mt-24 gap-x-[70px] gap-y-8 border-b py-[46px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:py-[64px]"
              >
                <div>
                  <p className="eyebrow text-verde text-[11px]">
                    {String(i + 1).padStart(2, "0")} <span aria-hidden="true">·</span> {item.tipo}
                  </p>
                  <h2 className="mt-4 mb-5 text-[clamp(28px,3.2vw,46px)] leading-[1.06] font-bold tracking-[-0.03em]">
                    {item.nome}
                  </h2>
                  <p className="text-fg-2 mb-8 max-w-[46ch] text-[18px] leading-[1.65]">{item.paraQuem}</p>
                  <Botao
                    href={waUrl(mensagemMentoria(item))}
                    origem={`mentoria-${item.id}`}
                    variante="secundario"
                    tamanho="sm"
                  >
                    {r.cta}
                  </Botao>
                </div>
                <div>
                  <p className="eyebrow text-fg-2 mb-4 text-[11px]">{r.temas}</p>
                  <ul className="text-fg mb-8 flex flex-col gap-2.5 text-[16px] leading-[1.5]">
                    {item.temas.map((t) => (
                      <li key={t} className="flex gap-3">
                        <span aria-hidden="true" className="bg-verde-vivo mt-[9px] size-[5px] shrink-0 rounded-full" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <dl className="border-line grid gap-6 border-t pt-6 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                    <div>
                      <dt className="eyebrow text-fg-2 mb-2 text-[11px]">{r.formato}</dt>
                      <dd className="text-fg text-[15px] leading-[1.6]">{item.formato}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-fg-2 mb-2 text-[11px]">{r.abre}</dt>
                      <dd className="text-verde text-[22px] leading-none font-bold tracking-[-0.02em]">{item.abre}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-fg-2 mt-6 text-[13px] leading-[1.6]">{m.nota}</p>
        </div>
      </Section>

      <Section tom="escuro">
        <div className="container-site">
          <CabecalhoSecao kicker={m.comoFunciona.kicker} titulo={m.comoFunciona.titulo} />
          <ol className="grid gap-[14px] md:grid-cols-3">
            {m.comoFunciona.passos.map((p) => (
              <li key={p.numero} className="border-line bg-painel border p-[26px] md:p-[36px]">
                <p className="text-verde text-[13px] font-bold tracking-[.12em]">{p.numero}</p>
                <h3 className="mt-4 mb-3 text-[24px] leading-[1.15] font-bold tracking-[-0.02em]">{p.titulo}</h3>
                <p className="text-fg-2 text-[15px] leading-[1.7]">{p.texto}</p>
              </li>
            ))}
          </ol>
          <div className="border-verde/40 mt-[14px] flex flex-col gap-5 border p-[26px] md:flex-row md:items-center md:justify-between md:gap-12 md:p-[36px]">
            <div>
              <h3 className="mb-2 text-[22px] font-bold tracking-[-0.02em]">{m.empresa.titulo}</h3>
              <p className="text-fg-2 max-w-[70ch] text-[15px] leading-[1.65]">{m.empresa.texto}</p>
            </div>
            <LinkSeta href={m.empresa.link.href} seta="→" className="shrink-0">
              {m.empresa.link.label}
            </LinkSeta>
          </div>
        </div>
      </Section>

      <CtaFinal
        cta={m.cta}
        origem="mentorias"
        primario={{ label: m.cta.botao, href: waUrl(mensagemMentoria()), origem: "mentorias-final" }}
        secundario={{ ...m.cta.secundario, origem: "formacoes-mentorias" }}
      />
    </main>
  );
}
