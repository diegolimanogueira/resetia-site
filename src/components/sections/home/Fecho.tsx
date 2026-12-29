import { Botao } from "@/components/ui/botao";
import { CenaFundo } from "@/components/ui/cena";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { VideoFundo } from "@/components/ui/video-fundo";
import { formacoes } from "@/content/formacoes";
import { home } from "@/content/home";
import { linkPedido } from "@/lib/pedidos";

/** Fecho da home: a rede de pessoas e agentes com o líder no centro, e os dois pedidos (lista e empresa). */
export function Fecho() {
  const c = home.cta;
  return (
    <Section tom="noite" espaco="nenhum" className="border-line isolate overflow-hidden border-t">
      <div className="relative -z-10 -mx-[6vw] h-[34svh] min-h-[220px] md:absolute md:inset-y-0 md:right-0 md:left-[34%] md:mx-0 md:h-auto md:min-h-0">
        <CenaFundo base="rede" className="size-full object-cover md:object-[82%_50%]" />
        <VideoFundo
          base="/cenas/rede"
          className="absolute inset-0 hidden size-full object-cover object-[82%_50%] md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--bg)_3%,transparent_50%)] md:bg-[linear-gradient(90deg,var(--bg)_2%,color-mix(in_srgb,var(--bg)_50%,transparent)_28%,transparent_52%)]"
        />
      </div>
      <div className="container-site relative pb-[75px] md:py-[150px]">
        <div className="max-w-[640px]">
          <Eyebrow>{c.kicker}</Eyebrow>
          <h2 className="mb-7 text-[clamp(40px,4.8vw,72px)] leading-[1.02] font-bold tracking-[-0.04em]">
            <Linhas itens={c.titulo} />
          </h2>
          <p className="text-fg-2 mb-[35px] max-w-[500px] text-[18px] leading-[1.6]">{c.apoio}</p>
          <div className="flex flex-wrap gap-3">
            <Botao href={linkPedido("lista", { de: "espera-final" })} origem="espera-final">
              {c.botao}
            </Botao>
            <Botao href={linkPedido("empresa", { de: "empresa-final" })} origem="empresa-final" variante="secundario">
              {formacoes.cta.secundario}
            </Botao>
          </div>
        </div>
      </div>
    </Section>
  );
}
