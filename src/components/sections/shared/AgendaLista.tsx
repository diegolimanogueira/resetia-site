import { type ItemAgenda, agenda } from "@/content/agenda";
import { formacaoPorSlug, mensagemFormacao } from "@/content/formacoes";
import { mensagemMentoria, mentoriaPorId } from "@/content/mentorias";
import { slugCta } from "@/lib/pedidos";
import { cn } from "@/lib/utils";
import { waUrl } from "@/lib/whatsapp";

/** O pedido de cada linha: lista de espera daquela turma ou conversa sobre aquela mentoria. */
function pedido(item: ItemAgenda) {
  const mes = slugCta(item.mes);
  if ("mentoria" in item) {
    return {
      href: waUrl(mensagemMentoria(mentoriaPorId(item.mentoria))),
      origem: `mentoria-${item.mentoria}-${mes}`,
      label: agenda.rotulos.ctaMentoria,
    };
  }
  return {
    href: waUrl(mensagemFormacao(formacaoPorSlug(item.formacao)!, item.formato)),
    origem: `lista-${item.formacao}-${item.formato}-${mes}`,
    label: agenda.rotulos.cta,
  };
}

/**
 * Agenda em linhas: mês, o que é, onde, e o pedido de vaga. Tudo é previsão até o item virar "confirmada".
 * `compacta` (home) junta o local à linha de baixo, para caber em meia largura.
 */
export function AgendaLista({ itens, compacta = false }: { itens: ItemAgenda[]; compacta?: boolean }) {
  const r = agenda.rotulos;
  return (
    <ol className="border-line border-t">
      {itens.map((item) => {
        const p = pedido(item);
        return (
          <li
            key={p.origem}
            className={cn(
              "border-line grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b py-5 md:py-6",
              compacta ? "md:grid-cols-[120px_minmax(0,1fr)_auto]" : "md:grid-cols-[150px_minmax(0,1fr)_190px_auto]",
            )}
          >
            <p className="col-span-2 text-[13px] font-bold tracking-[.12em] uppercase md:col-span-1">
              <span className="text-verde">{item.mes}</span>
            </p>
            <div>
              <p className="text-[19px] leading-[1.25] font-bold tracking-[-0.015em] md:text-[21px]">{item.nome}</p>
              <p className="text-fg-2 mt-1 text-[14px]">
                {item.tipo} <span aria-hidden="true">·</span>{" "}
                <span className={compacta ? undefined : "md:hidden"}>{item.local}</span>
                {compacta ? null : (
                  <span className="hidden md:inline">{item.status === "confirmada" ? r.confirmada : r.previsao}</span>
                )}
              </p>
            </div>
            {compacta ? null : <p className="text-fg hidden text-[15px] md:block">{item.local}</p>}
            <a
              href={p.href}
              target="_blank"
              rel="noopener"
              data-cta={p.origem}
              className="text-verde hover:text-fg inline-flex items-center gap-1.5 text-[14px] font-bold whitespace-nowrap"
            >
              {p.label} <span aria-hidden="true">↗</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
