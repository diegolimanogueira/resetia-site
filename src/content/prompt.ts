/**
 * Criador de prompt do laboratório (28/12/2026). A pessoa escolhe a área e a tarefa, conta o contexto e sai com um
 * prompt completo (papel, contexto, tarefa em passos, formato, regras e lugar para o material) para colar no Claude
 * ou no ChatGPT. O texto é montado em `src/lib/prompt.ts`, no navegador: nada do que a pessoa escreve sai dali.
 */

export type AreaId = "vendas" | "marketing" | "atendimento" | "financeiro" | "pessoas" | "lideranca";

export interface TarefaPrompt {
  id: string;
  nome: string;
  /** Quem a IA deve ser. */
  papel: string;
  tarefa: string;
  passos: string[];
  /** O que a pessoa cola no fim do prompt. Completa "Cole aqui ...". */
  material: string;
}

export const areas: { id: AreaId; nome: string; tarefas: TarefaPrompt[] }[] = [
  {
    id: "vendas",
    nome: "Vendas",
    tarefas: [
      {
        id: "proposta",
        nome: "Responder a um pedido de proposta",
        papel: "Você é um vendedor consultivo experiente.",
        tarefa: "Escreva a resposta para um cliente que pediu uma proposta.",
        passos: [
          "Diga, em uma linha, o que o cliente quer resolver.",
          "Liste o que ainda falta saber antes de mandar a proposta.",
          "Escreva a resposta, com um próximo passo claro e uma data.",
        ],
        material: "o pedido do cliente",
      },
      {
        id: "reuniao",
        nome: "Preparar uma reunião com cliente",
        papel: "Você é um gerente de contas que prepara cada reunião com cuidado.",
        tarefa: "Prepare a minha próxima reunião com este cliente.",
        passos: [
          "Resuma o que já se sabe do cliente.",
          "Sugira o objetivo da reunião e cinco perguntas para fazer.",
          "Aponte duas objeções prováveis e como responder a cada uma.",
        ],
        material: "as suas anotações sobre o cliente",
      },
    ],
  },
  {
    id: "marketing",
    nome: "Marketing",
    tarefas: [
      {
        id: "posts",
        nome: "Planejar os posts da semana",
        papel: "Você é um estrategista de conteúdo para redes sociais.",
        tarefa: "Monte o plano de posts da próxima semana.",
        passos: [
          "Proponha um tema para cada dia, ligado ao que a empresa vende.",
          "Para cada tema, escreva a primeira frase do post.",
          "Diga qual tema merece virar vídeo e por quê.",
        ],
        material: "os temas e os produtos que você quer divulgar",
      },
      {
        id: "reaproveitar",
        nome: "Transformar um texto longo em posts",
        papel: "Você é um editor que adapta conteúdo para cada canal.",
        tarefa: "Transforme o material abaixo em três posts.",
        passos: [
          "Separe as três ideias mais fortes do material.",
          "Escreva um post para cada ideia, sem repetir frases.",
          "Mantenha fatos e números exatamente como estão no material.",
        ],
        material: "o texto original",
      },
    ],
  },
  {
    id: "atendimento",
    nome: "Atendimento",
    tarefas: [
      {
        id: "reclamacao",
        nome: "Responder a uma reclamação",
        papel: "Você é um especialista em atendimento ao cliente.",
        tarefa: "Escreva a resposta para a reclamação abaixo.",
        passos: [
          "Diga, em uma linha, o que deixou o cliente insatisfeito.",
          "Escreva a resposta: reconheça o problema, diga o que será feito e quando.",
          "Aponte o que eu preciso confirmar com o time antes de enviar.",
        ],
        material: "a mensagem do cliente, sem dados pessoais",
      },
      {
        id: "duvidas",
        nome: "Criar respostas para dúvidas frequentes",
        papel: "Você é um especialista em atendimento que escreve de forma simples.",
        tarefa: "Crie respostas padrão para as dúvidas mais comuns dos clientes.",
        passos: [
          "Agrupe as dúvidas parecidas.",
          "Escreva uma resposta curta para cada grupo.",
          "Marque as respostas que dependem de uma informação que você não tem.",
        ],
        material: "as dúvidas que os clientes mandam",
      },
    ],
  },
  {
    id: "financeiro",
    nome: "Financeiro",
    tarefas: [
      {
        id: "resultado",
        nome: "Explicar o resultado do mês",
        papel: "Você é um analista financeiro que explica números para quem não é da área.",
        tarefa: "Explique o que mudou no resultado deste mês.",
        passos: [
          "Compare com o mês anterior e destaque as três maiores diferenças.",
          "Para cada uma, diga a causa provável e o que confirmar.",
          "Termine com uma pergunta que a diretoria deveria fazer.",
        ],
        material: "os números do mês e do mês anterior",
      },
      {
        id: "contrato",
        nome: "Ler um contrato antes de assinar",
        papel: "Você é um analista de contratos atento a riscos.",
        tarefa: "Leia o contrato abaixo e aponte o que merece atenção.",
        passos: [
          "Resuma o contrato em cinco linhas.",
          "Liste prazos, multas e obrigações de cada lado.",
          "Marque os trechos que um advogado deveria revisar.",
        ],
        material: "o texto do contrato",
      },
    ],
  },
  {
    id: "pessoas",
    nome: "Pessoas",
    tarefas: [
      {
        id: "vaga",
        nome: "Escrever a descrição de uma vaga",
        papel: "Você é um recrutador que escreve vagas claras e honestas.",
        tarefa: "Escreva a descrição da vaga abaixo.",
        passos: [
          "Descreva o trabalho do dia a dia em cinco linhas.",
          "Separe o que é obrigatório do que é desejável.",
          "Tire qualquer exigência que não tenha a ver com o trabalho.",
        ],
        material: "o que você já sabe sobre a vaga",
      },
      {
        id: "feedback",
        nome: "Preparar uma conversa de feedback",
        papel: "Você é um líder experiente em conversas difíceis.",
        tarefa: "Ajude a preparar uma conversa de feedback.",
        passos: [
          "Organize os fatos, sem julgamento.",
          "Sugira como abrir a conversa e o que pedir daqui para frente.",
          "Liste duas reações prováveis e como responder a cada uma.",
        ],
        material: "os fatos que você quer conversar, sem o nome da pessoa",
      },
    ],
  },
  {
    id: "lideranca",
    nome: "Liderança",
    tarefas: [
      {
        id: "ata",
        nome: "Transformar uma reunião em decisões",
        papel: "Você é um chefe de gabinete organizado.",
        tarefa: "Transforme as anotações da reunião em uma ata curta.",
        passos: [
          "Liste as decisões tomadas.",
          "Liste os combinados, com responsável e prazo.",
          "Aponte o que ficou em aberto.",
        ],
        material: "as anotações ou a transcrição da reunião",
      },
      {
        id: "decisao",
        nome: "Preparar uma decisão",
        papel: "Você é um conselheiro que ajuda a decidir com clareza.",
        tarefa: "Ajude a decidir entre as opções abaixo.",
        passos: [
          "Descreva cada opção em duas linhas.",
          "Compare prós, contras e riscos.",
          "Diga o que você recomendaria e o que mudaria a sua recomendação.",
        ],
        material: "as opções e o que pesa na decisão",
      },
    ],
  },
];

interface Opcao {
  id: string;
  nome: string;
  /** A linha que a opção coloca no prompt. */
  texto: string;
}

export const tons: Opcao[] = [
  { id: "direto", nome: "Direto", texto: "Tom direto, sem rodeios." },
  { id: "cordial", nome: "Cordial", texto: "Tom cordial e próximo." },
  { id: "formal", nome: "Formal", texto: "Tom formal e respeitoso." },
  { id: "didatico", nome: "Didático", texto: "Tom didático, explicando cada termo." },
];

export const formatos: Opcao[] = [
  { id: "texto", nome: "Texto curto", texto: "Responda em até três parágrafos curtos." },
  { id: "topicos", nome: "Tópicos", texto: "Responda em tópicos, uma ideia por linha." },
  { id: "tabela", nome: "Tabela", texto: "Organize a resposta em uma tabela." },
  { id: "passos", nome: "Passo a passo", texto: "Responda em passos numerados." },
  { id: "mensagem", nome: "Mensagem pronta", texto: "Entregue a mensagem pronta para copiar e enviar." },
];

export const regras: (Opcao & { padrao: boolean })[] = [
  {
    id: "nao-inventar",
    nome: "Não inventar",
    texto: "Não invente dados. Se faltar informação, diga o que falta.",
    padrao: true,
  },
  {
    id: "perguntar",
    nome: "Perguntar antes",
    texto: "Antes de começar, faça até três perguntas se algo não estiver claro.",
    padrao: true,
  },
  { id: "simples", nome: "Sem jargão", texto: "Use palavras simples, sem jargão.", padrao: true },
  { id: "incerteza", nome: "Dizer o que não sabe", texto: "Diga em que pontos você não tem certeza.", padrao: false },
  { id: "versoes", nome: "Dar duas versões", texto: "Entregue duas versões para eu escolher.", padrao: false },
];

export type ParteId = "papel" | "contexto" | "tarefa" | "formato" | "regras" | "material";

export const criador = {
  campos: {
    area: "Área",
    tarefa: "Tarefa",
    contexto: "Contexto",
    contextoApoio:
      "O que a empresa faz, para quem e qual é a situação. Duas ou três linhas bastam. Não escreva dado pessoal nem segredo da empresa.",
    tom: "Tom",
    formato: "Formato da resposta",
    regras: "Regras",
  },
  /** Títulos das seções do prompt, na ordem em que aparecem. */
  secoes: {
    papel: "Papel",
    contexto: "Contexto",
    tarefa: "Tarefa",
    passos: "Como fazer",
    formato: "Formato da resposta",
    regras: "Regras",
    material: "Material",
  },
  semContexto: "[Escreva aqui, em duas ou três linhas: o que a empresa faz, para quem e qual é a situação.]",
  idioma: "Escreva em português do Brasil.",
  material: "[Cole aqui {material}.]",
  resultado: "Seu prompt",
  anatomia: {
    titulo: "O que um bom prompt tem",
    contagem: "{prontas} de {total} partes prontas",
    partes: {
      papel: { nome: "Papel", falta: "" },
      contexto: { nome: "Contexto", falta: "Falta contar o contexto. É o que mais muda a resposta." },
      tarefa: { nome: "Tarefa em passos", falta: "" },
      formato: { nome: "Formato e tom", falta: "" },
      regras: { nome: "Regras", falta: "Marque ao menos uma regra." },
      material: { nome: "Lugar para o material", falta: "" },
    } satisfies Record<ParteId, { nome: string; falta: string }>,
  },
  acoes: {
    claude: "Abrir no Claude",
    chatgpt: "Abrir no ChatGPT",
  },
  privacidade:
    "O que você escreve fica só no seu navegador. Ao abrir no Claude ou no ChatGPT, o texto vai para a ferramenta que você escolheu.",
};
