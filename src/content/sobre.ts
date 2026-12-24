import { home } from "./home";
import { site } from "./site";
import { ctaPadrao } from "./solucoes";
import type { Link } from "./types";

interface Fundador {
  nome: string;
  cargo: string;
  descricao: string;
  link: Link;
  /** Sem foto, mostra o monograma no mesmo espaço. */
  foto?: { base: string; alt: string };
  monograma: string;
}

export const sobre = {
  hero: {
    kicker: "Sobre a Reset",
    titulo: ["Duas experiências.", "*Uma visão de futuro.*"],
    lead: "A tecnologia transforma possibilidades. A visão de negócio transforma possibilidades em resultados.",
    apoio:
      "A Reset une quem forma líderes e Champions dentro de empresas à experiência executiva em Marketing, Vendas e crescimento.",
  },
  historia: {
    kicker: "Nossa história",
    titulo: ["De treinamentos", "*à transformação.*"],
    paragrafos: [
      "A Reset começou formando equipes para usar inteligência artificial no trabalho do dia a dia. Hoje o trabalho tem três camadas: a liderança, o time e a operação.",
      "Formamos os líderes que decidem, os Champions que constroem as soluções da área e deixamos os agentes rodando, com indicador acompanhado. A ferramenta principal é o Claude.",
      "Acreditamos que o potencial da IA está em transformar rotinas e ampliar a capacidade das pessoas, não em contratar mais uma plataforma.",
    ],
    prova: home.prova,
  },
  proposta: {
    kicker: "Proposta de valor",
    titulo: [
      "A Reset não vende curso solto nem sistema sob medida.",
      "*Forma líderes e Champions e deixa a IA rodando, com resultado medido.*",
    ],
  },
  fundadores: {
    kicker: "Quem está por trás",
    titulo: ["Visões complementares.", "*Uma só direção.*"],
    pessoas: [
      {
        nome: site.fundadores.elida.nome,
        cargo: site.fundadores.elida.cargo,
        descricao:
          "Especialista em marketing e crescimento, com experiência em estratégias de geração de demanda e receita. Atua na conexão entre marketing e negócios para impulsionar o crescimento das empresas.",
        link: { label: "Ver LinkedIn", href: site.fundadores.elida.linkedin },
        foto: { base: "/brand/elida", alt: "Élida Almeida, co-founder e CEO da Reset IA" },
        monograma: "ÉA",
      },
      {
        nome: site.fundadores.diego.nome,
        cargo: site.fundadores.diego.cargo,
        /** Bio autorizada da fonte oficial de vendas (Unimed CNU só em bio, proposta e página de vendas). */
        descricao:
          "Founder da Reset IA, FDE (Forward Deployed Engineer) na Unimed CNU e especialista em IA para negócios. Está à frente, na Unimed CNU, dos programas Champions de IA, com 250 Champions, e IA para Líderes, com mais de 100 líderes. Tem mais de 15 anos em tecnologia.",
        link: { label: "Ver LinkedIn", href: site.fundadores.diego.linkedin },
        foto: { base: "/brand/diego", alt: "Diego Nogueira, co-founder e CTO da Reset IA" },
        monograma: "DN",
      },
    ] satisfies Fundador[],
  },
  fechamento: {
    titulo: [
      "Élida entende os desafios de crescimento do negócio.",
      "*Diego forma as pessoas que resolvem esses desafios com IA.*",
    ],
    texto:
      "Juntos, conectam estratégia, pessoas, processos e IA para que a empresa use a tecnologia no trabalho de todo dia.",
  },
  cta: ctaPadrao,
};
