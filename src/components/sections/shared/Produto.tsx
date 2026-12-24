import { Botao } from "@/components/ui/botao";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Linhas } from "@/components/ui/linhas";
import { Section } from "@/components/ui/section";
import { produto } from "@/content/formacoes";
import { waUrl } from "@/lib/whatsapp";

/** O produto digital que já está no ar: os agentes prontos para instalar no Claude. Fica na página Formações. */
export function Produto({ origem }: { origem: string }) {
  const p = produto;
  return (
    <Section tom="contraste" id="produto">
      <div className="container-site grid items-center gap-10 md:grid-cols-2 md:gap-[90px]">
        <div>
          <Eyebrow>{p.kicker}</Eyebrow>
          <p className="text-fg mb-3 text-[15px] font-semibold">{p.nome}</p>
          <h2 className="display-h2 mb-6">
            <Linhas itens={p.titulo} />
          </h2>
          <p className="text-fg-2 mb-8 max-w-[520px] text-[17px] leading-[1.7]">{p.texto}</p>
          <Botao href={waUrl(p.mensagem)} origem={`produto-${origem}`}>
            {p.botao}
          </Botao>
        </div>
        <ul className="border-line border-t">
          {p.itens.map((item, i) => (
            <li key={item} className="border-line flex items-baseline gap-6 border-b py-7">
              <span className="text-verde text-[13px] font-bold tracking-[.12em]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[clamp(24px,2.6vw,36px)] leading-[1.1] font-bold tracking-[-0.03em]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
