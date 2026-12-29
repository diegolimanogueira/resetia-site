import type { Formacao, FormatoId } from "./formacoes";

/**
 * Fica fora de formacoes.ts para o formulário de contato (que roda no navegador) usar a mensagem sem levar junto o
 * conteúdo inteiro das formações.
 */

/** Mensagem de WhatsApp de cada pedido: lista de espera, aula aberta ou proposta para a empresa. */
export function mensagemFormacao(f: Pick<Formacao, "nome">, formato?: FormatoId) {
  switch (formato) {
    case "in-company":
      return `Olá! Quero levar a formação ${f.nome} para a minha empresa.`;
    case "turma-aberta":
      return `Olá! Quero entrar na lista de espera da turma aberta de ${f.nome}, na região de Campinas.`;
    case "oficina":
      return `Olá! Quero entrar na lista de espera da oficina de sábado de ${f.nome}.`;
    case "aula-aberta":
      return `Olá! Quero participar da aula aberta de ${f.nome}.`;
    case "online":
      return `Olá! Quero saber da próxima oficina online de ${f.nome}.`;
    default:
      return `Olá! Quero entrar na lista de espera de ${f.nome}.`;
  }
}
