import { expect, test } from "@playwright/test";
import { depoimentos } from "@/content/depoimentos";
import { type FormatoId, formacoes, formatos, produto } from "@/content/formacoes";
import { mensagemFormacao } from "@/content/formacoes-mensagens";
import { home } from "@/content/home";
import { mensagemMentoria, mentorias } from "@/content/mentorias";
import { site } from "@/content/site";
import { palestra, solucaoPorSlug, solucoes } from "@/content/solucoes";
import { linkPedido } from "@/lib/pedidos";
import { bancadaInicial, mensagemFluxo } from "@/lib/simulador";
import { testeSpotliteUrl } from "@/lib/teste-spotlite";
import { waDiagnostico, waGeral, waUrl } from "@/lib/whatsapp";
import { rotas } from "./rotas";

/**
 * Mensagem esperada pela origem do botão (data-cta). O resultado do AI Score leva a nota (ver ai-score.spec).
 * - lista-<formação>-<formato>: aula aberta ou oficina online daquela formação (vaga, lista de espera e proposta
 *   passam pelo formulário de /contato/, ver contato.spec);
 * - mentoria-<id>[-<sufixo>]: conversa sobre aquela mentoria, com as cinco perguntas; mentorias-*: a geral;
 * - palestra-*, produto-*: o próprio pedido;
 * - simulador-*: o fluxo montado no laboratório; na página dele, com a conta de tempo (na home, sem).
 */
function esperadoPara(origem: string) {
  if (origem.startsWith("diagnostico")) return waDiagnostico();
  if (origem === "agentes-factory") return waUrl(solucaoPorSlug("agent-factory")!.cta.mensagem);
  if (origem.startsWith("lista-")) {
    const resto = origem.slice("lista-".length);
    const f = formacoes.lista.find((x) => resto === x.slug || resto.startsWith(`${x.slug}-`))!;
    const depois = resto.slice(f.slug.length + 1);
    const formato = (Object.keys(formatos) as FormatoId[]).find((id) => depois === id || depois.startsWith(`${id}-`));
    return waUrl(mensagemFormacao(f, formato));
  }
  if (origem.startsWith("mentoria-")) {
    const resto = origem.slice("mentoria-".length);
    return waUrl(mensagemMentoria(mentorias.lista.find((m) => resto === m.id || resto.startsWith(`${m.id}-`))!));
  }
  if (origem.startsWith("mentorias-")) return waUrl(mensagemMentoria());
  if (origem.startsWith("palestra-")) return waUrl(palestra.mensagem);
  if (origem.startsWith("produto-")) return waUrl(produto.mensagem);
  // A bancada abre com o fluxo modelo do primeiro processo: é essa a mensagem antes de alguém mexer.
  if (origem.startsWith("simulador-")) return waUrl(mensagemFluxo(bancadaInicial(), origem !== "simulador-home"));
  const s = solucoes.lista.find((x) => new RegExp(`^solucao-${x.slug}(-final)?$`).test(origem));
  return s ? waUrl(s.cta.mensagem) : waGeral();
}

/** O site existe para gerar conversa: todo CTA precisa apontar para o número e a mensagem certos. */
test.describe("CTAs de WhatsApp", () => {
  for (const rota of rotas) {
    test(`em ${rota.caminho} todo link wa.me tem a mensagem certa, nova aba e noopener`, async ({ page }) => {
      await page.goto(rota.caminho);
      const links = page.locator("a[href*='wa.me']");
      const total = await links.count();
      expect(total, "há CTAs de WhatsApp na página").toBeGreaterThanOrEqual(2);
      const origens: string[] = [];
      for (let i = 0; i < total; i++) {
        const a = links.nth(i);
        const href = (await a.getAttribute("href"))!;
        const origem = (await a.getAttribute("data-cta")) ?? "";
        origens.push(origem);
        expect.soft(origem, `todo CTA de WhatsApp tem data-cta em ${rota.caminho}`).not.toBe("");
        expect.soft(href, `CTA ${origem || "sem origem"} em ${rota.caminho}`).toBe(esperadoPara(origem));
        expect.soft(href).toContain(`wa.me/${site.whatsapp}?`);
        await expect.soft(a).toHaveAttribute("target", "_blank");
        expect.soft(await a.getAttribute("rel")).toContain("noopener");
      }
      // O menu do celular repete o WhatsApp do cabeçalho; fora isso, cada origem aparece uma vez por página.
      const repetidas = origens.filter((o, i) => origens.indexOf(o) !== i && o !== "menu-mobile");
      expect.soft(repetidas, `origens repetidas em ${rota.caminho}`).toEqual([]);
    });
  }

  test("home enxuta: AI Score e formações no hero, simulador no meio, AI Score e lista de espera no fim", async ({
    page,
  }) => {
    await page.goto("/");
    // O AI Score é o botão principal do topo; as formações vêm como segundo caminho. O WhatsApp saiu do hero.
    await expect(page.locator("a[data-cta='ai-score-hero']")).toHaveAttribute("href", "/ai-score/");
    await expect(page.locator("a[data-cta='ai-score-hero']")).toHaveText(site.ctaAiScore);
    await expect(page.locator("a[data-cta='formacoes-hero']")).toHaveAttribute("href", "/formacoes/");
    await expect(page.locator("a[data-cta='hero']")).toHaveCount(0);
    await expect(page.locator("main > section").first()).toContainText(home.hero.notaCta);
    // Lista de espera e proposta passam pelo formulário de contato.
    await expect(page.locator("a[data-cta='espera-final']")).toHaveAttribute(
      "href",
      linkPedido("lista", { de: "espera-final" }),
    );
    await expect(page.locator("a[data-cta='empresa-final']")).toHaveAttribute(
      "href",
      linkPedido("empresa", { de: "empresa-final" }),
    );
    // Dez blocos, contando a dobra pequena das entregas e os depoimentos. O resto mora nas páginas próprias.
    await expect(page.locator("main > section")).toHaveCount(10);
    // Depoimentos logo depois das entregas, com a nota. O caso em destaque só aparece quando for preenchido.
    await expect(page.locator("#entregas + #depoimentos blockquote")).toHaveCount(depoimentos.length);
    await expect(page.locator("#depoimentos")).toContainText(formacoes.detalhe.depoimentos.nota);
    await expect(page.locator("[data-caso-destaque]")).toHaveCount(0);
    // Nada de valores no site. A única exceção é o investimento de uma turma com data fechada (campo próprio).
    const semInvestimento = await page.locator("main").evaluate((main) => {
      const copia = main.cloneNode(true) as HTMLElement;
      for (const e of copia.querySelectorAll("[data-investimento]")) e.remove();
      return copia.textContent ?? "";
    });
    expect(semInvestimento).not.toContain("R$");
    await expect(page.locator("[data-detalhes-turma]")).toHaveCount(0);
    // RESET AI Score: o caminho de quem ainda não sabe por onde começar, com o especialista como segundo passo.
    const aiScore = page.locator("a[data-cta='ai-score-home']");
    await expect(aiScore).toHaveAttribute("href", "/ai-score/");
    await expect(aiScore).toHaveText(new RegExp(site.ctaAiScore));
    await expect(page.locator("a[data-cta='diagnostico-home']")).toHaveAttribute("href", waDiagnostico());
    // As tecnologias próprias não aparecem na home: Spotlite e Fluxa BPM ficam na página Tecnologias.
    await expect(page.locator("main a[data-cta$='-site']")).toHaveCount(0);
  });

  test("a palestra fica em Para empresas e o produto digital em Formações", async ({ page }) => {
    await page.goto("/solucoes/");
    await expect(page.locator("a[data-cta='palestra-empresas']")).toHaveAttribute("href", waUrl(palestra.mensagem));
    await page.goto("/formacoes/");
    await expect(page.locator("a[data-cta='produto-formacoes']")).toHaveAttribute("href", waUrl(produto.mensagem));
    for (const formato of ["turma-aberta", "oficina"] as const)
      await expect(page.locator(`a[data-cta='espera-formacoes-${formato}']`)).toHaveAttribute(
        "href",
        linkPedido("lista", { formato, de: `espera-formacoes-${formato}` }),
      );
  });

  test("a página de uma formação leva ao formulário com a formação e o formato já escolhidos", async ({ page }) => {
    await page.goto("/formacoes/ia-para-lideres/");
    for (const formato of ["in-company", "turma-aberta", "oficina"] as const) {
      const de = `lista-ia-para-lideres-${formato}`;
      await expect(page.locator(`a[data-cta='${de}']`)).toHaveAttribute(
        "href",
        linkPedido(formato === "in-company" ? "empresa" : "lista", { formacao: "ia-para-lideres", formato, de }),
      );
    }
    // Nenhum valor no site: o preço é combinado na conversa.
    await expect(page.locator("#formatos")).toContainText(formatos["turma-aberta"].nome);
    await expect(page.locator("main")).not.toContainText("R$");
  });

  test("mentorias: cada uma abre o WhatsApp com as cinco perguntas", async ({ page }) => {
    await page.goto("/mentorias/");
    for (const m of mentorias.lista) {
      const href = (await page.locator(`a[data-cta='mentoria-${m.id}']`).getAttribute("href"))!;
      const texto = new URL(href).searchParams.get("text")!;
      expect(texto, m.id).toContain(m.nome);
      expect(texto, m.id).toContain("O que quero resolver:");
    }
  });

  test("a página da Análise Estratégica: WhatsApp e AI Score no topo, teste da Spotlite como alternativa", async ({
    page,
  }) => {
    await page.goto("/diagnostico-gratuito/");
    await expect(page.locator("a[data-cta='diagnostico-pagina']")).toHaveAttribute("href", waDiagnostico());
    await expect(page.locator("a[data-cta='ai-score-pagina']")).toHaveAttribute("href", "/ai-score/");
    const teste = page.locator("a[data-cta='teste-spotlite']");
    await expect(teste).toHaveAttribute("href", testeSpotliteUrl("diagnostico"));
    await expect(teste).toHaveAttribute("target", "_blank");
  });

  test("a mensagem decodificada do diagnóstico é a do conteúdo", async ({ page }) => {
    await page.goto("/");
    const href = (await page.locator("a[data-cta='diagnostico-home']").getAttribute("href"))!;
    expect(new URL(href).searchParams.get("text")).toBe(site.mensagens.diagnostico);
  });
});
