import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BarraFormacao } from "@/components/sections/formacao/BarraFormacao";
import { ComoParticipar } from "@/components/sections/formacao/ComoParticipar";
import { Dores } from "@/components/sections/formacao/Dores";
import { Programa } from "@/components/sections/formacao/Programa";
import { QuemEnsina } from "@/components/sections/formacao/QuemEnsina";
import { Resultado } from "@/components/sections/formacao/Resultado";
import { TopoFormacao } from "@/components/sections/formacao/TopoFormacao";
import { CardFormacao } from "@/components/sections/shared/CardFormacao";
import { CtaFinal } from "@/components/sections/shared/CtaFinal";
import { Depoimentos } from "@/components/sections/shared/Depoimentos";
import { Perguntas } from "@/components/sections/shared/Perguntas";
import { CabecalhoSecao } from "@/components/ui/cabecalho-secao";
import { Section } from "@/components/ui/section";
import { formacaoPorSlug, formacoes, formacoesComPagina, perguntasDaFormacao } from "@/content/formacoes";
import { linkPedido } from "@/lib/pedidos";

// Export estático: só as formações com página própria existem; qualquer outro slug é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return formacoesComPagina.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/formacoes/[slug]">): Promise<Metadata> {
  const f = formacaoPorSlug((await params).slug);
  if (!f?.seo) return {};
  return { title: f.seo.title, description: f.seo.description, alternates: { canonical: `/formacoes/${f.slug}/` } };
}

/**
 * Página de uma formação no molde longo (26/12): barra fixa com os atalhos e o pedido de vaga; topo com o gancho,
 * as próximas turmas e os fatos; o ponto de partida (as dores); o programa por tema; o que se leva; quem ensina;
 * depoimentos reais; como participar; perguntas; as outras formações e a lista de espera. Tudo em azul-marinho.
 */
export default async function PaginaFormacao({ params }: PageProps<"/formacoes/[slug]">) {
  const f = formacaoPorSlug((await params).slug);
  if (!f?.seo || !f.pagina) notFound();
  const d = formacoes.detalhe;
  const c = formacoes.cta;
  const outras = formacoesComPagina.filter((o) => o.slug !== f.slug);

  return (
    <main data-tom="marinho" className="text-fg bg-(--bg)">
      <BarraFormacao f={f} />
      <TopoFormacao f={f} />
      <Dores f={f} />
      <Programa f={f} />
      <Resultado f={f} />
      <QuemEnsina />
      <Depoimentos tom="marinho-2" />
      <ComoParticipar f={f} />
      <Perguntas
        kicker={d.perguntas.kicker}
        titulo={d.perguntas.titulo}
        itens={perguntasDaFormacao(f)}
        tom="marinho-2"
      />
      <Section tom="marinho">
        <div className="container-site">
          <CabecalhoSecao kicker={d.outras.kicker} titulo={d.outras.titulo} />
          <div className="grid gap-[14px] md:grid-cols-2">
            {outras.map((o) => (
              <CardFormacao key={o.slug} f={o} />
            ))}
          </div>
        </div>
      </Section>
      <CtaFinal
        cta={c}
        origem={`formacao-${f.slug}`}
        tom="marinho-2"
        primario={{
          label: c.botao,
          href: linkPedido("lista", { formacao: f.slug, de: "espera-final" }),
          origem: "espera-final",
        }}
        secundario={{
          label: c.secundario,
          href: linkPedido("empresa", { formacao: f.slug, de: "empresa-final" }),
          origem: "empresa-final",
        }}
      />
    </main>
  );
}
