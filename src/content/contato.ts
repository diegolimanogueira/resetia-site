/**
 * Formulário de contato (/contato/): pedido de vaga em turma, entrada na lista de espera e pedido de proposta
 * para a empresa. É para onde vão os botões "Quero uma vaga", "Quero entrar na lista de espera", "Quero entrar na
 * lista", "Quero levar para a minha empresa" e "Quero uma proposta". O pedido é gravado no mesmo banco do RESET
 * AI Score (tabela pedidos); se o banco não responder, a pessoa envia os mesmos dados pelo WhatsApp.
 * Sem prazo de resposta nem promessa de vaga: só o que já está escrito nas formações e na agenda.
 */
export type TipoPedido = "vaga" | "lista" | "empresa";

export const contato = {
  seo: {
    title: "Vaga, lista de espera ou proposta | Reset IA",
    description:
      "Peça uma vaga em uma turma, entre na lista de espera das formações de 2027 ou peça uma proposta para levar a formação para a sua empresa.",
  },
  kicker: "Fale com a Reset",
  tipos: {
    vaga: {
      titulo: "Quero uma vaga",
      lead: "Preencha os dados abaixo. A Reset entra em contato para confirmar data, local e condições da turma.",
      enviar: "Pedir a minha vaga",
    },
    lista: {
      titulo: "Quero entrar na lista de espera",
      lead: "Preencha os dados abaixo. Quem está na lista recebe data, local e condições antes de todo mundo.",
      enviar: "Entrar na lista de espera",
    },
    empresa: {
      titulo: "Quero levar para a minha empresa",
      lead: "Preencha os dados abaixo. A Reset entra em contato para entender a sua empresa e montar a proposta: carga horária, calendário e turmas são definidos nela.",
      enviar: "Pedir uma proposta",
    },
  } satisfies Record<TipoPedido, { titulo: string; lead: string; enviar: string }>,
  /** Rótulo do formato escolhido no botão de origem, quando houver: "Formato: Turma aberta". */
  formato: "Formato",
  campos: {
    nome: "Nome",
    email: "E-mail",
    whatsapp: "WhatsApp (opcional)",
    whatsappApoio: "Com DDD. Usado só para falar sobre este pedido.",
    empresa: "Empresa",
    cargo: "Cargo",
    cidade: "Cidade",
    interesse: "Formação de interesse",
    interesseVazio: "Escolha uma formação",
    naoSei: "Ainda não sei",
  },
  /** Texto da autorização, com o link da política no meio: antes + link + depois. */
  consentimento: {
    antes: "Autorizo a Reset IA a usar estes dados para responder a este pedido, conforme a",
    link: { label: "política de privacidade", href: "/privacidade/" },
    depois: ".",
  },
  erros: {
    obrigatorio: "Preencha este campo.",
    nome: "Informe o seu nome.",
    email: "Informe um e-mail válido.",
    whatsapp: "Informe o WhatsApp com DDD.",
    interesse: "Escolha uma formação ou a opção Ainda não sei.",
    consentimento: "Marque a autorização para enviar o pedido.",
  },
  enviando: "Enviando…",
  recebido: {
    titulo: "Pedido recebido.",
    texto: "A Reset responde pelo e-mail ou pelo WhatsApp que você informou.",
    apoio: "Se quiser adiantar a conversa, continue agora pelo WhatsApp.",
    botao: "Continuar pelo WhatsApp",
    voltar: { label: "Ver as formações", href: "/formacoes/" },
  },
  /** O banco não respondeu: o pedido segue pelo WhatsApp, com os dados já escritos na mensagem. */
  falhou: {
    titulo: "Não foi possível registrar o pedido agora.",
    texto:
      "Para o pedido chegar, envie pelo WhatsApp. A mensagem já vai com os dados que você preencheu, é só conferir e enviar.",
    botao: "Enviar pelo WhatsApp",
    tentar: "Tentar de novo",
  },
  /**
   * Mensagens de WhatsApp de quem não escolheu uma formação (com formação, vale a mensagem dela) e o fim da
   * mensagem de quem já enviou o formulário.
   */
  mensagens: {
    lista: "Olá! Quero entrar na lista de espera das formações de 2027 da Reset IA.",
    empresa: "Olá! Quero levar uma formação da Reset IA para a minha empresa.",
    enviado: "Acabei de enviar o pedido pelo formulário do site.",
  },
};
