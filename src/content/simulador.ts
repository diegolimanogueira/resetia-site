import { site } from "./site";
import type { CenaId, CtaFinal } from "./types";

/**
 * Laboratório de IA (28/12/2026, pedido do Diego: "algo mais inovador, construtor de fluxo, criador de prompt,
 * simulador real e eficaz"). Substitui a calculadora de horas de 24/12. A pessoa monta um fluxo com blocos
 * (gatilho, agente, pessoa, ação), roda um caso de exemplo passo a passo, vê o que o diagnóstico do fluxo aponta,
 * copia o prompt do agente e faz a conta do tempo. As regras ficam em `src/lib/simulador.ts`.
 *
 * Os casos são inventados para a demonstração e nada é enviado de verdade. Os minutos de cada bloco e as vezes por
 * mês de cada cenário são só um ponto de partida para a pessoa ajustar: não são promessa nem resultado de cliente.
 * Sem valores em reais: a conta é em horas.
 */

export type TipoBloco = "gatilho" | "agente" | "pessoa" | "acao";

export type BlocoId =
  | "whatsapp"
  | "email"
  | "formulario"
  | "agenda"
  | "arquivo"
  | "classificar"
  | "extrair"
  | "consultar"
  | "comparar"
  | "redigir"
  | "priorizar"
  | "aprovar"
  | "excecao"
  | "responder"
  | "registrar"
  | "avisar";

export interface Bloco {
  id: BlocoId;
  tipo: TipoBloco;
  nome: string;
  /** O que o bloco faz, em uma linha. */
  faz: string;
  /** O que aparece na simulação quando o caso não traz uma saída própria para o bloco. */
  saida: string;
  /** Minutos que o passo leva hoje, feito à mão. Ponto de partida, a pessoa ajusta. */
  minutos: number;
  /** A linha que o bloco coloca no prompt do agente. */
  prompt: string;
}

export const blocos: Bloco[] = [
  {
    id: "whatsapp",
    tipo: "gatilho",
    nome: "Mensagem no WhatsApp",
    faz: "Um cliente escreve para a empresa.",
    saida: "Mensagem recebida.",
    minutos: 0,
    prompt: "Você entra quando um cliente escreve para a empresa no WhatsApp.",
  },
  {
    id: "email",
    tipo: "gatilho",
    nome: "E-mail recebido",
    faz: "Chega um e-mail na caixa do time.",
    saida: "E-mail recebido.",
    minutos: 0,
    prompt: "Você entra quando chega um e-mail na caixa do time.",
  },
  {
    id: "formulario",
    tipo: "gatilho",
    nome: "Formulário enviado",
    faz: "Alguém preenche o formulário do site.",
    saida: "Formulário recebido.",
    minutos: 0,
    prompt: "Você entra quando alguém envia o formulário do site.",
  },
  {
    id: "agenda",
    tipo: "gatilho",
    nome: "Dia e hora marcados",
    faz: "O fluxo começa sozinho, na hora combinada.",
    saida: "Chegou a hora combinada.",
    minutos: 0,
    prompt: "Você entra sozinho, no dia e na hora combinados.",
  },
  {
    id: "arquivo",
    tipo: "gatilho",
    nome: "Documento novo",
    faz: "Um arquivo entra na pasta ou no sistema.",
    saida: "Documento recebido.",
    minutos: 0,
    prompt: "Você entra quando um documento novo aparece na pasta ou no sistema.",
  },
  {
    id: "classificar",
    tipo: "agente",
    nome: "Entende o pedido",
    faz: "Lê e diz do que se trata e se é urgente.",
    saida: "Pedido entendido e classificado.",
    minutos: 2,
    prompt: "Leia o que chegou e diga, em uma linha, do que se trata e se é urgente.",
  },
  {
    id: "extrair",
    tipo: "agente",
    nome: "Separa os dados",
    faz: "Tira do texto os dados que importam.",
    saida: "Dados separados.",
    minutos: 4,
    prompt: "Separe os dados que importam (quem, o quê, quanto e para quando) em uma lista curta.",
  },
  {
    id: "consultar",
    tipo: "agente",
    nome: "Consulta a base",
    faz: "Busca a informação nos documentos e sistemas da empresa.",
    saida: "Informação encontrada na base.",
    minutos: 6,
    prompt: "Procure a informação na base da empresa. Use só o que encontrar lá.",
  },
  {
    id: "comparar",
    tipo: "agente",
    nome: "Confere com a regra",
    faz: "Compara com a regra, a meta ou o período anterior.",
    saida: "Conferido com a regra.",
    minutos: 6,
    prompt: "Compare com a regra combinada e aponte cada diferença que encontrar.",
  },
  {
    id: "redigir",
    tipo: "agente",
    nome: "Escreve o texto",
    faz: "Deixa pronta a resposta, o resumo ou o relatório.",
    saida: "Texto pronto.",
    minutos: 8,
    prompt: "Escreva o texto final, curto e no tom da empresa.",
  },
  {
    id: "priorizar",
    tipo: "agente",
    nome: "Define a prioridade",
    faz: "Diz o que deve ser tratado primeiro e por quê.",
    saida: "Prioridade definida.",
    minutos: 3,
    prompt: "Dê a prioridade (alta, média ou baixa) e explique o motivo em uma linha.",
  },
  {
    id: "aprovar",
    tipo: "pessoa",
    nome: "Pessoa aprova",
    faz: "Alguém do time confere antes de sair.",
    saida: "Uma pessoa leu e aprovou.",
    minutos: 2,
    prompt: "Não envie nada antes de uma pessoa do time aprovar.",
  },
  {
    id: "excecao",
    tipo: "pessoa",
    nome: "Pessoa trata a exceção",
    faz: "O que foge da regra vai para alguém decidir.",
    saida: "Nada fugiu da regra: o caso seguiu direto.",
    minutos: 5,
    prompt: "Se o caso fugir da regra ou for delicado, pare e passe para uma pessoa, com um resumo do que viu.",
  },
  {
    id: "responder",
    tipo: "acao",
    nome: "Responde ou entrega",
    faz: "Manda a resposta ou o relatório para quem pediu.",
    saida: "Enviado para quem pediu.",
    minutos: 3,
    prompt: "Entregue o texto final pronto para envio.",
  },
  {
    id: "registrar",
    tipo: "acao",
    nome: "Registra no sistema",
    faz: "Anota no CRM, na planilha ou no sistema.",
    saida: "Registrado no sistema.",
    minutos: 3,
    prompt: "Entregue também um resumo de uma linha, para o registro no sistema.",
  },
  {
    id: "avisar",
    tipo: "acao",
    nome: "Avisa o time",
    faz: "Manda um aviso para o responsável.",
    saida: "Time avisado.",
    minutos: 2,
    prompt: "Diga quem do time precisa ser avisado e por quê.",
  },
];

export type CenarioId = "atendimento" | "relatorio" | "documentos" | "contatos";

export interface Caso {
  id: string;
  nome: string;
  /** O que chega no gatilho. */
  entrada: string;
  /** Caso que não deve sair sem uma pessoa olhar. */
  delicado: boolean;
  /** O que cada bloco produz neste caso. O que faltar usa a saída padrão do bloco. */
  saidas: Partial<Record<BlocoId, string>>;
}

export interface Cenario {
  id: CenarioId;
  nome: string;
  resumo: string;
  /** Completa "Você é o agente de IA que ..." no prompt. */
  papel: string;
  fluxo: BlocoId[];
  /** Vezes por mês, como ponto de partida. */
  vezes: number;
  casos: Caso[];
  /** Pede o caso de quem vai testar com o agente de verdade. */
  dica: string;
  /** O que o agente de verdade sabe da empresa do exemplo. Ele só enxerga isto se o fluxo tiver o passo de consulta. */
  base: string[];
}

export const cenarios: Cenario[] = [
  {
    id: "atendimento",
    nome: "Pedido pelo WhatsApp",
    resumo: "O cliente pergunta e o agente responde com as informações da empresa.",
    papel: "atende os pedidos que chegam pelo WhatsApp",
    fluxo: ["whatsapp", "classificar", "consultar", "redigir", "aprovar", "responder", "registrar"],
    vezes: 300,
    dica: "Escreva a mensagem que um cliente mandaria.",
    base: [
      "A empresa entrega kits de café da manhã para empresas, de segunda a sábado, só dentro da cidade.",
      "Pedido mínimo de 20 kits, com pelo menos dois dias de antecedência.",
      "Cancelamento sem custo até a véspera da entrega.",
      "Reclamação, pedido que chegou errado e pedido de cancelamento vão para uma pessoa do time.",
      "Preço e desconto, só o time de vendas informa.",
    ],
    casos: [
      {
        id: "orcamento",
        nome: "Pedido de orçamento",
        entrada: "Oi! Vocês entregam para empresas? Preciso de 40 kits de café da manhã para sexta.",
        delicado: false,
        saidas: {
          classificar: "Pedido de orçamento. Urgente: a entrega é nesta sexta.",
          extrair: "40 kits de café da manhã, entrega na sexta, cliente empresa.",
          consultar: "Achou na base: kit para empresas, pedido mínimo de 20 e dois dias de antecedência.",
          comparar: "Dentro da regra: quantidade acima do mínimo e prazo possível.",
          priorizar: "Prioridade alta: pedido grande e com data.",
          redigir:
            "Olá! Entregamos sim. Para 40 kits na sexta, preciso fechar o pedido até quarta. Posso mandar as opções de kit?",
          responder: "Resposta enviada pelo WhatsApp.",
          registrar: "Conversa e pedido anotados no CRM.",
          avisar: "Vendas avisada do pedido novo.",
        },
      },
      {
        id: "reclamacao",
        nome: "Reclamação",
        entrada: "Meu pedido chegou errado pela segunda vez. Quero cancelar tudo.",
        delicado: true,
        saidas: {
          classificar: "Reclamação com pedido de cancelamento. Caso delicado: precisa de uma pessoa.",
          extrair: "Segundo erro seguido no pedido. O cliente pede o cancelamento.",
          consultar: "Achou na base: o histórico do cliente e a regra de cancelamento.",
          comparar: "Segundo erro seguido: pela regra, o caso sobe para o responsável.",
          priorizar: "Prioridade alta: risco de perder o cliente.",
          redigir: "Rascunho pronto, com pedido de desculpas e as opções da regra de cancelamento.",
          aprovar: "A pessoa leu, ajustou o tom e aprovou.",
          excecao: "O responsável assumiu a conversa e ligou para o cliente.",
          responder: "Resposta enviada pelo WhatsApp.",
          registrar: "Reclamação anotada no CRM, com o que foi combinado.",
          avisar: "Responsável pelo atendimento avisado.",
        },
      },
    ],
  },
  {
    id: "relatorio",
    nome: "Relatório da semana",
    resumo: "O agente reúne os números, compara com a meta e entrega o relatório pronto.",
    papel: "monta o relatório semanal de indicadores",
    fluxo: ["agenda", "consultar", "comparar", "redigir", "aprovar", "responder", "registrar"],
    vezes: 4,
    dica: "Escreva os números da semana, do jeito que você os recebe.",
    base: [
      "O relatório acompanha três números: vendas, atendimentos resolvidos e produtos em falta no estoque.",
      "Metas: vendas iguais ou acima da semana anterior, nove em cada dez atendimentos resolvidos e nenhum produto em falta.",
      "Número abaixo da meta vai no topo do relatório, com a pergunta sobre o que mudou.",
      "Queda forte em qualquer número: a gestora da área vê antes de o relatório sair.",
      "O relatório tem uma página e vai para a diretoria.",
    ],
    casos: [
      {
        id: "normal",
        nome: "Semana dentro da meta",
        entrada: "Segunda, 8h: hora de montar o relatório da semana.",
        delicado: false,
        saidas: {
          classificar: "Relatório de rotina, sem urgência.",
          extrair: "Números da semana separados por área.",
          consultar: "Reuniu vendas, atendimentos e estoque dos três sistemas.",
          comparar: "Tudo dentro da meta. Vendas um pouco acima da semana passada.",
          priorizar: "Nenhum ponto de atenção nesta semana.",
          redigir: "Relatório de uma página, com os três números e o que mudou.",
          responder: "Relatório enviado para a diretoria.",
          registrar: "Relatório guardado na pasta da semana.",
          avisar: "Gestores avisados de que o relatório saiu.",
        },
      },
      {
        id: "queda",
        nome: "Semana com queda",
        entrada: "Segunda, 8h: hora de montar o relatório da semana.",
        delicado: true,
        saidas: {
          classificar: "Relatório de rotina, com um número fora do esperado.",
          extrair: "Números da semana separados por área.",
          consultar: "Reuniu vendas, atendimentos e estoque dos três sistemas.",
          comparar: "Atendimentos resolvidos ficaram bem abaixo da meta. O resto ficou normal.",
          priorizar: "Ponto de atenção: atendimento.",
          redigir: "Relatório com a queda no topo e a pergunta: o que mudou no atendimento?",
          aprovar: "A gestora conferiu o número com o time antes de liberar.",
          excecao: "A gestora de atendimento recebeu o alerta antes de o relatório sair.",
          responder: "Relatório enviado para a diretoria, com a queda explicada.",
          registrar: "Relatório guardado na pasta da semana.",
          avisar: "Gestora de atendimento avisada da queda.",
        },
      },
    ],
  },
  {
    id: "documentos",
    nome: "Conferência de documentos",
    resumo: "O agente lê o documento, compara com a regra e separa o que tem diferença.",
    papel: "confere os documentos que chegam",
    fluxo: ["arquivo", "extrair", "comparar", "excecao", "registrar", "avisar"],
    vezes: 120,
    dica: "Descreva o documento que chegou e o que ele precisa bater.",
    base: [
      "Toda nota fiscal de fornecedor precisa bater com o pedido de compra: itens, quantidades e data.",
      "Com qualquer diferença entre a nota e o pedido, a nota não é paga e o caso vai para Compras decidir.",
      "Nota sem pedido de compra também vai para Compras.",
      "Nota conferida e sem diferença: o Financeiro é avisado para pagar no prazo.",
    ],
    casos: [
      {
        id: "certo",
        nome: "Nota sem diferença",
        entrada: "Uma nota fiscal de fornecedor entrou na pasta.",
        delicado: false,
        saidas: {
          classificar: "Nota fiscal de fornecedor.",
          extrair: "Fornecedor, itens, quantidades e data lidos da nota.",
          consultar: "Achou o pedido de compra da nota.",
          comparar: "Tudo igual ao pedido de compra.",
          priorizar: "Sem pressa: nota dentro do prazo.",
          redigir: "Resumo da conferência em três linhas.",
          registrar: "Nota lançada no sistema.",
          avisar: "Financeiro avisado: nota liberada.",
        },
      },
      {
        id: "diferenca",
        nome: "Nota com diferença",
        entrada: "Uma nota fiscal de fornecedor entrou na pasta.",
        delicado: true,
        saidas: {
          classificar: "Nota fiscal de fornecedor.",
          extrair: "Fornecedor, itens, quantidades e data lidos da nota.",
          consultar: "Achou o pedido de compra da nota.",
          comparar: "Diferença: a nota traz 12 caixas e o pedido de compra pedia 10.",
          priorizar: "Prioridade alta: a nota não pode ser paga assim.",
          redigir: "Mensagem pronta para o fornecedor, explicando a diferença.",
          aprovar: "Compras leu a mensagem e aprovou o envio.",
          excecao: "Compras recebeu a diferença e decidiu devolver duas caixas.",
          responder: "Mensagem enviada ao fornecedor.",
          registrar: "Nota lançada com a observação da diferença.",
          avisar: "Financeiro avisado: nota em espera até a devolução.",
        },
      },
    ],
  },
  {
    id: "contatos",
    nome: "Contato pelo formulário",
    resumo: "O agente lê o contato, diz a prioridade e deixa a primeira resposta pronta.",
    papel: "cuida dos contatos que chegam pelo formulário do site",
    fluxo: ["formulario", "extrair", "priorizar", "redigir", "aprovar", "responder", "registrar"],
    vezes: 80,
    dica: "Escreva o que a pessoa preencheu no formulário.",
    base: [
      "A empresa vende treinamento para equipes comerciais de outras empresas.",
      "Perfil de cliente: empresa com equipe de vendas, em contato feito por quem decide ou influencia a compra.",
      "Contato do perfil: a primeira resposta oferece dois horários para uma conversa com o vendedor.",
      "Contato fora do perfil, como estudante ou fornecedor: resposta educada, com o link dos materiais abertos.",
      "Proposta e condições, só o vendedor envia, depois da primeira conversa.",
    ],
    casos: [
      {
        id: "perfil",
        nome: "Contato com perfil",
        entrada: "Diretora comercial de uma rede com 12 lojas quer treinar a equipe neste trimestre.",
        delicado: false,
        saidas: {
          classificar: "Pedido de proposta de treinamento.",
          extrair: "Cargo: diretora comercial. Empresa: rede com 12 lojas. Prazo: este trimestre.",
          consultar: "Achou na base: a proposta de treinamento para equipes comerciais.",
          comparar: "Dentro do perfil de cliente da empresa.",
          priorizar: "Prioridade alta: quem decide, empresa do perfil e prazo curto.",
          redigir: "Mensagem pronta, com duas opções de horário para a primeira conversa.",
          responder: "Mensagem enviada em nome do vendedor.",
          registrar: "Contato criado no CRM, com a prioridade.",
          avisar: "Vendedor avisado para acompanhar.",
        },
      },
      {
        id: "fora",
        nome: "Contato fora do perfil",
        entrada: "Estudante pede material gratuito para um trabalho da faculdade.",
        delicado: false,
        saidas: {
          classificar: "Pedido de material, sem intenção de compra.",
          extrair: "Perfil: estudante. Pedido: material gratuito.",
          consultar: "Achou na base: a página de materiais abertos.",
          comparar: "Fora do perfil de cliente da empresa.",
          priorizar: "Prioridade baixa: não é cliente do perfil.",
          redigir: "Resposta educada, com o link dos materiais abertos.",
          responder: "Resposta enviada.",
          registrar: "Contato anotado como fora do perfil.",
          avisar: "Ninguém precisou ser avisado.",
        },
      },
    ],
  },
];

/** O que o diagnóstico do fluxo aponta. "erro" impede a simulação; "alerta" deixa rodar e avisa. */
export type AchadoId =
  | "vazio"
  | "sem-gatilho"
  | "sem-acao"
  | "sem-agente"
  | "sem-pessoa"
  | "escreve-sem-base"
  | "responde-sem-texto"
  | "responde-sem-aprovar"
  | "sem-registro";

export const achados: Record<AchadoId, { nivel: "erro" | "alerta"; texto: string }> = {
  vazio: { nivel: "erro", texto: "Comece por um gatilho: é ele que dispara o fluxo." },
  "sem-gatilho": { nivel: "erro", texto: "O primeiro passo precisa ser um gatilho. Sem ele, nada dispara o fluxo." },
  "sem-acao": { nivel: "erro", texto: "O fluxo não entrega nada. Termine com uma ação." },
  "sem-agente": { nivel: "alerta", texto: "Não há passo do agente. Assim o fluxo só repassa a informação." },
  "sem-pessoa": { nivel: "alerta", texto: "Nenhuma pessoa no fluxo. Alguém precisa responder pelo resultado." },
  "escreve-sem-base": {
    nivel: "alerta",
    texto: "O agente escreve sem consultar nada antes. É assim que ele inventa.",
  },
  "responde-sem-texto": { nivel: "alerta", texto: "Há uma entrega, mas nenhum passo escreve o que será entregue." },
  "responde-sem-aprovar": { nivel: "alerta", texto: "A entrega sai antes de uma pessoa olhar." },
  "sem-registro": { nivel: "alerta", texto: "Nada fica registrado. Depois ninguém sabe o que foi feito." },
};

export const simulador = {
  hero: {
    kicker: "Laboratório de IA",
    titulo: ["Monte um fluxo com agente de IA.", "*Rode e veja o que acontece.*"],
    lead: "Um lugar para mexer. Escolha um processo, monte o fluxo com gatilho, agente, pessoa e ação, rode um caso de exemplo e saia com o prompt pronto.",
  },
  cena: "agentes" as CenaId,
  /** Chamada na home, com a bancada só para montar e rodar. */
  home: {
    kicker: "Laboratório de IA",
    titulo: ["Monte um fluxo.", "*Aperte rodar.*"],
    lead: "Escolha um processo, mexa nos passos e veja o agente trabalhar em um caso de exemplo.",
    link: { label: "Abrir o laboratório completo", href: "/simulador/" },
  },
  fluxo: {
    kicker: "Construtor de fluxo",
    titulo: ["Quatro tipos de bloco.", "*O resto é com você.*"],
    lead: "Tire, troque e reordene os passos. O diagnóstico avisa o que falta e a simulação mostra o que acontece com cada caso.",
  },
  tipos: {
    gatilho: "Gatilho",
    agente: "Agente de IA",
    pessoa: "Pessoa",
    acao: "Ação",
  } satisfies Record<TipoBloco, string>,
  rotulos: {
    cenarios: "Escolha o processo",
    seuFluxo: "Seu fluxo",
    limpar: "Montar do zero",
    restaurar: "Voltar ao modelo",
    adicionarDepois: "Adicionar passo depois de {nome}",
    escolherGatilho: "Escolher o gatilho",
    escolher: "Escolha o bloco",
    semBlocos: "Todos os blocos já estão no fluxo.",
    fechar: "Fechar",
    subir: "Subir {nome}",
    descer: "Descer {nome}",
    remover: "Remover {nome}",
    diagnostico: "Diagnóstico do fluxo",
    niveis: { erro: "Impede de rodar", alerta: "Atenção" },
    painel: "Painel do fluxo",
    pronto: "Fluxo pronto. Rode com um caso de exemplo.",
    abas: { rodar: "Rodar", prompt: "Prompt", tempo: "Tempo" },
  },
  rodar: {
    caso: "Caso de exemplo",
    chega: "Chega isto",
    botao: "Rodar o fluxo",
    denovo: "Rodar de novo",
    impedido: "Resolva o que o diagnóstico marca como impedimento para rodar.",
    espera: "Esperando alguém do time. Neste teste, é você.",
    aprovar: "Aprovar",
    ajustar: "Pedir ajuste",
    ajustado: "A pessoa pediu um ajuste, o agente reescreveu e ela aprovou.",
    semBase: "Atenção: este texto saiu sem nenhuma consulta antes.",
    fim: {
      certo: "Fluxo concluído. {agente} do agente, {pessoa} de pessoas.",
      delicadoComPessoa: "Caso delicado, e uma pessoa olhou antes de sair. É assim que deve ser.",
      delicadoSemPessoa:
        "Este caso era delicado e saiu sem uma pessoa olhar. Coloque um passo de pessoa antes da entrega.",
    },
    passo: "passo",
    passos: "passos",
    aviso: "Casos inventados para a demonstração. Nada é enviado de verdade.",
  },
  agente: {
    pilula: "Escrever o meu caso",
    rotulo: "O que chega",
    botao: "Rodar com o agente",
    denovo: "Rodar de novo com o agente",
    curto: "Escreva o caso com um pouco mais de detalhe para rodar.",
    pedindo: "O agente está lendo o seu caso. Leva alguns segundos.",
    falhou: "O agente não respondeu agora. Tente de novo em instantes ou rode um caso de exemplo.",
    limite:
      "O laboratório chegou ao limite de testes com o agente por agora. Rode um caso de exemplo ou volte mais tarde.",
    semAgente: "Este fluxo não tem passo do agente, então não há o que a IA fazer. Coloque um passo do agente.",
    excecao: "O caso fugiu da regra e foi para uma pessoa decidir.",
    base: {
      titulo: "Ver a base que o agente consulta",
      nota: "Empresa inventada para a demonstração. O agente só enxerga esta base se o fluxo tiver o passo Consulta a base.",
    },
    privacidade:
      "O que você escrever vai para um modelo de IA (Claude, da Anthropic) fazer os passos do agente. A Reset IA não guarda o texto. Não escreva dados pessoais nem informação sigilosa.",
    aviso:
      "Os passos do agente foram escritos agora por IA, a partir do seu caso. Os passos de pessoas e as entregas são simulados: nada é enviado de verdade.",
  },
  prompt: {
    titulo: "O prompt do agente deste fluxo",
    apoio: "Muda junto com os blocos. Copie e teste no Claude ou no ChatGPT.",
    empresa: "Nome da empresa (opcional)",
    semEmpresa: "[nome da empresa]",
    secoes: {
      papel: "Papel",
      quando: "Quando você entra",
      passos: "O que você faz, nesta ordem",
      pessoa: "Onde entra uma pessoa",
      regras: "Regras",
      entrega: "O que entregar",
    },
    papel: "Você é o agente de IA que {papel} na {empresa}.",
    semGatilho: "Ainda não há gatilho neste fluxo.",
    semPassos: "Ainda não há passo do agente neste fluxo.",
    semPessoa: "Nenhuma pessoa foi definida. Antes de usar, decida quem confere o resultado.",
    semEntrega: "Ainda não há entrega neste fluxo.",
    regras: [
      "Use só o que chegou e o que está na base. Se faltar informação, diga o que falta em vez de inventar.",
      "Não prometa prazo ou condição que não esteja na base.",
      "Use os dados pessoais só para esta tarefa.",
      "Escreva em português do Brasil, com frases curtas.",
    ],
    nota: "É um ponto de partida. No projeto, a Reset ajusta o prompt com a base e as regras da sua empresa.",
  },
  copiar: { botao: "Copiar prompt", copiado: "Copiado.", falhou: "Não deu para copiar. Selecione o texto e copie." },
  tempo: {
    vezes: "Vezes por mês",
    minutos: "Minutos de cada passo, hoje",
    minutosApoio: "Quanto tempo uma pessoa leva em cada passo. Ajuste para a sua operação.",
    kicker: "Tempo que volta para o time",
    porMes: "por mês",
    hoje: "Hoje esse trabalho consome {horas} por mês.",
    ficam: "Com o fluxo, {horas} continuam com pessoas: conferir e decidir.",
    ano: "Em um ano são {horas}, perto de {dias} de trabalho.",
    dia: "dia",
    dias: "dias",
    vazio: "Monte o fluxo e informe as vezes por mês para ver a conta.",
    aviso:
      "É uma estimativa feita com os seus números, considerando um dia de trabalho de 8 horas. O número real sai da análise do seu processo, na conversa com a Reset.",
  },
  enviar: {
    cta: "Enviar este fluxo para a Reset",
    apoio: "Abre o WhatsApp com o fluxo escrito. Um especialista responde.",
  },
  /** Mensagem do WhatsApp com o fluxo montado. `{processo}`, `{fluxo}`, `{vezes}` e `{horas}` são trocados. */
  mensagem: {
    abertura: "Olá! Montei um fluxo no laboratório do site da Reset IA e quero conversar sobre ele.",
    processo: "Processo: {processo}",
    fluxo: "Fluxo: {fluxo}",
    vazio: "ainda sem passos",
    tempo: "Acontece {vezes} vezes por mês. Tempo de volta estimado: {horas} por mês.",
  },
  criador: {
    kicker: "Criador de prompt",
    titulo: ["Do pedido solto", "*ao prompt que funciona.*"],
    lead: "Escolha a tarefa, conte o contexto e leve um prompt completo para colar no Claude ou no ChatGPT.",
  },
  comoLer: {
    kicker: "Como usar o laboratório",
    titulo: ["Três coisas", "*antes de decidir.*"],
    itens: [
      {
        titulo: "O fluxo é um desenho",
        texto:
          "Ele mostra a ordem dos passos e quem faz cada um. Para funcionar na sua empresa, o agente precisa da sua base, das suas regras e dos seus sistemas.",
      },
      {
        titulo: "A pessoa continua no processo",
        texto:
          "O agente faz a parte repetitiva. Conferir, decidir e responder pelo resultado continua com alguém do time.",
      },
      {
        titulo: "O próximo passo é o diagnóstico",
        texto:
          "Na conversa, a Reset olha o processo de verdade, diz o que vale automatizar primeiro e o que precisa mudar antes.",
      },
    ],
  },
  aiScore: {
    texto: "Quer saber o que faz mais sentido para a sua empresa hoje?",
    apoio: "O RESET AI Score mostra em que nível sua empresa está no uso de IA e os próximos passos, em 5 minutos.",
  },
  cta: {
    titulo: ["Leve o seu fluxo", "*para uma conversa.*"],
    apoio: "Descubra em que nível sua empresa está no uso de IA ou fale direto com um especialista.",
    botao: site.ctaAiScore,
  } satisfies CtaFinal,
  seo: {
    title: "Laboratório de IA: monte fluxos e crie prompts | Reset IA",
    description:
      "Monte um fluxo com agente de IA, rode um caso de exemplo, veja o tempo que volta para o time e crie prompts prontos para usar no Claude ou no ChatGPT.",
  },
};

export const blocoPorId = (id: BlocoId) => blocos.find((b) => b.id === id)!;
export const cenarioPorId = (id: CenarioId) => cenarios.find((c) => c.id === id)!;
