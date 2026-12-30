import type { Metadata } from "next";
import { Admin } from "@/components/admin/Admin";
import { admin } from "@/content/admin";
import { formacoes, formatos } from "@/content/formacoes";
import { solucoes } from "@/content/solucoes";

export const metadata: Metadata = {
  title: admin.seo.title,
  robots: { index: false, follow: false },
};

/**
 * Mini CRM do RESET AI Score. A página é estática e pública; os dados só aparecem para quem entra com
 * um usuário cadastrado em public.site_admins (RLS no Supabase). Fora do menu, do rodapé e do sitemap.
 */
export default function PaginaAdmin() {
  const nomesSolucoes = Object.fromEntries(solucoes.lista.map((s) => [s.slug, s.nome]));
  // Nomes das formações e dos formatos, para a lista de pedidos: só o nome, sem o conteúdo das formações.
  const nomesPedidos = {
    ...Object.fromEntries(formacoes.lista.map((f) => [f.slug, f.nome])),
    ...Object.fromEntries(Object.entries(formatos).map(([id, f]) => [id, f.nome])),
  };
  return (
    <main data-tom="carvao" className="text-fg bg-(--bg)">
      <Admin nomesSolucoes={nomesSolucoes} nomesPedidos={nomesPedidos} />
    </main>
  );
}
