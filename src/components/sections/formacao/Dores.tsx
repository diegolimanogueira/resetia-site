import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { type Formacao, formacoes } from "@/content/formacoes";

/** O ponto de partida: a dor nas palavras de quem sente e as três situações que levam alguém à formação. */
export function Dores({ f }: { f: Formacao }) {
  const p = f.pagina!;
  return (
    <Section tom="marinho-2">
      <div className="container-site">
        <Eyebrow className="text-azul">{formacoes.detalhe.dor}</Eyebrow>
        <h2 className="max-w-[980px] text-[clamp(32px,4.4vw,62px)] leading-[1.05] font-bold tracking-[-0.035em]">
          <span aria-hidden="true" className="text-verde">
            “
          </span>
          {f.dor}
          <span aria-hidden="true" className="text-verde">
            ”
          </span>
        </h2>
        <ol className="mt-[50px] grid gap-[14px] md:grid-cols-3">
          {p.dores.map((d, i) => (
            <li key={d.titulo} className="border-line bg-painel border p-[26px] md:p-[32px]">
              <p className="text-azul text-[13px] font-bold tracking-[.12em]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-[22px] leading-[1.2] font-bold tracking-[-0.02em]">{d.titulo}</h3>
              <p className="text-fg-2 mt-3 text-[15px] leading-[1.65]">{d.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
