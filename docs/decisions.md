# Decisões de arquitetura — site Reset IA

Registros curtos (ADR). Data no título. Mudou de ideia? Adicione um novo registro, não apague o antigo.

## 2026-10-18 · Fonte de verdade do design

O handoff do Claude Design (`design/handoff/`) manda em copy, visual e movimento. O prompt original complementa onde o handoff não cobre (stack, SEO, 404, analytics, deploy). Onde divergem, vale o handoff: hero com `porta.png` (não malha SVG), Ato 4 com bússola sticky (não pin com troca de conteúdo), wipe de 45% da viewport, cursor sem modo "ícone". Adicionado ao handoff, a pedido do Diego: smooth scroll com Lenis. Fora: cortina de transição entre páginas.

## 2026-10-18 · Next.js com `output: 'export'`

Nenhum recurso server-side. O build gera `out/` e qualquer host estático serve. `trailingSlash: true` para gerar `rota/index.html`. `images.unoptimized: true`; as imagens já saem otimizadas de `scripts/optimize-images.mjs` (WebP/AVIF commitados). Cache Components do Next 16 desligado no scaffold: é recurso de render dinâmico.

## 2026-10-18 · DigitalOcean App Platform como Static Site

Componente `static_site` (não Web Service Node). Tier gratuito: até 3 apps estáticos, 1 GiB de saída por app/mês, excedente US$ 0,02/GiB. CDN e TLS automáticos. Sem headers customizados em static site; redirect apex → www via `ingress.rules`. Buildpack Node lê `engines.node` (até 24.x), por isso `"node": "24.x"` no `package.json`. Node 26 local funciona normalmente.

## 2026-10-18 · Movimento com `motion` + Lenis, um só loop

`motion` (ex-Framer Motion, import de `motion/react`) para scroll, spring e inView. Lenis com `autoRaf: false`, avançado pelo `frame` do Motion, para não ter dois loops de rAF. Tudo gateado por `useMotionOk()` (`MotionProvider`): `prefers-reduced-motion` ou `movimento=false` deixam o site estático.

## 2026-10-18 · shadcn/ui só para Sheet e Accordion (Accordion saiu em 22/10, ver abaixo)

CLI v4 com Base UI (primitivo padrão desde jul/2026). Só `sheet` (menu mobile) e `accordion` (FAQ): são os dois lugares onde foco, aria e teclado precisam estar certos. O botão pill é componente próprio (`Botao`): dois estilos, comportamento magnético na Fase 2; o sistema de variantes do shadcn não acrescentaria nada.

## 2026-10-18 · Conteúdo tipado em `src/content`

Nenhuma string de copy em componente. `site.ts` é a fonte única de contato, redes e metadados. Pendências do Diego usam a constante `FALTA`; `scripts/check-falta.mjs` lista as ocorrências no build.

## 2026-10-18 · Tom por seção via `data-tom`

Seções alternam carvão e neutro. Em vez de duplicar classes, cada seção tem `data-tom` e variáveis CSS (`--bg`, `--fg`, `--fg-2`, `--line`); componentes compartilhados (`SpotliteCard`, `DepoisBlocos`, `CtaFinal`) ficam agnósticos ao fundo.

## 2026-10-18 · Numerais decorativos abaixo de 3:1 de contraste

O manual pede numerais `01/02/03` em verde (home) e carvão a 25% (Spotlite) sobre neutro, e o `+` do FAQ em verde. Ficam em ~1,6:1 e ~1,8:1. Decisão: manter o design, marcar como decorativos (`aria-hidden`, `data-decorativo`; a ordem já está na `<ol>`) e excluir do axe. Registrado em `docs/testing.md`. Se o Diego quiser AA estrito, a troca é `text-fg` em três lugares.

## 2026-10-18 · OG image como PNG estático gerado por script

`opengraph-image.tsx` em export estático gera um arquivo sem extensão (`out/opengraph-image`), que hosts estáticos servem como `text/html`. `scripts/og-image.mjs` usa o mesmo `next/og` (Satori) para gerar `src/app/opengraph-image.png` + `.alt.txt` (convenção de arquivo), commitados; `npm run images` regenera.

## 2026-10-18 · Peso do JS: medido, não adivinhado

A home carrega ~250 KB (transfer) de JS: React 19 + runtime do Next 16 (~150 KB), Motion (~70 KB), Base UI + Lenis (~30 KB). `LazyMotion`/`m.*` foi testado e economizou 1,4 KB (a engine entra por `useSpring`, `useScroll` e `animate` de qualquer jeito), então ficou fora. Orçamento do Lighthouse: script ≤ 280 KB, total ≤ 600 KB; Performance mobile medida em 91–95. Próximo corte real, se precisar: carregar `WipeStack`, `Cursor` e `SpotliteCard` com `next/dynamic` só em desktop.

## 2026-10-19 · Conteúdo alinhado aos produtos reais (Spotlite e Fluxa BPM)

A pedido do Diego, o site passou a descrever a Spotlite pelo que o produto é em spotlite.com.br: diagnóstico com IA, equipe inteira responde, nota de 0 a 10 por regra fixa em cinco dimensões, mapa de horas por semana, oportunidades em reais sempre como estimativa, Shadow AI só agregado, revisão da Reset IA, referências públicas (Gartner, MIT CISR, BCG, NIST AI RMF 1.0, ISO/IEC 42001:2023). O mockup do relatório espelha a estrutura do relatório real, com dados fictícios. A Fluxa BPM (fluxabpm.com.br) entra como segunda ferramenta: gestão de processos com IA. Todo link para as ferramentas aponta para os sites dos produtos. Saíram: tempos e quantidade de módulos dos treinamentos, CNPJ e LinkedIn (perfil da Reset IA ainda não existe). Mensagem transversal: foco em empresas e colaboradores, retorno e geração de valor.

## 2026-10-19 · Aba Produtos, Fluxa com o mesmo peso e processo com as duas ferramentas

A aba "Spotlite" virou "Produtos" (`/produtos`): Spotlite e Fluxa BPM lado a lado, cada uma com mockup, CTAs externos e WhatsApp com mensagem própria. A rota `/spotlite` ficou como redirecionamento no cliente (noindex, canonical em `/produtos`). O processo da consultoria na home passou a quatro passos, com a Spotlite no diagnóstico e na medição e a Fluxa no redesenho dos processos. Elementos de conversão adicionados sem sair da identidade: barra fixa de WhatsApp no celular (aparece depois do hero, `inert` enquanto escondida), microcopy "WhatsApp direto, sem formulário" sob os CTAs, prova social: fundador é arquiteto de IA no centro de excelência de IA da Unimed Nacional. Política de privacidade geral, no padrão LGPD, publicada em `/privacidade`; o último `[FALTA]` visível é a foto do Diego.

## 2026-10-19 · Foto do Diego e capturas reais dos produtos

Sobre: foto redonda de 112px (≈3 cm) ao lado de uma descrição curta e três destaques de valor (equipes treinadas em IEL, Fortes Tecnologia, FortesPay e Longevidade Saudável; produtos próprios usados nos treinamentos; base técnica e certificações). A trilha de Champions da Unimed ainda não começou e, a pedido do Diego, não aparece no site. Fonte em `design/fotos/diego.png`; `npm run images` gera AVIF/WebP/JPG quadrados centrados no rosto. Produtos: capturas reais das páginas iniciais de spotlite.com.br e fluxabpm.com.br (`npm run snapshots:produtos`, Playwright + sharp), com legenda e link; refazer quando os produtos mudarem de cara. Com isso não resta nenhum `[FALTA]` no site.

## 2026-10-19 · Cores das ferramentas só como marca

As ferramentas têm identidade própria (Spotlite: ponto laranja `#FF7A45` sobre fundo quente; Fluxa: verde `#0B7A4F`). No site da Reset IA elas aparecem só como um ponto na cor da marca ao lado do nome (`MarcaFerramenta`). Nenhum fundo, botão ou traço do site usa essas cores: o verde Reset continua sendo o único acento.

## 2026-10-18 · Deploy gated pelo CI

`deploy_on_push: false` no app spec. GitHub Actions faz o deploy só se o CI (lint, tipos, unit, build, E2E, axe, Lighthouse) passar na `main`. Visual regression roda só no CI (Linux); baselines geradas na imagem Docker oficial do Playwright.

## 2026-10-22 · Conteúdo RESET 360

A pedido do Diego, o conteúdo do site foi trocado pelo estudo `reset360-site.zip` (21/10/2026). O layout, os tokens e o movimento continuam os mesmos; só a copy e a estrutura de páginas mudaram. Posicionamento: IA aplicada a Marketing, Vendas e Customer Success ("Não é sobre ter mais IA. É sobre fazer mais negócio."), com Élida Almeida (negócio) e Diego Nogueira (tecnologia) como sócios.

- **Rotas.** `/solucoes` lista as sete soluções; cada uma tem página em `/solucoes/[slug]` (`generateStaticParams`, `dynamicParams = false`). `/agentes` é o catálogo de 30 agentes com filtro por área (`?area=marketing|vendas|customer-success`, lido com `useSearchParams` dentro de `Suspense`; o HTML estático sai com "Todos"). `/produtos` virou `/tecnologias`; `/produtos` e `/spotlite` redirecionam no cliente.
- **Home.** Hero (porta) → problema → método em quatro etapas (bússola presa) → sete soluções → tecnologias próprias (Spotlite e Fluxa, presas) → áreas → quem está por trás → fecho. Continua com três seções presas e o wipe entre elas.
- **Rótulos de seção.** O estudo usa um rótulo (eyebrow) acima de cada título; foram mantidos, no estilo `eyebrow` que já existia.
- **WhatsApp.** Mensagem geral do estudo ("Quero conhecer as soluções da Reset 360"); cada solução tem mensagem própria com o nome dela (`waSolucao`), para o Diego saber de onde veio o contato.
- **Saíram:** treinamentos (cinco programas), "Depois do treinamento", FAQ e o Accordion, princípios e métodos do Sobre (CLARO, PACEF), a linha da Unimed e o Instagram pessoal. O microcopy "WhatsApp direto, sem formulário" saiu porque o diagnóstico aberto com formulário vem aí.
- **Ficaram:** a faixa de prova social (equipes treinadas em IEL, Fortes Tecnologia, FortesPay e Longevidade Saudável), a página detalhada das ferramentas, mockups e capturas.
- **Pendências do Diego** (comentadas no código, sem `[FALTA]` visível): confirmar os LinkedIns de Élida e Diego (vieram do estudo); foto autorizada da Élida (até lá, monograma "ÉA" no mesmo círculo da foto do Diego).

## 2026-10-22 · Diagnóstico aberto na Spotlite

O diagnóstico aberto com IA fica na Spotlite, não no site: o site é estático e a Spotlite já tem o funil (`spotlite.com.br/descoberta/ia-negocios`, "Teste de IA para negócios": começa sem cadastro e pede nome, e-mail e WhatsApp para mostrar a devolutiva). O site só aponta para lá, então a política de privacidade do site continua valendo como está (sem formulário próprio; a Spotlite tem a sua).

- **Onde aparece:** botão principal do hero ("Descobrir oportunidades", com a nota "Teste de IA para negócios na Spotlite, em 5 a 7 minutos"), seção própria na home logo depois do problema (carvão, bloco Spotlite com glow) e link na página Tecnologias, no lugar do antigo "Em breve". O WhatsApp continua no header, na barra do celular, no fecho, nas soluções e no rodapé.
- **Origem do lead:** `diagnosticoUrl(origem)` acrescenta `utm_source=resetia.<origem>`; a Spotlite grava a origem no contato (minúsculas, `[a-z0-9][a-z0-9_.-]`).
- **Analytics:** clique no teste vira `cta_diagnostico`, ao lado de `cta_whatsapp`.
- **Copy:** a da seção é a do próprio teste (duração, o que a pessoa recebe, etapas, aviso de diagnóstico educacional). Se o teste mudar de endereço ou de texto, atualizar `site.ferramentas.spotliteTeste` e `home.diagnostico`.

## 2026-10-25 · Layout do reset360, sem movimento pesado

A pedido do Diego, o site passou a seguir o protótipo `design/reset360/` (index, agentes, sobre e as sete páginas de produto) em estrutura, conteúdo e efeitos, mantendo a identidade Reset IA (logo, paleta e Inter). Motivo: o site estava pesado e com efeitos desnecessários. Substitui os registros "Fonte de verdade do design", "Movimento com motion + Lenis" e "shadcn/ui só para Sheet" de 18/10.

- **Paleta.** O lime do protótipo vira o verde `#00E676`. Os tons escuros alternados viram superfícies derivadas por opacidade (neutro sobre carvão: escuro 3%, contraste 5%, painel 7%). O CTA final, que no protótipo é uma faixa lime, fica na superfície de contraste com destaque e botão verdes: verde continua não sendo fundo de seção.
- **Hero.** Órbitas em CSS puro (anéis, núcleo com o ícone Reset IA, pílulas Marketing/Vendas/Customer Success). Saem a foto da porta e a bússola.
- **Efeitos.** Só os do protótipo: hover nos botões e cards, header sticky com blur, scroll suave nativo. Saíram `motion`, Lenis, cursor, decode do H1, seções presas com wipe, botões magnéticos, linhas e barras animadas e o contador da Spotlite. O menu mobile deixou o Sheet do Base UI e virou um painel com `aria-expanded`; saíram `@base-ui/react`, `lucide-react` e `shadcn`. JS da home: de ~250 KB para ~157 KB transferidos (Lighthouse mobile).
- **Rotas.** Como no protótipo, Método, Soluções e Tecnologias são seções da home (`/#metodo`, `/#solucoes`, `/#tecnologias`). `/solucoes` e `/tecnologias` viraram redirecionamentos no cliente (noindex) para essas âncoras, junto com `/produtos` e `/spotlite`. As páginas `/solucoes/[slug]` continuam com as mesmas URLs. Sitemap: 11 URLs.
- **Ficaram do site anterior** (escolha do Diego): o teste de IA da Spotlite como bloco da home, depois de Tecnologias; a foto do Diego no Sobre; a barra de WhatsApp no celular; a política de privacidade.
- **Saíram por não estarem no protótipo:** a faixa de prova social, os selos de ferramenta nos passos do Método e o campo "Tecnologia própria" nas soluções, o mockup da Spotlite, as capturas dos sites e o e-mail no rodapé. O CTA principal do hero volta a abrir o WhatsApp, como no protótipo.
- **Ajustes ao protótipo:** entregas de cada solução em lista (no protótipo, uma frase com ";"); mensagem de WhatsApp com o nome da solução nas páginas de produto; sem as legendas "FOTO DE…" e o aviso de fotos provisórias, que eram notas do protótipo.

## 2026-10-25 · Inter hospedada no repositório

O build no runner do GitHub passou a quebrar no `next/font/google` (Turbopack: "next/font/google queries have exactly one entry"): o Google Fonts começou a responder ao runner com URLs `fonts.gstatic.com/l/font?kit=…&…`, que o Turbopack não resolve. Local, em container Linux e na DigitalOcean o build passava. A Inter variável (subconjunto latino, o mesmo arquivo que o Google entregava, 48 KB) agora fica em `src/app/fonts/` com a licença OFL e entra por `next/font/local`. O build não depende mais de rede para fontes, e o site carrega um arquivo de fonte em vez de seis.

## 2026-10-26 · Reestruturação: cinco soluções e o diagnóstico gratuito como porta de entrada

Brief do Diego ("Reestruturação completa do site Reset IA"). A Reset deixa de parecer uma empresa de treinamentos e passa a se apresentar como transformação de negócios com IA em Marketing, Vendas e Customer Success. A identidade visual (layout do reset360, paleta, Inter, logo) fica; mudam posicionamento, arquitetura, conteúdo comercial e as páginas de solução. Publicado direto em produção, a pedido do Diego (sem preview).

- **Portfólio.** Exatamente cinco soluções, cada uma com landing page completa (headline, desafios, benefícios, entregáveis, público, etapas, como medimos, CTA com mensagem própria, soluções relacionadas): AI Champions (com os workshops incorporados como formato), Processos com IA (Fluxa BPM como tecnologia relacionada, não produto), Agent Factory (três frentes com seis exemplos cada e a seção de ferramentas redundantes, sem promessa de economia), Governance e Performance (indicadores por área, sem impacto financeiro sem linha de base).
- **RESET Scan** deixa de ser produto e vira o diagnóstico gratuito, a porta de entrada: botão verde no menu (leva a `/diagnostico-gratuito/`), hero, depois das soluções, nas landing pages, no Sobre e antes do rodapé. Os botões "Solicitar diagnóstico gratuito" abrem o WhatsApp direto com a mensagem do brief (escolha do Diego: menos atrito). O teste da Spotlite vira alternativa secundária, só na página do diagnóstico.
- **Home.** Hero novo, prova de credibilidade (equipes treinadas em IEL, Fortes Tecnologia, FortesPay e Longevidade Saudável), o problema e as sete frentes de ajuda, "O que é a RESET 360" com o diagrama Marketing → Vendas → Customer Success ligado às cinco soluções, soluções, áreas com exemplos de agentes, Scan em destaque, tecnologias, fundadores, FAQ e CTA. Sai o Método em quatro passos: o brief pede que não haja sequência obrigatória.
- **Rotas.** Voltam `/solucoes/` (visão geral) e `/tecnologias/` como páginas; `/agentes` vira `/agentes-de-ia` (o redirecionamento leva a query `?area=`). `/solucoes/scan` → `/diagnostico-gratuito/`, `/solucoes/workshops` → `/solucoes/ai-champions/`, `/produtos` e `/spotlite` → `/tecnologias/`. Sitemap: 12 URLs.
- **Sobre.** Bios do brief: Diego (IA, tecnologia e inovação, com a trajetória na Unimed Nacional) e Élida (mais de 15 anos; NP Digital e Gomes de Matos Consultoria), mensagem de fechamento e proposta de valor. Foto da Élida pendente: `npm run images` já processa `design/fotos/elida.png` quando o arquivo existir; até lá, monograma.
- **Ícones e efeitos.** Ícones de linha por solução e área, traçados do Lucide copiados como SVG (o `lucide-react` 1.x é componente de cliente e levava ~10 KB de JS). Microinterações só em CSS: hover dos cards e do FAQ (`<details>`), e um brilho que percorre as conexões do diagrama, desligado com `prefers-reduced-motion`.
- **Analytics.** Eventos separados: `cta_diagnostico_gratuito`, `cta_whatsapp`, `cta_pagina_diagnostico`, `cta_teste_spotlite`, sempre com `data-cta` único por página.
- **Conteúdo escrito a partir do brief** (sem números, clientes ou depoimentos novos): desafios de Processos, Agent Factory, Governance e Performance, as quatro etapas de cada solução, o FAQ e o "como funciona" do diagnóstico, derivados dos entregáveis e do conteúdo já validado. Revisar com o Diego.

## 2026-10-26 · Detalhamento das cinco soluções

O Diego mandou o texto completo de cada produto. As landing pages passaram a seguir a estrutura dele: hero (headline, dois parágrafos, CTA principal e um secundário que leva a uma seção da página), Sobre a solução, Benefícios numerados com título e texto, O que entregamos, Para quem é ("Ideal para empresas que…"), Como funciona em cinco passos e um CTA final próprio de cada solução, com o diagnóstico gratuito como segundo botão.

- **Blocos próprios:** Processos com IA apresenta o Fluxa BPM depois dos entregáveis; Agent Factory traz os exemplos por frente (com a descrição de cada uma e o aviso de que são possibilidades) e "Reduza complexidade. Extraia mais valor."; Governance tem a nota sobre Jurídico, Segurança da Informação e Privacidade; Performance tem "O que podemos medir" com seis grupos de indicadores e o aviso sobre atribuição à IA.
- **Saíram** os trechos que eu tinha derivado do brief anterior: desafios de cada solução, quatro etapas, formatos do AI Champions, "governança que acelera", indicadores resumidos e o quadro "Como medimos". Continuam escritos por mim o FAQ do site e o "como funciona" do diagnóstico gratuito.
- Mantidos: a faixa do diagnóstico gratuito em cada página, as soluções relacionadas e as mensagens de WhatsApp por solução.

## 2026-10-27 · Cargos, descrições e foto da Élida

Élida Almeida é Co-founder & CEO e Diego Nogueira é Co-founder & CTO (texto do Diego). Os dois aparecem nessa ordem no Sobre e na home, cada um com uma descrição curta no lugar das bios longas do brief de 26/10; o cargo também entra no JSON-LD (`jobTitle`). A foto da Élida (`design/fotos/elida.png`, 800×800) é recortada no rosto pelo `npm run images` e substitui o monograma.

## 2026-10-27 · Título do hero e texto branco

Título principal da home: "Sua parceira na transformação digital e comercial do seu negócio." (destaque verde em "transformação digital e comercial"); o resto do hero não muda. A imagem de compartilhamento acompanha o título. Todo texto cinza virou branco (`--fg-2` passou a neutro e os `text-fg/75–85` viraram `text-fg`); o cinza continua só nas linhas e bordas.

## 2026-10-28 · RESET AI Score: questionário próprio, Supabase e admin no site

O Diego quer transformar o diagnóstico num motor de aquisição. O RESET Scan vira o **RESET AI Score** (nome escolhido por ele): um questionário de maturidade em IA, com nota de 0 a 100, que entrega valor antes de pedir conversa. Substitui o "sem formulário" de 22/10, o "nenhum recurso server-side" de 18/10 no que toca a dados, e a comunicação "Solicitar diagnóstico gratuito" de 26/10.

- **Três camadas.** (1) Resultado na tela, grátis e sem cadastro: nota, nível, notas por dimensão, ponto forte, principal oportunidade e três próximos passos. (2) Relatório completo, liberado na própria página depois de nome, e-mail corporativo, empresa e WhatsApp opcional: leitura de cada dimensão, aplicação por atividade nas áreas e até duas soluções indicadas, com "Baixar relatório" pela impressão do navegador (Salvar como PDF). Sem envio de e-mail (escolha do Diego). (3) **Análise Estratégica RESET**: conversa com especialistas pelo WhatsApp, com a nota e as lacunas na mensagem. `/diagnostico-gratuito/` mantém a URL e vira a página dela.
- **Site.** O AI Score é o CTA principal em todo lugar (menu "Descubra seu AI Score", hero, bloco da home, faixas das soluções, fecho das páginas); "Falar com um especialista" (WhatsApp, origens `diagnostico-*`) fica como segundo caminho. Rotas: `/ai-score/` (indexada), `/ai-score/avaliacao/` e `/ai-score/resultado/` (noindex, fora do sitemap) e `/admin/` (noindex, fora de tudo). `/solucoes/scan` agora redireciona para `/ai-score/`. Sitemap: 13 URLs.
- **Metodologia.** As 12 perguntas, 6 dimensões, módulos por área, segmentação, desafios, prazos e os 5 níveis são do documento do Diego. O cálculo é fixo e testado (`src/lib/ai-score/calcular.ts`): média das respostas válidas por dimensão (0 a 4 → 0 a 100), AI Score = média das seis; "Não sei responder" fica fora da média; parcial com menos de 10 respostas ou dimensão vazia; o índice de cada área é separado e nunca entra no AI Score. Recomendações por regra (`recomendar.ts`), no máximo duas soluções, com travas de estágio. Números e mapas ficam em `src/lib/ai-score/regras.ts` para calibrar; mudar ali recalcula todo mundo, porque o admin recalcula a partir das respostas. É uma autoavaliação com metodologia própria: nunca "certificação" nem "benchmark".
- **Respostas no link.** As respostas viram um texto curto no hash da URL do resultado (`#v=1&e=empresa&…`): o resultado recarrega, pode ser compartilhado e o admin reabre o que o lead viu. Nunca leva nome ou e-mail. Quem abre um link compartilhado e preenche o formulário vira outro lead ligado à mesma avaliação.
- **Banco: Supabase no plano gratuito** (decisão do Diego), projeto novo em São Paulo; o `projetosunimed` é pausado para liberar a vaga (o gratuito permite dois projetos ativos). Acesso só pelo navegador, por `fetch` na REST, sem o SDK (30–40 KB a menos). A chave anônima é pública; quem protege é o RLS: o anônimo só insere, e só usuários em `public.admins` leem e mudam status e notas. Cadastro aberto desligado. Migração em `supabase/migrations/0001_ai_score.sql`, testada num Postgres local (`npm run test:banco`, também no CI). Sem as envs, o site roda em **modo demonstração** (staging, CI e desenvolvimento): nada é gravado e a página avisa.
- **Configuração (28/10, mesmo dia).** Projeto `site_resetia` em São Paulo, migrações aplicadas pelo MCP do Supabase. O cadastro do Auth fica fechado por um gatilho no banco (`0002_cadastro_fechado.sql`), porque o interruptor do painel não é acessível por API sem token de gestão; o admin `contato@resetia.com.br` foi criado por SQL. A URL e a chave `sb_publishable_…` ficam versionadas em `.env.production` (públicas por desenho), então a DigitalOcean não precisa de configuração; CI e staging sobrescrevem por variável de ambiente.
- **Pausa do plano gratuito.** `keepalive.yml` chama `public.ping()` a cada dois dias; o navegador guarda gravações que falharem e reenvia na próxima visita; o smoke de produção falha se o AI Score for publicado sem Supabase. O plano Pro (US$ 25/mês) elimina o risco.
- **Admin.** `/admin/` é estático: login no GoTrue, sessão no `sessionStorage`, lista com resumo do funil, filtros (status, visão, nível, ambiente, busca), detalhe (contato, perfil, resultado, respostas, origem), status e notas, e CSV para Excel. O lead score (0 a 100: papel, porte, prazo, escopo, desafio, e-mail corporativo, WhatsApp e pedido de contato) é separado do AI Score e calculado no admin, não gravado.
- **Peso.** Turbopack embute o conteúdo do questionário no chunk de cada rota que o usa (avaliação, resultado, admin), então a soma de todos os chunks foi de 201 para 254 KB gzip; o teto do `size-limit` subiu para 280 KB. O que cada página carrega passou a ter teto próprio (`npm run check:rotas`, 225 KB): as páginas públicas seguem em ~198 KB, a avaliação e o resultado em ~213 KB e o admin em ~216 KB.
- **Privacidade.** A política descreve a coleta do AI Score (respostas anônimas, dados de contato para liberar o relatório, consentimento separado e desmarcado para conteúdos, Supabase em São Paulo como operador). Bases legais escritas por mim: revisar.
- **Escrito por mim, a revisar com o Diego:** textos por dimensão (ponto forte, oportunidade, passos e leitura do relatório), títulos e textos dos níveis na tela de resultado, passos por desafio, FAQ do AI Score, a página da Análise Estratégica, a política de privacidade e os pesos do lead score.

## 2026-10-28 (tarde) · AI Score: captura em duas etapas, nota mais exigente e relatório robusto

Pedido do Diego depois do primeiro teste: captar pelo menos nome e e-mail de todo mundo, sem atrito; deixar a avaliação mais exigente, para mostrar a necessidade real da Reset; e um relatório de valor, robusto e fácil de ler.

- **Duas etapas.** Depois da última pergunta, "Seu AI Score está pronto": nome e e-mail (dois campos) abrem o resultado e criam o lead. A empresa, o WhatsApp opcional e o pedido de contato liberam o relatório completo e completam o mesmo lead pela função `completar_lead` (`0003_captura_em_duas_etapas.sql`): o anônimo continua sem UPDATE nem SELECT, e o id do lead, que nasce no navegador, funciona como chave. No admin, lead sem empresa é quem só viu o resultado; o lead score ganha 5 pontos pelo relatório completo (o porte passou a valer até 15).
- **Nota mais exigente, com regra explícita.** As alternativas passaram de 0, 25, 50, 75 e 100 para 0, 15, 40, 70 e 100 (o que é pontual vale bem menos do que o que é estruturado), e a dimensão mais fraca conta em dobro no AI Score. O exemplo do documento foi de 46 (Em desenvolvimento) para 34 (Explorando). A regra está escrita na landing page; `regras.pontos` e `regras.pesoMenorDimensao` voltam ao linear com uma linha. O admin recalcula todos os resultados com a regra atual; a nota gravada na tabela fica como histórico.
- **Relatório completo:** resumo executivo; simulação (quanto o AI Score sobe se as dimensões abaixo de 40 chegarem a 40); prioridades por dimensão (crítica, alta, média, baixa, com os desafios marcados); cada uma das 12 respostas com o estágio de hoje e o próximo estágio; pontos cegos (as respostas Não sei); alertas por padrão entre dimensões (por exemplo, adoção à frente das regras, direção sem execução, ferramentas sem medição); plano de 90 dias; aplicação por atividade nas áreas; e as soluções indicadas com o porquê. Tudo por regra fixa em `src/lib/ai-score/analisar.ts`.
- **Exemplo público:** `/ai-score/exemplo/` mostra o relatório completo de uma empresa hipotética (noindex), já no HTML do servidor; a landing page aponta para ele. O admin abre o resultado de qualquer lead com tudo liberado ("ver como o lead viu" marca o navegador por 5 minutos, só leitura).

## 2026-10-28 (noite) · Mini CRM, relatório por e-mail e dicas por IA

Pedido do Diego: melhorar muito a página de leads (kanban e mini CRM completo, WhatsApp direto do lead, botão de e-mail sobre a Reset IA), enviar o relatório completo por e-mail ("pelo menos pegamos o e-mail correto"), dicas por IA em cada tema de nota baixa, "com todo cuidado para não alucinar", e uma assinatura robusta no fim do relatório dizendo que ele foi gerado por um squad multiagente e deve ser conferido. Substitui o "sem envio de e-mail" de 28/10.

- **Mini CRM no `/admin/`.** Indicadores no topo (leads, em negociação, clientes, conversão sem contar descartados, retornos atrasados, pedidos de contato, avaliações e quem concluiu sem deixar contato). Duas vistas: **funil** (kanban com as seis etapas; arrastar o card muda a etapa, e o seletor "Mover para" faz o mesmo no teclado e no celular) e **lista**. O lead abre numa gaveta (`<dialog>` nativo): WhatsApp para o número cadastrado, ligar, e-mail sobre a Reset, enviar o relatório por e-mail, etapa, próximo contato (com atraso marcado), responsável ("Assumir"), notas, **linha do tempo** de atividades (nota, ligação, WhatsApp, e-mail, reunião; mudanças de etapa e e-mails entram sozinhos), e-mails enviados, dicas geradas, resultado, respostas e origem. Lead que não pediu contato mostra um aviso, porque o formulário promete WhatsApp e ligação só a pedido. Migração `0004_crm_email_dicas.sql`: colunas `responsavel`, `proximo_contato` e `relatorio_enviado_em`, tabelas `atividades` (autor gravado pelo banco a partir do token), `emails` e `dicas`, e a função `lead_liberado`.
- **Função `ai-score` (Supabase Edge Function, Deno).** O site continua estático; o que precisa de segredo (chave da IA, chave de e-mail) roda numa função do próprio Supabase, chamada por `fetch`. Três ações: `dicas`, `enviar-relatorio` (ambas só com o par lead e avaliação de um lead que deu a empresa, que só o navegador dele e o e-mail conhecem) e `email-reset` (só com o token de um admin). O cálculo, a análise, as dicas e os e-mails usam o mesmo código do site: `npm run funcao:nucleo` empacota `src/lib/ai-score/servidor.ts` em `nucleo.js`, e o CI falha se ele estiver desatualizado. Sem as chaves, tudo funciona com reserva: dicas da biblioteca e e-mail "não configurado" (o admin oferece abrir no e-mail de quem está logado).
- **Dicas sem alucinação, em camadas.** (1) Os agentes só recebem fatos estruturados: alternativa escolhida, próximo estágio, nota, porte, segmento, prazo e desafios marcados; nada digitado, nenhum dado pessoal. (2) Um agente escritor e um agente revisor (Claude Opus 5.5, saída em JSON com esquema; o revisor confere cada dica contra os fatos e reescreve ou descarta). (3) Um validador em código descarta números, porcentagens, valores, links, marcas e ferramentas, promessas, "estudos mostram", a própria Reset e LGPD fora de governança, e limita a três por dimensão. (4) Onde nada passa, entra a **biblioteca** de dicas (uma por pergunta e estágio, escrita com IA e revisada por um agente revisor), que obedece às mesmas regras (teste unitário). Alvos: dimensões abaixo de 40; sem nenhuma, as duas menores abaixo de 70. As dicas da IA são geradas uma vez por avaliação e guardadas; a tela mostra a biblioteca na hora e troca quando a IA responde. A nota continua por regra fixa.
- **Assinatura do relatório** (tela, impressão e e-mail): "Relatório gerado por um squad multiagente de IA", com o papel de cada agente, que a nota não é gerada por IA e que o resultado deve ser conferido, não substitui especialista nem é certificação.
- **Relatório por e-mail.** Ao liberar o relatório completo, o site pede o envio à função (com fila de reenvio se cair a rede). O e-mail traz nota, resumo, dimensões, alertas, dicas, plano de 90 dias, soluções, o WhatsApp da Análise Estratégica e um link que reabre o relatório completo em qualquer aparelho (`#…&lead=<id>`; o site confere o par com `lead_liberado`). Envio pelo **Resend** (API simples, plano gratuito, domínio verificado por DNS), remetente `contato@resetia.com.br`.
- **Limites contra abuso.** Como qualquer pessoa cria um lead, a função limita gerações por IA (20 por hora) e relatórios por e-mail (30 por hora, três por endereço por dia), configuráveis por segredo; um relatório por lead, com reserva atômica. Acima do limite, biblioteca e "limite". Recomendado: teto de gasto mensal no console da Anthropic.
- **Privacidade.** A política passa a descrever o relatório por e-mail, o registro dos e-mails enviados, o e-mail da equipe sobre os serviços, o histórico de atendimento e o provedor de IA (só respostas sem identificação). Textos escritos por mim: revisar.

## 2026-10-29 · Site claro, com o fecho em carvão

O Diego achou o site "muito chapado preto" e pediu uma proposta da versão branca; aprovou a proposta com as recomendações (comparação página por página, desktop e celular). Substitui o "o site é todo escuro" de 25/10 e o texto branco de 27/10 fora do fecho. Layout, estrutura, efeitos, textos e Inter não mudam.

- **Tokens, não componentes.** `src/lib/tema.ts` (`tema = "claro"`) vira `data-tema` no `<html>`, e `globals.css` redefine as variáveis: fundo neutro, superfícies de carvão a 3% e 5% sobre o neutro, cards brancos, texto carvão (apoio a 72%), linhas carvão a 12%. As cores fixas que sobravam nos componentes viraram tokens (`bg-fundo`, `border-fg`, `text-fg`). Os nomes dos tons ficaram: `carvao` é o fundo base. Voltar ao escuro é uma linha.
- **Dois verdes.** O verde puro no claro fica em ~1,6:1, então `verde` (kickers, links, numerais, ícones, foco) vira a mistura com carvão a 45% (≥5,2:1) e o destaque dos títulos a 60% (≥3,4:1, texto grande), mais perto do verde da logo. O verde puro passa a `verde-vivo`, só em preenchimentos com texto carvão por cima (botões, barras, filtros ativos). A primeira tentativa, 50%, ficou em 4,48:1 na superfície de contraste e o axe barrou.
- **Fecho em carvão.** Com tudo claro, o CTA final ficava num cinza sem força. O CTA final e o rodapé ficam no tom `noite` (carvão nos dois temas), a única faixa escura, com o verde puro e a `logo-dark`. Alternativa considerada e mostrada ao Diego: tudo claro.
- **Marca.** Header e hero usam `logo-light` e `icone-light` (arquivos do manual que já estavam no repositório; `npm run images` passou a gerar o `icone-light.webp`). Manifesto (barra do navegador e splash) em neutro. A imagem de compartilhamento passou a clara; favicon e ícones PWA continuam com o ícone sobre carvão.
- **Sem mudança:** o e-mail do relatório (já era claro e usa o verde só em preenchimentos) e a impressão (já era em branco). O admin acompanha os tokens.

## 2026-11-18 · Clientes na home: faixa de logos e cards com o que cada um fez

A pedido do Diego, a home passou a mostrar os clientes que já passaram pela Reset e o que cada um fez (Fortes Tecnologia, FortesPay, Somapay, Longevidade Saudável e IEL; conteúdo e logos enviados por ele, em `src/content/clientes.ts` e `design/clientes/`).

- **Alternativas.** (a) Carrossel de logos animado: com cinco marcas, as mesmas se repetem a cada poucos segundos e a faixa parece vazia; e só mostra a logo, deixando de fora o que cada cliente fez. (b) Só os cards. (c) Faixa de logos fixa sob o hero mais uma seção de cards: a escolhida, porque dá a prova logo na primeira dobra e conta o trabalho mais abaixo. Sem animação.
- **Faixa sob o hero** (`Prova`). A frase "Equipes treinadas em empresas como…" virou a fileira das cinco logos em cinza, para o verde seguir como único acento do hero. A frase continua na página Sobre (`home.prova`); em 18/11 a Somapay entrou nela também, depois de o Diego confirmar que está validada.
- **Seção Clientes** (`#clientes`, tom `escuro`), entre Áreas e o AI Score: a prova vem logo antes da chamada para ação. Um card por cliente, logo em cor e lista de entregas; no desktop, os dois de mais entregas dividem a primeira linha e os outros três, a segunda. As cores das logos são marcas de terceiros, a mesma exceção de `MarcaFerramenta`.
- **Logos.** `scripts/logos-clientes.mjs` (dentro de `npm run images`) tira o fundo branco, apara, corta o slogan do IEL e gera PNG em 2x em `public/clientes/`. Todas ocupam a mesma área na tela (largura e altura saem da proporção); o script imprime os tamanhos que vão no conteúdo.
- **Autorização.** O Diego confirmou em 18/11 que a Somapay está validada para aparecer no site, como as outras quatro.
- **Pendência do Diego.** Os baselines da regressão visual da home mudam: rodar o workflow "Atualizar snapshots".

## 2026-11-18 · Home enxuta: de 12 para 10 blocos

O Diego achou a home grande e confusa e pediu uma leitura sincera. A leitura como visitante mostrou que o problema era a repetição: as cinco soluções apareciam três vezes (lista "Ajudamos empresas a", "O que é a RESET 360" e "Cinco soluções"), Marketing, Vendas e Customer Success também três, e a página apresentava dez nomes próprios. Ele aprovou montar a versão enxuta para ver.

- **Um bloco só para o que a Reset faz.** A lista de sete itens do Problema e a seção "O que é a RESET 360" (parágrafos e diagrama) saíram. A seção das soluções passou a responder "O que é a RESET 360" e cada card mostra a primeira frase da descrição da solução ("Formamos…", "Redesenhamos…"), que diz o que a empresa recebe, no lugar da frase de efeito (`explicativo` em `CardSolucao`). A página de Soluções segue com a frase de efeito.
- **Clientes sobem** para logo depois das soluções: a prova concreta vem antes dos exemplos por área.
- **Saem da home** as Tecnologias próprias (Spotlite e Fluxa BPM têm página e item no menu) e as bios dos fundadores, que viraram uma faixa curta com a frase, os dois retratos com o cargo e o link para a página Sobre.
- **Hero.** Saem a legenda das órbitas, a faixa de rodapé (assinatura, "Pessoas → Processos → Agentes → Resultado", "Scroll") e "Reset 360" do eyebrow: o nome só aparece quando é explicado. O título passou a "IA aplicada a Marketing, Vendas e Customer Success.", escolhido pelo Diego entre três opções: diz o que a Reset faz e para quem. Com ele, o eyebrow virou a assinatura da marca ("IA sem hype. Resultado na prática."), porque o anterior começava com as mesmas palavras do título. A imagem de compartilhamento (`scripts/og-image.mjs`) segue com a frase antiga.
- **AI Score** sem a lista das seis dimensões, que fica na página do AI Score. **Perguntas** de sete para cinco (`perguntasHome`): saem "Preciso contratar as cinco soluções?", que o texto das soluções já responde, e a das tecnologias. A página de Soluções mantém as sete.
- **Resultado medido.** No desktop (1024 px) a página foi de 10.888 para 7.430 px; no celular (375 px), de 17.817 para 11.771 px; o texto, de cerca de 1.070 para 650 palavras. Nenhum texto novo: tudo é copy que já estava no site, recombinada.
- **Pendência.** Rodar "Atualizar snapshots" de novo, porque os baselines da home mudam.

## 2026-11-18 (tarde) · Clientes mais discretos: só a faixa de logos, em movimento

Com a home já publicada, o Diego pediu para manter os clientes mais discretos por ora.

- **Sai a seção de cards** (`#clientes`, logo em cor e entregas de cada cliente). O componente foi removido; o conteúdo (`kicker`, `titulo`, `entregas`) continua em `src/content/clientes.ts` para quando a seção voltar, e o componente está no histórico do git (commit `11bfda6`).
- **Fica a faixa sob o hero**, com o rótulo "Alguns de nossos clientes" (texto do Diego) e as logos em cinza, do mesmo tamanho.
- **Logos em esteira**, a pedido dele. Só CSS (`esteira` em `globals.css`): a lista se repete quatro vezes, cada grupo anda a própria largura em laço de 32 s e o mouse em cima pausa. Com `prefers-reduced-motion`, só o primeiro grupo aparece, parado e centralizado, que é também o que a regressão visual fotografa. As cópias ficam fora da leitura de tela (`aria-hidden`, `alt` vazio).
- **Limpeza.** Saíram de `globals.css` as animações `fluxo-x` e `fluxo-y`, que só o diagrama da RESET 360 usava.
- **Pendência.** Os baselines da home mudam: rodar "Atualizar snapshots".

## 2026-11-24 · Telefone novo da Reset IA

O Diego informou o número novo: **19 99781-7355**, para o WhatsApp e para tudo.

- **Um lugar só.** `site.whatsapp` e `site.whatsappFormatado` em `src/content/site.ts`. Todo botão de WhatsApp sai de `src/lib/whatsapp.ts` e o `telephone` do JSON-LD lê o mesmo campo, então o site inteiro troca junto.
- **Função `ai-score`.** O `nucleo.js` foi regenerado (`npm run funcao:nucleo`) e a função precisa ser republicada (`docs/deploy.md`) para o e-mail do relatório levar o número novo.
- **Fora do site.** Os arquivos de `design/` (handoff original) continuam com o número antigo: são referência histórica e não são publicados.

## 2026-11-25 · Página de materiais para baixar e área Materiais no admin

O Diego quer um link próprio para as iscas dos posts (o que ele manda no direct, no ManyChat ou no próprio post), no site da Reset e publicado por ele mesmo. Os materiais são PDFs.

- **Endereço.** `resetia.com.br/materiais/?palavra`. O site é estático: uma rota `/materiais/[palavra]` só nasceria no deploy, e a ideia é publicar sem deploy. A página é uma só e lê a palavra-chave do endereço no navegador (`palavraDaUrl`, em `src/lib/materiais.ts`), ignorando os parâmetros que as redes penduram no link (`fbclid`, `utm_…`). Ela também entende `/materiais/palavra`, que só funciona se a hospedagem devolver a página de materiais para caminhos que não existem.
- **Pendência: endereço limpo.** Tentar `/materiais/palavra` com um segundo componente estático na DigitalOcean, montado em `/materiais` com `catchall_document`. A documentação não diz com que status a página responde nem confirma que o segundo componente segue gratuito; só publicando para saber. Se não der, o link com interrogação continua valendo, e nenhum link divulgado quebra.
- **Página pública.** Título, descrição, botão do PDF (abre em nova aba) e, no fim, o `CtaFinal` padrão do site (AI Score e especialista). Sem cadastro: o lead já foi captado na rede. Palavra inexistente, rascunho ou material excluído mostram "Material não encontrado" com o caminho para a home. `noindex`, fora do menu e do sitemap.
- **Admin.** O `/admin` ganhou a troca de área (Leads, que continua sendo a primeira, e Materiais). Em Materiais: formulário (palavra-chave, título, descrição, PDF, publicado ou rascunho) e a lista com o link, acessos, downloads, editar, publicar ou despublicar e excluir (com confirmação no próprio botão).
- **Banco e arquivos (`0005_materiais.sql`).** Tabela `materiais` com RLS: o anônimo lê só os publicados e só as colunas da página; admin cria, edita e exclui; os contadores só mudam pela função `registrar_material`. O PDF fica no bucket público `materiais` do Storage (só PDF, até 20 MB), num caminho novo a cada envio (`<uuid>/<palavra>.pdf`), e só admin envia e apaga. O teste do banco ganhou um Storage simulado e os cenários de materiais. Com isso o banco deixa de ser só do AI Score (`CLAUDE.md` atualizado).
- **Métrica.** Acessos e downloads por material, contados no próprio banco, porque o analytics do site ainda está sem ID.
- **Copy.** Os rótulos da página (`src/content/materiais.ts`: "Material Reset IA", "Baixar o PDF", "Material não encontrado" e os avisos) e os da área do admin foram escritos por mim e ficam para o Diego confirmar. Título e descrição de cada material são dele, pelo admin.
- **Fica de fora.** Formulário de captura na página, material em texto (sem PDF) e mais de um arquivo por material.
- **Não testado.** O botão do PDF dentro do navegador embutido do Instagram, que tem regras próprias para arquivos.
- **Banco de produção.** A `0005` foi aplicada em 25/11, antes do merge.

## 2026-11-25 (tarde) · Endereço limpo dos materiais: tentado e deixado de lado

O Diego pediu para tentar `/materiais/palavra` (sem a interrogação) e, ao ver o que faltava, decidiu manter o link como está.

- **O que foi preparado.** Um segundo componente estático no spec da DO (`materiais`), montado em `/materiais`, servindo só `out/materiais` com `catchall_document: index.html`. Como cada componente tem o próprio build e os arquivos do `_next` levam hash, ele builda com `NEXT_ASSET_PREFIX=/materiais` e leva o próprio `_next`. Funcionou com dois builds atrás de um servidor local que imita o roteamento da DO.
- **Por que parou.** O spec do repositório não é aplicado sozinho: o workflow Deploy está dormente, sem o secret `DIGITALOCEAN_ACCESS_TOKEN`, e quem publica é a própria DO. Aplicar pediria um token da DO, que o Diego preferiu não criar. O custo do segundo componente e o status HTTP do catchall ficaram sem resposta.
- **Onde está.** No branch `feat/materiais-endereco-limpo` (PR 11, fechado sem merge), com o spec, o `NEXT_ASSET_PREFIX` e a opção `so_conferir` do Deploy (valida o spec, mostra o custo e a diferença para o que está no ar, sem publicar).
- **Vale hoje.** O link divulgado é `/materiais/?palavra`. A pendência "endereço limpo" da entrada anterior fica encerrada.

## 2026-12-01 · Numeração das migrações: materiais e o PR 5

A `0005_materiais.sql` da `main` (aplicada em produção em 25/11) usa o mesmo número da `0005_versoes_capturas.sql` do PR 5 (evolução do AI Score, rascunho). Ao atualizar aquele branch com a `main`, uma das duas precisa mudar de número, e o teste do banco (`supabase/tests/seguranca.sql`, `scripts/testar-banco.sh`) precisa aplicar todas na ordem em que estão em produção. O PR 5 segue como rascunho, com conflitos com a `main` (home, documentação, teste do banco, `nucleo.js` e duas capturas visuais) e com a própria lista de pré-requisitos de publicação em aberto.

## 2026-12-24 · Site de 2027: formações, mentorias, agenda e a nova direção de arte

O Diego pediu para o site representar o que a empresa de fato faz e o que vai oferecer em 2027 ("hoje ele não diz nada"), com base na conversa de planejamento de 24/12 ("Plano 2027" e "Cursos, mentorias e produtos 2027") e, como apoio, na pasta de cursos do Drive. Pediu também um visual "de agência premiada", com imagens e vídeos gerados no Higgsfield, e depois de ver a primeira leva (fios de luz, abstrata) pediu algo "mais tecnológico, tipo um globo sendo conectado".

- **Posicionamento.** Especialista em Claude para negócios: forma líderes e Champions e deixa a IA rodando, com resultado medido. Bandeira do ano no hero: "Lidere pessoas e agentes de IA."
- **Menu.** Formações, Para empresas (as cinco soluções, agora depois das três camadas: liderança, time e operação), Mentorias, Agenda 2027 e Sobre a Reset. O botão verde continua sendo o RESET AI Score, que vira o caminho de quem não sabe por onde começar. O item "Início" saiu: a logo leva à home.
- **Formações** (`src/content/formacoes.ts`): seis títulos em três prateleiras. IA para Líderes, Champions de IA e Agentes de IA na Prática têm página própria (`/formacoes/[slug]`); Letramento por Área, Governança e Projetos e Processos com IA aparecem na página Formações. A ementa publicada é a macro, sem o detalhe por encontro.
- **Sem valores.** A primeira versão mostrava os dois preços públicos (turma aberta e oficina). O Diego pediu para tirar: "nada de valores no site, tudo é combinado". Os cards de formato dizem o que é e levam à conversa; a pergunta "Quanto custa?" responde que o valor é combinado. Um teste garante que nenhum valor em reais entre no conteúdo.
- **Simulador de automações** (`/simulador` e, com um processo só, na home). Pedido do Diego: "um site bem interativo, a pessoa entra e mexe"; "qual o processo hoje, como funciona, quantas vezes acontece por mês; se você criar três automações, vai funcionar assim". A pessoa escolhe até três processos (cinco modelos e "outro"), informa as vezes por mês e os minutos por vez e arrasta a parte que o agente assume. O simulador mostra o antes e o depois em passos (o que o agente faz e o que fica com uma pessoa) e o tempo que volta por mês e por ano. A conta é em horas, nunca em reais, e o botão final abre o WhatsApp com a simulação escrita. **Premissas minhas, para o Diego revisar:** os cinco modelos de processo, os números iniciais de cada um e o ponto de partida de 50% para a parte do agente. O texto diz que é estimativa e que o número real sai do diagnóstico.
- **Agenda** (`src/content/agenda.ts`): só mês e cidade, tudo marcado como previsão, com o aviso de que data e local são confirmados primeiro com quem está na lista.
- **Home enxuta.** A primeira versão tinha catorze blocos. O Diego pediu: "nada de site muito gigante, é um site institucional: o que é a empresa, quem é, o que faz, os diferenciais". A home ficou com oito: bandeira do ano, clientes, as três camadas, o simulador (um processo), as formações, quem conduz, o RESET AI Score e a lista de espera. Formatos, agenda, mentorias e perguntas ficam só nas páginas próprias; a palestra foi para Para empresas e o produto digital para Formações. Um teste trava a home em oito seções.
- **Logos dos clientes em destaque.** A esteira continua como estava, agora no tamanho de referência (antes 80%), com mais respiro e menos transparência. Pedido do Diego: "bem destacada, para dizer que a gente não é nenhum novato".
- **Logos de IAs e tecnologias: não entraram.** O Diego deixou a decisão comigo. Não coloquei uma segunda esteira porque (1) ela disputaria atenção com a dos clientes, que é a prova mais forte; (2) logo de terceiro (Claude, Gemini e outras) pede o arquivo oficial e o respeito às regras de uso de cada marca, e nesta sessão não havia como baixar os arquivos oficiais; (3) só há confirmação escrita de duas ferramentas no trabalho da Reset (Claude, a principal, e Gemini no Letramento). "Especialista em Claude para negócios" segue em texto no hero, no rodapé e na imagem de compartilhamento. Se o Diego mandar a lista e os arquivos oficiais, entra uma faixa estática na página Sobre ou em Para empresas.
- **Lista de espera.** O pedido principal do site passa a ser entrar na lista (WhatsApp), com mensagem própria por formação e formato. A mentoria abre o WhatsApp já com as cinco perguntas (empresa, cargo, tamanho do time, o que quer resolver, prazo).
- **O que já está em produção.** A home ganhou uma dobra pequena, em carvão, logo depois do simulador: "Já entregue. Em produção nas empresas.", com três entregas (fábrica de agentes de IA, agente de diagnóstico e plataforma de eventos). Pedido do Diego, com uma regra: **nunca vincular a entrega à empresa**, nem por nome, nem por print com marca; um teste barra o nome dos clientes nesse bloco, e ele fica longe da faixa de logos. Os três nomes são do Diego; as descrições são rascunho meu, para ele revisar. Sem prints por enquanto: não havia imagem real sem marca de cliente, e o site não simula tela. A home passa a ter nove blocos.
- **Teste visual mais firme.** Com os baselines de volta, a home no celular falhou no CI por uma imagem lazy que não carregava a tempo com o runner carregado. O teste visual agora troca lazy por eager, espera a decodificação e falha dizendo qual imagem ficou de fora; o workflow "Atualizar snapshots visuais" passou a regravar todas as imagens (`--update-snapshots=all`), porque no modo padrão uma mudança abaixo da tolerância deixava o baseline antigo.
- **Quem está por trás, com os dois.** A primeira versão de 2027 mostrava só o Diego na home. Ele pediu a Élida de volta, com foto, e a foto dele menor: a seção passou a ter dois cartões lado a lado, com o título e as bios da página Sobre, e os três números da bio do Diego abaixo. Ordem e cargos corrigidos pelo Diego no mesmo dia: primeiro o Diego, Co-founder, CEO & CAIO; depois a Élida, por ora só Co-founder, porque ele não informou o cargo dela (confirmar). Vale também para a página Sobre, o JSON-LD e a descrição de SEO, e substitui os cargos de 27/10.
- **Bio do Diego.** A bio do Diego na home e no Sobre é a autorizada (FDE na Unimed CNU, 250 Champions, mais de 100 líderes, mais de 15 anos em tecnologia). A Unimed CNU não aparece em nenhum outro lugar, e nada de dado interno, tela ou resultado dela.
- **Telefone.** O WhatsApp do site passa a ser o do Diego, **11 91617-0606**, a pedido dele (troca provisória, até ele combinar com a Élida). O `nucleo.js` da função `ai-score` foi regenerado; **falta republicar a função** para o e-mail do relatório levar o número novo.
- **Direção de arte.** Globo conectado no hero e a linguagem de peões de vidro (pessoas) e cubos verdes (agentes). A base do site continua clara e o carvão é o segundo tom, só onde há cena e no rodapé: o Diego viu a versão toda escura e pediu "tons claros prioritários, os escuros secundários". Detalhes em `docs/brand.md`. A regra "design é fechado" do protótipo `reset360` deixa de valer para a home e para as páginas novas.
- **Vídeo sem pesar.** `VideoFundo` só busca o arquivo no desktop, com movimento permitido e sem economia de dados, e toca só enquanto está na tela; por baixo fica a imagem parada, que é o que o celular mostra. Laços sem emenda feitos no `ffmpeg` (`scripts/cenas.mjs`).
- **Agentes para Marketing, Vendas e Customer Success.** A primeira versão de 2027 tirou o catálogo do menu e o site ficou parecendo só consultoria, mentoria e treinamento. O Diego corrigiu: "a gente desenvolve soluções também para as empresas venderem mais, gerenciarem mais", e pediu uma aba ou um chamado, sem aumentar o site. Então: (1) "Agentes de IA" voltou ao menu, ao rodapé e ao sitemap, e a página deixou de ter `noindex`; (2) o lead do hero e a descrição da home passam a citar as três áreas; (3) a home ganhou um chamado de três cartões (Marketing, Vendas e Customer Success), dentro da seção do simulador, com os papéis e textos da home anterior, cada um abrindo o catálogo já filtrado. A home continua com oito blocos.
- **Logo sem pré-carregamento.** Com o simulador na home, o link da logo fazia toda página baixar o JS do simulador (6,5 KB) antes de qualquer clique, e a landing do AI Score passou do orçamento de script do Lighthouse (189,8 KB contra o teto de 185 KB). O link da logo ganhou `prefetch={false}`: a página do AI Score voltou a 183,2 KB, o mesmo nível do site anterior, e o orçamento não mudou.
- **Página Tecnologias.** Segue fora do menu, do rodapé e do sitemap, com `noindex`, e no ar para quem tem o link. O Diego decidiu em 24/12 deixá-la fora do menu; ela não foi apagada.
- **Dependências.** Next.js e `eslint-config-next` atualizados para 16.5.3 e `npm audit fix` aplicado: nenhuma vulnerabilidade nas dependências de produção. O runtime do Next 16.5.3 pesa um pouco mais: o resultado e o exemplo do AI Score foram de ~225,0 para 225,3 KB de JS (medido no site antigo com o Next novo, ou seja, sem relação com as páginas novas), então o teto por página do `check:rotas` subiu de 225 para 228 KB.
- **Pendências.** (1) Link de venda do Projetos e Processos em Ordem: por ora o botão abre o WhatsApp e o preço não aparece. (2) Baselines da regressão visual foram apagados, porque todas as páginas mudaram: rodar "Atualizar snapshots". (3) Confirmar as datas da agenda conforme forem fechando. (4) A copy das cinco soluções e do AI Score ainda fala em Marketing, Vendas e Customer Success; revisar quando o plano de 2027 for consolidado. (5) Ideias de interação que ficaram só sugeridas: um "qual formação é para mim?" em três perguntas, filtro da agenda por cidade e formato, e o AI Score reescrito na linguagem de 2027.
