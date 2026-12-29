import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { depoimentos } from "@/content/depoimentos";
import { formacoes } from "@/content/formacoes";
import { pendencias, preenchido } from "@/content/pendencias";
import type { Tom } from "@/content/types";

/**
 * Quem já participou: depoimentos reais das avaliações de turma, sem nome de pessoa nem de empresa. A assinatura
 * é o tipo de turma e o tema. Com `destaque` (home), há espaço para um caso com nome, cargo, empresa e um número:
 * ele só aparece quando o Diego preencher os campos em pendencias.ts.
 */
export function Depoimentos({ tom = "escuro", destaque = false }: { tom?: Tom; destaque?: boolean }) {
  const d = formacoes.detalhe.depoimentos;
  const c = pendencias.casoDestaque;
  const comCaso = destaque && preenchido(c.nome, c.cargo, c.empresa, c.numero, c.rotuloNumero, c.texto);
  return (
    <Section tom={tom} id="depoimentos">
      <div className="container-site">
        <Eyebrow className="text-azul">{d.kicker}</Eyebrow>
        <h2 className="display-h2 mb-[50px]">
          <Linhas itens={d.titulo} />
        </h2>
        {comCaso ? (
          <figure
            data-caso-destaque
            className="border-azul/50 bg-painel mb-[14px] grid gap-x-12 gap-y-6 border p-[26px] md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:p-[40px]"
          >
            <p className="flex flex-col gap-2">
              <span className="text-azul text-[clamp(48px,6vw,84px)] leading-none font-bold tracking-[-0.04em]">
                {c.numero}
              </span>
              <span className="text-fg-2 max-w-[22ch] text-[14px] leading-[1.5]">{c.rotuloNumero}</span>
            </p>
            <div>
              <blockquote className="text-fg text-[clamp(18px,1.8vw,22px)] leading-[1.55]">{c.texto}</blockquote>
              <figcaption className="mt-6 text-[14px] leading-[1.5]">
                <span className="block font-bold">{c.nome}</span>
                <span className="text-fg-2 block">
                  {c.cargo}, {c.empresa}
                </span>
              </figcaption>
            </div>
          </figure>
        ) : null}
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
