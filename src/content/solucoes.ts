import { nomesSolucoes } from "./solucoes-nomes";
import type { CtaFinal, Pergunta, Solucao } from "./types";

/** Fecho de todas as páginas: o convite do RESET 360, levando ao RESET AI Score (WhatsApp como segundo caminho). */
export const ctaPadrao: CtaFinal = {
  kicker: "O próximo ciclo começa aqui",
  titulo: ["Sua empresa está pronta", "para *resetar o futuro?*"],
  apoio:
    "Comece pelo RESET AI Score: em cerca de 5 minutos, descubra em que nível sua empresa está no uso de IA e por onde avançar.",
  botao: "Descobrir meu AI Score",
};

const lista: Solucao[] = [
  {
    slug: "ai-champions",
    num: "01",
    nome: nomesSolucoes["ai-champions"],
    nomePt: "Champions de IA",
    icone: "champions",
    frase: "Forme os líderes e as equipes que vão espalhar o uso de IA pela empresa.",
    headline: [
      "Sua empresa não precisa apenas de pessoas que usam IA.",
      "*Precisa de pessoas que sabem o que fazer com ela.*",
    ],
    descricao: [
      "Formamos líderes, gestores e multiplicadores (as pessoas que ensinam os colegas) para a IA virar um novo jeito de trabalhar.",
      "Do treinamento prático ao uso no dia a dia, ajudamos sua empresa a aprender o que precisa para usar IA nos processos, na gestão e na busca por resultados.",
    ],
    cta: {
      label: "Quero preparar meu time",
      mensagem: "Olá! Conheci a Reset pelo site e quero preparar meu time para IA com o RESET AI Champions.",
    },
    ctaSecundario: { label: "Conhecer o programa", href: "#sobre" },
    sobre: {
      titulo: ["A transformação com IA", "*começa pelas pessoas.*"],
      paragrafos: [
        "Ter as melhores ferramentas não significa saber usá-las para gerar resultado.",
        "Muitas empresas já investem em ChatGPT, Gemini, Claude e outras soluções, mas enfrentam o mesmo problema: as pessoas usam só uma pequena parte do que essas ferramentas oferecem.",
        "O RESET AI Champions foi desenvolvido para mudar esse cenário.",
        "Criamos programas de formação personalizados, que combinam capacitação, workshops práticos e desenvolvimento de multiplicadores internos.",
        "Nosso método junta tecnologia, estratégia e os problemas reais do dia a dia da empresa. Assim, gestores e equipes aprendem a trabalhar com IA de forma organizada, produtiva e voltada ao negócio.",
        "Não ensinamos só a usar ferramentas. Preparamos as pessoas para repensar o próprio trabalho, enxergar onde a IA ajuda e liderar a mudança no jeito de trabalhar.",
      ],
    },
    beneficios: {
      titulo: ["Sua equipe preparada para", "*uma nova era de trabalho.*"],
      itens: [
        {
          titulo: "Mais produtividade",
          texto:
            "Prepare as pessoas para reduzir tarefas repetitivas, entregar mais rápido e dedicar o tempo ao trabalho que mais importa.",
        },
        {
          titulo: "Melhor aproveitamento das ferramentas",
          texto:
            "Aproveite melhor as ferramentas de IA que sua empresa já contrata e reduza o desperdício com o que é pouco usado.",
        },
        {
          titulo: "Lideranças preparadas",
          texto:
            "Forme gestores que sabem encontrar oportunidades, orientar a equipe e usar IA nas decisões e na rotina de trabalho.",
        },
        {
          titulo: "Conhecimento que se multiplica",
          texto:
            "Forme profissionais de referência, que ensinam boas práticas aos colegas e ajudam outras áreas a adotar a IA.",
        },
        {
          titulo: "Aplicação prática desde o início",
          texto: "Transforme o aprendizado em aplicações reais, ligadas aos processos e aos objetivos da empresa.",
        },
      ],
    },
    entregaveis: {
      titulo: ["Uma jornada de capacitação feita", "*para a realidade da sua empresa.*"],
      itens: [
        "Diagnóstico inicial: o que as equipes já sabem de IA e o que precisam aprender.",
        "Workshops personalizados em ChatGPT, Gemini, Claude e outras ferramentas relevantes.",
        "Formação de gestores e líderes para trabalhar com IA.",
        "Desenvolvimento de multiplicadores internos, os AI Champions.",
        "Capacitação aplicada aos processos de Marketing, Vendas e Customer Success.",
        "Exercícios práticos e desafios de aplicação.",
        "Biblioteca inicial de exemplos de uso, prompts (os pedidos feitos à IA) e boas práticas.",
        "Plano de adoção da IA, com prioridades e orientações para continuar.",
        "Indicadores de participação, adoção e aplicação prática.",
      ],
    },
    paraQuem: {
      titulo: ["Ideal para empresas", "*que querem:*"],
      itens: [
        "Preparar seus times para trabalhar com inteligência artificial.",
        "Aproveitar melhor licenças e ferramentas já contratadas.",
        "Formar líderes para conduzir a transformação.",
        "Desenvolver uma cultura de inovação e aprendizado contínuo.",
        "Levar IA para diferentes áreas de forma organizada.",
        "Sair de treinamentos genéricos e avançar para aplicações reais.",
      ],
    },
    etapas: [
      {
        numero: "01",
        titulo: "Entendemos o negócio",
        texto: "Identificamos o perfil dos profissionais, os desafios do dia a dia e onde a IA pode ser aplicada.",
      },
      {
        numero: "02",
        titulo: "Personalizamos a formação",
        texto: "Montamos workshops e trilhas de aprendizado adequados ao nível de cada grupo.",
      },
      {
        numero: "03",
        titulo: "Colocamos a IA em prática",
        texto: "Desenvolvemos exercícios e aplicações conectados ao trabalho real dos participantes.",
      },
      {
        numero: "04",
        titulo: "Formamos multiplicadores",
        texto: "Preparamos profissionais para ensinar os colegas e apoiar a evolução da empresa.",
      },
      {
        numero: "05",
        titulo: "Medimos a evolução",
        texto: "Acompanhamos o uso da IA pelas equipes, as aplicações criadas e as oportunidades para continuar.",
      },
    ],
    ctaFinal: {
      titulo: ["O futuro da sua empresa depende das competências", "*que seu time desenvolve hoje.*"],
      texto: "Prepare suas lideranças para fazer a IA sair do potencial e entrar no trabalho do dia a dia.",
      botao: "Quero desenvolver meu time com IA",
    },
    relacionadas: ["processos-com-ia", "agent-factory", "governance"],
    seo: {
      title: "RESET AI Champions: líderes e equipes prontos para IA | Reset IA",
      description:
        "Formação de líderes, workshops personalizados e multiplicadores internos para transformar a IA em uma nova forma de trabalhar na sua empresa.",
    },
  },
  {
    slug: "processos-com-ia",
    num: "02",
    nome: nomesSolucoes["processos-com-ia"],
    nomePt: "Processos com IA",
    icone: "processos",
    frase: "Antes de automatizar, redesenhe o trabalho.",
    headline: ["Automatizar processos ruins não é transformação.", "*É acelerar a ineficiência.*"],
    descricao: [
      "Redesenhamos seus processos para que pessoas, tecnologia e inteligência artificial trabalhem melhor juntas.",
      "Encontramos os gargalos, cortamos desperdícios e deixamos a operação pronta para produzir mais, crescer e usar IA onde ela faz sentido.",
    ],
    cta: {
      label: "Quero transformar meus processos",
      mensagem: "Olá! Conheci a Reset pelo site e quero transformar meus processos com o RESET Processos com IA.",
    },
    ctaSecundario: { label: "Entender como funciona", href: "#como-funciona" },
    sobre: {
      titulo: ["Antes de implementar IA,", "*é preciso entender como o trabalho acontece.*"],
      paragrafos: [
        "Processos fragmentados, atividades manuais, retrabalho e falta de integração ainda limitam o desempenho de muitas empresas.",
        "Quando a IA entra sem que o trabalho seja revisto, esses problemas não desaparecem. Muitas vezes, só ganham mais uma tecnologia por cima.",
        "O RESET Processos com IA propõe um caminho diferente.",
        "Analisamos como o trabalho acontece hoje, apontamos o que pode melhorar e redesenhamos o passo a passo para ficar mais eficiente, integrado e pronto para receber agentes de IA e automações.",
        "Juntamos visão de negócio, gestão de processos e tecnologia para deixar a operação mais simples, mais produtiva e pronta para crescer.",
      ],
    },
    beneficios: {
      titulo: ["Processos mais simples.", "*Operações mais inteligentes.*"],
      itens: [
        {
          titulo: "Menos retrabalho",
          texto:
            "Identifique atividades duplicadas, etapas desnecessárias e falhas de comunicação que prejudicam a produtividade.",
        },
        {
          titulo: "Mais eficiência operacional",
          texto: "Redesenhe fluxos para reduzir esforço manual, atrasos e desperdícios.",
        },
        {
          titulo: "Clareza sobre onde aplicar IA",
          texto:
            "Descubra quais atividades realmente podem se beneficiar de agentes inteligentes, automações ou outras tecnologias.",
        },
        {
          titulo: "Melhor integração entre áreas",
          texto: "Conecte Marketing, Vendas, Customer Success e as demais áreas por onde o cliente passa.",
        },
        {
          titulo: "Estrutura preparada para crescer",
          texto: "Crie processos documentados, que dá para medir e que acompanham o crescimento do negócio.",
        },
      ],
    },
    entregaveis: {
      titulo: ["Do entendimento da operação", "*ao desenho do novo processo.*"],
      itens: [
        "Mapeamento dos processos atuais.",
        "Identificação de gargalos e de onde dá para ganhar eficiência.",
        "Análise de atividades manuais e repetitivas.",
        "Desenho de como os processos vão funcionar com IA.",
        "Identificação de onde usar agentes de IA e automações.",
        "Definição de etapas, responsáveis e pontos de decisão.",
        "Priorização das oportunidades conforme impacto e viabilidade.",
        "Definição de indicadores para acompanhar a eficiência.",
        "Plano de implantação e de evolução da operação.",
        "Documentação dos fluxos e recomendações de melhoria.",
      ],
    },
    tecnologia: {
      ferramenta: "fluxa",
      kicker: "Tecnologia que apoia o projeto",
      titulo: ["Conheça o", "*Fluxa BPM.*"],
      paragrafos: [
        "Para apoiar o desenho e a organização dos processos, contamos com o Fluxa BPM, uma tecnologia de mapeamento de processos com inteligência artificial.",
        "O Fluxa BPM pode acelerar os projetos conduzidos pela Reset: ajuda a organizar e visualizar os processos mais rápido.",
        "Além de apoiar nossos serviços, a ferramenta possui uma proposta de valor independente.",
      ],
      cta: "Conhecer o Fluxa BPM",
    },
    paraQuem: {
      titulo: ["Ideal para", "*empresas que:*"],
      itens: [
        "Precisam organizar e melhorar seus processos.",
        "Têm muitas tarefas manuais ou retrabalho demais.",
        "Desejam implementar IA, mas não sabem por onde começar.",
        "Querem integrar melhor diferentes áreas.",
        "Precisam aumentar a produtividade e a capacidade de crescer.",
        "Buscam reduzir custos operacionais e desperdícios.",
      ],
    },
    etapas: [
      {
        numero: "01",
        titulo: "Mapeamos",
        texto: "Entendemos os processos atuais, os responsáveis e os principais desafios.",
      },
      {
        numero: "02",
        titulo: "Identificamos",
        texto: "Localizamos gargalos, desperdícios e oportunidades de melhoria.",
      },
      {
        numero: "03",
        titulo: "Redesenhamos",
        texto: "Desenhamos um jeito melhor de trabalhar, considerando pessoas, processos e tecnologia.",
      },
      { numero: "04", titulo: "Priorizamos", texto: "Definimos onde a IA e a automação trazem mais resultado." },
      {
        numero: "05",
        titulo: "Preparamos a evolução",
        texto: "Entregamos os novos processos, a documentação e um plano de implantação.",
      },
    ],
    ctaFinal: {
      titulo: ["O próximo salto de produtividade da sua empresa", "*pode começar pelos processos.*"],
      texto: "Antes de investir em novas tecnologias, descubra como sua operação pode trabalhar melhor.",
      botao: "Quero redesenhar minha operação",
    },
    relacionadas: ["agent-factory", "ai-champions", "performance"],
    seo: {
      title: "RESET Processos com IA: redesenho de processos | Reset IA",
      description:
        "Mapeamos processos, eliminamos gargalos e redesenhamos fluxos para que pessoas, tecnologia e IA trabalhem melhor, com apoio do Fluxa BPM.",
    },
  },
  {
    slug: "agent-factory",
    num: "03",
    nome: nomesSolucoes["agent-factory"],
    nomePt: "Fábrica de agentes de IA",
    icone: "agentes",
    frase: "Agentes inteligentes feitos para desafios reais.",
    headline: ["E se sua empresa pudesse fazer mais,", "*sem precisar multiplicar ferramentas e tarefas?*"],
    descricao: [
      "Criamos agentes de IA, programas que trabalham ao lado do seu time, assumem tarefas repetitivas e ajudam a gerar mais resultado.",
      "Da criação de conteúdo à análise comercial, desenvolvemos soluções de IA sob medida para Marketing, Vendas e Customer Success (o cuidado com o cliente depois da venda).",
    ],
    cta: {
      label: "Quero criar agentes para minha empresa",
      mensagem:
        "Olá! Conheci a Reset pelo site e quero criar agentes de IA para minha empresa com o RESET Agent Factory.",
    },
    ctaSecundario: { label: "Explorar aplicações", href: "#casos-de-uso" },
    sobre: {
      titulo: ["Menos trabalho repetitivo.", "*Mais tempo para o que gera resultado.*"],
      paragrafos: [
        "A maioria das empresas não precisa apenas de mais ferramentas. Precisa de soluções que resolvam problemas reais.",
        "Hoje, as equipes convivem com muitos sistemas, tarefas repetitivas, informações espalhadas e processos que tomam tempo sem trazer mais resultado.",
        "O RESET Agent Factory foi criado para transformar esse cenário.",
        "Nossa Fábrica de Agentes projeta e constrói agentes de IA sob medida para a operação da empresa, ligados aos dados, aos processos e aos objetivos do negócio.",
        "Os agentes podem ajudar as pessoas nas tarefas, fazer análises, produzir materiais, organizar informações e automatizar etapas do trabalho, sempre dentro dos limites definidos para cada solução.",
        "O resultado é uma operação que produz mais, com menos complicação e novas possibilidades de crescimento.",
      ],
    },
    beneficios: {
      titulo: ["Agentes que trabalham", "*para o seu negócio.*"],
      itens: [
        {
          titulo: "Menos ferramentas repetidas",
          texto: "Descubra onde dá para juntar funções em menos ferramentas e reduzir o gasto com o que é pouco usado.",
        },
        {
          titulo: "Mais produtividade para os times",
          texto: "Automatize tarefas repetitivas e libere as pessoas para decisões e ações mais importantes.",
        },
        {
          titulo: "Soluções personalizadas",
          texto: "Tenha agentes desenhados para os processos, necessidades e particularidades da sua operação.",
        },
        {
          titulo: "Mais velocidade de execução",
          texto: "Acelere análises, produção de materiais, atendimento e rotinas de vendas.",
        },
        {
          titulo: "Potencial de crescimento de receita",
          texto:
            "Apoie as atividades que ajudam a conquistar clientes, fechar vendas, manter quem já compra e vender mais para a base.",
        },
        {
          titulo: "Evolução contínua",
          texto: "Melhore os agentes conforme a operação muda, acompanhando qualidade e desempenho.",
        },
      ],
    },
    entregaveis: {
      titulo: ["Do desafio de negócio", "*ao agente funcionando.*"],
      itens: [
        "Identificação e priorização de oportunidades.",
        "Desenho da solução e definição do que ela vai fazer.",
        "Projeto técnico dos agentes e escolha das tecnologias.",
        "Configuração ou desenvolvimento personalizado.",
        "Integração com ferramentas, bases de dados e sistemas disponíveis, quando viável.",
        "Definição do que o agente pode fazer sozinho e dos critérios de segurança.",
        "Testes de funcionamento e validação dos resultados.",
        "Implantação e treinamento de quem vai usar.",
        "Documentação e orientações de uso.",
        "Acompanhamento inicial e recomendações de evolução.",
      ],
    },
    paraQuem: {
      titulo: ["Ideal para", "*empresas que:*"],
      itens: [
        "Querem usar agentes de IA na operação.",
        "Precisam aumentar a produtividade de Marketing, Vendas e Customer Success.",
        "Têm processos repetitivos e que lidam com muita informação.",
        "Querem depender menos de muitas ferramentas separadas.",
        "Precisam de aplicações de IA personalizadas.",
        "Querem transformar tecnologia em eficiência e oportunidades de receita.",
      ],
    },
    etapas: [
      {
        numero: "01",
        titulo: "Descobrimos a oportunidade",
        texto: "Analisamos o problema de negócio e os resultados esperados.",
      },
      {
        numero: "02",
        titulo: "Desenhamos a solução",
        texto: "Definimos o papel do agente, o que ele faz, com quais sistemas se conecta e até onde pode agir.",
      },
      {
        numero: "03",
        titulo: "Construímos e testamos",
        texto: "Desenvolvemos a solução e validamos qualidade, segurança e funcionamento.",
      },
      {
        numero: "04",
        titulo: "Implantamos",
        texto: "Colocamos o agente na rotina de trabalho e orientamos quem vai usar.",
      },
      {
        numero: "05",
        titulo: "Evoluímos",
        texto: "Acompanhamos resultados e identificamos oportunidades de melhoria.",
      },
    ],
    ctaFinal: {
      titulo: ["Seus times têm desafios reais.", "*Seus agentes devem ser feitos para eles.*"],
      texto: "Descubra o que a inteligência artificial pode fazer, simplificar e melhorar na sua operação.",
      botao: "Quero desenvolver meus agentes",
    },
    relacionadas: ["processos-com-ia", "governance", "performance"],
    seo: {
      title: "RESET Agent Factory: agentes de IA personalizados | Reset IA",
      description:
        "Agentes de IA sob medida para Marketing, Vendas e Customer Success: menos trabalho operacional, mais produtividade e menos ferramentas redundantes.",
    },
  },
  {
    slug: "governance",
    num: "04",
    nome: nomesSolucoes.governance,
    nomePt: "Governança",
    icone: "governanca",
    frase: "Regras claras para a empresa usar IA com segurança.",
    headline: [
      "Quanto mais a IA avança, mais importante é saber",
      "*quem decide, como ela é usada e o que ela pode fazer.*",
    ],
    descricao: [
      "Estruturamos a governança de IA, ou seja, as regras de uso, para sua empresa inovar com segurança, responsabilidade e clareza.",
      "Políticas, comitês, orientações e processos de decisão para que o uso de IA seja organizado e se mantenha ao longo do tempo.",
    ],
    cta: {
      label: "Quero estruturar a governança de IA",
      mensagem:
        "Olá! Conheci a Reset pelo site e quero estruturar a governança de IA da minha empresa com o RESET Governance.",
    },
    ctaSecundario: { label: "Conhecer a solução", href: "#sobre" },
    sobre: {
      titulo: ["Inovar com inteligência também significa", "*estabelecer limites.*"],
      paragrafos: [
        "A inteligência artificial já faz parte da rotina de muitas empresas, muitas vezes antes de a empresa definir como quer usá-la.",
        "As pessoas colocam informações da empresa em ferramentas externas, cada área cria os próprios projetos e decisões passam a ser tomadas com apoio de IA.",
        "Sem orientação, isso pode gerar riscos, conflitos, desperdício e deixar a empresa sem saber o que está sendo feito.",
        "O RESET Governance ajuda sua empresa a montar uma governança do tamanho certo para o momento dela: regras, responsáveis e formas de acompanhar o uso de IA.",
        "Criamos as condições para que a inovação avance de forma responsável, coordenada e alinhada aos objetivos do negócio.",
      ],
    },
    beneficios: {
      titulo: ["Mais segurança para inovar.", "*Mais clareza para evoluir.*"],
      itens: [
        {
          titulo: "Uso responsável da IA",
          texto: "Defina regras claras sobre privacidade, proteção de informações e uso correto das ferramentas.",
        },
        {
          titulo: "Responsabilidades definidas",
          texto:
            "Deixe claro quem pode propor, aprovar, implantar e acompanhar os projetos de inteligência artificial.",
        },
        {
          titulo: "Decisões mais consistentes",
          texto: "Crie critérios para priorizar projetos conforme o valor para o negócio, a viabilidade e o risco.",
        },
        {
          titulo: "Menos projetos soltos",
          texto:
            "Junte tecnologia, negócio, pessoas e processos em uma mesma estratégia, em vez de cada área seguir por conta própria.",
        },
        {
          titulo: "Mais confiança dentro da empresa",
          texto: "Crie um ambiente para inovar com transparência, controle e supervisão de pessoas.",
        },
      ],
    },
    entregaveis: {
      titulo: ["Uma estrutura de governança", "*adaptada à realidade da empresa.*"],
      itens: [
        "Avaliação inicial de como a IA é usada hoje e dos riscos.",
        "Elaboração da política de uso de IA da empresa.",
        "Orientações para o uso de ferramentas e o cuidado com as informações.",
        "Definição de papéis e responsabilidades.",
        "Montagem de um comitê de IA, com pessoas de diferentes áreas.",
        "Critérios para avaliar, priorizar e aprovar projetos.",
        "Orientações para revisão humana e controle de qualidade.",
        "Modelo de inventário: a lista das ferramentas e aplicações de IA da empresa.",
        "Recomendações para acompanhamento de riscos e incidentes.",
        "Plano para comunicar as regras e conscientizar as equipes.",
      ],
      nota: "A governança é desenvolvida em conjunto com as áreas responsáveis da empresa, incluindo Jurídico, Segurança da Informação e Privacidade quando aplicável.",
    },
    paraQuem: {
      titulo: ["Ideal para", "*empresas que:*"],
      itens: [
        "Já usam IA em diferentes áreas, mas não têm regras claras.",
        "Desejam formalizar políticas internas.",
        "Precisam organizar iniciativas e responsabilidades.",
        "Querem evitar o uso descontrolado de ferramentas e informações.",
        "Querem ampliar o uso de IA com mais segurança.",
        "Precisam alinhar tecnologia, negócio e gestão de riscos.",
      ],
    },
    etapas: [
      {
        numero: "01",
        titulo: "Avaliamos o cenário",
        texto: "Entendemos como a empresa utiliza IA e quais são seus principais riscos e necessidades.",
      },
      {
        numero: "02",
        titulo: "Definimos as regras",
        texto: "Escrevemos os princípios, as políticas e os critérios de uso.",
      },
      {
        numero: "03",
        titulo: "Organizamos a governança",
        texto: "Definimos papéis, responsabilidades e como o comitê funciona.",
      },
      {
        numero: "04",
        titulo: "Orientamos a adoção",
        texto: "Apoiamos a comunicação e a aplicação das regras.",
      },
      {
        numero: "05",
        titulo: "Preparamos o acompanhamento",
        texto: "Definimos rotinas para revisar os projetos, os riscos e a própria governança.",
      },
    ],
    ctaFinal: {
      titulo: ["Sua empresa pode acelerar a inovação", "*sem abrir mão do controle.*"],
      texto:
        "Crie as regras que permitem adotar inteligência artificial com confiança, responsabilidade e visão de futuro.",
      botao: "Quero construir nossa governança de IA",
    },
    relacionadas: ["ai-champions", "agent-factory", "performance"],
    seo: {
      title: "RESET Governance: governança de IA | Reset IA",
      description:
        "Políticas, comitê, diretrizes e processos de decisão para sua empresa inovar com IA com segurança, responsabilidade e clareza.",
    },
  },
  {
    slug: "performance",
    num: "05",
    nome: nomesSolucoes.performance,
    nomePt: "Resultados medidos",
    icone: "performance",
    frase: "Implantar é o começo. Evoluir é o diferencial.",
    headline: ["Sua empresa já implementou IA.", "*Agora é hora de provar o valor que ela gera.*"],
    descricao: [
      "Transformamos projetos de IA em uma rotina contínua de acompanhar, ajustar e medir resultados.",
      "Acompanhamos o uso pelas equipes, a produtividade, a eficiência e os indicadores do negócio, para sua empresa decidir o que melhorar.",
    ],
    cta: {
      label: "Quero evoluir meus resultados com IA",
      mensagem: "Olá! Conheci a Reset pelo site e quero evoluir meus resultados com IA com o RESET Performance.",
    },
    ctaSecundario: { label: "Conhecer o acompanhamento", href: "#como-funciona" },
    sobre: {
      titulo: ["Implementar IA é uma conquista.", "*Fazer ela continuar dando resultado é o verdadeiro desafio.*"],
      paragrafos: [
        "Muitas empresas investem em capacitação, agentes inteligentes e automações, mas encontram dificuldades para responder a perguntas essenciais:",
        "As equipes estão usando as soluções? O tempo gasto nas tarefas diminuiu? Os processos melhoraram? Houve impacto nos indicadores de Marketing, Vendas e relacionamento com clientes?",
        "O RESET Performance foi criado para responder a essas perguntas.",
        "Acompanhamos e melhoramos os projetos de IA, ligando os indicadores de uso e de eficiência aos resultados que o negócio espera.",
        "Nossa proposta é transformar projetos isolados em uma prática contínua de melhorar, aprender e gerar resultado.",
      ],
    },
    beneficios: {
      titulo: ["IA não pode ser só mais um projeto.", "*Precisa aparecer no resultado.*"],
      itens: [
        {
          titulo: "Visibilidade sobre o impacto",
          texto: "Acompanhe o uso das soluções e os resultados observados na operação.",
        },
        {
          titulo: "Maior aproveitamento do investimento",
          texto: "Descubra o que está sendo pouco usado e onde o investimento em tecnologia pode render mais.",
        },
        {
          titulo: "Melhoria contínua",
          texto: "Melhore agentes, processos e rotinas com base em dados, feedbacks e necessidades reais.",
        },
        {
          titulo: "Decisões com base em dados",
          texto: "Escolha os próximos projetos com base em indicadores, impacto esperado e viabilidade.",
        },
        {
          titulo: "Evolução que se mantém",
          texto: "Crie uma rotina de melhoria para acompanhar as mudanças da tecnologia e do negócio.",
        },
      ],
    },
    entregaveis: {
      titulo: ["Tudo o que é preciso para", "*acompanhar os resultados.*"],
      itens: [
        "Definição de indicadores e metas para cada iniciativa.",
        "Registro do ponto de partida (a linha de base), para comparar o antes e o depois.",
        "Acompanhamento do uso de IA pelas equipes.",
        "Monitoramento de indicadores de produtividade e eficiência.",
        "Avaliação de qualidade e desempenho dos agentes.",
        "Identificação de problemas, oportunidades e necessidades de ajuste.",
        "Recomendações para melhorar as soluções implantadas.",
        "Relatórios executivos de evolução e resultados.",
        "Reuniões periódicas de acompanhamento.",
        "Plano das próximas oportunidades e melhorias.",
      ],
    },
    medicao: {
      kicker: "O que podemos medir",
      titulo: ["Indicadores", "*conectados ao negócio.*"],
      itens: [
        {
          area: "Produtividade e eficiência",
          texto:
            "Tempo para fazer cada tarefa, horas de trabalho operacional, redução de retrabalho e volume de atividades concluídas.",
        },
        {
          area: "Adoção de IA",
          texto: "Utilização das soluções, participação das equipes, frequência de uso e aplicação em processos.",
        },
        {
          area: "Marketing",
          texto:
            "Produtividade de campanhas, geração de leads (contatos interessados), conversão e eficiência das ações.",
        },
        {
          area: "Vendas",
          texto: "Tempo de resposta, produtividade comercial, conversão e evolução do funil de vendas.",
        },
        {
          area: "Customer Success",
          texto:
            "Tempo de atendimento, retenção de clientes, satisfação e oportunidades de vender mais para quem já é cliente.",
        },
        {
          area: "Eficiência financeira",
          texto: "Custo das ferramentas, despesas operacionais, economia de fato obtida e custo de manter as soluções.",
        },
      ],
      aviso:
        "Os indicadores são definidos conforme a realidade de cada projeto e os dados disponíveis. Sempre que possível, fazemos comparações organizadas para separar o que mudou por causa da IA do que mudou por outros motivos.",
    },
    paraQuem: {
      titulo: ["Ideal para", "*empresas que:*"],
      itens: [
        "Já implantaram soluções de IA e desejam acompanhar resultados.",
        "Precisam justificar investimentos em tecnologia.",
        "Querem aumentar o uso das soluções pelas equipes.",
        "Querem melhorar processos e agentes continuamente.",
        "Desejam identificar novas oportunidades de crescimento.",
        "Precisam de um parceiro para manter a mudança no longo prazo.",
      ],
    },
    etapas: [
      {
        numero: "01",
        titulo: "Definimos o que é sucesso",
        texto: "Alinhamos os objetivos e os indicadores que serão acompanhados.",
      },
      {
        numero: "02",
        titulo: "Preparamos a medição",
        texto: "Registramos o ponto de partida e organizamos de onde vêm os dados.",
      },
      {
        numero: "03",
        titulo: "Monitoramos",
        texto: "Acompanhamos o uso, o desempenho e os resultados dos projetos.",
      },
      {
        numero: "04",
        titulo: "Otimizamos",
        texto: "Recomendamos ajustes e melhorias para as soluções darem mais resultado.",
      },
      {
        numero: "05",
        titulo: "Evoluímos",
        texto: "Escolhemos as próximas oportunidades para a operação continuar melhorando.",
      },
    ],
    ctaFinal: {
      titulo: [
        "O valor da IA não está apenas no que ela consegue fazer.",
        "*Está no resultado que sua empresa consegue alcançar.*",
      ],
      texto: "Acompanhe o que a inteligência artificial entrega e continue melhorando a partir dos resultados.",
      botao: "Quero acompanhar e evoluir meus resultados",
    },
    relacionadas: ["agent-factory", "processos-com-ia", "ai-champions"],
    seo: {
      title: "RESET Performance: resultados de IA medidos | Reset IA",
      description:
        "Acompanhamento de adoção, produtividade, eficiência e indicadores de negócio para transformar iniciativas de IA em evolução contínua.",
    },
  },
];

/** Perguntas frequentes do site (home e página de soluções). */
export const perguntas: Pergunta[] = [
  {
    pergunta: "Preciso contratar as cinco soluções?",
    resposta:
      "Não. Cada solução pode ser contratada sozinha ou combinada com outras em um programa maior. A empresa começa pela que faz sentido para o momento e a necessidade dela.",
  },
  {
    pergunta: "Por onde devemos começar?",
    resposta:
      "Pelo RESET AI Score: em cerca de 5 minutos, você descobre em que nível a empresa está no uso de IA, as maiores oportunidades e os próximos passos. Para aprofundar, a Análise Estratégica RESET é uma conversa com especialistas sobre o seu resultado.",
  },
  {
    pergunta: "A Reset é uma escola de IA, uma consultoria ou uma fábrica de software?",
    resposta:
      "As três coisas juntas. Treinamos pessoas, redesenhamos processos e desenvolvemos agentes de IA, com regras de uso (governança) e acompanhamento de resultados, tudo em um mesmo trabalho.",
  },
  {
    pergunta: "Os agentes substituem as ferramentas que já usamos?",
    resposta:
      "Nem sempre. Avaliamos as ferramentas que a empresa já tem, o que está repetido e o que dá para juntar. Um agente pode complementar ou substituir tarefas específicas quando os testes comprovam qualidade, segurança e custo total vantajoso, contando implantação, infraestrutura, modelos de IA e manutenção.",
  },
  {
    pergunta: "Vocês atuam só em Marketing, Vendas e Customer Success?",
    resposta:
      "Essas são as áreas em que somos especialistas, e olhamos para elas em conjunto, do primeiro contato com o cliente ao pós-venda (o Customer Success). Treinamento, processos e governança costumam envolver também as áreas de apoio, que dão suporte a esse trabalho.",
  },
  {
    pergunta: "O que são Spotlite e Fluxa BPM?",
    resposta:
      "São tecnologias próprias da Reset, cada uma com proposta e site próprios. A Spotlite apoia o diagnóstico: mostra a maturidade em IA da empresa e as oportunidades de uso. A Fluxa BPM ajuda a mapear, documentar e redesenhar processos. Elas podem entrar nos projetos, conforme o escopo.",
  },
  {
    pergunta: "Como vocês medem os resultados?",
    resposta:
      "Com indicadores e um ponto de partida (a linha de base) definidos antes de qualquer promessa de ganho. O RESET Performance acompanha o uso, a eficiência e os resultados das soluções implantadas.",
  },
];

/**
 * Perguntas da home: saem a que o texto das soluções já responde ("Preciso contratar as cinco?") e a das
 * tecnologias, que não aparecem na home.
 */

export const solucoes = {
  hero: {
    kicker: "Para empresas",
    titulo: ["A liderança decide.", "O time constrói.", "*A IA continua funcionando.*"],
    lead: "O trabalho da Reset dentro das empresas tem três frentes e cinco soluções. Contrate uma ou combine várias: cada empresa entra pela que faz sentido para o seu momento.",
  },
  /** Título da grade das cinco soluções, logo depois das três camadas. */
  grade: {
    kicker: "Soluções RESET 360",
    titulo: ["Cinco soluções.", "*Uma transformação.*"],
    lead: "Cada solução resolve uma parte do caminho e funciona sozinha ou combinada com as outras.",
  },
  lista,
  /** Rótulo do link em cada card. */
  explorar: "Conhecer solução",
  entrada: {
    kicker: "Sem ordem obrigatória",
    titulo: ["Não existe um único", "*jeito de começar.*"],
    texto:
      "Algumas empresas começam preparando lideranças; outras precisam primeiro redesenhar um processo crítico, criar um agente para um problema específico ou organizar as regras de uso da IA. O RESET AI Score ajuda a escolher o melhor ponto de partida.",
  },
  perguntas: {
    kicker: "Perguntas frequentes",
    titulo: ["O que as empresas", "*perguntam antes de começar.*"],
  },
  detalhe: {
    voltar: { label: "Todas as soluções", href: "/solucoes" },
    sobre: "Sobre a solução",
    beneficios: "Benefícios",
    entregaveis: "O que entregamos",
    paraQuem: "Para quem é",
    etapas: "Como funciona",
    relacionadas: { kicker: "Soluções relacionadas", titulo: ["Uma solução leva", "*à próxima.*"] },
    diagnostico: {
      titulo: "Ainda não sabe se é por aqui que sua empresa deve começar?",
      texto: "O RESET AI Score indica as soluções mais adequadas ao momento da sua empresa, em cerca de 5 minutos.",
    },
  },
  cta: ctaPadrao,
};

/** Palestra-âncora de 2027, oferecida na página Para empresas. */
export const palestra = {
  kicker: "Palestra",
  titulo: "IA em 2027: o que é fato, o que é previsão e o que decidir agora.",
  texto:
    "Para reunião de diretoria, convenção e entidade de classe. Sem adivinhar o futuro: o que já mudou no trabalho e as decisões que cabem ao líder neste ano.",
  botao: "Quero levar a palestra",
  mensagem: "Olá! Quero levar a palestra “IA em 2027” para um evento.",
};

/** Nome em português para mostrar abaixo do nome RESET. Fica de fora quando os dois dizem a mesma coisa. */
export const subtituloSolucao = (s: Solucao) => (s.nome.replace(/^RESET /, "") === s.nomePt ? null : s.nomePt);

export const solucaoPorSlug = (slug: string) => lista.find((s) => s.slug === slug);

export const seoSolucao = (s: Solucao) => s.seo;
