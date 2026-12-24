import { expect, test } from "@playwright/test";
import { simulador } from "@/content/simulador";
import { mensagemSimulacao, processoDoModelo, simulacaoInicial } from "@/lib/simulador";
import { waUrl } from "@/lib/whatsapp";

const r = simulador.rotulos;

test.describe("Simulador de automações", () => {
  test("abre preenchido, refaz a conta quando os números mudam e leva a simulação para o WhatsApp", async ({
    page,
  }) => {
    await page.goto("/simulador/");
    const resultado = page.locator("[data-resultado]");
    const enviar = page.locator("a[data-cta='simulador-pagina']");
    // 4 vezes × 180 min, com o agente assumindo 50%: 12 h hoje, 6 h de volta.
    await expect(resultado).toContainText("6 h");
    await expect(resultado).toContainText("12 h");
    await expect(enviar).toHaveAttribute("href", waUrl(mensagemSimulacao(simulacaoInicial())));

    await page.getByLabel(r.vezes).fill("10");
    await page.getByLabel(r.minutos).fill("60");
    await expect(resultado).toContainText("5 h");
    await expect(enviar).toHaveAttribute(
      "href",
      waUrl(mensagemSimulacao([{ ...processoDoModelo("relatorio"), vezes: 10, minutos: 60 }])),
    );

    // Campo vazio: sem conta, com a instrução no lugar do número.
    await page.getByLabel(r.vezes).fill("");
    await expect(resultado).toContainText(simulador.resultado.vazio);
  });

  test("troca de processo mostra o antes e o depois dele, e cabem até três", async ({ page }) => {
    await page.goto("/simulador/");
    await page.getByLabel(r.escolha).selectOption("pedidos");
    await expect(page.locator("[data-processo='pedidos']")).toContainText("Alguém lê cada mensagem que chega.");
    await expect(page.locator("[data-processo='pedidos']")).toContainText("Lê, classifica e busca a informação.");

    const adicionar = page.getByRole("button", { name: r.adicionar });
    await adicionar.click();
    await adicionar.click();
    await expect(page.locator("[data-processo]")).toHaveCount(3);
    await expect(adicionar).toHaveCount(0);
    await expect(page.getByText(r.limite)).toBeVisible();

    await page.getByRole("button", { name: r.remover }).first().click();
    await expect(page.locator("[data-processo]")).toHaveCount(2);

    // Processo próprio: o nome digitado aparece no resultado.
    await page.getByLabel(r.escolha).first().selectOption("outro");
    await page.getByLabel(r.nome).fill("Fechamento de caixa");
    await expect(page.locator("[data-resultado]")).toContainText("Fechamento de caixa");
  });

  test("na home cabe um processo e o link leva ao simulador completo", async ({ page }) => {
    await page.goto("/");
    const secao = page.locator("#simulador");
    await expect(secao.locator("[data-processo]")).toHaveCount(1);
    await expect(secao.getByRole("button", { name: r.adicionar })).toHaveCount(0);
    await secao.getByLabel(r.parte).fill("80");
    await expect(secao.locator("[data-resultado]")).toContainText("9,6 h");
    await secao.getByRole("link", { name: simulador.home.link.label }).click();
    await expect(page).toHaveURL(/\/simulador\/$/);
  });
});
