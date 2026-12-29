import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Section } from "@/components/ui/section";
import { formacoes, formatos, formatosPrincipais } from "@/content/formacoes";
import type { Tom } from "@/content/types";
import { linkPedido } from "@/lib/pedidos";

/** Os três formatos, explicados uma vez: na empresa, turma aberta e oficina de sábado. Sem valores. */
export function Formatos({ tom = "escuro", origem }: { tom?: Tom; origem: string }) {
  const s = formacoes.formatos;
  return (
    <Section tom={tom} id="formatos">
      <div className="container-site">
        <CabecalhoSecao kicker={s.kicker} titulo={s.titulo} lead={s.lead} />
        <div className="grid gap-[14px] md:grid-cols-3">
          {formatosPrincipais.map((id, i) => {
            const f = formatos[id];
            const empresa = id === "in-company";
            const de = `${empresa ? "empresa" : "espera"}-${origem}-${id}`;
            return (
              <article key={id} className="border-line bg-painel flex flex-col border p-[26px] md:p-[36px]">
                <p className="eyebrow text-verde text-[11px]">
                  {String(i + 1).padStart(2, "0")} <span aria-hidden="true">·</span> {f.resumo}
                </p>
                <h3 className="mt-4 mb-4 text-[28px] leading-[1.1] font-bold tracking-[-0.025em]">{f.nome}</h3>
                <p className="text-fg-2 mb-8 text-[15px] leading-[1.7]">{f.texto}</p>
                <div className="border-line mt-auto border-t pt-6">
                  <Botao
                    href={linkPedido(empresa ? "empresa" : "lista", { formato: id, de })}
                    origem={de}
                    variante={empresa ? "primario" : "secundario"}
                    tamanho="sm"
                  >
                    {f.cta}
                  </Botao>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
