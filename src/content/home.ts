import { site } from "./site";
import type { CenaId, Link } from "./types";

/**
 * Home de 2027 (plano de 24/12/2026). Tese: especialista em Claude para negócios, que forma líderes e Champions
 * e deixa a IA rodando, com resultado medido. Bandeira do ano: liderar pessoas e agentes de IA.
 * Títulos em linhas; *trecho* = destaque verde.
 */
export const home = {
  hero: {
    eyebrow: site.assinatura,
    titulo: ["Lidere *pessoas*", "*e agentes de IA.*"],
    lead: "A Reset IA forma líderes e Champions e deixa a IA rodando na empresa, com resultado medido. Especialista em Claude para negócios.",
    ctaPrimario: { label: "Ver as formações de 2027", href: "/formacoes/" } satisfies Link,
    ctaSecundario: "Falar com a Reset",
    /** O que a empresa encontra aqui, em três palavras. */
    pilulas: ["Líderes", "Champions", "Agentes em produção"],
  },
  /** Prova de credibilidade validada pelo Diego (equipes treinadas). */
  prova: {
    antes: "Equipes treinadas em empresas como",
    empresas: ["IEL", "Fortes Tecnologia", "FortesPay", "Somapay", "Longevidade Saudável"],
    depois: "entre outras.",
  },
  /** As duas dores que abrem as formações do carro-chefe, nas palavras de quem sente. */
  dores: {
    kicker: "Onde a IA trava nas empresas",
    titulo: ["A ferramenta chegou.", "*Faltou combinar o jogo.*"],
    itens: [
      {
        quem: "Quem lidera diz",
        frase: "O time já usa IA e ninguém combinou como.",
        resposta: "O líder aprende a refazer a própria rotina com IA e a ser o dono da IA e dos agentes do time.",
        link: { label: "IA para Líderes", href: "/formacoes/ia-para-lideres" },
      },
      {
        quem: "Quem conhece o processo diz",
        frase: "A ideia é boa, mas para na fila da TI.",
        resposta: "Quem conhece o processo por dentro aprende a construir a solução da área com o Claude.",
        link: { label: "Champions de IA", href: "/formacoes/champions-de-ia" },
      },
    ] satisfies Array<{ quem: string; frase: string; resposta: string; link: Link }>,
  },
  /** Uma oferta, três camadas: liderança, time e operação. A empresa pode entrar por qualquer uma. */
  camadas: {
    kicker: "Como a Reset trabalha",
    titulo: ["Uma oferta.", "*Três camadas.*"],
    lead: "A IA só vira resultado quando a liderança decide, o time constrói e alguém mantém tudo rodando. A empresa pode entrar por qualquer uma das três.",
    itens: [
      {
        num: "01",
        nome: "Liderança",
        frase: "Quem decide aprende a decidir com IA.",
        texto:
          "Diretores, gerentes e coordenadores refazem a própria rotina com IA e saem com um plano de 90 dias para a área.",
        programa: "IA para Líderes",
      },
      {
        num: "02",
        nome: "Time",
        frase: "Quem conhece o processo constrói a solução.",
        texto:
          "Os Champions constroem as soluções da área com o Claude. O restante do time aprende a usar IA com segurança no dia a dia.",
        programa: "Champions de IA e Letramento por área",
      },
      {
        num: "03",
        nome: "Operação",
        frase: "A IA continua rodando depois do curso.",
        texto: "Agentes em produção, comitê mensal e atualização a cada trimestre, com indicador acompanhado.",
        programa: "Agentes e Performance",
      },
    ] satisfies Array<{ num: string; nome: string; frase: string; texto: string; programa: string }>,
    rotuloPrograma: "Programa:",
    cena: "camadas" as CenaId,
    link: { label: "Ver o trabalho com empresas", href: "/solucoes" } satisfies Link,
  },
  formacoes: {
    kicker: "Formações 2027",
    titulo: ["Seis formações.", "*Três prateleiras.*"],
    lead: "Duas puxam o ano, uma abre a porta e três acontecem dentro das empresas.",
    link: { label: "Ver todas as formações", href: "/formacoes" } satisfies Link,
  },
  /** Mentorias e palestra, lado a lado. */
  mentorias: {
    kicker: "Mentorias",
    titulo: "Depois da sala, o trabalho continua.",
    texto:
      "Quatro mentorias, da individual para executivos à de quem quer dar treinamento de IA. Entrada por conversa.",
    link: { label: "Conhecer as mentorias", href: "/mentorias" } satisfies Link,
    cena: "mentoria" as CenaId,
  },
  palestra: {
    kicker: "Palestra",
    titulo: "IA em 2027: o que é fato, o que é previsão e o que decidir agora.",
    texto:
      "Para reunião de diretoria, convenção e entidade de classe. Sem futurologia: o que já mudou no trabalho e as decisões que cabem ao líder neste ano.",
    botao: "Levar a palestra",
    mensagem: "Olá! Quero levar a palestra “IA em 2027” para um evento.",
    cena: "sala" as CenaId,
  },
  /** Produto digital no ar. Sem preço e sem link de compra até o Diego informar a página de venda. */
  produto: {
    kicker: "Para começar hoje",
    nome: "Projetos e Processos em Ordem",
    titulo: ["Doze agentes prontos", "*para o seu Claude.*"],
    texto:
      "Um pacote para quem cuida de projetos e de processos: você instala no Claude e passa a abrir projeto, acompanhar status e mapear processo com a ajuda dos agentes.",
    itens: ["12 agentes para o Claude", "4 aulas", "Atualizações por 12 meses"],
    botao: "Quero o Projetos e Processos em Ordem",
    mensagem: "Olá! Quero saber como comprar o Projetos e Processos em Ordem.",
  },
  /** Quem conduz as formações: a bio autorizada do Diego, com os números dela. */
  quemConduz: {
    kicker: "Quem conduz",
    titulo: ["Feito por quem faz isso", "*dentro de uma empresa grande.*"],
    numeros: [
      { valor: "250", rotulo: "Champions no programa Champions de IA da Unimed CNU" },
      { valor: "+100", rotulo: "líderes no programa IA para Líderes da Unimed CNU" },
      { valor: "+15", rotulo: "anos em tecnologia" },
    ],
    link: { label: "Conheça a Reset", href: "/sobre" } satisfies Link,
  },
  /** RESET AI Score: o caminho para a empresa que ainda não sabe por onde começar. */
  scan: {
    kicker: "RESET AI Score",
    titulo: ["Não sabe por onde", "*a sua empresa começa?*"],
    lead: "Descubra gratuitamente o nível de maturidade em IA da sua empresa: nota de 0 a 100, seis dimensões avaliadas e os próximos passos para evoluir.",
    nota: "Gratuito • 5 minutos • Resultado imediato",
    link: { label: "Como funciona o AI Score", href: "/ai-score" } satisfies Link,
  },
  cta: {
    kicker: "2027 começa aqui",
    titulo: ["O seu time já usa IA.", "*Falta alguém liderar.*"],
    apoio: "Entre na lista de espera das turmas ou leve uma formação para a sua empresa.",
    botao: "Entrar na lista de espera",
  },
  /** Aviso das imagens: são ilustrações, não fotos de aula nem de cliente. */
  avisoImagens: "As imagens deste site são ilustrações geradas por IA.",
};
