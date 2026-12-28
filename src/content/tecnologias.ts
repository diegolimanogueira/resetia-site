import { site } from "./site";
import type { Ferramenta, Link } from "./types";

/** As duas tecnologias próprias: cards da home e página /tecnologias. Não são produtos de consultoria. */
export const ferramentas: Record<
  Ferramenta,
  { tag: string; titulo: string; resumo: string; texto: string; nota: string; site: Link; solucao: Link }
> = {
  spotlite: {
    tag: "Diagnóstico",
    titulo: "Dados antes de decisões.",
    resumo: "Tecnologia de diagnóstico: mostra a maturidade em IA da empresa e onde a IA pode ser aplicada.",
    texto:
      "A Spotlite apoia o diagnóstico de maturidade e oportunidades de IA: levanta as atividades, o que pode ser automatizado e uma estimativa de valor, para ajudar a definir prioridades.",
    nota: "Na Reset: apoia diagnósticos e avaliações aprofundadas, conforme o escopo combinado, e o acompanhamento do RESET Performance.",
    site: { label: site.ctaSpotliteSite, href: site.ferramentas.spotlite },
    solucao: { label: "RESET Performance", href: "/solucoes/performance" },
  },
  fluxa: {
    tag: "Processos",
    titulo: "Processo claro. IA que funciona.",
    resumo: "Tecnologia de mapeamento, documentação e redesenho de processos com inteligência artificial.",
    texto:
      "A Fluxa BPM ajuda a mapear como o trabalho acontece, mostrar os gargalos e propor um novo passo a passo antes de automatizar.",
    nota: "Na Reset: apoia o RESET Processos com IA.",
    site: { label: site.ctaFluxaSite, href: site.ferramentas.fluxa },
    solucao: { label: "RESET Processos com IA", href: "/solucoes/processos-com-ia" },
  },
};

export const tecnologias = {
  hero: {
    kicker: "Tecnologias próprias",
    titulo: ["Tecnologia própria para o diagnóstico", "*e para o redesenho de processos.*"],
    lead: "Spotlite e Fluxa BPM são tecnologias desenvolvidas pela Reset, cada uma com proposta e site próprios. Elas apoiam os projetos da Reset quando é preciso, mas são ferramentas, não serviços de consultoria.",
  },
  separacao: [
    {
      titulo: "Soluções RESET 360",
      texto:
        "As cinco soluções são o trabalho de consultoria da Reset dentro das empresas: pessoas, processos, agentes, regras de uso (governança) e resultados.",
      link: { label: "Ver as soluções", href: "/solucoes" },
    },
    {
      titulo: "Tecnologias próprias",
      texto:
        "Spotlite e Fluxa BPM são ferramentas com proposta e site próprios. Nos projetos, aceleram diagnóstico e redesenho de processos.",
      link: { label: "Ver as tecnologias abaixo", href: "#spotlite" },
    },
  ],
  apoia: "Apoia",
};
