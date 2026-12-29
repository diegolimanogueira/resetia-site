import { Botao } from "@/components/ui/botao";
import { Peca } from "@/components/ui/peca";
import { LinkSeta } from "@/components/ui/link-seta";
import { type Formacao, formacoes, formatos, prateleiras } from "@/content/formacoes";
import { pedidoDaOferta } from "@/lib/pedidos";
import { cn } from "@/lib/utils";

/** Os formatos em que a formação acontece, como etiquetas. */
function Etiquetas({ f }: { f: Formacao }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {f.ofertas.map((o) => (
        <li key={o.formato} className="border-line text-fg-2 border px-2.5 py-1 text-[11px] font-semibold uppercase">
          {formatos[o.formato].nome}
        </li>
      ))}
    </ul>
  );
}

/**
 * Card de uma formação com página própria: a peça (o que se leva), nome, a promessa, para quem é e os formatos.
 * `deitado` põe a peça ao lado do texto no desktop (porta de entrada).
 */
export function CardFormacao({ f, deitado = false }: { f: Formacao; deitado?: boolean }) {
  const r = formacoes.rotulos;
  return (
    <article
      className={cn(
        "group border-line bg-painel hover:border-verde/60 flex flex-col border transition-colors",
        deitado && "md:grid md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]",
      )}
    >
      <div className={cn("bg-[#0b0f0e]", deitado && "md:flex md:items-center")}>
        <Peca base={`/cursos/${f.slug}`} alt={f.imagem} />
      </div>
      <div className="flex flex-1 flex-col p-[26px] md:p-[36px]">
        <p className="eyebrow text-verde text-[11px]">{prateleiras[f.prateleira].nome}</p>
        <h3 className="mt-4 text-[clamp(28px,2.6vw,38px)] leading-[1.05] font-bold tracking-[-0.03em]">{f.nome}</h3>
        <p className="text-fg mt-2 text-[17px] font-semibold">{f.subtitulo}</p>
        <p className="text-fg-2 mt-5 text-[16px] leading-[1.65]">{f.promessa}</p>
        <p className="text-fg-2 mt-3 mb-7 text-[14px] leading-[1.6]">{f.paraQuem}</p>
        <div className="mt-auto flex flex-col gap-6">
          <Etiquetas f={f} />
          <LinkSeta href={`/formacoes/${f.slug}`} seta="→">
            {r.conhecer}
          </LinkSeta>
        </div>
      </div>
    </article>
  );
}

/** Formação sob demanda, sem página própria: o card traz a ementa macro, a entrega e o pedido pelo WhatsApp. */
export function CardSobDemanda({ f }: { f: Formacao }) {
  const r = formacoes.rotulos;
  const oferta = f.ofertas[0]!;
  return (
    <article id={f.slug} className="border-line bg-painel flex scroll-mt-24 flex-col border">
      <Peca base={`/cursos/${f.slug}`} alt={f.imagem} />
      <div className="flex flex-1 flex-col p-[26px] md:p-[32px]">
        <h3 className="text-[24px] leading-[1.12] font-bold tracking-[-0.02em]">{f.nome}</h3>
        <p className="text-fg mt-2 text-[15px] font-semibold">{f.subtitulo}</p>
        <p className="text-fg-2 mt-4 text-[15px] leading-[1.65]">{f.paraQuem}</p>
        <p className="eyebrow text-fg-2 mt-7 mb-3 text-[11px]">{r.temas}</p>
        <ul className="text-fg mb-6 flex flex-col gap-2 text-[14px] leading-[1.5]">
          {f.temas.map((t) => (
            <li key={t} className="flex gap-2.5">
              <span aria-hidden="true" className="bg-verde-vivo mt-[8px] size-[5px] shrink-0 rounded-full" />
              {t}
            </li>
          ))}
        </ul>
        <p className="border-verde text-fg mb-7 border-l-2 pl-4 text-[14px] leading-[1.6]">
          <span className="text-fg-2">{r.leva}: </span>
          {f.leva}
        </p>
        <div className="mt-auto">
          <Botao
            href={pedidoDaOferta(f, oferta.formato, `lista-${f.slug}-${oferta.formato}`)}
            origem={`lista-${f.slug}-${oferta.formato}`}
            variante="secundario"
            tamanho="sm"
          >
            {formatos[oferta.formato].cta}
          </Botao>
        </div>
      </div>
    </article>
  );
}
