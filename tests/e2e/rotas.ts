import { agenda } from "@/content/agenda";
import { contato } from "@/content/contato";
import { formacaoPorSlug, formacoes } from "@/content/formacoes";
import { mentorias } from "@/content/mentorias";
import { simulador } from "@/content/simulador";
import { nav, seo } from "@/content/site";
import { seoSolucao, solucaoPorSlug } from "@/content/solucoes";

/** Uma solução representa as cinco (mesmo template) nos testes por rota: SEO, axe, visual, CTAs. */
const champions = solucaoPorSlug("ai-champions")!;
/** Uma formação representa as três com página própria. */
const lideres = formacaoPorSlug("ia-para-lideres")!;

/**
 * Páginas públicas. `semIndice` marca as que ficam fora do menu e do sitemap (noindex): a que saiu no site de
 * 2027 e o formulário de contato. Seguem no ar e nos testes de acessibilidade, visual e CTAs.
 */
export const rotas: readonly { nome: string; caminho: string; titulo: string; semIndice?: true }[] = [
  { nome: "home", caminho: "/", titulo: seo.home.title },
  { nome: "formacoes", caminho: "/formacoes/", titulo: formacoes.seo.title },
  { nome: "formacao-ia-para-lideres", caminho: "/formacoes/ia-para-lideres/", titulo: lideres.seo!.title },
  { nome: "solucoes", caminho: "/solucoes/", titulo: seo.solucoes.title },
  { nome: "solucao-ai-champions", caminho: "/solucoes/ai-champions/", titulo: seoSolucao(champions).title },
  { nome: "mentorias", caminho: "/mentorias/", titulo: mentorias.seo.title },
  { nome: "agenda", caminho: "/agenda/", titulo: agenda.seo.title },
  { nome: "simulador", caminho: "/simulador/", titulo: simulador.seo.title },
  { nome: "agentes-de-ia", caminho: "/agentes-de-ia/", titulo: seo.agentes.title },
  { nome: "tecnologias", caminho: "/tecnologias/", titulo: seo.tecnologias.title, semIndice: true },
  { nome: "sobre", caminho: "/sobre/", titulo: seo.sobre.title },
  { nome: "ai-score", caminho: "/ai-score/", titulo: seo.aiScore.title },
  { nome: "diagnostico-gratuito", caminho: "/diagnostico-gratuito/", titulo: seo.diagnostico.title },
  { nome: "contato", caminho: "/contato/", titulo: contato.seo.title, semIndice: true },
  { nome: "privacidade", caminho: "/privacidade/", titulo: seo.privacidade.title },
];

export const linksNav = nav;
