import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { depoimentos } from "@/content/depoimentos";
import { formacoes } from "@/content/formacoes";
import type { Tom } from "@/content/types";

/**
 * Quem já participou: depoimentos reais das avaliações de turma, sem nome de pessoa nem de empresa. A assinatura
 * é o tipo de turma e o tema.
 */
export function Depoimentos({ tom = "escuro" }: { tom?: Tom }) {
  const d = formacoes.detalhe.depoimentos;
  return (
    <Section tom={tom} id="depoimentos">
      <div className="container-site">
        <Eyebrow className="text-azul">{d.kicker}</Eyebrow>
        <h2 className="display-h2 mb-[50px]">
          <Linhas itens={d.titulo} />
        </h2>
        <ul className="grid gap-[14px] md:grid-cols-3">
          {depoimentos.map((dep) => (
            <li key={dep.texto}>
              <figure className="border-line bg-painel flex h-full flex-col border p-[26px] md:p-[32px]">
                <span aria-hidden="true" className="text-azul text-[54px] leading-[.6] font-bold">
                  “
                </span>
                <blockquote className="text-fg mt-4 text-[17px] leading-[1.6]">{dep.texto}</blockquote>
                <figcaption className="mt-auto pt-7 text-[14px] leading-[1.5]">
                  <span className="border-line block border-t pt-5 font-bold">{dep.quem}</span>
                  <span className="text-fg-2 block">{dep.turma}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="text-fg-2 mt-8 text-[13px] leading-[1.6]">{d.nota}</p>
      </div>
    </Section>
  );
}
