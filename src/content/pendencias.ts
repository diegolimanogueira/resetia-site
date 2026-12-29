import { FALTA } from "./site";

/**
 * Tudo o que falta o Diego fornecer, em um lugar só (pedido dele em 29/12). Enquanto um campo estiver com
 * [FALTA], o bloco que depende dele não aparece no site: ver `preenchido`. Nunca inventar o que falta.
 */
export const pendencias = {
  /** Rodapé: o CNPJ entra na linha legal quando for informado. */
  rodape: { cnpj: FALTA },
};

/** Verdadeiro quando todos os valores foram informados: nenhum vazio, nenhum com [FALTA]. */
export const preenchido = (...valores: string[]) => valores.every((v) => v.trim() !== "" && !v.includes(FALTA));
