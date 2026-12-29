/**
 * Agente de verdade do Laboratório de IA, lado do servidor: confere o pedido que veio do navegador, monta o
 * prompt e o esquema da resposta. Vai para a função supabase/functions/ai-score pelo nucleo.js (ver
 * lib/ai-score/servidor.ts). O navegador manda só o processo, os blocos e o caso: o prompt nasce aqui, para a
 * função não virar um caminho aberto para qualquer instrução.
 */
import { type BlocoId, type CenarioId, blocoPorId, blocos, cenarioPorId, cenarios } from "@/content/simulador";
import { instrucoesLaboratorio as i } from "@/content/simulador-instrucoes";
import { lerRodada, limitesAgente, passosDoAgente, podeRodar, promptDoAgente } from "./simulador";

interface Pedido {
  cenario: CenarioId;
  fluxo: BlocoId[];
  entrada: string;
}

/** Só passa um processo que existe, um fluxo que roda e tem passo do agente, e um caso dentro do tamanho. */
function lerPedido(corpo: Record<string, unknown>): Pedido | null {
  const cenario = cenarios.find((c) => c.id === corpo.cenario)?.id;
  const fluxo = (Array.isArray(corpo.fluxo) ? corpo.fluxo : []) as BlocoId[];
  const entrada = typeof corpo.entrada === "string" ? corpo.entrada.trim() : "";
  const conhecidos = fluxo.every((id) => blocos.some((b) => b.id === id)) && new Set(fluxo).size === fluxo.length;
  if (!cenario || !conhecidos || !podeRodar(fluxo) || passosDoAgente(fluxo).length === 0) return null;
  if (entrada.length < limitesAgente.entrada.min || entrada.length > limitesAgente.entrada.max) return null;
  return { cenario, fluxo, entrada };
}

/** JSON que o modelo devolve: um texto por passo do agente, e se o caso pede uma pessoa. */
function esquemaRodada(fluxo: BlocoId[]) {
  const ids = passosDoAgente(fluxo);
  return {
    type: "object",
    properties: {
      passos: {
        type: "object",
        properties: Object.fromEntries(ids.map((id) => [id, { type: "string" }])),
        required: ids,
        additionalProperties: false,
      },
      delicado: { type: "boolean" },
    },
    required: ["passos", "delicado"],
    additionalProperties: false,
  };
}

const lista = (itens: string[]) => itens.map((t) => `- ${t}`).join("\n");

/** O prompt que a pessoa vê na aba Prompt, mais o contexto da demonstração. A base só entra se o fluxo consultar. */
function sistemaDoAgente({ cenario, fluxo }: Pedido) {
  const prompt = promptDoAgente({ cenario, fluxo, vezes: 0, minutos: {} }, i.empresa);
  const base = fluxo.includes("consultar") ? `${i.comBase}\n${lista(cenarioPorId(cenario).base)}` : i.semBase;
  const campos = passosDoAgente(fluxo).map((id) => `${id}: ${blocoPorId(id).nome}`);
  return [
    i.abertura,
    `${i.prompt}\n\n${prompt}`,
    base,
    `${i.campos}\n${lista(campos)}`,
    ...i.resposta,
    i.visitante,
  ].join("\n\n");
}

const mensagemDoCaso = (entrada: string) => `${i.caso}\n\n${entrada}`;

export const laboratorio = { lerPedido, esquemaRodada, sistemaDoAgente, mensagemDoCaso, lerRodada };
