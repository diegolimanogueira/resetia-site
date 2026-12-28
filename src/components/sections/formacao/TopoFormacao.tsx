import { Botao } from "@/components/ui/botao";
import { Linhas } from "@/components/ui/linhas";
import { LinkSeta } from "@/components/ui/link-seta";
import { Section } from "@/components/ui/section";
import { type ItemAgenda, agenda } from "@/content/agenda";
import { type Formacao, formacoes, mensagemFormacao, prateleiras } from "@/content/formacoes";
import { slugCta } from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

type Turma = Extract<ItemAgenda, { formacao: string }>;

/** Cartão do topo: as próximas turmas previstas da formação, cada uma com o pedido de vaga. */
function ProximasTurmas({ f, turmas }: { f: Formacao; turmas: Turma[] }) {
  const t = formacoes.detalhe.turmas;
  const empresa = f.ofertas.some((o) => o.formato === "in-company");
  return (
    <aside className="border-azul-vivo/45 bg-painel relative border p-[24px] shadow-[0_0_80px_-20px_rgba(47,125,255,0.55)] md:p-[30px]">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[19px] font-bold tracking-[-0.015em]">{t.titulo}</h2>
        <p className="border-azul/50 text-azul border px-2.5 py-1 text-[11px] font-semibold tracking-[.1em] uppercase">
          {t.selo}
        </p>
      </div>
      <ol className="border-line mt-5 border-t">
        {turmas.map((i) => (
          <li
            key={`${i.mes}-${i.formato}`}
            className="border-line flex items-center justify-between gap-4 border-b py-4"
          >
            <div>
              <p className="text-azul text-[12px] font-bold tracking-[.12em] uppercase">{i.mes}</p>
              <p className="mt-1 text-[16px] leading-[1.3] font-semibold">
                {i.tipo} <span aria-hidden="true">·</span> {i.local}
              </p>
            </div>
            <a
              href={waUrl(mensagemFormacao(f, i.formato))}
              target="_blank"
              rel="noopener"
              data-cta={`lista-${f.slug}-${i.formato}-${slugCta(i.mes)}-topo`}
              className="text-verde hover:text-fg text-[14px] font-bold whitespace-nowrap"
            >
              {formacoes.detalhe.vaga} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="text-fg-2 mt-5 text-[13px] leading-[1.6]">
        {t.nota}
        {empresa ? ` ${t.empresa}` : ""}
      </p>
    </aside>
  );
}

/**
 * Topo da página de uma formação: o nome, o gancho, a frase de apoio e os dois pedidos; ao lado, as próximas
 * turmas; embaixo, a faixa de fatos. Fundo marinho com brilho azul e verde.
 */
export function TopoFormacao({ f }: { f: Formacao }) {
  const p = f.pagina!;
  const c = formacoes.cta;
  const r = formacoes.rotulos;
  const turmas = agenda.itens.filter((i): i is Turma => "formacao" in i && i.formacao === f.slug);
  const empresa = f.ofertas.some((o) => o.formato === "in-company");
  return (
    <Section tom="marinho" espaco="nenhum" className="border-line overflow-hidden border-b pt-[56px] md:pt-[84px]">
      <div aria-hidden="true" className="brilho bg-azul-vivo/40 top-[-18%] right-[-8%] size-[min(620px,80vw)]" />
      <div
        aria-hidden="true"
        className="brilho bg-verde/18 bottom-[-22%] left-[-12%] size-[min(520px,70vw)] [animation-direction:alternate-reverse]"
      />
      <div aria-hidden="true" className="grade pointer-events-none absolute inset-0" />
      <div className="container-site relative grid items-center gap-12 md:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] md:gap-16">
        <div>
          <LinkSeta href={r.todas.href} voltar className="hover:text-azul mb-8">
            {r.todas.label}
          </LinkSeta>
          <h1>
            <span className="border-azul/50 text-azul mb-7 inline-flex items-center gap-2.5 border px-3 py-1.5 text-[12px] font-semibold tracking-[.14em] uppercase">
              <span aria-hidden="true" className="bg-verde size-[7px] rounded-full" />
              {f.nome}
            </span>{" "}
            <span className="block text-[clamp(38px,5.2vw,76px)] leading-[1.02] font-bold tracking-[-0.038em] [&_em]:text-(--verde-titulo) [&_em]:not-italic">
              <Linhas itens={p.gancho} />
            </span>
          </h1>
          <p className="text-fg-2 mt-7 max-w-[620px] text-[clamp(18px,1.7vw,21px)] leading-[1.55]">{p.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Botao href={waUrl(mensagemFormacao(f))} origem={`lista-${f.slug}`}>
              {c.botao}
            </Botao>
            {empresa ? (
              <Botao
                href={waUrl(mensagemFormacao(f, "in-company"))}
                origem={`lista-${f.slug}-in-company-topo`}
                variante="secundario"
              >
                {c.secundario}
              </Botao>
            ) : null}
          </div>
          <p className="text-fg-2 mt-7 text-[13px] font-semibold">
            {prateleiras[f.prateleira].nome} <span aria-hidden="true">·</span> {formacoes.assinatura}
          </p>
        </div>
        <ProximasTurmas f={f} turmas={turmas} />
      </div>
      <dl className="container-site border-line relative mt-[56px] grid grid-cols-2 border-t md:mt-[76px] md:grid-cols-4">
        {p.fatos.map((fato) => (
          <div
            key={fato.rotulo}
            className="border-line flex flex-col-reverse justify-end gap-2 py-7 pr-5 md:py-9 md:pr-6 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8 [&:nth-child(even)]:border-l [&:nth-child(even)]:pl-5 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0"
          >
            <dt className="text-fg-2 text-[14px] leading-[1.45]">{fato.rotulo}</dt>
            <dd className="text-azul text-[clamp(30px,3.4vw,46px)] leading-none font-bold tracking-[-0.035em]">
              {fato.valor}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
