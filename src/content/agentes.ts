import { ctaPadrao } from "./solucoes";
import type { Agente, AreaId } from "./types";

export const areas: Array<{ id: AreaId; nome: string }> = [
  { id: "marketing", nome: "Marketing" },
  { id: "vendas", nome: "Vendas" },
  { id: "customer-success", nome: "Customer Success" },
];

export const nomeDaArea = (id: AreaId) => areas.find((a) => a.id === id)!.nome;

const lista: Agente[] = [
  {
    area: "marketing",
    nome: "Social Content",
    texto: "Pautas, legendas, roteiros, carrosséis e calendário editorial.",
  },
  {
    area: "marketing",
    nome: "Creative Studio",
    texto: "Ideias visuais e variações de peças, com revisão da marca.",
  },
  { area: "marketing", nome: "Campaign Builder", texto: "Briefings, campanhas, ofertas e mensagens por canal." },
  { area: "marketing", nome: "Market Intelligence", texto: "Concorrentes, tendências e oportunidades de mercado." },
  {
    area: "marketing",
    nome: "Performance Analyst",
    texto: "Análise conjunta dos resultados de anúncios, do CRM e das vendas.",
  },
  {
    area: "marketing",
    nome: "SEO & Content",
    texto: "Pesquisa de temas, ajustes para aparecer melhor nas buscas e sugestões de conteúdo.",
  },
  {
    area: "marketing",
    nome: "CRM & Segmentation",
    texto: "Grupos de clientes e mensagens definidos pelo comportamento de cada um.",
  },
  { area: "marketing", nome: "Brand Guardian", texto: "Conferência do tom de voz e das regras da marca." },
  { area: "marketing", nome: "Customer Insights", texto: "Análise de avaliações, comentários e pesquisas." },
  { area: "marketing", nome: "Marketing Planning", texto: "Planos, metas, campanhas e acompanhamento." },
  {
    area: "vendas",
    nome: "AI SDR",
    texto: "Primeira triagem dos contatos interessados e encaminhamento das oportunidades.",
  },
  {
    area: "vendas",
    nome: "Sales Prospecting",
    texto: "Pesquisa sobre as empresas-alvo e preparo da abordagem de cada uma.",
  },
  { area: "vendas", nome: "Follow-up", texto: "Sequência de contatos, lembretes e próximos passos de cada venda." },
  {
    area: "vendas",
    nome: "Sales Proposal",
    texto: "Propostas montadas com dados e com os modelos de proposta aprovados.",
  },
  {
    area: "vendas",
    nome: "CRM Intelligence",
    texto: "Identificação de negócios parados e de falhas no funil de vendas.",
  },
  {
    area: "vendas",
    nome: "Sales Coach",
    texto: "Análise, com autorização, das conversas de venda e das objeções dos clientes.",
  },
  { area: "vendas", nome: "Sales Forecast", texto: "Apoio à previsão de vendas, com base no histórico e no funil." },
  { area: "vendas", nome: "Product Knowledge", texto: "Consulta a catálogos, condições e políticas." },
  {
    area: "vendas",
    nome: "Sales Opportunity",
    texto: "Sinais de que um cliente da carteira pode comprar outro produto ou um plano maior.",
  },
  { area: "vendas", nome: "Sales Management", texto: "Painéis e recomendações para gestores comerciais." },
  { area: "customer-success", nome: "Customer Onboarding", texto: "Orientação e acompanhamento de novos clientes." },
  {
    area: "customer-success",
    nome: "Customer Support",
    texto: "Sugestões de resposta ao cliente e encaminhamento dos casos fora do padrão.",
  },
  { area: "customer-success", nome: "Churn Risk", texto: "Sinais de risco de cancelamento e ações preventivas." },
  { area: "customer-success", nome: "Customer Health", texto: "Visão geral da situação dos clientes da carteira." },
  { area: "customer-success", nome: "Retention", texto: "Planos para recuperar clientes em risco de sair." },
  {
    area: "customer-success",
    nome: "Expansion",
    texto: "Identificação de oportunidades de vender mais para quem já é cliente.",
  },
  {
    area: "customer-success",
    nome: "Voice of Customer",
    texto: "Resumo de feedbacks, chamados de suporte e pesquisas.",
  },
  { area: "customer-success", nome: "Renewal", texto: "Gestão de vencimentos e oportunidades de renovação." },
  { area: "customer-success", nome: "CS Copilot", texto: "Resumos, contexto e próximos passos para o time." },
  { area: "customer-success", nome: "Customer Journey", texto: "Gargalos e oportunidades na experiência do cliente." },
];

export const agentes = {
  hero: {
    kicker: "Agentes de IA",
    titulo: ["Seu time, com", "*novas capacidades.*"],
    lead: "30 exemplos do que um agente de IA pode fazer em Marketing, Vendas e Customer Success (o cuidado com o cliente depois da venda). Não vendemos robôs genéricos: desenhamos cada solução para o processo, os dados e as metas de cada empresa.",
    link: { label: "Entenda a Agent Factory", href: "/solucoes/agent-factory" },
  },
  filtro: {
    rotulo: "Explore por área",
    todos: "Todos",
    /** Anúncio para leitor de tela quando o filtro muda. */
    contagem: (n: number) => `${n} agentes`,
  },
  lista,
  aviso:
    "As aplicações são exemplos do que pode ser feito, não produtos prontos que servem para qualquer empresa. O que o agente faz sozinho, as integrações, os dados, a segurança, a qualidade e os custos são definidos em cada projeto.",
  complexidade: {
    kicker: "Menos complexidade",
    titulo: ["Não é preciso somar", "*mais uma ferramenta.*"],
    texto:
      "Avaliamos as licenças que a empresa já tem, o que está repetido e o que dá para juntar. Um agente pode complementar ou substituir tarefas de ferramentas específicas, desde que os testes comprovem qualidade, segurança e custo total vantajoso.",
    link: { label: "Conheça a Agent Factory", href: "/solucoes/agent-factory" },
  },
  cta: ctaPadrao,
};

/** As três frentes da Agent Factory, com exemplos por área (página da solução). */
export const categoriasAgentes: Array<{
  area: AreaId;
  nome: string;
  descricao: string;
  agentes: Array<{ nome: string; texto: string }>;
}> = [
  {
    area: "marketing",
    nome: "Marketing Intelligence",
    descricao: "Agentes para ajudar sua empresa a planejar, criar e executar as ações de Marketing.",
    agentes: [
      {
        nome: "Social Content Agent",
        texto: "Criação de pautas, calendários, legendas, roteiros e conteúdos para redes sociais.",
      },
      {
        nome: "Creative Studio Agent",
        texto: "Apoio na criação de ideias visuais, peças e variações de campanhas.",
      },
      { nome: "Campaign Agent", texto: "Planejamento de campanhas, mensagens e ofertas." },
      { nome: "Market Intelligence Agent", texto: "Análise de concorrentes, tendências e oportunidades." },
      {
        nome: "Performance Agent",
        texto: "Análise de resultados de campanhas e identificação de onde dá para melhorar.",
      },
      { nome: "CRM Agent", texto: "Separação dos clientes em grupos e apoio para personalizar as mensagens." },
    ],
  },
  {
    area: "vendas",
    nome: "Sales Intelligence",
    descricao: "Agentes para apoiar o time de vendas, reduzir tarefas operacionais e melhorar a conversão em vendas.",
    agentes: [
      { nome: "AI SDR Agent", texto: "Primeira triagem das oportunidades de venda." },
      { nome: "Prospecting Agent", texto: "Pesquisa sobre as empresas-alvo e preparação da abordagem." },
      {
        nome: "Follow-up Agent",
        texto: "Organização e execução, com supervisão, da sequência de contatos com cada cliente.",
      },
      { nome: "Proposal Agent", texto: "Elaboração de propostas comerciais." },
      {
        nome: "CRM Intelligence Agent",
        texto: "Análise do funil de vendas, das oportunidades paradas e das prioridades comerciais.",
      },
      { nome: "Sales Coach Agent", texto: "Apoio ao treinamento e à evolução da equipe de vendas." },
    ],
  },
  {
    area: "customer-success",
    nome: "Customer Intelligence",
    descricao:
      "Agentes para fortalecer o relacionamento com os clientes e manter e ampliar a receita de quem já compra.",
    agentes: [
      { nome: "Customer Support Agent", texto: "Atendimento inicial e resolução dos pedidos mais comuns." },
      { nome: "Onboarding Agent", texto: "Apoio aos primeiros passos de novos clientes." },
      { nome: "Customer Health Agent", texto: "Acompanhamento da situação e do engajamento dos clientes da carteira." },
      { nome: "Retention Agent", texto: "Identificação de clientes em risco e apoio às ações para mantê-los." },
      {
        nome: "Expansion Agent",
        texto: "Identificação de oportunidades de vender outros produtos ou planos maiores aos clientes atuais.",
      },
      { nome: "Voice of Customer Agent", texto: "Análise de feedbacks e identificação de melhorias na experiência." },
    ],
  },
];

/** Agent Factory: exemplos por frente e a seção sobre ferramentas redundantes (sem promessa de economia). */
export const consolidacao = {
  exemplos: {
    kicker: "Exemplos de agentes",
    titulo: ["Uma fábrica.", "*Muitas possibilidades.*"],
    aviso:
      "Os exemplos representam possibilidades de aplicação. Cada solução é definida conforme os processos, dados, integrações e necessidades do cliente.",
  },
  kicker: "Simplifique. Aproveite melhor o que já tem.",
  titulo: ["Sua empresa pode estar pagando por mais tecnologia", "*do que realmente precisa.*"],
  paragrafos: [
    "Avaliamos as ferramentas que as equipes usam para encontrar funções repetidas, assinaturas pouco usadas e atividades que um agente sob medida pode assumir.",
    "Nosso objetivo não é substituir ferramentas indiscriminadamente. É encontrar a combinação mais eficiente entre agentes, plataformas existentes e necessidades reais do negócio.",
    "Consideramos os custos de implantar, operar e manter cada solução para encontrar economias que se sustentam.",
  ],
  passos: ["Funções repetidas", "Assinaturas pouco usadas", "Atividades para agentes sob medida"],
  catalogo: { label: "Ver os 30 agentes do catálogo", href: "/agentes-de-ia" },
};
