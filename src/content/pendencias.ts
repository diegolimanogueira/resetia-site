import { FALTA } from "./site";

/**
 * Tudo o que falta o Diego fornecer, em um lugar só (pedido dele em 29/12). Enquanto um campo estiver com
 * [FALTA], o bloco que depende dele não aparece no site: ver `preenchido`. Nunca inventar o que falta.
 */
export const pendencias = {
  /**
   * Depoimentos da home: um caso em destaque, com nome, cargo, empresa e um número (com o rótulo que diz o que
   * ele mede). Só entra com a autorização de quem fala e da empresa. Enquanto faltar, o espaço não aparece.
   */
  casoDestaque: { nome: FALTA, cargo: FALTA, empresa: FALTA, numero: FALTA, rotuloNumero: FALTA, texto: FALTA },
  /**
   * Turma de fevereiro (aula aberta de Agentes de IA na Prática, em Campinas): data, local e investimento.
   * Cada campo aparece no card da turma assim que for preenchido; os outros continuam ocultos.
   */
  turmaFevereiro: { data: FALTA, local: FALTA, investimento: FALTA },
  /**
   * Bio da Élida: dois fatos concretos (empresas onde atuou, resultados ou anos de experiência). Até lá, a página
   * Sobre e a home mostram a bio atual, que está em sobre.ts.
   */
  elida: { fatos: [FALTA, FALTA] },
  /** Rodapé: o CNPJ entra na linha legal quando for informado. */
  rodape: { cnpj: FALTA },
};

/** Verdadeiro quando todos os valores foram informados: nenhum vazio, nenhum com [FALTA]. */
export const preenchido = (...valores: string[]) => valores.every((v) => v.trim() !== "" && !v.includes(FALTA));
