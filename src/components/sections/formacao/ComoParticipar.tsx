import { AgendaLista } from "@/components/sections/shared/AgendaLista";
import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { agenda } from "@/content/agenda";
import { type Formacao, formacoes, formatos } from "@/content/formacoes";
import { pedidoDaOferta } from "@/lib/pedidos";
import { cn } from "@/lib/utils";

/**
 * Como participar: os formatos da própria formação, cada um com o seu pedido, e a previsão dela na agenda.
 * Sem valores: o preço é combinado na conversa.
 */
export function ComoParticipar({ f }: { f: Formacao }) {
  const d = formacoes.detalhe;
  const naAgenda = agenda.itens.filter((i) => "formacao" in i && i.formacao === f.slug);
  return (
    <Section tom="marinho" id="formatos" className="scroll-mt-[130px]">
      <div className="container-site">
        <CabecalhoSecao kicker={d.formatos.kicker} titulo={d.formatos.titulo} />
        <div className={cn("grid gap-[14px]", f.ofertas.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {f.ofertas.map((o, i) => {
            const formato = formatos[o.formato];
            return (
              <article
                key={o.formato}
                className={cn(
                  "bg-painel flex flex-col border p-[26px] md:p-[34px]",
                  i === 0 ? "border-verde/55" : "border-line",
                )}
              >
                <p className="eyebrow text-azul text-[11px]">{formato.resumo}</p>
                <h3 className="mt-4 text-[28px] leading-[1.1] font-bold tracking-[-0.025em]">{formato.nome}</h3>
                <p className="text-fg mt-3 text-[16px] font-semibold">{o.detalhe}</p>
                <p className="text-fg-2 mt-4 mb-8 text-[15px] leading-[1.7]">{formato.texto}</p>
                <div className="border-line mt-auto border-t pt-6">
                  <Botao
                    href={pedidoDaOferta(f, o.formato, `lista-${f.slug}-${o.formato}`)}
                    origem={`lista-${f.slug}-${o.formato}`}
                    variante={i === 0 ? "primario" : "secundario"}
                    tamanho="sm"
                  >
                    {formato.cta}
                  </Botao>
                </div>
              </article>
            );
          })}
        </div>
        {naAgenda.length > 0 ? (
          <div className="mt-[70px]">
            <p className="eyebrow text-azul mb-3">{d.agenda.kicker}</p>
            <p className="text-fg-2 mb-8 max-w-[560px] text-[15px] leading-[1.6]">{agenda.aviso}</p>
            <AgendaLista itens={naAgenda} />
            <LinkSeta href={agenda.link.href} seta="→" className="mt-8">
              {agenda.link.label}
            </LinkSeta>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
