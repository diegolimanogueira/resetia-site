import type { Pergunta } from "./types";

/**
 * Formações de 2027 (plano de 24/12/2026): seis títulos em três prateleiras. Os dois do carro-chefe e a porta de
 * entrada têm página própria em /formacoes/[slug]; os três sob demanda aparecem só na página Formações.
 *
 * Sem valores: nenhum preço entra no site (decisão do Diego em 24/12/2026). O site diz o que é cada formação e
 * o valor é combinado na conversa. Os temas são a ementa macro, sem o detalhe por encontro.
 */

export type FormatoId = "in-company" | "turma-aberta" | "oficina" | "aula-aberta" | "online";
export type PrateleiraId = "carro-chefe" | "porta-de-entrada" | "sob-demanda";

/** Um formato em que a formação é oferecida, com o que muda nela (vagas, entrega). */
interface Oferta {
  formato: FormatoId;
  /** Detalhe próprio desta formação neste formato. */
  detalhe: string;
}

export interface Formacao {
  slug: string;
  nome: string;
  /** Linha que acompanha o nome. */
  subtitulo: string;
  prateleira: PrateleiraId;
  /**
   * Descrição da peça da formação (public/cursos/{slug}, desenhada em design/telas). A peça mostra o que a pessoa
   * constrói ou leva; este texto é o alt da imagem.
   */
  imagem: string;
  /** A dor, nas palavras de quem sente. Só nas formações com página própria. */
  dor?: string;
  /** O que a formação é, em uma frase. */
  promessa: string;
  paraQuem: string;
  /** Ementa macro. */
  temas: string[];
  /** O que a pessoa ou a empresa leva no fim. */
  leva: string;
  ofertas: Oferta[];
  seo?: { title: string; description: string };
}

/** Os formatos, explicados uma vez. Sem preço: o valor é combinado na conversa. */
export const formatos: Record<FormatoId, { nome: string; resumo: string; texto: string; cta: string }> = {
  "in-company": {
    nome: "Na sua empresa",
    resumo: "Programa fechado",
    texto:
      "Encontros ao vivo com o seu time, usando os casos e os documentos da sua empresa. Carga horária, calendário e turmas são definidos na proposta.",
    cta: "Pedir proposta",
  },
  "turma-aberta": {
    nome: "Turma aberta",
    resumo: "Três sábados de manhã",
    texto:
      "Doze horas em três sábados de manhã, na região de Campinas. Turma pequena, com pessoas de empresas diferentes. Você trabalha no Claude, com conta paga.",
    cta: "Entrar na lista de espera",
  },
  oficina: {
    nome: "Oficina de sábado",
    resumo: "Um sábado inteiro",
    texto:
      "Sete horas em um único sábado, das 9h às 17h, em Fortaleza e em outras cidades. Você começa e já sai com um trabalho pronto.",
    cta: "Entrar na lista de espera",
  },
  "aula-aberta": {
    nome: "Aula aberta",
    resumo: "Duas horas e meia",
    texto:
      "Uma aula gratuita de duas horas e meia, feita com um parceiro local. É o jeito mais simples de conhecer o trabalho.",
    cta: "Quero participar",
  },
  online: {
    nome: "Online ao vivo",
    resumo: "Quatro horas",
    texto: "Uma oficina de quatro horas, ao vivo e online.",
    cta: "Quero saber da próxima",
  },
};

/** Os três formatos principais, na ordem em que aparecem na home e na página Formações. */
export const formatosPrincipais: FormatoId[] = ["in-company", "turma-aberta", "oficina"];

export const prateleiras: Record<PrateleiraId, { nome: string; texto: string }> = {
  "carro-chefe": {
    nome: "Carro-chefe",
    texto: "As duas principais formações de 2027. Acontecem o ano inteiro, nos três formatos.",
  },
  "porta-de-entrada": {
    nome: "Porta de entrada",
    texto: "Para quem quer começar a usar agentes de IA, sem programar.",
  },
  "sob-demanda": {
    nome: "Sob demanda",
    texto: "Feitas dentro da empresa, quando ela precisa.",
  },
};

const lista: Formacao[] = [
  {
    slug: "ia-para-lideres",
    nome: "IA para Líderes",
    subtitulo: "Como liderar pessoas e agentes de IA",
    prateleira: "carro-chefe",
    imagem:
      "Plano de IA da área em 90 dias: reunião de resultados preparada com o assistente, indicadores lidos toda semana e os primeiros agentes no ar, com um time de pessoas e agentes.",
    dor: "O time já usa IA e ninguém combinou como.",
    promessa: "Você refaz a sua rotina de líder com a ajuda da IA, do plano da área à conversa com o time.",
    paraQuem: "Para diretores, gerentes e coordenadores que respondem por meta, orçamento e time.",
    temas: [
      "O assistente do líder",
      "Planejamento estratégico",
      "Finanças e indicadores",
      "Gestão de pessoas",
      "Projetos e processos",
      "O líder como responsável pela IA e pelos agentes do time",
    ],
    leva: "Trabalhos prontos da sua própria área e um plano de IA para os próximos 90 dias.",
    ofertas: [
      { formato: "in-company", detalhe: "Para o grupo de líderes da sua empresa." },
      { formato: "turma-aberta", detalhe: "12 vagas por turma." },
      { formato: "oficina", detalhe: "Um sábado para refazer a rotina de líder com IA." },
    ],
    seo: {
      title: "IA para Líderes: como liderar pessoas e agentes de IA | Reset IA",
      description:
        "Formação para diretores, gerentes e coordenadores: a rotina de quem lidera, feita com IA. Na sua empresa, em turma aberta em Campinas ou em oficina de sábado.",
    },
  },
  {
    slug: "champions-de-ia",
    nome: "Champions de IA",
    subtitulo: "Quem conhece o processo constrói a solução da área",
    prateleira: "carro-chefe",
    imagem:
      "Do problema da área à solução funcionando: o processo de hoje, com o gargalo marcado, vira um protótipo testado em quatro passos.",
    dor: "A ideia é boa, mas fica parada na fila da TI.",
    promessa: "Você escolhe um problema real da sua área, testa uma primeira versão e constrói a solução com o Claude.",
    paraQuem: "Para quem conhece bem uma rotina da área. Não precisa ser programador.",
    temas: [
      "Claude a fundo",
      "Como escolher o problema certo",
      "Primeira versão em pouco tempo (protótipo)",
      "Construção com Claude Code",
      "Qualidade, segurança e colocar em uso",
      "Adoção pela equipe e apresentação final",
    ],
    leva: "Na turma aberta, uma primeira versão testada (protótipo). Na sua empresa, a solução funcionando.",
    ofertas: [
      { formato: "in-company", detalhe: "Para as pessoas que conhecem os processos da sua empresa." },
      { formato: "turma-aberta", detalhe: "10 vagas por turma." },
      { formato: "oficina", detalhe: "Um sábado para sair com o primeiro protótipo." },
    ],
    seo: {
      title: "Champions de IA: construa a solução da sua área | Reset IA",
      description:
        "Formação para quem conhece o processo por dentro e quer construir a solução da área com o Claude, sem ser programador. Na empresa, em turma aberta ou em oficina.",
    },
  },
  {
    slug: "agentes-de-ia-na-pratica",
    nome: "Agentes de IA na Prática",
    subtitulo: "Para gestores e times que não programam",
    prateleira: "porta-de-entrada",
    imagem:
      "Do chat ao agente: em vez de pedir toda semana no chat, um agente lê os arquivos, confere os números, escreve o resumo e espera a sua conferência.",
    dor: "A IA responde no chat, mas o trabalho continua todo com você.",
    promessa: "Do chat ao agente: a IA passa a fazer o trabalho, e você confere o resultado.",
    paraQuem: "Para quem já conversa com a IA no chat e quer que ela passe a fazer tarefas inteiras.",
    temas: [
      "O que é um agente e quando vale usar",
      "Ensinar o Claude uma vez e reaproveitar sempre (Skills)",
      "Ligar o agente aos seus arquivos e ferramentas",
      "Tarefa agendada: o agente que roda sozinho",
      "Conferir, corrigir e medir o que ele entrega",
      "Regra de dados e segurança",
    ],
    leva: "Dois agentes funcionando na própria rotina.",
    ofertas: [
      { formato: "aula-aberta", detalhe: "O primeiro contato com agentes, sem custo." },
      { formato: "oficina", detalhe: "Um sábado para montar os seus dois primeiros agentes." },
    ],
    seo: {
      title: "Agentes de IA na Prática, para quem não programa | Reset IA",
      description:
        "Para gestores e times que já usam IA no chat e querem que ela execute trabalho: aula aberta gratuita e oficina de sábado. Você sai com dois agentes funcionando.",
    },
  },
  {
    slug: "letramento-em-ia-por-area",
    nome: "Letramento em IA por Área",
    subtitulo: "Marketing e vendas, administrativo e financeiro, saúde",
    prateleira: "sob-demanda",
    imagem:
      "As rotinas da área refeitas com IA: proposta comercial, resposta a cliente e relatório do mês, antes e depois.",
    promessa: "O time inteiro da área usando IA com segurança no trabalho do dia a dia.",
    paraQuem: "Para as equipes de uma área, com os documentos e as rotinas reais dela.",
    temas: [
      "Como a IA funciona e onde erra",
      "A ferramenta da casa: Claude ou Gemini",
      "Rotinas da área com documentos reais",
      "Uso seguro e LGPD",
      "Skills da área",
    ],
    leva: "Rotinas refeitas e o pacote de Skills da área (instruções prontas para o Claude).",
    ofertas: [{ formato: "in-company", detalhe: "Em grupos, por área." }],
  },
  {
    slug: "governanca-e-uso-seguro-de-ia",
    nome: "Governança e Uso Seguro de IA",
    subtitulo: "Para diretoria, TI, jurídico e RH",
    prateleira: "sob-demanda",
    imagem:
      "Política de uso de IA em duas páginas, o caminho para liberar uma ferramenta nova e o comitê de IA com reunião mensal.",
    promessa: "As regras de uso de IA definidas antes de ela se espalhar pela empresa.",
    paraQuem: "Para quem decide o que pode, o que não pode e quem responde pelo uso de IA.",
    temas: [
      "O que a LGPD já pede no uso de IA",
      "Política de uso em duas páginas",
      "Comitê de IA e reunião mensal",
      "Passo a passo para liberar ferramenta nova",
      "Regra de dados para agentes",
    ],
    leva: "Política de uso, comitê e passo a passo prontos para aprovar.",
    ofertas: [{ formato: "in-company", detalhe: "Com as áreas que decidem." }],
  },
  {
    slug: "projetos-e-processos-com-ia",
    nome: "Projetos e Processos com IA",
    subtitulo: "Oficina ao vivo para quem tem os agentes do Projetos e Processos em Ordem",
    prateleira: "sob-demanda",
    imagem:
      "Um processo desenhado com o gargalo marcado e redesenhado com um agente, ao lado do projeto acompanhado por etapas.",
    promessa: "Os agentes de projetos e processos aplicados em um caso seu, com acompanhamento.",
    paraQuem: "Para quem já tem os agentes do Projetos e Processos em Ordem e quer colocar em uso.",
    temas: [
      "Abrir um projeto com os agentes",
      "Cronograma, riscos e status semanal",
      "Mapear um processo e desenhar o fluxo (BPMN)",
      "Custo do gargalo em horas e reais",
      "Painel do projeto",
    ],
    leva: "Um projeto aberto e um processo redesenhado.",
    ofertas: [{ formato: "online", detalhe: "Turmas abertas conforme a lista." }],
  },
];

/** Mensagem de WhatsApp de cada pedido: lista de espera, aula aberta ou proposta para a empresa. */
export function mensagemFormacao(f: Pick<Formacao, "nome">, formato?: FormatoId) {
  switch (formato) {
    case "in-company":
      return `Olá! Quero levar a formação ${f.nome} para a minha empresa.`;
    case "turma-aberta":
      return `Olá! Quero entrar na lista de espera da turma aberta de ${f.nome}, na região de Campinas.`;
    case "oficina":
      return `Olá! Quero entrar na lista de espera da oficina de sábado de ${f.nome}.`;
    case "aula-aberta":
      return `Olá! Quero participar da aula aberta de ${f.nome}.`;
    case "online":
      return `Olá! Quero saber da próxima oficina online de ${f.nome}.`;
    default:
      return `Olá! Quero entrar na lista de espera de ${f.nome}.`;
  }
}

const perguntas: Pergunta[] = [
  {
    pergunta: "Preciso saber programar?",
    resposta:
      "Não. As formações foram feitas para quem conhece o negócio e a rotina da área. No Champions de IA você constrói com o Claude, sem precisar ser programador.",
  },
  {
    pergunta: "Qual ferramenta de IA vocês usam?",
    resposta:
      "O Claude é a ferramenta principal. Nas turmas abertas e nas oficinas, cada pessoa trabalha no Claude com conta paga. Dentro das empresas, o Letramento também pode ser feito com o Gemini, se for a ferramenta da casa.",
  },
  {
    pergunta: "As datas de 2027 já estão fechadas?",
    resposta:
      "Ainda não. A agenda mostra a previsão do ano. Data e local de cada turma são confirmados primeiro com quem está na lista de espera.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "O valor é combinado na conversa. Ele depende do formato, do tamanho do grupo e do que a empresa quer resolver. Entre na lista de espera ou peça uma proposta e a Reset responde.",
  },
  {
    pergunta: "O que acontece depois da formação?",
    resposta:
      "Você sai com trabalhos prontos da sua área. Quem quer continuar tem as mentorias. Nas empresas, o acompanhamento mantém os agentes funcionando e o resultado medido.",
  },
];

export const formacoes = {
  hero: {
    kicker: "Formações 2027",
    titulo: ["Seis formações.", "*Um tema: liderar pessoas e agentes de IA.*"],
    lead: "Duas são as principais do ano, uma é para quem está começando com agentes e três são feitas dentro das empresas. Em todas, você trabalha com casos do seu próprio dia a dia.",
  },
  lista,
  assinatura: "Com Diego Nogueira. Uma formação da Reset IA.",
  rotulos: {
    paraQuem: "Para quem é",
    temas: "O que você trabalha",
    leva: "O que você leva",
    formatos: "Formatos",
    conhecer: "Conhecer a formação",
    agenda: { label: "Ver a agenda 2027", href: "/agenda/" },
    todas: { label: "Todas as formações", href: "/formacoes" },
  },
  formatos: {
    kicker: "Três formatos",
    titulo: ["Na sua empresa, em turma", "*ou em um sábado.*"],
    lead: "O conteúdo é o mesmo. Muda quanto tempo você tem e se quer aprender com o seu time ou com gente de outras empresas.",
  },
  detalhe: {
    dor: "O ponto de partida",
    formatos: { kicker: "Como participar", titulo: ["Escolha o formato", "*que cabe na sua agenda.*"] },
    agenda: { kicker: "Previsão para 2027", titulo: ["Quando deve", "*acontecer.*"] },
    outras: { kicker: "Outras formações", titulo: ["Continue", "*por aqui.*"] },
  },
  perguntas: {
    kicker: "Perguntas frequentes",
    titulo: ["Antes de", "*entrar na lista.*"],
    itens: perguntas,
  },
  cta: {
    kicker: "Lista de espera",
    titulo: ["As turmas são pequenas.", "*Quem está na lista sabe antes.*"],
    apoio:
      "Diga qual formação e qual cidade interessam. Quem está na lista recebe data, local e condições antes de todo mundo.",
    botao: "Entrar na lista de espera",
    /** Lista de espera geral: a pessoa completa com a formação e a cidade. */
    mensagem:
      "Olá! Quero entrar na lista de espera das formações de 2027 da Reset IA. Formação e cidade que me interessam:",
    secundario: "Levar para a minha empresa",
    mensagemEmpresa: "Olá! Quero levar uma formação da Reset IA para a minha empresa.",
  },
  seo: {
    title: "Formações 2027: IA para Líderes e Champions de IA | Reset IA",
    description:
      "Seis formações para liderar pessoas e agentes de IA: IA para Líderes, Champions de IA, Agentes de IA na Prática e programas sob demanda para empresas.",
  },
};

/** Produto digital no ar. Sem preço e sem link de compra até o Diego informar a página de venda. */
export const produto = {
  kicker: "Para começar hoje",
  nome: "Projetos e Processos em Ordem",
  titulo: ["Doze agentes prontos", "*para o seu Claude.*"],
  texto:
    "Um pacote para quem cuida de projetos e de processos: você instala no Claude e passa a abrir projeto, acompanhar status e mapear processo com a ajuda dos agentes.",
  itens: ["12 agentes para o Claude", "4 aulas", "Atualizações por 12 meses"],
  botao: "Quero o Projetos e Processos em Ordem",
  mensagem: "Olá! Quero saber como comprar o Projetos e Processos em Ordem.",
};

export const formacaoPorSlug = (slug: string) => lista.find((f) => f.slug === slug);
/** Formações com página própria. */
export const formacoesComPagina = lista.filter((f) => f.seo);
export const formacoesDaPrateleira = (p: PrateleiraId) => lista.filter((f) => f.prateleira === p);
