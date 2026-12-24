import { site } from "./site";
import type { AreaId, CenaId, IconeId, Link } from "./types";

/**
 * Home de 2027 (plano de 24/12/2026). Tese: especialista em Claude para negócios, que forma líderes e Champions
 * e deixa a IA rodando, com resultado medido. Bandeira do ano: liderar pessoas e agentes de IA.
 * Títulos em linhas; *trecho* = destaque verde.
 *
 * Home enxuta (pedido do Diego em 24/12: "nada de site gigante"): nove blocos, contando a dobra pequena das entregas. Mentorias, agenda, formatos e
 * perguntas ficam nas páginas próprias; a palestra em Para empresas e o produto digital em Formações.
 *
 * A Reset não é só formação: também desenvolve agentes para Marketing, Vendas e Customer Success. Isso aparece
 * no hero e no chamado `agentes`, dentro da seção do simulador (sem bloco novo).
 */
export const home = {
  hero: {
    eyebrow: site.assinatura,
    titulo: ["Lidere *pessoas*", "*e agentes de IA.*"],
    lead: "A Reset IA forma líderes e Champions e desenvolve agentes de IA para Marketing, Vendas e Customer Success, com resultado medido. Especialista em Claude para negócios.",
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
  /**
   * Chamado para os agentes por área, logo abaixo do simulador. Papéis e textos vêm da home anterior (validados
   * pelo Diego em 18/11); cada item abre o catálogo já filtrado.
   */
  agentes: {
    kicker: "Também desenvolvemos",
    titulo: "Agentes de IA para Marketing, Vendas e Customer Success.",
    itens: [
      {
        area: "marketing",
        papel: "Atrair e gerar oportunidades",
        texto: "Mais inteligência para criar, atrair, analisar e gerar demanda.",
      },
      {
        area: "vendas",
        papel: "Converter e aumentar receita",
        texto: "Mais capacidade comercial para qualificar, converter e expandir.",
      },
      {
        area: "customer-success",
        papel: "Reter, fidelizar e expandir",
        texto: "Experiências melhores para reter, relacionar e crescer.",
      },
    ] satisfies Array<{ area: AreaId; papel: string; texto: string }>,
    link: { label: "Ver as 30 aplicações de agentes", href: "/agentes-de-ia" } satisfies Link,
  },
  /**
   * Dobra pequena: o que a Reset já desenvolveu e está em produção em empresas (pedido do Diego em 24/12). Regra
   * dele: nunca dizer para qual empresa foi cada entrega, nem por nome, nem por print com marca. Os três nomes
   * são dele; as descrições são um rascunho, para ele revisar.
   */
  entregas: {
    kicker: "O que já desenvolvemos",
    titulo: ["Já entregue.", "*Em produção nas empresas.*"],
    itens: [
      {
        icone: "agentes",
        nome: "Fábrica de agentes de IA",
        texto: "Agentes prontos para rotinas de vendas, atendimento e gestão, implantados e operados pela Reset.",
      },
      {
        icone: "diagnostico",
        nome: "Agente de diagnóstico",
        texto: "Conduz as perguntas, avalia as respostas e entrega o diagnóstico com os próximos passos.",
      },
      {
        icone: "eventos",
        nome: "Plataforma de eventos",
        texto: "Reúne em um só lugar a organização e o acompanhamento dos eventos da empresa.",
      },
    ] satisfies Array<{ icone: IconeId; nome: string; texto: string }>,
  },
  formacoes: {
    kicker: "Formações 2027",
    titulo: ["Seis formações.", "*Três prateleiras.*"],
    lead: "Duas puxam o ano, uma abre a porta e três acontecem dentro das empresas.",
    link: { label: "Ver todas as formações", href: "/formacoes" } satisfies Link,
  },
  /**
   * Quem está por trás: a Élida e o Diego, lado a lado, com as bios da página Sobre (o título da seção também vem
   * de lá). Os números são os da bio autorizada do Diego.
   */
  quemConduz: {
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
