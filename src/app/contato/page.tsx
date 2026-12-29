import type { Metadata } from "next";
import { FormularioPedido } from "@/components/sections/contato/FormularioPedido";
import { Section } from "@/components/ui/section";
import { contato } from "@/content/contato";

export const metadata: Metadata = {
  title: contato.seo.title,
  description: contato.seo.description,
  alternates: { canonical: "/contato/" },
  // Página de formulário, aberta pelos botões de vaga, lista de espera e proposta: fora do sitemap e da busca.
  robots: { index: false, follow: true },
};

export default function Contato() {
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Section>
        <FormularioPedido />
      </Section>
    </main>
  );
}
