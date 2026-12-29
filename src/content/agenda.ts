import type { FormatoId } from "./formacoes";
import { pendencias, preenchido } from "./pendencias";
import type { CenaId } from "./types";

/**
 * Agenda prevista de 2027 (plano de 24/12/2026). É previsão: mês e cidade, sem dia. Data e local são confirmados
 * primeiro com quem está na lista de espera. Trocar `status` para "confirmada" só com a data fechada pelo Diego.
 */

/**
 * Data, local e investimento de uma turma (pedido do Diego em 29/12). Campo vazio ou com [FALTA] não aparece.
 * O investimento é a única exceção à regra "nada de valores no site", e só vale para turma com data fechada.
 */
export interface DetalhesTurma {
  data: string;
  local: string;
  investimento: string;
}

export type ItemAgenda = {
  mes: string;
  /** Rótulo curto do formato: turma aberta, oficina de sábado, aula aberta, mentoria. */
  tipo: string;
  nome: string;
  /** Cidade ou "Online". Sem cidade definida, fica "Cidade a definir". */
  local: string;
  status: "previsao" | "confirmada";
  /** O que já está fechado da turma. Sem isso, o card mostra só o mês e a cidade. */
  detalhes?: DetalhesTurma;
} & ({ formacao: string; formato: FormatoId } | { mentoria: string });

const itens: ItemAgenda[] = [
  {
    mes: "Fevereiro",
    tipo: "Aula aberta",
    nome: "Agentes de IA na Prática",
    local: "Campinas",
    status: "previsao",
    detalhes: pendencias.turmaFevereiro,
    formacao: "agentes-de-ia-na-pratica",
    formato: "aula-aberta",
  },
  {
    mes: "Fevereiro",
    tipo: "Mentoria",
    nome: "Mentoria Executiva de IA",
    local: "Online",
    status: "previsao",
    mentoria: "executiva",
  },
  {
    mes: "Março",
    tipo: "Oficina de sábado",
    nome: "IA para Líderes",
    local: "Fortaleza",
    status: "previsao",
    formacao: "ia-para-lideres",
    formato: "oficina",
  },
  {
    mes: "Maio",
    tipo: "Turma aberta",
    nome: "IA para Líderes",
    local: "Campinas",
    status: "previsao",
    formacao: "ia-para-lideres",
    formato: "turma-aberta",
  },
  {
    mes: "Junho",
    tipo: "Oficina de sábado",
    nome: "Champions de IA",
    local: "Fortaleza",
    status: "previsao",
    formacao: "champions-de-ia",
    formato: "oficina",
  },
  {
    mes: "Junho",
    tipo: "Mentoria",
    nome: "Mentoria em Grupo para Líderes",
    local: "Online",
    status: "previsao",
    mentoria: "grupo-lideres",
  },
  {
    mes: "Agosto",
    tipo: "Turma aberta",
    nome: "Champions de IA",
    local: "Campinas",
    status: "previsao",
    formacao: "champions-de-ia",
    formato: "turma-aberta",
  },
  {
    mes: "Agosto",
    tipo: "Mentoria",
    nome: "Mentoria para Consultores e Instrutores de IA",
    local: "Online",
    status: "previsao",
    mentoria: "consultores",
  },
  {
    mes: "Setembro",
    tipo: "Mentoria",
    nome: "Mentoria de Projeto para Champions",
    local: "Online",
    status: "previsao",
    mentoria: "projeto-champions",
  },
  {
    mes: "Outubro",
    tipo: "Oficina de sábado",
    nome: "Agentes de IA na Prática",
    local: "Cidade a definir",
    status: "previsao",
    formacao: "agentes-de-ia-na-pratica",
    formato: "oficina",
  },
  {
    mes: "Novembro",
    tipo: "Turma aberta",
    nome: "IA para Líderes",
    local: "Campinas",
    status: "previsao",
    formacao: "ia-para-lideres",
    formato: "turma-aberta",
  },
];

export const agenda = {
  hero: {
    kicker: "Agenda 2027",
    titulo: ["O ano, mês a mês.", "*De Fortaleza a Campinas.*"],
    lead: "Turmas abertas na região de Campinas, oficinas de sábado em Fortaleza e mentorias online. Dentro das empresas, o calendário é combinado na proposta.",
  },
  cena: "brasil" as CenaId,
  itens,
  rotulos: {
    previsao: "Previsão",
    confirmada: "Confirmada",
    cta: "Quero entrar na lista",
    ctaMentoria: "Quero conversar",
    detalhes: { data: "Data", local: "Local", investimento: "Investimento" } satisfies Record<
      keyof DetalhesTurma,
      string
    >,
  },
  aviso:
    "Esta é a previsão para 2027. Data e local de cada turma são confirmados primeiro com quem está na lista de espera.",
  /** Link para a agenda completa, nas páginas das formações. */
  link: { label: "Ver a agenda completa", href: "/agenda" },
  empresa: {
    titulo: "Quer uma data só para a sua empresa?",
    texto: "Na sua empresa, a formação acontece no calendário do seu time, com os casos do seu dia a dia.",
    botao: "Quero levar para a minha empresa",
  },
  cta: {
    kicker: "Lista de espera",
    titulo: ["Não achou a sua cidade", "*ou o seu mês?*"],
    apoio: "Diga onde você está e o que quer aprender. As próximas turmas abrem onde há mais gente na lista.",
    botao: "Quero entrar na lista de espera",
    secundario: { label: "Ver as formações", href: "/formacoes/" },
  },
  seo: {
    title: "Agenda 2027: turmas, oficinas e mentorias | Reset IA",
    description:
      "Previsão de 2027 da Reset IA: turmas abertas em Campinas, oficinas de sábado em Fortaleza e mentorias online. Entre na lista de espera e saiba primeiro.",
  },
};

/** O que já foi fechado de uma turma, na ordem de exibição: data, local e investimento. Só os campos preenchidos. */
export const detalhesDaTurma = (item: ItemAgenda) =>
  (["data", "local", "investimento"] as const)
    .map((campo) => ({ campo, rotulo: agenda.rotulos.detalhes[campo], valor: item.detalhes?.[campo] ?? "" }))
    .filter((d) => preenchido(d.valor));
