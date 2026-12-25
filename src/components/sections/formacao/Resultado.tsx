import { Eyebrow } from "@/components/ui/eyebrow";
import { Peca } from "@/components/ui/peca";
import { Section } from "@/components/ui/section";
import { type Formacao, formacoes } from "@/content/formacoes";

/** O que a pessoa leva: a peça da formação ao lado da entrega e do que muda depois. */
export function Resultado({ f }: { f: Formacao }) {
  const p = f.pagina!;
  const r = formacoes.detalhe.resultado;
  return (
    <Section tom="marinho-2" id="resultado" className="scroll-mt-[130px]">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-[70px]">
        <div className="border-azul-vivo/40 border shadow-[0_0_90px_-30px_rgba(47,125,255,0.6)]">
          <Peca base={`/cursos/${f.slug}`} alt={f.imagem} />
        </div>
        <div>
          <Eyebrow className="text-azul">{r.kicker}</Eyebrow>
          <h2 className="text-[clamp(28px,3vw,42px)] leading-[1.12] font-bold tracking-[-0.03em]">{f.leva}</h2>
          <p className="eyebrow text-fg-2 mt-10 mb-5 text-[11px]">{r.muda}</p>
          <ul className="border-line border-t">
            {p.muda.map((m) => (
              <li key={m} className="border-line flex gap-4 border-b py-4 text-[16px] leading-[1.55]">
                <span aria-hidden="true" className="text-verde font-bold">
                  ✓
                </span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
