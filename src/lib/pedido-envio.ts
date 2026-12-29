import type { TipoPedido } from "@/content/contato";
import type { FormatoId } from "@/content/formacoes";
import { lerOrigem, novoId } from "@/lib/ai-score/navegador";
import { ambiente, enviar } from "@/lib/supabase";

export interface DadosPedido {
  tipo: TipoPedido;
  nome: string;
  email: string;
  /** Já normalizado (55 + DDD + número) ou null. */
  whatsapp: string | null;
  empresa: string;
  cargo: string;
  cidade: string;
  /** Slug da formação ou "nao-sei". */
  interesse: string;
  formato?: FormatoId;
  /** data-cta do botão que trouxe a pessoa ao formulário. */
  de?: string;
}

const LIMITE_MS = 10_000;

/**
 * Grava o pedido na tabela `pedidos` (o mesmo banco do RESET AI Score). Devolve `true` só quando o banco confirmou.
 * Sem Supabase configurado, com o projeto fora do ar ou depois de 10 segundos sem resposta, devolve `false` e o
 * formulário oferece o WhatsApp. Se foi instabilidade, o pedido fica na fila do navegador para um novo envio.
 */
export async function enviarPedido(p: DadosPedido): Promise<boolean> {
  const linha = {
    id: novoId(),
    tipo: p.tipo,
    nome: p.nome,
    email: p.email,
    whatsapp: p.whatsapp,
    empresa: p.empresa,
    cargo: p.cargo,
    cidade: p.cidade,
    interesse: p.interesse,
    formato: p.formato ?? null,
    origem: { ...lerOrigem(), ...(p.de ? { botao: p.de } : {}) },
    ambiente,
  };
  const limite = new Promise<"limite">((resolver) => setTimeout(() => resolver("limite"), LIMITE_MS));
  return (await Promise.race([enviar("pedidos", linha), limite])) === "ok";
}
