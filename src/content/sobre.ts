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
    lead: "A Reset junta duas experiências: tecnologia e negócios.",
    apoio:
      "De um lado, quem forma líderes e equipes para usar IA dentro das empresas. Do outro, a experiência executiva em Marketing, Vendas e crescimento.",
  },
  historia: {
    kicker: "Nossa história",
    titulo: ["De treinamentos", "*à transformação.*"],
    paragrafos: [
      "A Reset começou formando equipes para usar inteligência artificial no trabalho do dia a dia. Hoje o trabalho tem três frentes: a liderança, o time e a operação.",
      "Formamos os líderes que decidem e os Champions, as pessoas que constroem as soluções de cada área. Também desenvolvemos agentes de IA e mantemos tudo funcionando, com o resultado medido. A ferramenta principal é o Claude.",
      "Acreditamos que o potencial da IA está em transformar rotinas e ampliar a capacidade das pessoas, não em contratar mais uma plataforma.",
    ],
    prova: home.prova,
  },
  proposta: {
    kicker: "Proposta de valor",
    titulo: [
      "A Reset não entrega só um curso.",
      "*Forma as pessoas, constrói as soluções de IA e acompanha o resultado.*",
    ],
  },
  fundadores: {
    kicker: "Quem está por trás",
    titulo: ["Visões complementares.", "*Uma só direção.*"],
    pessoas: [
      {
        nome: site.fundadores.diego.nome,
        cargo: site.fundadores.diego.cargo,
        /**
         * Bio do Diego. Regra dele (26/12): nada sobre o emprego atual dele, nem o nome, nem o setor, nem os números
         * de lá. Entram a trajetória anterior (texto dele, de 29/12) e os projetos feitos como consultor, pela Reset,
         * sem dizer para qual cliente. Em 29/12 ele confirmou de novo: a frase sobre o emprego atual não entra.
         */
        descricao:
          "Founder da Reset IA e especialista em IA para negócios. Há mais de 15 anos em tecnologia, atua em desenvolvimento, projetos e processos, com trajetória em Fortes Tecnologia, Nestlé e RD Station. Como consultor, formou líderes e Champions dentro de empresas, escreveu a política de uso de IA que a diretoria aprovou e colocou agentes de IA em produção.",
        link: { label: "Ver LinkedIn", href: site.fundadores.diego.linkedin },
        foto: { base: "/brand/diego", alt: "Diego Nogueira, founder da Reset IA" },
        monograma: "DN",
      },
      {
        nome: site.fundadores.elida.nome,
        cargo: site.fundadores.elida.cargo,
        /** Bio atual. Faltam dois fatos concretos, que o Diego vai fornecer: ver pendencias.elida. */
        descricao:
          "Especialista em marketing e crescimento, com experiência em estratégias de geração de demanda e receita. Atua na conexão entre marketing e negócios para impulsionar o crescimento das empresas.",
        link: { label: "Ver LinkedIn", href: site.fundadores.elida.linkedin },
        foto: { base: "/brand/elida", alt: "Élida Almeida, co-founder da Reset IA" },
        monograma: "ÉA",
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
