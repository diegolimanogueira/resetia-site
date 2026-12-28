import type { CenaId, Passo } from "./types";

/**
 * Mentorias de 2027 (plano de 24/12/2026): quatro tipos, cada um nascido de uma formação. Sem preço no site:
 * os valores ainda não foram fechados, e a mentoria é vendida por conversa.
 */

export interface Mentoria {
  id: string;
  /** Individual, grupo, trios ou formação. */
  tipo: string;
  nome: string;
  paraQuem: string;
  temas: string[];
  formato: string;
  /** Previsão de abertura em 2027. */
  abre: string;
}

const lista: Mentoria[] = [
  {
    id: "executiva",
    tipo: "Individual",
    nome: "Mentoria Executiva de IA",
    paraQuem: "Para o diretor ou dono que quer decidir onde a IA entra no negócio.",
    temas: [
      "Entender o negócio e o time",
      "O assistente do líder configurado",
      "Primeiro caso com resultado medido",
      "Regras, riscos e adoção",
      "Plano de 90 dias",
    ],
    formato: "5 encontros de 1 hora em 10 semanas, com diagnóstico. Até 3 pessoas por vez.",
    abre: "Fevereiro",
  },
  {
    id: "grupo-lideres",
    tipo: "Grupo",
    nome: "Mentoria em Grupo para Líderes",
    paraQuem: "Para quem fez o IA para Líderes e quer continuar com acompanhamento.",
    temas: [
      "Um caso real por encontro, trazido pelo grupo",
      "O resultado medido antes e depois",
      "O agente da área revisado em conjunto",
      "Plano de 90 dias acompanhado",
    ],
    formato: "8 líderes, 6 encontros quinzenais de 1h30, online.",
    abre: "Junho",
  },
  {
    id: "projeto-champions",
    tipo: "Trios",
    nome: "Mentoria de Projeto para Champions",
    paraQuem: "Para quem saiu da turma aberta com uma primeira versão (protótipo) e quer colocar em uso.",
    temas: ["Problema certo", "Construção", "Segurança", "Resultado medido"],
    formato: "Trios, 4 encontros quinzenais.",
    abre: "Setembro",
  },
  {
    id: "consultores",
    tipo: "Formação",
    nome: "Mentoria para Consultores e Instrutores de IA",
    paraQuem: "Para quem quer dar treinamento de IA em empresas.",
    temas: [
      "Montar um treinamento de IA por área e um programa de Champions",
      "Aula prática em 90 minutos",
      "Diagnóstico antes e depois",
      "Proposta e preço",
      "Material e skills",
    ],
    formato: "Grupo de 6, 8 semanas.",
    abre: "Agosto",
  },
];

/** A conversa começa pelas cinco perguntas: a mensagem já vai com elas para a pessoa preencher. */
export const mensagemMentoria = (m?: Pick<Mentoria, "nome">) =>
  [
    m ? `Olá! Tenho interesse na ${m.nome}.` : "Olá! Tenho interesse nas mentorias da Reset IA.",
    "Empresa:",
    "Cargo:",
    "Tamanho do time:",
    "O que quero resolver:",
    "Prazo:",
  ].join("\n");

export const mentorias = {
  hero: {
    kicker: "Mentorias 2027",
    titulo: ["Depois da sala,", "*o trabalho continua.*"],
    lead: "Quatro mentorias para quem quer acompanhamento de perto. Cada uma continua uma formação e ajuda você a colocar em prática o que aprendeu, até medir o resultado.",
  },
  cena: "mentoria" as CenaId,
  lista,
  rotulos: { temas: "O que acontece", formato: "Formato", abre: "Previsão de abertura", cta: "Quero conversar" },
  nota: "Previsão de abertura em 2027. As vagas são poucas e tudo começa com uma conversa.",
  comoFunciona: {
    kicker: "Como funciona",
    titulo: ["Uma conversa curta", "*antes de qualquer proposta.*"],
    passos: [
      {
        numero: "01",
        titulo: "Cinco perguntas",
        texto:
          "Empresa, cargo, tamanho do time, o que você quer resolver e o prazo. Elas já vão escritas na mensagem do WhatsApp.",
      },
      {
        numero: "02",
        titulo: "Conversa de 20 minutos",
        texto: "Para entender o seu caso e ver se o melhor caminho é uma mentoria ou um programa para a empresa.",
      },
      {
        numero: "03",
        titulo: "Proposta em 24 horas",
        texto: "Você recebe a proposta no dia seguinte, com formato, calendário e o que será entregue.",
      },
    ] satisfies Passo[],
  },
  empresa: {
    titulo: "E a mentoria da empresa inteira?",
    texto:
      "Para a empresa, o acompanhamento contínuo se chama RESET Performance: a Reset mantém os agentes de IA funcionando, participa da reunião mensal do comitê de IA e atualiza tudo a cada trimestre.",
    link: { label: "Ver o trabalho com empresas", href: "/solucoes" },
  },
  cta: {
    kicker: "Mentorias",
    titulo: ["Conte o que você", "*quer resolver.*"],
    apoio: "A mensagem já vai com as cinco perguntas. Responda no seu tempo.",
    botao: "Quero conversar sobre mentoria",
    secundario: { label: "Ver as formações", href: "/formacoes/" },
  },
  seo: {
    title: "Mentorias de IA para líderes, Champions e consultores | Reset IA",
    description:
      "Quatro mentorias para 2027: Executiva de IA, em Grupo para Líderes, de Projeto para Champions e para Consultores e Instrutores de IA. Entrada por conversa.",
  },
};

export const mentoriaPorId = (id: string) => lista.find((m) => m.id === id);
