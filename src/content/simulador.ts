import { site } from "./site";
import type { CenaId, CtaFinal } from "./types";

/**
 * Simulador de automações (24/12/2026, pedido do Diego: "um site bem interativo, a pessoa entra e mexe").
 * A pessoa escolhe até três processos, informa quantas vezes acontecem por mês e quanto tempo levam, e vê o
 * tempo que volta para o time. Sem valores em reais: a conta é em horas, com os números de quem preenche.
 *
 * Os números iniciais de cada modelo e a parte que o agente assume são só um ponto de partida para a pessoa
 * ajustar; não são promessa nem resultado de cliente.
 */

export type ModeloId = "relatorio" | "pedidos" | "documentos" | "propostas" | "reunioes" | "outro";

interface PassoComAgente {
  quem: "agente" | "pessoa";
  texto: string;
}

export interface ModeloProcesso {
  id: ModeloId;
  nome: string;
  /** Como o processo costuma funcionar hoje, passo a passo. */
  hoje: string[];
  /** Como fica com um agente de IA: o que ele assume e o que continua com uma pessoa. */
  comAgente: PassoComAgente[];
  /** Ponto de partida dos campos, para a pessoa ajustar. */
  vezes: number;
  minutos: number;
}

export const modelos: ModeloProcesso[] = [
  {
    id: "relatorio",
    nome: "Relatório de indicadores",
    hoje: [
      "Alguém exporta os dados de cada sistema.",
      "Junta tudo em uma planilha e confere os números.",
      "Monta os gráficos e escreve o resumo.",
      "Envia para quem decide.",
    ],
    comAgente: [
      { quem: "agente", texto: "Reúne os dados e monta o relatório." },
      { quem: "agente", texto: "Aponta o que mudou desde o último." },
      { quem: "pessoa", texto: "Confere, ajusta e aprova." },
      { quem: "agente", texto: "Envia no dia combinado." },
    ],
    vezes: 4,
    minutos: 180,
  },
  {
    id: "pedidos",
    nome: "Triagem e resposta de pedidos por e-mail",
    hoje: [
      "Alguém lê cada mensagem que chega.",
      "Descobre do que se trata e procura a informação.",
      "Escreve a resposta ou encaminha para a área certa.",
      "Registra o que foi feito.",
    ],
    comAgente: [
      { quem: "agente", texto: "Lê, classifica e busca a informação." },
      { quem: "agente", texto: "Deixa a resposta pronta ou encaminha." },
      { quem: "pessoa", texto: "Confere o que é sensível e responde o que foge da regra." },
      { quem: "agente", texto: "Registra o atendimento." },
    ],
    vezes: 300,
    minutos: 8,
  },
  {
    id: "documentos",
    nome: "Conferência de notas, contratos ou cadastros",
    hoje: [
      "Alguém abre cada documento.",
      "Compara os campos com o sistema ou com a regra.",
      "Anota o que está diferente.",
      "Devolve para correção ou libera.",
    ],
    comAgente: [
      { quem: "agente", texto: "Lê os documentos e compara com a regra." },
      { quem: "agente", texto: "Separa o que está certo do que tem diferença." },
      { quem: "pessoa", texto: "Olha só as diferenças e decide." },
      { quem: "agente", texto: "Registra o resultado." },
    ],
    vezes: 120,
    minutos: 15,
  },
  {
    id: "propostas",
    nome: "Montagem de propostas comerciais",
    hoje: [
      "O vendedor junta as informações do cliente.",
      "Copia de uma proposta antiga e adapta.",
      "Revisa texto, escopo e condições.",
      "Envia e anota no controle.",
    ],
    comAgente: [
      { quem: "agente", texto: "Monta a primeira versão com os dados do cliente." },
      { quem: "pessoa", texto: "Ajusta o escopo e as condições." },
      { quem: "agente", texto: "Revisa o texto e o padrão." },
      { quem: "pessoa", texto: "Aprova e envia." },
    ],
    vezes: 20,
    minutos: 90,
  },
  {
    id: "reunioes",
    nome: "Ata e encaminhamentos de reuniões",
    hoje: [
      "Alguém anota durante a reunião.",
      "Passa a limpo e separa as decisões.",
      "Manda para os participantes.",
      "Cobra os combinados na semana seguinte.",
    ],
    comAgente: [
      { quem: "agente", texto: "Transforma a reunião em ata e lista de combinados." },
      { quem: "pessoa", texto: "Confere as decisões." },
      { quem: "agente", texto: "Envia para os participantes." },
      { quem: "agente", texto: "Lembra cada responsável do prazo." },
    ],
    vezes: 30,
    minutos: 25,
  },
  {
    id: "outro",
    nome: "Outro processo",
    hoje: [
      "Alguém recebe o pedido ou a informação.",
      "Busca os dados onde eles estão.",
      "Faz o trabalho à mão.",
      "Entrega e registra.",
    ],
    comAgente: [
      { quem: "agente", texto: "Recebe o pedido e busca os dados." },
      { quem: "agente", texto: "Faz a parte repetitiva." },
      { quem: "pessoa", texto: "Confere e decide o que foge da regra." },
      { quem: "agente", texto: "Entrega e registra." },
    ],
    vezes: 50,
    minutos: 20,
  },
];

export const simulador = {
  hero: {
    kicker: "Simulador de automações",
    titulo: ["Quanto tempo um agente de IA", "*devolve para o seu time?*"],
    lead: "Escolha um processo, diga quantas vezes ele acontece por mês e quanto tempo leva. O simulador mostra como ele fica com um agente de IA e quanto tempo volta para as pessoas.",
  },
  cena: "agentes" as CenaId,
  /** Chamada na home, com a versão de um processo só. */
  home: {
    kicker: "Simule agora",
    titulo: ["Mexa nos números.", "*Veja o tempo voltar.*"],
    lead: "Escolha um processo, ajuste os números e veja como ele fica com um agente de IA.",
    link: { label: "Simular até três processos", href: "/simulador/" },
  },
  rotulos: {
    processo: "Processo",
    escolha: "Qual processo?",
    nome: "Nome do processo",
    nomeApoio: "Escreva como o time chama esse trabalho.",
    vezes: "Vezes por mês",
    minutos: "Minutos por vez",
    parte: "Parte que o agente assume",
    parteApoio: "Arraste para ajustar. O número certo só aparece quando a Reset analisa o seu processo.",
    hoje: "Como é hoje",
    comAgente: "Como fica com o agente",
    agente: "Agente",
    pessoa: "Pessoa",
    adicionar: "Adicionar outro processo",
    remover: "Remover",
    limite: "Até três processos por simulação.",
  },
  resultado: {
    kicker: "Tempo que volta para o time",
    porMes: "por mês",
    hoje: "Hoje esse trabalho consome {horas} por mês.",
    ano: "Em um ano são {horas}, perto de {dias} de trabalho.",
    dia: "dia",
    dias: "dias",
    vazio: "Preencha as vezes por mês e os minutos por vez para ver a conta.",
    aviso:
      "É uma estimativa feita com os seus números, considerando um dia de trabalho de 8 horas. O número real sai da análise do seu processo, na conversa com a Reset.",
    cta: "Enviar esta simulação para a Reset",
    ctaApoio: "Abre o WhatsApp com os números acima. Um especialista responde.",
  },
  /** Mensagem do WhatsApp montada com a simulação. `{nome}`, `{vezes}`, `{minutos}`, `{parte}` e `{horas}` são trocados. */
  mensagem: {
    abertura: "Olá! Fiz uma simulação no site da Reset IA e quero conversar sobre estes processos:",
    linha: "{n}. {nome}: {vezes} vezes por mês, {minutos} min por vez, agente assume {parte}%.",
    fecho: "Tempo de volta estimado: {horas} por mês.",
  },
  comoLer: {
    kicker: "Como ler a simulação",
    titulo: ["Três coisas", "*antes de decidir.*"],
    itens: [
      {
        titulo: "A conta é sua",
        texto:
          "O simulador multiplica as vezes por mês pelo tempo de cada vez e aplica a parte que o agente assume. Mude os números até ficarem parecidos com a sua operação.",
      },
      {
        titulo: "A pessoa continua no processo",
        texto:
          "O agente faz a parte repetitiva. Conferir, decidir e responder pelo resultado continua com alguém do time.",
      },
      {
        titulo: "O próximo passo é o diagnóstico",
        texto:
          "Na conversa, a Reset olha o processo de verdade, diz o que vale automatizar primeiro e o que precisa mudar antes.",
      },
    ],
  },
  aiScore: {
    texto: "Quer saber o que faz mais sentido para a sua empresa hoje?",
    apoio: "O RESET AI Score mostra em que nível sua empresa está no uso de IA e os próximos passos, em 5 minutos.",
  },
  cta: {
    titulo: ["Leve a simulação", "*para uma conversa.*"],
    apoio: "Descubra em que nível sua empresa está no uso de IA ou fale direto com um especialista.",
    botao: site.ctaAiScore,
  } satisfies CtaFinal,
  seo: {
    title: "Simulador de automações com IA | Reset IA",
    description:
      "Escolha até três processos, informe quantas vezes acontecem por mês e quanto tempo levam, e veja como ficam com agentes de IA e quanto tempo volta para o time.",
  },
};

export const modeloPorId = (id: ModeloId) => modelos.find((m) => m.id === id)!;
