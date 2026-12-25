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
export type PublicoId = "lideres" | "equipes";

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
  /** Para quem é, no filtro da página Formações. */
  publico: PublicoId[];
  /** O desafio que a formação resolve, nas palavras de quem procura. É a entrada "Qual é o seu desafio?" da home. */
  desafio: string;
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
  /** Conteúdo da página própria (molde longo de 26/12). Só nas formações com `seo`. */
  pagina?: PaginaFormacao;
}

/**
 * Página de uma formação no molde longo: o gancho no topo, os fatos, as três dores, os temas explicados, as
 * ferramentas e o que muda depois. Os temas ficam no nível macro: o detalhe de cada encontro não vai para o site.
 */
interface PaginaFormacao {
  /** Título do topo, em linhas, com *destaque*. */
  gancho: string[];
  /** Frase de apoio do topo. */
  lead: string;
  /** Faixa de fatos. Só o que já é verdade na formação. */
  fatos: { valor: string; rotulo: string }[];
  /** As três situações de quem chega à formação. */
  dores: { titulo: string; texto: string }[];
  /** Uma frase para cada item de `temas`, na mesma ordem. */
  temas: string[];
  ferramentas: string[];
  /** O que muda depois da formação. */
  muda: string[];
}

/** Os formatos, explicados uma vez. Sem preço: o valor é combinado na conversa. */
export const formatos: Record<FormatoId, { nome: string; resumo: string; texto: string; cta: string }> = {
  "in-company": {
    nome: "Na sua empresa",
    resumo: "Programa fechado",
    texto:
      "Encontros ao vivo com o seu time, usando os casos e os documentos da sua empresa. Carga horária, calendário e turmas são definidos na proposta.",
    cta: "Quero uma proposta",
  },
  "turma-aberta": {
    nome: "Turma aberta",
    resumo: "Três sábados de manhã",
    texto:
      "Doze horas em três sábados de manhã, na região de Campinas. Turma pequena, com pessoas de empresas diferentes. Você trabalha no Claude, com conta paga.",
    cta: "Quero entrar na lista",
  },
  oficina: {
    nome: "Oficina de sábado",
    resumo: "Um sábado inteiro",
    texto:
      "Sete horas em um único sábado, das 9h às 17h, em Fortaleza e em outras cidades. Você começa e já sai com um trabalho pronto.",
    cta: "Quero entrar na lista",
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

/** Os dois públicos do filtro da página Formações. */
export const publicos: Record<PublicoId, string> = { lideres: "Líderes", equipes: "Equipes" };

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
    publico: ["lideres"],
    desafio: "Liderar um time que já usa IA",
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
    pagina: {
      gancho: ["Saia com o plano de IA", "da sua área *para os próximos 90 dias.*"],
      lead: "Formação para diretores, gerentes e coordenadores. Você refaz a sua rotina de líder com a ajuda da IA, do plano da área à conversa com o time.",
      fatos: [
        { valor: "6", rotulo: "temas da rotina de quem lidera" },
        { valor: "3 sábados", rotulo: "de manhã, na turma aberta" },
        { valor: "12", rotulo: "vagas por turma aberta" },
        { valor: "90 dias", rotulo: "de plano de IA para a sua área" },
      ],
      dores: [
        {
          titulo: "Cada pessoa usa de um jeito",
          texto:
            "Uns colocam dados da empresa em qualquer ferramenta, outros nem abriram. Ninguém definiu o que pode e o que não pode.",
        },
        {
          titulo: "A sua rotina continua igual",
          texto:
            "A reunião de resultados, o plano da área e o retorno para o time ainda saem do mesmo jeito, na mão e em cima do prazo.",
        },
        {
          titulo: "Os agentes chegam e ninguém responde por eles",
          texto:
            "Quando a IA passa a executar tarefas, alguém precisa dizer o que ela faz e conferir o resultado. Esse alguém é o líder.",
        },
      ],
      temas: [
        "Você monta o seu assistente no Claude, com o contexto da sua área, para preparar reuniões, decisões e comunicados.",
        "Você revisa o plano da área com a IA: objetivos, prioridades e o que medir.",
        "Você lê os números da área com a ajuda da IA e prepara a reunião de resultados.",
        "Você usa a IA para preparar conversas com o time, retornos e o desenvolvimento de cada pessoa.",
        "Você encontra os gargalos da área e decide o que vale automatizar primeiro.",
        "Você define as regras de uso, o que os agentes fazem e como o resultado é conferido.",
      ],
      ferramentas: ["Claude"],
      muda: [
        "Você prepara a reunião de resultados com o seu assistente, em vez de montar tudo na mão.",
        "A sua área passa a ter um plano de IA para 90 dias.",
        "O time sabe o que pode e o que não pode fazer com IA.",
        "Você sabe pedir, conferir e responder pelo trabalho dos agentes.",
      ],
    },
  },
  {
    slug: "champions-de-ia",
    nome: "Champions de IA",
    subtitulo: "Quem conhece o processo constrói a solução da área",
    prateleira: "carro-chefe",
    publico: ["equipes"],
    desafio: "Resolver os problemas da área sem depender da TI",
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
    pagina: {
      gancho: ["Tire a ideia da fila da TI.", "*Construa você a solução da sua área.*"],
      lead: "Formação para quem conhece bem uma rotina da área. Você escolhe um problema real, testa uma primeira versão e constrói a solução com o Claude. Não precisa ser programador.",
      fatos: [
        { valor: "6", rotulo: "temas, do problema à adoção pela equipe" },
        { valor: "3 sábados", rotulo: "de manhã, na turma aberta" },
        { valor: "10", rotulo: "vagas por turma aberta" },
        { valor: "1 protótipo", rotulo: "testado, feito por você" },
      ],
      dores: [
        {
          titulo: "Quem conhece o problema não constrói",
          texto: "Você sabe onde a rotina trava, mas depende de outra área para resolver.",
        },
        {
          titulo: "A fila da TI é longa",
          texto: "O time de tecnologia tem prioridades maiores. A melhoria da sua área fica esperando.",
        },
        {
          titulo: "A planilha vira o sistema",
          texto: "Sem solução, a área segue no controle manual, com retrabalho e erro.",
        },
      ],
      temas: [
        "Você aprende a trabalhar com o Claude além do chat: contexto, arquivos e instruções.",
        "Você escolhe um problema da sua área que vale resolver e que cabe no tempo da formação.",
        "Você monta uma primeira versão e testa com quem vai usar.",
        "Você constrói a solução com o Claude Code, sem precisar ser programador.",
        "Você testa, cuida dos dados e prepara a solução para o uso de verdade.",
        "Você ensina o time a usar e apresenta o resultado.",
      ],
      ferramentas: ["Claude", "Claude Code"],
      muda: [
        "Você resolve problemas da sua área sem esperar a fila.",
        "A área ganha uma primeira versão testada. Na sua empresa, a solução funcionando.",
        "Você sabe quando vale construir e quando não vale.",
        "A empresa passa a ter alguém que entende da área e da IA.",
      ],
    },
  },
  {
    slug: "agentes-de-ia-na-pratica",
    nome: "Agentes de IA na Prática",
    subtitulo: "Para gestores e times que não programam",
    prateleira: "porta-de-entrada",
    publico: ["lideres", "equipes"],
    desafio: "Fazer a IA executar tarefas, não só responder",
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
    pagina: {
      gancho: ["Do chat ao agente.", "*A IA faz o trabalho e você confere o resultado.*"],
      lead: "Para gestores e times que já conversam com a IA no chat e querem que ela passe a fazer tarefas inteiras. Sem programar.",
      fatos: [
        { valor: "2 agentes", rotulo: "funcionando na sua rotina" },
        { valor: "1 sábado", rotulo: "na oficina, das 9h às 17h" },
        { valor: "Gratuita", rotulo: "a aula aberta, para o primeiro contato" },
        { valor: "Sem código", rotulo: "feita para quem não programa" },
      ],
      dores: [
        {
          titulo: "Você repete o mesmo pedido toda semana",
          texto: "Explica de novo o contexto, envia os mesmos arquivos e ajusta a mesma resposta.",
        },
        {
          titulo: "A IA não chega aos seus arquivos",
          texto: "Ela só vê o que você coloca na conversa. O resto do trabalho continua com você.",
        },
        {
          titulo: "Nada acontece se você não pedir",
          texto: "O relatório de segunda só existe se alguém lembrar de pedir.",
        },
      ],
      temas: [
        "Você entende a diferença entre conversar com a IA e passar uma tarefa inteira para ela.",
        "Você escreve a instrução uma vez e o Claude passa a seguir sempre.",
        "Você conecta o agente ao que ele precisa ler e usar.",
        "Você agenda a tarefa e o agente entrega no dia e na hora marcados.",
        "Você aprende a revisar o trabalho do agente e a medir se valeu a pena.",
        "Você define o que o agente pode ver e o que fica de fora.",
      ],
      ferramentas: ["Claude", "Skills", "Conectores", "Tarefas agendadas"],
      muda: [
        "As tarefas que se repetem passam a ser feitas pelo agente.",
        "Você confere o resultado em vez de fazer tudo.",
        "Você sabe quando vale criar um agente e quando o chat resolve.",
        "Os dados ficam dentro da regra que você definiu.",
      ],
    },
  },
  {
    slug: "letramento-em-ia-por-area",
    nome: "Letramento em IA por Área",
    subtitulo: "Marketing e vendas, administrativo e financeiro, saúde",
    prateleira: "sob-demanda",
    publico: ["equipes"],
    desafio: "Colocar o time inteiro para usar IA no trabalho",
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
    publico: ["lideres"],
    desafio: "Definir as regras de uso de IA na empresa",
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
    publico: ["equipes"],
    desafio: "Organizar projetos e processos com agentes",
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
    titulo: ["Formações para liderar *pessoas e agentes de IA.*"],
    lead: "Seis formações práticas. Em todas, você trabalha no Claude com casos do seu próprio dia a dia e sai com trabalho pronto.",
  },
  /** Vitrine da página Formações: os filtros e os textos de apoio. */
  vitrine: {
    titulo: "O que você busca?",
    publico: "Para quem",
    formato: "Formato",
    todos: "Todos",
    contagem: { uma: "formação", varias: "formações" },
    vazio: "Nenhuma formação com esses filtros.",
    limpar: "Limpar filtros",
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
  /** Rótulos e títulos fixos da página de cada formação (molde longo de 26/12). */
  detalhe: {
    /** Atalhos da barra fixa, na ordem das seções. */
    atalhos: [
      { label: "Programa", href: "#programa" },
      { label: "O que você leva", href: "#resultado" },
      { label: "Quem ensina", href: "#quem-ensina" },
      { label: "Como participar", href: "#formatos" },
      { label: "Perguntas", href: "#perguntas" },
    ],
    vaga: "Quero uma vaga",
    turmas: {
      titulo: "Próximas turmas",
      selo: "Previsão 2027",
      nota: "Data e local são confirmados primeiro com quem está na lista de espera.",
      empresa: "Na sua empresa, o calendário é combinado na proposta.",
    },
    dor: "O ponto de partida",
    programa: {
      kicker: "Programa",
      titulo: ["O que você trabalha,", "*tema por tema.*"],
      lead: "Cada tema é aplicado a um caso da sua própria área.",
      ferramentas: "Ferramentas que você usa",
    },
    comoE: {
      kicker: "Como é a formação",
      itens: [
        {
          titulo: "Mão na massa",
          texto: "Você trabalha no Claude do começo ao fim. Nas turmas abertas e nas oficinas, com conta paga.",
        },
        {
          titulo: "Casos do seu dia a dia",
          texto: "Os exercícios usam situações da sua própria área e os seus documentos.",
        },
        {
          titulo: "Turma pequena",
          texto: "Poucas vagas por turma, para dar tempo de acompanhar cada pessoa.",
        },
      ],
    },
    resultado: { kicker: "O que você leva", muda: "O que muda depois" },
    quemEnsina: {
      kicker: "Quem ensina",
      titulo: ["Com quem forma líderes e Champions", "*dentro das empresas.*"],
      /** Foto real (captação de 05/09/2026), gerada por scripts/foto-estudio.mjs. */
      foto: {
        base: "/brand/diego-estudio",
        alt: "Diego Nogueira, founder da Reset IA, sentado em um estúdio com luz verde",
      },
    },
    depoimentos: {
      kicker: "Quem já participou",
      titulo: ["O que dizem", "*os participantes.*"],
      nota: "Depoimentos reais de participantes das formações. Nomes e empresas não são divulgados.",
    },
    formatos: { kicker: "Como participar", titulo: ["Escolha o formato", "*que cabe na sua agenda.*"] },
    agenda: { kicker: "Previsão para 2027", titulo: ["Quando deve", "*acontecer.*"] },
    perguntas: { kicker: "Perguntas frequentes", titulo: ["Antes de", "*pedir a sua vaga.*"] },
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
    botao: "Quero entrar na lista de espera",
    /** Lista de espera geral: a pessoa completa com a formação e a cidade. */
    mensagem:
      "Olá! Quero entrar na lista de espera das formações de 2027 da Reset IA. Formação e cidade que me interessam:",
    secundario: "Quero levar para a minha empresa",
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

/**
 * Perguntas da página de uma formação. Todas saem do que o site já afirma: para quem é, os formatos da própria
 * formação, as vagas da turma aberta e as perguntas gerais (ferramenta, datas, valor e o que vem depois).
 */
export function perguntasDaFormacao(f: Formacao): Pergunta[] {
  const geral = (pergunta: string) => perguntas.find((p) => p.pergunta === pergunta)!;
  const turma = f.ofertas.find((o) => o.formato === "turma-aberta");
  const empresa = f.ofertas.find((o) => o.formato === "in-company");
  return [
    { pergunta: `Para quem é a formação ${f.nome}?`, resposta: f.paraQuem },
    geral("Preciso saber programar?"),
    geral("Qual ferramenta de IA vocês usam?"),
    {
      pergunta: "Em quais formatos ela acontece?",
      resposta: f.ofertas.map((o) => `${formatos[o.formato].nome}: ${formatos[o.formato].texto}`).join(" "),
    },
    ...(turma ? [{ pergunta: "Quantas pessoas tem a turma aberta?", resposta: `São ${turma.detalhe}` }] : []),
    ...(empresa
      ? [
          {
            pergunta: "Posso levar a formação para a minha empresa?",
            resposta: `Sim. ${formatos["in-company"].texto}`,
          },
        ]
      : []),
    geral("As datas de 2027 já estão fechadas?"),
    geral("Quanto custa?"),
    geral("O que acontece depois da formação?"),
  ];
}

export const formacaoPorSlug = (slug: string) => lista.find((f) => f.slug === slug);
/** Formações com página própria. */
export const formacoesComPagina = lista.filter((f) => f.seo);
