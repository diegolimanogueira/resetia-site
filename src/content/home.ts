import { site } from "./site";
import type { AreaId, CenaId, Link } from "./types";

/**
 * Home de 2027 (plano de 24/12/2026). Tese: especialista em Claude para negócios, que forma líderes e Champions
 * e deixa a IA rodando, com resultado medido. Bandeira do ano: liderar pessoas e agentes de IA.
 * Títulos em linhas; *trecho* = destaque verde.
 *
 * Home enxuta (pedido do Diego em 24/12: "nada de site gigante"): dez blocos, contando a dobra pequena das entregas e os depoimentos (29/12). Mentorias, agenda, formatos e
 * perguntas ficam nas páginas próprias; a palestra em Para empresas e o produto digital em Formações.
 *
 * A Reset não é só formação: também desenvolve agentes para Marketing, Vendas e Customer Success. Isso aparece
 * no hero e no chamado `agentes`, dentro da seção do simulador (sem bloco novo).
 */
export const home = {
  hero: {
    eyebrow: site.assinatura,
    titulo: ["Lidere *pessoas*", "*e agentes de IA.*"],
    lead: "A Reset IA ensina líderes e equipes a trabalhar com IA e desenvolve agentes de IA para Marketing, Vendas e Customer Success. Especialista em Claude para negócios.",
    /** A Reset é especialista em Claude, mas o método vale para a ferramenta que a empresa já usa. */
    apoio:
      "Trabalhamos principalmente com o Claude, e o método se aplica à ferramenta que a sua empresa já usa, como ChatGPT ou Gemini.",
    /** O AI Score é a porta de entrada (pedido do Diego em 29/12): botão principal, com a nota logo abaixo. */
    ctaPrimario: { label: site.ctaAiScore, href: "/ai-score/" } satisfies Link,
    notaCta: "Gratuito · 5 minutos · Resultado imediato",
    ctaSecundario: { label: "Ver as formações de 2027", href: "/formacoes/" } satisfies Link,
    /** O que a empresa encontra aqui, em três palavras. */
    pilulas: ["Formação de líderes", "Equipes que constroem com IA", "Agentes de IA funcionando"],
  },
  /** Prova de credibilidade validada pelo Diego (equipes treinadas). */
  prova: {
    antes: "Equipes treinadas em empresas como",
    empresas: ["IEL", "Fortes Tecnologia", "FortesPay", "Somapay", "Longevidade Saudável"],
    depois: "entre outras.",
    /** O que a Reset é, em uma frase, logo abaixo dos clientes. Vem da resposta do FAQ de Para empresas. */
    frase:
      "A Reset treina pessoas, redesenha processos e desenvolve agentes de IA, com regras de uso e acompanhamento de resultados, tudo em um mesmo trabalho.",
  },
  /** Uma oferta, três camadas: liderança, time e operação. A empresa pode entrar por qualquer uma. */
  camadas: {
    kicker: "Como a Reset trabalha",
    titulo: ["Três frentes", "*para a IA dar resultado.*"],
    lead: "A IA dá resultado quando a liderança decide, a equipe constrói e alguém mantém tudo funcionando. A empresa pode começar por qualquer uma das três.",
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
          "Os Champions, as pessoas que conhecem o processo por dentro, constroem as soluções da área com o Claude. O restante do time aprende a usar IA com segurança no dia a dia.",
        programa: "Champions de IA e Letramento por área",
      },
      {
        num: "03",
        nome: "Operação",
        frase: "A IA continua funcionando depois do curso.",
        texto:
          "A Reset mantém os agentes de IA funcionando, participa da reunião mensal do comitê de IA e atualiza tudo a cada trimestre, com o resultado medido.",
        programa: "Fábrica de agentes de IA e Resultados medidos",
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
    kicker: "A Reset desenvolve",
    titulo: "Agentes de IA para Marketing, Vendas e Customer Success.",
    itens: [
      {
        area: "marketing",
        papel: "Atrair e gerar oportunidades",
        texto: "Agentes que ajudam a criar conteúdo, analisar campanhas e trazer novos interessados.",
      },
      {
        area: "vendas",
        papel: "Converter e aumentar receita",
        texto: "Agentes que respondem rápido, separam os contatos com chance de compra e ajudam o vendedor a fechar.",
      },
      {
        area: "customer-success",
        papel: "Reter, fidelizar e expandir",
        texto: "Agentes que acompanham o cliente, evitam cancelamentos e apontam novas vendas.",
      },
    ] satisfies Array<{ area: AreaId; papel: string; texto: string }>,
    link: { label: "Ver as 30 aplicações de agentes", href: "/agentes-de-ia" } satisfies Link,
  },
  /**
   * O que a Reset constrói para empresas (pedidos do Diego em 24/12). Regras dele: nunca dizer para qual empresa
   * foi cada entrega, nem por nome, nem por marca; cada tela tem uma identidade visual diferente, para mostrar
   * que são produtos de clientes diferentes, e nenhuma leva logomarca. As telas são desenhadas em design/telas,
   * com dados de demonstração, e a nota diz isso. `emProducao` só nas três entregas que o Diego confirmou; as
   * outras são soluções que a Reset desenvolve, sem afirmar que já estão no ar.
   */
  entregas: {
    kicker: "O que a Reset constrói",
    titulo: ["Soluções sob medida,", "*com a cara de cada empresa.*"],
    lead: "Além de formar pessoas, a Reset desenvolve as soluções de IA que a empresa precisa. Veja alguns exemplos.",
    seloProducao: "Em produção",
    itens: [
      {
        id: "fabrica",
        nome: "Fábrica de agentes de IA",
        texto:
          "Um painel onde a empresa acompanha os agentes que trabalham por ela: relatórios, vendas, atendimento e cobrança. A Reset implanta e mantém cada agente funcionando.",
        alt: "Painel com quatro agentes de IA da empresa: relatório executivo, SDR no WhatsApp, reativação de base e cobrança.",
        emProducao: true,
      },
      {
        id: "diagnostico",
        nome: "Agente de diagnóstico",
        texto:
          "A equipe responde pelo celular. O agente dá nota a cada área, mostra onde a IA ajuda primeiro e entrega à gestão o retrato da empresa com os próximos passos.",
        alt: "Dois celulares: em um, uma pergunta do diagnóstico; no outro, o resultado com nota geral, notas por área e próximos passos.",
        emProducao: true,
      },
      {
        id: "eventos",
        nome: "Plataforma de eventos",
        texto:
          "Analisa os eventos da região e dá a cada um uma nota de 0 a 100, conforme o perfil da empresa. Traz previsão de público, simulação de retorno, orçamento do ano e o resultado de cada evento.",
        alt: "Radar de eventos: três eventos com nota de 0 a 100 e recomendação, previsão de público e onde a empresa se encaixa.",
        emProducao: true,
      },
      {
        id: "sdr",
        nome: "Agente de pré-vendas no WhatsApp",
        texto:
          "Responde na hora quem chama a empresa, faz as perguntas certas, registra o contato no CRM e marca a reunião com o vendedor.",
        alt: "Conversa em que o agente de IA atende um interessado e marca uma reunião, ao lado do contato qualificado e do que o agente fez.",
        emProducao: false,
      },
      {
        id: "crm",
        nome: "Vendas ligadas ao CRM",
        texto:
          "O funil de vendas com automações: quando uma proposta fica parada, o agente manda o retorno, atualiza o CRM e avisa o vendedor.",
        alt: "Funil de vendas em quatro etapas e um fluxo automático: proposta parada, agente envia o retorno e o CRM é atualizado.",
        emProducao: false,
      },
      {
        id: "relatorio",
        nome: "Relatório executivo automático",
        texto:
          "Toda semana, a direção recebe uma página com o que mudou, o que atrasou e o que precisa de decisão, feita com os dados da empresa.",
        alt: "Relatório de uma página com três indicadores da semana, o que mudou e o que pede decisão.",
        emProducao: false,
      },
    ] satisfies Array<{ id: string; nome: string; texto: string; alt: string; emProducao: boolean }>,
    nota: "Telas ilustrativas, com dados de demonstração. Os nomes dos clientes não são divulgados.",
  },
  formacoes: {
    kicker: "Formações 2027",
    titulo: ["Qual é o seu desafio", "*com IA hoje?*"],
    lead: "Escolha o que mais parece com a sua situação. Cada desafio leva a uma formação.",
    link: { label: "Ver todas as formações", href: "/formacoes" } satisfies Link,
    /** Rótulo que liga o desafio à formação. */
    formacao: "Formação",
    turmas: {
      titulo: "Próximas turmas",
      selo: "Previsão 2027",
      vaga: "Quero uma vaga",
      link: { label: "Ver a agenda 2027", href: "/agenda" } satisfies Link,
    },
  },
  /**
   * Quem está por trás: a Élida e o Diego, lado a lado, com as bios da página Sobre (o título da seção também vem
   * de lá). Os números são de projetos de consultoria da Reset, sem o nome do cliente. Nada do emprego atual do Diego.
   */
  quemConduz: {
    numeros: [
      { valor: "5", rotulo: "empresas atendidas com formação e consultoria em IA" },
      { valor: "28", rotulo: "pessoas formadas em um só programa dentro de uma empresa" },
      { valor: "+15", rotulo: "anos em tecnologia" },
    ],
    link: { label: "Conheça a Reset", href: "/sobre" } satisfies Link,
  },
  /** RESET AI Score: o caminho para a empresa que ainda não sabe por onde começar. */
  scan: {
    kicker: "RESET AI Score",
    titulo: ["Não sabe por onde", "*a sua empresa começa?*"],
    lead: "Descubra de graça em que ponto a sua empresa está no uso de IA: uma nota de 0 a 100, seis áreas avaliadas e os próximos passos para evoluir.",
    nota: "Gratuito • 5 minutos • Resultado imediato",
    link: { label: "Como funciona o AI Score", href: "/ai-score" } satisfies Link,
  },
  cta: {
    kicker: "2027 começa aqui",
    titulo: ["O seu time já usa IA.", "*Falta alguém liderar.*"],
    apoio: "Entre na lista de espera das turmas ou leve uma formação para a sua empresa.",
    botao: "Quero entrar na lista de espera",
  },
  /** Aviso das imagens: são ilustrações e telas de demonstração, não fotos de aula nem de cliente. */
  avisoImagens: "As ilustrações deste site são geradas por IA. As telas são demonstrações, sem dados de clientes.",
};
