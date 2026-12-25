import { Imagem } from "@/components/ui/imagem";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { formacoes } from "@/content/formacoes";
import { home } from "@/content/home";
import { sobre } from "@/content/sobre";

/**
 * Quem ensina: o Diego em foto real, com a bio autorizada da página Sobre e os três números de quem conduz.
 * Nada de foto falsa de aula: enquanto não houver foto real de turma, fica o retrato.
 */
export function QuemEnsina() {
  const q = formacoes.detalhe.quemEnsina;
  const diego = sobre.fundadores.pessoas[0]!;
  return (
    <Section tom="marinho" id="quem-ensina" className="scroll-mt-[130px]">
      <div className="container-site grid items-center gap-12 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-[80px]">
        <div className="border-azul-vivo/45 mx-auto w-full max-w-[420px] border shadow-[0_0_90px_-30px_rgba(47,125,255,0.6)]">
          <Imagem
            base={q.foto.base}
            alt={q.foto.alt}
            width={960}
            height={1200}
            formatos={["avif", "webp"]}
            fallback="jpg"
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
        <div>
          <Eyebrow>{q.kicker}</Eyebrow>
          <h2 className="text-[clamp(30px,3.4vw,48px)] leading-[1.08] font-bold tracking-[-0.03em]">
            <Linhas itens={q.titulo} />
          </h2>
          <h3 className="mt-9 text-[24px] leading-tight font-bold tracking-[-0.025em]">{diego.nome}</h3>
          <p className="text-azul mt-1.5 text-[14px] font-semibold">{diego.cargo}</p>
          <p className="text-fg-2 mt-5 text-[17px] leading-[1.7]">{diego.descricao}</p>
          <LinkSeta href={diego.link.href} className="mt-6">
            {diego.link.label}
          </LinkSeta>
          <dl className="border-line mt-10 grid gap-x-6 gap-y-6 border-t pt-8 sm:grid-cols-3">
            {home.quemConduz.numeros.map((n) => (
              <div key={n.rotulo} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-fg-2 text-[13px] leading-[1.5]">{n.rotulo}</dt>
                <dd className="text-azul text-[clamp(34px,3.4vw,48px)] leading-none font-bold tracking-[-0.04em]">
                  {n.valor}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
