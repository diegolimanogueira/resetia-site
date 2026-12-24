import { formacoes } from "@/content/formacoes";
import { waUrl } from "@/lib/whatsapp";

/** Lista de espera geral das formações de 2027. */
export const waListaEspera = () => waUrl(formacoes.cta.mensagem);
/** Pedido de proposta para levar uma formação à empresa. */
export const waEmpresa = () => waUrl(formacoes.cta.mensagemEmpresa);

/** Trecho de data-cta a partir de um rótulo: minúsculas, sem acento, com hífen. */
export const slugCta = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
