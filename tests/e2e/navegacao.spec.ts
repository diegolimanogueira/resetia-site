import { expect, test } from "@playwright/test";
import { semMarcas } from "@/components/ui/linhas";
import { formacoes } from "@/content/formacoes";
import { navDiagnostico, site } from "@/content/site";
import { sobre } from "@/content/sobre";
import { linksNav, rotas } from "./rotas";

test.describe("navegação", () => {
  test("header: seis páginas, o AI Score em destaque, aria-current e logo de volta à home", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "nav desktop");
    await page.goto("/mentorias/");
    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const l of linksNav) await expect(nav.getByRole("link", { name: l.label, exact: true })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Mentorias" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Formações" })).not.toHaveAttribute("aria-current", /.*/);
    // O botão do AI Score fica ao lado do menu, fora da lista de links, e aparece em todas as larguras.
    await page.locator("header a[data-cta='menu']").click();
    await expect(page).toHaveURL(/\/ai-score\/$/);
    await nav.getByRole("link", { name: "Para empresas" }).click();
    await expect(page).toHaveURL(/\/solucoes\/$/);
    await nav.getByRole("link", { name: "Agenda 2027" }).click();
    await expect(page).toHaveURL(/\/agenda\/$/);
    await page.getByRole("link", { name: site.nome, exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  for (const rota of rotas) {
    test(`header sticky no tom base em ${rota.caminho}`, async ({ page }) => {
      await page.goto(rota.caminho);
      await expect(page.locator("header")).toHaveAttribute("data-tom", "carvao");
      await expect(page.locator("header")).toHaveCSS("position", "sticky");
    });
  }

  test("menu mobile: links, AI Score e WhatsApp; fecha com Esc e navega", async ({ page, isMobile }) => {
    test.skip(!isMobile, "só mobile");
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Principal" })).toBeHidden();
    // Mesmo com o menu fechado, o AI Score fica à vista no cabeçalho, com fundo sólido por trás.
    await expect(page.locator("header a[data-cta='menu']")).toBeVisible();
    await expect(page.locator("header a[data-cta='menu']")).toHaveAccessibleName(navDiagnostico.label);
    const botao = page.getByRole("button", { name: "Menu" });
    await botao.click();
    await expect(botao).toHaveAttribute("aria-expanded", "true");
    const menu = page.getByRole("navigation", { name: "Menu" });
    for (const l of linksNav) await expect(menu.getByRole("link", { name: l.label, exact: true })).toBeVisible();
    const painel = page.locator("#menu-mobile");
    await expect(painel.getByRole("link", { name: navDiagnostico.label })).toBeVisible();
    await expect(painel.getByRole("link", { name: site.barraMobile })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(botao).toBeFocused();
    await botao.click();
    await menu.getByRole("link", { name: "Sobre a Reset" }).click();
    await expect(page).toHaveURL(/\/sobre\/$/);
    await expect(menu).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      sobre.hero.titulo.map(semMarcas).join(" "),
    );
  });

  test("o hero leva às formações, e cada formação tem a própria página", async ({ page }) => {
    await page.goto("/");
    await page.locator("a[data-cta='formacoes-hero']").click();
    await expect(page).toHaveURL(/\/formacoes\/$/);
    await page.getByRole("link", { name: formacoes.rotulos.conhecer }).first().click();
    await expect(page).toHaveURL(/\/formacoes\/ia-para-lideres\/$/);
    // O título do topo é o nome da formação seguido do gancho.
    await expect(page.getByRole("heading", { level: 1 })).toContainText("IA para Líderes");
  });

  test("WhatsApp flutuante: ícone redondo depois da primeira rolagem, fora do caminho dos outros botões", async ({
    page,
  }) => {
    await page.goto("/");
    const flutuante = page.locator("[data-barra-mobile]");
    // No topo, os botões do hero bastam.
    await expect(flutuante).toBeHidden();
    // No começo das três frentes não há botão de ação na tela: o ícone aparece, redondo e sem texto.
    await page.evaluate(() => window.scrollTo(0, document.querySelector<HTMLElement>("#camadas")!.offsetTop));
    await expect(flutuante).toBeVisible();
    await expect(flutuante).toHaveAccessibleName(site.barraMobile);
    await expect(flutuante).toHaveText("");
    const caixa = (await flutuante.boundingBox())!;
    expect(Math.round(caixa.width)).toBe(56);
    expect(Math.round(caixa.height)).toBe(56);
    // Com o botão do AI Score na tela, ele sai da frente.
    await page.locator("a[data-cta='ai-score-home']").scrollIntoViewIfNeeded();
    await expect(flutuante).toBeHidden();
  });
});
