import { contato, type TipoPedido } from "@/content/contato";
import type { Formacao, FormatoId } from "@/content/formacoes";
import { mensagemFormacao } from "@/content/formacoes-mensagens";
import { waUrl } from "@/lib/whatsapp";

type OpcoesPedido = { formacao?: string; formato?: FormatoId; de?: string };

/**
 * Link do formulário de contato para um pedido: vaga em turma, lista de espera ou proposta para a empresa.
 * `formacao` e `formato` já deixam o formulário preenchido; `de` é o data-cta do botão clicado (vai junto no pedido).
 */
export function linkPedido(tipo: TipoPedido, { formacao, formato, de }: OpcoesPedido = {}) {
  const q = new URLSearchParams({ tipo });
  if (formacao) q.set("formacao", formacao);
  if (formato) q.set("formato", formato);
  if (de) q.set("de", de);
  return `/contato/?${q.toString()}`;
}

const TIPOS: readonly TipoPedido[] = ["vaga", "lista", "empresa"];

/**
 * As formações e os formatos que o formulário conhece: só slug e nome. A página monta no servidor, para o
 * navegador não receber o conteúdo inteiro das formações.
 */
export interface CatalogoPedido {
  formacoes: readonly { slug: string; nome: string }[];
  /** Nome de cada formato, pelo id. */
  formatos: Readonly<Partial<Record<FormatoId, string>>>;
}

/** O pedido que veio no endereço de /contato/. Só aceita o que o site conhece; sem tipo, é a lista de espera. */
export function lerPedido(busca: string, catalogo: CatalogoPedido): { tipo: TipoPedido } & OpcoesPedido {
  const q = new URLSearchParams(busca);
  const tipo = q.get("tipo") as TipoPedido;
  const formacao = q.get("formacao") ?? "";
  const formato = q.get("formato") ?? "";
  const de = q.get("de") ?? "";
  return {
    tipo: TIPOS.includes(tipo) ? tipo : "lista",
    formacao: catalogo.formacoes.some((f) => f.slug === formacao) ? formacao : undefined,
    formato: Object.hasOwn(catalogo.formatos, formato) ? (formato as FormatoId) : undefined,
    de: /^[a-z0-9-]{1,80}$/.test(de) ? de : undefined,
  };
}

/**
 * O pedido de uma oferta de formação. Proposta para a empresa e lista de espera (turma aberta e oficina de sábado)
 * passam pelo formulário; aula aberta e oficina online seguem direto no WhatsApp.
 */
export function pedidoDaOferta(f: Pick<Formacao, "nome" | "slug">, formato: FormatoId, de: string) {
  if (formato === "in-company") return linkPedido("empresa", { formacao: f.slug, formato, de });
  if (formato === "turma-aberta" || formato === "oficina")
    return linkPedido("lista", { formacao: f.slug, formato, de });
  return waUrl(mensagemFormacao(f, formato));
}

/** Mensagem de WhatsApp de um pedido: a da formação escolhida ou, sem formação, a geral do tipo. */
export function mensagemPedido(tipo: TipoPedido, formacao?: Pick<Formacao, "nome">, formato?: FormatoId) {
  if (formacao) return mensagemFormacao(formacao, tipo === "empresa" ? "in-company" : formato);
  return tipo === "empresa" ? contato.mensagens.empresa : contato.mensagens.lista;
}

/** A mesma mensagem com os dados do formulário, para quando o banco não respondeu. */
export function mensagemComDados(
  base: string,
  d: { nome: string; email: string; empresa: string; cargo: string; cidade: string },
) {
  const c = contato.campos;
  return [
    base,
    "",
    `${c.nome}: ${d.nome}`,
    `${c.empresa}: ${d.empresa}`,
    `${c.cargo}: ${d.cargo}`,
    `${c.cidade}: ${d.cidade}`,
    `${c.email}: ${d.email}`,
  ].join("\n");
}

/** Trecho de data-cta a partir de um rótulo: minúsculas, sem acento, com hífen. */
export const slugCta = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
