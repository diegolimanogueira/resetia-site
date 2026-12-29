import { DetalhesTurma } from "@/components/sections/shared/DetalhesTurma";
import { LinkPedido } from "@/components/sections/shared/LinkPedido";
import { type ItemAgenda, agenda } from "@/content/agenda";
import { mensagemMentoria, mentoriaPorId } from "@/content/mentorias";
import { linkPedido, slugCta } from "@/lib/pedidos";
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
  const origem = `lista-${item.formacao}-${item.formato}-${mes}`;
  return {
    href: linkPedido("lista", { formacao: item.formacao, formato: item.formato, de: origem }),
    origem,
    label: agenda.rotulos.cta,
  };
}

/**
 * Agenda em linhas: mês, o que é, onde, e o pedido de vaga. Tudo é previsão até o item virar "confirmada".
 */
export function AgendaLista({ itens }: { itens: ItemAgenda[] }) {
  const r = agenda.rotulos;
  return (
    <ol className="border-line border-t">
      {itens.map((item) => {
        const p = pedido(item);
        return (
          <li
            key={p.origem}
            className="border-line grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b py-5 md:grid-cols-[150px_minmax(0,1fr)_190px_auto] md:py-6"
          >
            <p className="col-span-2 text-[13px] font-bold tracking-[.12em] uppercase md:col-span-1">
              <span className="text-verde">{item.mes}</span>
            </p>
            <div>
              <p className="text-[19px] leading-[1.25] font-bold tracking-[-0.015em] md:text-[21px]">{item.nome}</p>
              <p className="text-fg-2 mt-1 text-[14px]">
                {item.tipo} <span aria-hidden="true">·</span> <span className="md:hidden">{item.local}</span>
                <span className="hidden md:inline">{item.status === "confirmada" ? r.confirmada : r.previsao}</span>
              </p>
              <DetalhesTurma item={item} className="mt-2" />
            </div>
            <p className="text-fg hidden text-[15px] md:block">{item.local}</p>
            <LinkPedido href={p.href} origem={p.origem}>
              {p.label}
            </LinkPedido>
          </li>
        );
      })}
    </ol>
  );
}
