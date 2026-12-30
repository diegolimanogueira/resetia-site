import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { agentes, areas, categoriasAgentes, consolidacao } from "@/content/agentes";
import { aiScore } from "@/content/ai-score";
import { agenda, detalhesDaTurma } from "@/content/agenda";
import { clientes } from "@/content/clientes";
import * as questionario from "@/content/ai-score-questionario";
import { diagnostico } from "@/content/diagnostico";
import {
  formacaoPorSlug,
  formacoes,
  formacoesComPagina,
  formatos,
  perguntasDaFormacao,
  produto,
} from "@/content/formacoes";
import { mensagemFormacao } from "@/content/formacoes-mensagens";
import { depoimentos } from "@/content/depoimentos";
import { home } from "@/content/home";
import { mensagemMentoria, mentoriaPorId, mentorias } from "@/content/mentorias";
import { pendencias, preenchido } from "@/content/pendencias";
import { privacidade } from "@/content/privacidade";
import { areas as areasPrompt, criador, formatos as formatosPrompt, regras, tons } from "@/content/prompt";
import { achados, blocos, cenarios, simulador } from "@/content/simulador";
import { FALTA, footer, movidas, nav, navDiagnostico, rotaAtiva, seo, site } from "@/content/site";
import { sobre } from "@/content/sobre";
import { ctaPadrao, palestra, perguntas, seoSolucao, solucaoPorSlug, solucoes } from "@/content/solucoes";
import { ferramentas, tecnologias } from "@/content/tecnologias";

describe("conteúdo do site (reestruturação RESET 360)", () => {
  it("o portfólio tem exatamente as cinco soluções, sem Scan nem Workshops", () => {
    expect(solucoes.lista.map((s) => s.slug)).toEqual([
      "ai-champions",
      "processos-com-ia",
      "agent-factory",
      "governance",
      "performance",
    ]);
    expect(solucoes.lista.map((s) => s.num)).toEqual(["01", "02", "03", "04", "05"]);
    expect(solucaoPorSlug("scan")).toBeUndefined();
    expect(solucaoPorSlug("workshops")).toBeUndefined();
  });

  it("cada solução é uma landing page completa: sobre, benefícios, entregáveis, para quem, 5 etapas e CTAs", () => {
    for (const s of solucoes.lista) {
      expect(s.headline.length, s.slug).toBeGreaterThan(0);
      expect(s.descricao, s.slug).toHaveLength(2);
      expect(s.sobre.paragrafos.length, s.slug).toBeGreaterThanOrEqual(5);
      expect(s.beneficios.itens.length, s.slug).toBeGreaterThanOrEqual(5);
      for (const b of s.beneficios.itens) expect(b.texto.length, `${s.slug}: ${b.titulo}`).toBeGreaterThan(20);
      expect(s.entregaveis.itens.length, s.slug).toBeGreaterThanOrEqual(9);
      expect(s.paraQuem.itens, s.slug).toHaveLength(6);
      expect(
        s.etapas.map((e) => e.numero),
        s.slug,
      ).toEqual(["01", "02", "03", "04", "05"]);
      expect(s.cta.label, s.slug).toMatch(/^Quero /);
      expect(s.ctaFinal.botao, s.slug).toMatch(/^Quero /);
      expect(s.cta.mensagem, s.slug).toContain(s.nome);
      expect(s.ctaSecundario.href, s.slug).toMatch(/^#(sobre|como-funciona|casos-de-uso)$/);
      for (const r of s.relacionadas) {
        expect(solucaoPorSlug(r), `${s.slug} → ${r}`).toBeDefined();
        expect(r).not.toBe(s.slug);
      }
    }
  });

  it("os blocos próprios estão nas soluções certas", () => {
    expect(solucaoPorSlug("ai-champions")?.entregaveis.itens.join(" ")).toMatch(/Workshops personalizados/);
    expect(solucaoPorSlug("processos-com-ia")?.tecnologia?.ferramenta).toBe("fluxa");
    expect(solucaoPorSlug("governance")?.entregaveis.nota).toMatch(/Jurídico, Segurança da Informação e Privacidade/);
    expect(solucaoPorSlug("performance")?.medicao?.itens).toHaveLength(6);
    const comBloco = solucoes.lista.filter((s) => s.tecnologia || s.medicao).map((s) => s.slug);
    expect(comBloco).toEqual(["processos-com-ia", "performance"]);
  });

  it("Agent Factory: três frentes com seis exemplos cada; catálogo com 30 agentes, 10 por área", () => {
    expect(categoriasAgentes.map((c) => c.nome)).toEqual([
      "Marketing Intelligence",
      "Sales Intelligence",
      "Customer Intelligence",
    ]);
    for (const c of categoriasAgentes) {
      expect(c.agentes, c.nome).toHaveLength(6);
      expect(c.descricao, c.nome).toMatch(/^Agentes para /);
    }
    expect(consolidacao.exemplos.aviso).toMatch(/possibilidades de aplicação/);
    expect(agentes.lista).toHaveLength(30);
    expect(agentes.hero.lead).toContain(String(agentes.lista.length));
    for (const a of areas)
      expect(
        agentes.lista.filter((x) => x.area === a.id),
        a.id,
      ).toHaveLength(10);
    expect(new Set(agentes.lista.map((a) => a.nome)).size).toBe(30);
  });

  it("navegação de 2027: Formações, Para empresas, Agentes de IA, Mentorias, Agenda 2027, Sobre a Reset e o botão do AI Score", () => {
    expect(nav.map((l) => [l.label, l.href])).toEqual([
      ["Formações", "/formacoes"],
      ["Para empresas", "/solucoes"],
      ["Agentes de IA", "/agentes-de-ia"],
      ["Mentorias", "/mentorias"],
      ["Agenda 2027", "/agenda"],
      ["Sobre a Reset", "/sobre"],
    ]);
    // A página Tecnologias segue fora do menu e do rodapé (no ar, sem indexação); o catálogo de agentes voltou.
    expect(JSON.stringify({ nav, footer })).not.toMatch(/tecnologias/);
    expect(footer.explore.links.map((l) => l.href)).toContain("/agentes-de-ia");
    expect(rotaAtiva("/formacoes/ia-para-lideres", "/formacoes")).toBe(true);
    expect(navDiagnostico).toEqual({ label: "Descubra seu AI Score", href: "/ai-score" });
    expect(footer.explore.links.map((l) => l.href)).toEqual(
      expect.arrayContaining(["/ai-score", "/diagnostico-gratuito"]),
    );
    expect(rotaAtiva("/", "/")).toBe(true);
    expect(rotaAtiva("/sobre", "/")).toBe(false);
    expect(rotaAtiva("/solucoes/governance", "/solucoes")).toBe(true);
  });

  it("rotas antigas apontam para os novos destinos", () => {
    expect(movidas.scan.link.href).toBe("/ai-score/");
    expect(movidas.workshops.link.href).toBe("/solucoes/ai-champions/");
    expect(movidas.agentes.link.href).toBe("/agentes-de-ia/");
    expect(movidas.tecnologias.link.href).toBe("/tecnologias/");
  });

  it("AI Score para quem não sabe por onde começar; Análise Estratégica no WhatsApp como segundo caminho", () => {
    expect(site.ctaAiScore).toBe("Descobrir meu AI Score");
    expect(site.ctaDiagnostico).toBe("Falar com um especialista");
    expect(site.mensagens.diagnostico).toMatch(/Análise Estratégica RESET/);
    // O AI Score é o botão principal do topo, com a nota logo abaixo; as formações são o segundo caminho.
    expect(home.hero.ctaPrimario).toEqual({ label: site.ctaAiScore, href: "/ai-score/" });
    expect(home.hero.notaCta).toBe("Gratuito · 5 minutos · Resultado imediato");
    expect(home.hero.ctaSecundario).toEqual({ label: "Ver as formações de 2027", href: "/formacoes/" });
    expect(home.scan.kicker).toBe("RESET AI Score");
    expect(ctaPadrao.botao).toBe(site.ctaAiScore);
    expect(diagnostico.hero.kicker).toBe("Análise Estratégica RESET");
    expect(diagnostico.avaliamos.itens).toHaveLength(6);
    expect(diagnostico.etapas.passos).toHaveLength(4);
    expect(diagnostico.etapas.passos[0].titulo).toMatch(/AI Score/);
    expect(diagnostico.escopo.texto).toMatch(/não substitui um projeto completo/i);
    expect(JSON.stringify({ home, solucoes, diagnostico, footer })).not.toMatch(/diagnóstico gratuito|RESET Scan/i);
  });

  it("tecnologias próprias separadas das soluções, com os sites oficiais", () => {
    expect(site.ferramentas.spotlite).toBe("https://www.spotlite.com.br/");
    expect(site.ferramentas.fluxa).toBe("https://www.fluxabpm.com.br/");
    expect(ferramentas.spotlite.site.href).toBe(site.ferramentas.spotlite);
    expect(ferramentas.fluxa.site.href).toBe(site.ferramentas.fluxa);
    expect(tecnologias.separacao).toHaveLength(2);
    expect(JSON.stringify(tecnologias)).not.toMatch(/sexto produto|novo nome/i);
  });

  it("títulos marcam o destaque com *…* em pares", () => {
    const titulos = [
      home.hero.titulo,
      home.camadas.titulo,
      home.formacoes.titulo,
      produto.titulo,
      home.scan.titulo,
      home.cta.titulo,
      formacoes.hero.titulo,
      formacoes.formatos.titulo,
      formacoes.cta.titulo,
      mentorias.hero.titulo,
      mentorias.cta.titulo,
      agenda.hero.titulo,
      agenda.cta.titulo,
      simulador.hero.titulo,
      simulador.home.titulo,
      simulador.cta.titulo,
      solucoes.hero.titulo,
      ctaPadrao.titulo,
      diagnostico.hero.titulo,
      sobre.fechamento.titulo,
      ...solucoes.lista.map((s) => s.headline),
      aiScore.hero.titulo,
      aiScore.visoes.titulo,
      aiScore.dimensoes.titulo,
      aiScore.camadas.titulo,
      aiScore.exemplo.titulo,
      aiScore.etapas.titulo,
      aiScore.metodologia.titulo,
      aiScore.perguntas.titulo,
      aiScore.ctaFinal.titulo,
      questionario.resultadoTextos.conversa.titulo,
      questionario.formulario.titulo,
      questionario.contato.titulo,
    ].flat();
    for (const t of titulos) expect((t.match(/\*/g) ?? []).length % 2, t).toBe(0);
  });

  it("Sobre apresenta Diego (founder) e Élida com foto, cargo, descrição e LinkedIn; rodapé sem CNPJ", () => {
    expect(sobre.fundadores.pessoas.map((p) => [p.nome, p.cargo])).toEqual([
      ["Diego Nogueira", "Founder"],
      ["Élida Almeida", "Co-founder"],
    ]);
    for (const p of sobre.fundadores.pessoas) {
      expect(p.descricao.length, p.nome).toBeGreaterThan(80);
      expect(p.link.href).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
    }
    expect(sobre.fundadores.pessoas.map((p) => ("foto" in p ? p.foto?.base : undefined))).toEqual([
      "/brand/diego",
      "/brand/elida",
    ]);
    expect(footer.legal).not.toMatch(/CNPJ/);
    // Rodapé: Instagram e e-mail entram; o CNPJ fica oculto até o Diego informar o número.
    expect(footer.contato.redes[0]).toEqual({
      label: "Instagram @odiegonog",
      href: "https://www.instagram.com/odiegonog/",
    });
    expect(site.email).toBe("contato@resetia.com.br");
    expect(preenchido(pendencias.rodape.cnpj)).toBe(false);
    expect(preenchido("12.345.678/0001-00")).toBe(true);
    expect(preenchido("Campinas", "")).toBe(false);
  });

  it("títulos e descrições cabem nos limites de SEO, inclusive nas cinco soluções", () => {
    const metas = [
      ...Object.entries(seo),
      ...solucoes.lista.map((s) => [s.slug, seoSolucao(s)] as const),
      ["formacoes", formacoes.seo] as const,
      ["mentorias", mentorias.seo] as const,
      ["agenda", agenda.seo] as const,
      ["simulador", simulador.seo] as const,
      ...formacoesComPagina.map((f) => [f.slug, f.seo!] as const),
    ];
    for (const [pagina, meta] of metas) {
      expect(meta.title.length, `${pagina}.title`).toBeLessThanOrEqual(70);
      if ("description" in meta) {
        expect(meta.description.length, `${pagina}.description`).toBeLessThanOrEqual(170);
        expect(meta.description.length, `${pagina}.description`).toBeGreaterThan(50);
      }
    }
  });

  it("não há pendências [FALTA] visíveis; FAQ e política de privacidade completas", () => {
    // O que falta fica só em pendencias.ts, e cada bloco que depende disso some enquanto faltar.
    for (const item of agenda.itens)
      for (const d of detalhesDaTurma(item)) expect(d.valor, `${item.mes} ${item.nome}`).not.toContain(FALTA);
    const fevereiro = agenda.itens.find((i) => i.detalhes)!;
    expect([fevereiro.mes, fevereiro.nome]).toEqual(["Fevereiro", "Agentes de IA na Prática"]);
    expect(detalhesDaTurma(fevereiro)).toEqual([]);
    expect(
      detalhesDaTurma({ ...fevereiro, detalhes: { data: "20 de fevereiro", local: FALTA, investimento: "" } }),
    ).toEqual([{ campo: "data", rotulo: "Data", valor: "20 de fevereiro" }]);
    const tudo = JSON.stringify({
      home,
      formacoes,
      mentorias,
      agenda: { ...agenda, itens: agenda.itens.map((i) => ({ ...i, detalhes: undefined })) },
      solucoes,
      agentes,
      ferramentas,
      sobre,
      footer,
      privacidade,
      diagnostico,
      aiScore,
      questionario,
    });
    expect(tudo).not.toContain(FALTA);
    expect(perguntas.length).toBeGreaterThanOrEqual(5);
    expect(privacidade.secoes.length).toBeGreaterThanOrEqual(6);
  });

  it("não há métricas, depoimentos ou promessas de economia inventados", () => {
    const tudo = JSON.stringify({
      home,
      mentorias,
      agenda,
      solucoes,
      agentes,
      consolidacao,
      categoriasAgentes,
      sobre,
      diagnostico,
      aiScore,
      questionario,
    });
    expect(tudo).not.toMatch(/\d+\s?%|R\$\s?\d|depoimento/i);
    expect(tudo).not.toMatch(/garantimos|resultado garantido|retorno garantido|economia garantida/i);
    expect(tudo).toContain("Nosso objetivo não é substituir ferramentas indiscriminadamente.");
  });

  it("RESET AI Score: 6 dimensões × 2 perguntas × 5 alternativas, 3 áreas × 4, 8 desafios, 4 prazos e 5 níveis", () => {
    const q = questionario;
    expect(q.dimensoes.map((d) => d.num)).toEqual(["01", "02", "03", "04", "05", "06"]);
    for (const p of q.perguntasCentrais) {
      expect(p.alternativas, p.id).toHaveLength(5);
      expect(p.texto.empresa, p.id).toMatch(/\?$/);
      expect(p.texto.area, p.id).toMatch(/\?$/);
      expect(p.texto.area, p.id).not.toBe(p.texto.empresa);
    }
    expect(q.escalaArea).toHaveLength(5);
    expect(q.modulosArea.map((m) => m.area)).toEqual(areas.map((a) => a.id));
    for (const m of q.modulosArea) expect(m.perguntas, m.area).toHaveLength(4);
    expect(q.desafios).toHaveLength(8);
    expect(q.horizontes.opcoes).toHaveLength(4);
    expect(q.niveis.map((n) => n.nome)).toEqual([
      "Inicial",
      "Explorando",
      "Em desenvolvimento",
      "Estruturada",
      "Avançada",
    ]);
    expect(q.segmentacao.escopo.opcoes.map((o) => o.id)).toEqual(["empresa", ...areas.map((a) => a.id)]);
  });

  it("RESET AI Score: comunicação de autoavaliação, nunca certificação ou benchmark", () => {
    expect(aiScore.hero.nota).toBe("Gratuito • 5 minutos • Resultado imediato");
    expect(questionario.resultadoTextos.aviso).toMatch(/Autoavaliação indicativa/);
    expect(questionario.resultadoTextos.aviso).toMatch(/Não é certificação/);
    expect(JSON.stringify({ aiScore, questionario })).not.toMatch(
      /benchmark|certificad[oa] pela|diagnóstico gratuito/i,
    );
  });

  it("a home de 2027 tem as seções do plano e cada card de solução explica o que a empresa recebe", () => {
    expect(perguntas).toHaveLength(7);
    for (const s of solucoes.lista) {
      expect(s.descricao[0], s.slug).toMatch(/^(Formamos|Redesenhamos|Criamos|Estruturamos|Transformamos) /);
      expect(s.descricao[0].length, s.slug).toBeLessThanOrEqual(140);
    }
    expect(Object.keys(home)).toEqual([
      "hero",
      "prova",
      "camadas",
      "agentes",
      "entregas",
      "formacoes",
      "quemConduz",
      "scan",
      "cta",
      "avisoImagens",
    ]);
    expect(home.camadas.itens.map((c) => c.nome)).toEqual(["Liderança", "Time", "Operação"]);
    // A Reset não é só formação: o hero e o chamado da home citam as três áreas em que ela desenvolve agentes.
    expect(home.hero.lead).toMatch(/Marketing, Vendas e Customer Success/);
    expect(home.agentes.itens.map((i) => i.area)).toEqual(areas.map((a) => a.id));
    expect(home.agentes.link.href).toBe("/agentes-de-ia");
    expect(JSON.stringify(home)).not.toMatch(/Spotlite|Fluxa/);
  });

  it("clientes: cinco empresas com logo publicada e o que cada uma fez, na ordem informada pelo Diego", () => {
    expect(clientes.faixa).toBe("Alguns de nossos clientes");
    expect(clientes.lista.map((c) => c.nome)).toEqual([
      "Fortes Tecnologia",
      "FortesPay",
      "Somapay",
      "Longevidade Saudável",
      "IEL",
    ]);
    for (const c of clientes.lista) {
      expect(c.entregas.length, c.nome).toBeGreaterThan(0);
      expect(c.logo.largura * c.logo.altura, c.nome).toBeGreaterThan(0);
      expect(existsSync(`public${c.logo.base}.png`), c.logo.base).toBe(true);
    }
    expect(new Set(clientes.lista.map((c) => c.id)).size).toBe(5);
    const comDiagnostico = clientes.lista.filter((c) => c.entregas.includes(clientes.diagnostico)).map((c) => c.id);
    expect(comDiagnostico).toEqual(["fortes-tecnologia", "fortespay", "somapay"]);
  });

  it("formações de 2027: seis títulos em três prateleiras, três com página própria", () => {
    expect(formacoes.lista.map((f) => [f.slug, f.prateleira])).toEqual([
      ["ia-para-lideres", "carro-chefe"],
      ["champions-de-ia", "carro-chefe"],
      ["agentes-de-ia-na-pratica", "porta-de-entrada"],
      ["letramento-em-ia-por-area", "sob-demanda"],
      ["governanca-e-uso-seguro-de-ia", "sob-demanda"],
      ["projetos-e-processos-com-ia", "sob-demanda"],
    ]);
    expect(formacoesComPagina.map((f) => f.slug)).toEqual([
      "ia-para-lideres",
      "champions-de-ia",
      "agentes-de-ia-na-pratica",
    ]);
    for (const f of formacoes.lista) {
      expect(f.temas.length, f.slug).toBeGreaterThanOrEqual(5);
      expect(f.ofertas.length, f.slug).toBeGreaterThan(0);
      expect(f.leva.length, f.slug).toBeGreaterThan(20);
      // Cada formação tem a sua peça (o que se leva), desenhada em design/telas, com a descrição no alt.
      for (const ext of ["avif", "webp", "jpg"]) {
        expect(existsSync(`public/cursos/${f.slug}.${ext}`), `${f.slug}.${ext}`).toBe(true);
      }
      expect(existsSync(`design/telas/curso-${f.slug}.html`), f.slug).toBe(true);
      expect(f.imagem.length, f.slug).toBeGreaterThan(40);
    }
    for (const f of formacoesComPagina) expect(f.dor, f.slug).toBeTruthy();
    // Filtro da página Formações e entrada "Qual é o seu desafio?" da home: toda formação tem público e desafio.
    for (const f of formacoes.lista) {
      expect(f.publico.length, f.slug).toBeGreaterThan(0);
      expect(f.desafio.length, f.slug).toBeGreaterThan(20);
    }
    // Nenhum slug pode ser prefixo de outro: o data-cta das listas de espera é lido pelo prefixo.
    const slugs = formacoes.lista.map((f) => f.slug);
    for (const a of slugs) for (const b of slugs) if (a !== b) expect(b.startsWith(a), `${a} / ${b}`).toBe(false);
  });

  it("página de formação no molde longo: gancho, quatro fatos, três dores e uma frase por tema", () => {
    for (const f of formacoesComPagina) {
      const p = f.pagina!;
      expect(p, f.slug).toBeTruthy();
      for (const linha of p.gancho) expect((linha.match(/\*/g) ?? []).length % 2, f.slug).toBe(0);
      expect(p.gancho.join(" "), f.slug).toMatch(/\*.+\*/);
      expect(p.fatos, f.slug).toHaveLength(4);
      expect(p.dores, f.slug).toHaveLength(3);
      // Uma frase para cada tema, no nível macro: nada de "encontro 1", "aula 2" ou carga horária por encontro.
      expect(p.temas, f.slug).toHaveLength(f.temas.length);
      expect(JSON.stringify(p), f.slug).not.toMatch(/encontro \d|aula \d|módulo \d/i);
      expect(p.muda.length, f.slug).toBeGreaterThanOrEqual(3);
      expect(p.ferramentas, f.slug).toContain("Claude");
      const faq = perguntasDaFormacao(f).map((q) => q.pergunta);
      expect(faq, f.slug).toContain("Quanto custa?");
      expect(new Set(faq).size, f.slug).toBe(faq.length);
    }
    // Só as formações com página própria têm o molde longo.
    expect(formacoes.lista.filter((f) => f.pagina).map((f) => f.slug)).toEqual(formacoesComPagina.map((f) => f.slug));
    expect(formacoes.detalhe.atalhos.map((a) => a.href)).toEqual([
      "#programa",
      "#resultado",
      "#quem-ensina",
      "#formatos",
      "#perguntas",
    ]);
  });

  it("depoimentos: reais, sem nome de pessoa nem de empresa, assinados só pelo tipo de turma e pelo tema", () => {
    expect(depoimentos.length).toBeGreaterThanOrEqual(3);
    for (const d of depoimentos) {
      expect(d.quem).toBe("Participante de turma in company");
      expect(d.turma.length).toBeGreaterThan(5);
      expect(d.texto.length).toBeGreaterThan(40);
    }
    // Nenhum cliente é citado: nem na frase, nem na assinatura.
    expect(JSON.stringify(depoimentos)).not.toMatch(/Somapay|Fortes|Unimed|Longevidade|IEL|Spotlite/i);
    expect(formacoes.detalhe.depoimentos.nota).toMatch(/Nomes e empresas não são divulgados/);
  });

  it("nenhum valor no site: preço é combinado na conversa (decisão do Diego em 24/12/2026)", () => {
    const tudo = JSON.stringify({
      home,
      formacoes,
      depoimentos,
      formatos,
      produto,
      palestra,
      mentorias,
      agenda,
      solucoes,
      sobre,
      footer,
      simulador,
    });
    expect(tudo).not.toMatch(/R\$/);
    expect(tudo).not.toMatch(/\d+ reais/i);
    for (const f of Object.values(formatos)) expect(Object.keys(f).sort()).toEqual(["cta", "nome", "resumo", "texto"]);
    expect(formacoes.perguntas.itens.map((p) => p.pergunta)).toContain("Quanto custa?");
  });

  it("agenda de 2027: tudo é previsão, sem dia marcado, e cada item aponta para uma formação ou mentoria real", () => {
    expect(agenda.itens.length).toBeGreaterThanOrEqual(10);
    for (const item of agenda.itens) {
      expect(item.status, item.nome).toBe("previsao");
      expect(item.mes, item.nome).toMatch(/^[A-Z][a-zç]+$/);
      if ("mentoria" in item) {
        expect(mentoriaPorId(item.mentoria)?.nome, item.nome).toBe(item.nome);
      } else {
        const f = formacaoPorSlug(item.formacao);
        expect(f?.nome, item.nome).toBe(item.nome);
        expect(
          f?.ofertas.map((o) => o.formato),
          item.nome,
        ).toContain(item.formato);
      }
    }
    expect(agenda.aviso).toMatch(/previsão/);
    expect(JSON.stringify(agenda)).not.toMatch(/\d{1,2}\/\d{1,2}|dia \d/);
  });

  it("mentorias: quatro tipos, sem preço, e a mensagem do WhatsApp leva as cinco perguntas", () => {
    expect(mentorias.lista.map((m) => m.id)).toEqual([
      "executiva",
      "grupo-lideres",
      "projeto-champions",
      "consultores",
    ]);
    const mensagem = mensagemMentoria(mentorias.lista[0]);
    expect(mensagem).toContain(mentorias.lista[0]!.nome);
    for (const campo of ["Empresa:", "Cargo:", "Tamanho do time:", "O que quero resolver:", "Prazo:"])
      expect(mensagem).toContain(campo);
    expect(mentorias.comoFunciona.passos).toHaveLength(3);
  });

  it("lista de espera: cada formato tem a própria mensagem, com o nome da formação", () => {
    const lideres = formacaoPorSlug("ia-para-lideres")!;
    expect(mensagemFormacao(lideres, "turma-aberta")).toMatch(/lista de espera da turma aberta de IA para Líderes/);
    expect(mensagemFormacao(lideres, "oficina")).toMatch(/oficina de sábado de IA para Líderes/);
    expect(mensagemFormacao(lideres, "in-company")).toMatch(/para a minha empresa/);
    expect(mensagemFormacao(lideres)).toMatch(/lista de espera de IA para Líderes/);
    expect(site.whatsapp).toBe("5511916170606");
  });

  it("o que não vai para o site: valores internos, ementa por encontro e o emprego atual do Diego", () => {
    const tudo = JSON.stringify({ home, formacoes, mentorias, agenda, solucoes, footer });
    expect(tudo).not.toMatch(/faturamento|R\$ \d+ mil|por hora/i);
    // Regra do Diego (26/12): o site não fala do emprego atual dele. Nem o nome, nem o setor, nem o cargo de lá,
    // nem os números de lá. A bio traz só projetos feitos como consultor, sem dizer para qual cliente.
    const fontes = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) =>
      /\.(ts|tsx|css|json)$/.test(f),
    );
    expect(fontes.length).toBeGreaterThan(50);
    for (const f of fontes)
      expect(readFileSync(`src/${f}`, "utf8"), f).not.toMatch(/Unimed|\bCNU\b|operadora|Forward Deployed|\bFDE\b/i);
    const bio = sobre.fundadores.pessoas[0]!.descricao;
    expect(bio).toMatch(/Como consultor/);
    expect(bio).not.toMatch(/\b250\b|100 líderes|arquiteto/i);
    // A trajetória anterior é texto do Diego (29/12) e pode citar onde ele trabalhou. Os projetos de consultoria
    // continuam sem dizer para qual cliente foram.
    expect(bio).toMatch(/trajetória em Fortes Tecnologia, Nestlé e RD Station/);
    const comoConsultor = bio.slice(bio.indexOf("Como consultor"));
    for (const empresa of home.prova.empresas) expect(comoConsultor).not.toContain(empresa);
    expect(home.quemConduz.numeros.map((n) => n.valor)).toEqual(["5", "28", "+15"]);
    expect(home.prova.empresas).toHaveLength(5);
    // O que a Reset constrói: seis soluções, cada uma com a sua tela, sem nunca dizer para qual empresa foi.
    // "Em produção" só nas três entregas confirmadas pelo Diego.
    expect(home.entregas.itens.map((i) => [i.id, i.emProducao])).toEqual([
      ["fabrica", true],
      ["diagnostico", true],
      ["eventos", true],
      ["sdr", false],
      ["crm", false],
      ["relatorio", false],
    ]);
    for (const i of home.entregas.itens) {
      for (const ext of ["avif", "webp", "jpg"]) {
        expect(existsSync(`public/entregas/${i.id}.${ext}`), `${i.id}.${ext}`).toBe(true);
      }
      expect(existsSync(`design/telas/entrega-${i.id}.html`), i.id).toBe(true);
      expect(i.alt.length, i.id).toBeGreaterThan(30);
    }
    expect(home.entregas.nota).toMatch(/demonstração/);
    const entregas = JSON.stringify(home.entregas);
    for (const empresa of [...home.prova.empresas, "Fortes", "Unimed", "CNU"]) expect(entregas).not.toContain(empresa);
    // Nem as telas desenhadas citam cliente.
    for (const i of home.entregas.itens) {
      const tela = readFileSync(`design/telas/entrega-${i.id}.html`, "utf8");
      for (const empresa of [...home.prova.empresas, "Fortes", "Unimed", "CNU"])
        expect(tela, i.id).not.toContain(empresa);
    }
    // A home apresenta os dois fundadores, com foto: primeiro o Diego, depois a Élida.
    expect(sobre.fundadores.pessoas.map((p) => [p.nome, Boolean(p.foto)])).toEqual([
      ["Diego Nogueira", true],
      ["Élida Almeida", true],
    ]);
    expect(home.avisoImagens).toMatch(/geradas por IA/);
  });

  it("laboratório: blocos dos quatro tipos, processos com dois casos e nenhuma promessa nem valor", () => {
    expect(new Set(blocos.map((b) => b.id)).size).toBe(blocos.length);
    for (const tipo of ["gatilho", "agente", "pessoa", "acao"] as const)
      expect(blocos.filter((b) => b.tipo === tipo).length, tipo).toBeGreaterThanOrEqual(2);
    for (const b of blocos) {
      expect(b.minutos > 0, b.id).toBe(b.tipo !== "gatilho");
      for (const texto of [b.nome, b.faz, b.saida, b.prompt]) expect(texto.length, b.id).toBeGreaterThan(8);
    }
    expect(cenarios.map((c) => c.id)).toEqual(["atendimento", "relatorio", "documentos", "contatos"]);
    for (const c of cenarios) {
      expect(c.vezes, c.id).toBeGreaterThan(0);
      // Cada processo tem um caso comum e mostra uma pessoa no fluxo modelo.
      expect(
        c.casos.some((caso) => !caso.delicado),
        c.id,
      ).toBe(true);
      expect(
        c.fluxo.some((id) => blocos.find((b) => b.id === id)!.tipo === "pessoa"),
        c.id,
      ).toBe(true);
    }
    expect(Object.values(achados).filter((a) => a.nivel === "erro")).toHaveLength(3);
    expect(simulador.rodar.aviso).toMatch(/inventados/);
    expect(simulador.tempo.aviso).toMatch(/estimativa/);
    const tudo = JSON.stringify({
      simulador,
      blocos,
      cenarios,
      achados,
      areasPrompt,
      criador,
      tons,
      formatosPrompt,
      regras,
    });
    expect(tudo).not.toMatch(/garant|R\$|%\s*de economia|\d+ reais/i);
    // Sem travessão: regra de escrita do site.
    expect(tudo).not.toMatch(/[—–]/);
  });

  it("criador de prompt: seis áreas com duas tarefas, cada uma com papel, três passos e o material", () => {
    expect(areasPrompt).toHaveLength(6);
    for (const a of areasPrompt) {
      expect(a.tarefas, a.id).toHaveLength(2);
      for (const t of a.tarefas) {
        expect(t.papel, t.id).toMatch(/^Você é /);
        expect(t.passos, t.id).toHaveLength(3);
        expect(t.material.length, t.id).toBeGreaterThan(8);
      }
    }
    expect(new Set(areasPrompt.flatMap((a) => a.tarefas.map((t) => t.id))).size).toBe(12);
    expect(regras.filter((r) => r.padrao).length).toBeGreaterThanOrEqual(2);
    expect(criador.privacidade).toMatch(/navegador/);
  });
});
