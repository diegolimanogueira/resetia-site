import type { BlocoId, CenarioId } from "@/content/simulador";
import { type RodadaDoAgente, lerRodada } from "./simulador";
import { chamarFuncao, supabase } from "./supabase";

/** O agente de verdade mora na função do Supabase: sem ela configurada (dev, staging), a bancada não o oferece. */
export const agenteLigado = () => supabase.ativo;

/**
 * Laboratório de IA: pede ao agente de verdade os passos do agente do fluxo, para o caso que a pessoa escreveu.
 * Vão só o processo, os blocos e o caso; o prompt é montado no servidor. "limite" quando a cota do laboratório
 * acabou; "falhou" para qualquer outro problema (rede, função fora do ar, resposta incompleta).
 */
export async function pedirRodada(
  cenario: CenarioId,
  fluxo: BlocoId[],
  entrada: string,
): Promise<RodadaDoAgente | "limite" | "falhou"> {
  const r = await chamarFuncao<{ status?: string }>(
    { acao: "laboratorio", cenario, fluxo, entrada },
    { timeout: 50_000 },
  );
  if (r.dados?.status === "limite") return "limite";
  return (r.ok && r.dados?.status === "ok" ? lerRodada(r.dados, fluxo) : null) ?? "falhou";
}
