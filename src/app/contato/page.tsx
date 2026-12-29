import type { Metadata } from "next";
import { FormularioPedido } from "@/components/sections/contato/FormularioPedido";
import { Section } from "@/components/ui/section";
import { contato } from "@/content/contato";
import { formacoes, formatos } from "@/content/formacoes";
import type { CatalogoPedido } from "@/lib/pedidos";

export const metadata: Metadata = {
  title: contato.seo.title,
  description: contato.seo.description,
  alternates: { canonical: "/contato/" },
  // Página de formulário, aberta pelos botões de vaga, lista de espera e proposta: fora do sitemap e da busca.
  robots: { index: false, follow: true },
};

/** Só slug e nome: o formulário roda no navegador e não precisa do resto do conteúdo das formações. */
const catalogo: CatalogoPedido = {
  formacoes: formacoes.lista.map(({ slug, nome }) => ({ slug, nome })),
  formatos: Object.fromEntries(Object.entries(formatos).map(([id, f]) => [id, f.nome])),
};

export default function Contato() {
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Section>
        <FormularioPedido catalogo={catalogo} />
      </Section>
    </main>
  );
}
