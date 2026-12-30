import { Botao } from "@/components/ui/botao";
import { CenaFundo } from "@/components/ui/cena";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { VideoFundo } from "@/components/ui/video-fundo";
import { home } from "@/content/home";

/**
 * Hero da home: a bandeira de 2027 à esquerda e o globo conectado à direita. No desktop o globo é o fundo da
 * seção (imagem, com o vídeo em laço por cima); no celular fica em faixa acima do texto.
 */
export function Hero() {
  const h = home.hero;
  return (
    <Section tom="noite" espaco="nenhum" className="border-line isolate overflow-hidden border-b">
      <div className="relative -z-10 -mx-[6vw] h-[40svh] min-h-[260px] md:absolute md:inset-0 md:mx-0 md:h-auto md:min-h-0">
        <CenaFundo base="globo" prioridade className="size-full object-cover md:object-[72%_50%]" />
        <VideoFundo
          base="/cenas/globo"
          className="absolute inset-0 hidden size-full object-cover object-[72%_50%] md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--bg)_3%,transparent_50%)] md:bg-[linear-gradient(90deg,var(--bg)_16%,color-mix(in_srgb,var(--bg)_60%,transparent)_46%,transparent_68%),linear-gradient(to_top,var(--bg),transparent_24%)]"
        />
      </div>
      <div className="container-site relative flex flex-col justify-center pb-[70px] md:min-h-[min(820px,calc(100svh-72px))] md:py-[100px]">
        <div className="max-w-[760px]">
          <p className="eyebrow text-verde mb-6 flex items-center gap-[9px]">
            <span className="bg-verde-vivo inline-block size-[7px] rounded-full shadow-[0_0_12px_#00e676]" />
            {h.eyebrow}
          </p>
          <h1 className="mb-[30px] text-[clamp(44px,6.2vw,96px)] leading-[0.98] font-bold tracking-[-0.04em]">
            <Linhas itens={h.titulo} />
          </h1>
          <p className="text-fg-2 max-w-[560px] text-[clamp(18px,1.6vw,21px)] leading-[1.6]">{h.lead}</p>
          <p className="text-fg-2 mt-4 max-w-[560px] text-[15px] leading-[1.6]">{h.apoio}</p>
          <div className="mt-[35px] flex flex-wrap gap-3">
            <Botao href={h.ctaPrimario.href} origem="ai-score-hero">
              {h.ctaPrimario.label}
            </Botao>
            <Botao href={h.ctaSecundario.href} variante="secundario" origem="formacoes-hero">
              {h.ctaSecundario.label}
            </Botao>
          </div>
          <p className="text-fg-2 mt-4 text-[14px]">{h.notaCta}</p>
          <ul className="text-fg mt-[45px] flex flex-wrap gap-x-7 gap-y-3 text-[12px] font-semibold tracking-[.12em] uppercase">
            {h.pilulas.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="bg-verde-vivo inline-block size-[5px] rounded-full" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
