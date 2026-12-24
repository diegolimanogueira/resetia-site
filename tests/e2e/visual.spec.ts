import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { rotas } from "./rotas";

/**
 * Regressão visual determinística: roda nos projetos reduced-motion (sem transição nem scroll suave).
 * Baselines são geradas no Linux (workflow "Atualizar snapshots") e commitadas em tests/e2e/__screenshots__.
 * Sem baseline para o projeto, o teste é pulado em vez de falhar: o primeiro CI fica verde e o
 * workflow de atualização cria as imagens.
 */
for (const rota of [...rotas, { nome: "404", caminho: "/rota-que-nao-existe/" }]) {
  test(`página ${rota.nome} igual ao baseline`, async ({ page }, testInfo) => {
    const pasta = join(testInfo.project.testDir, "__screenshots__", testInfo.project.name);
    // Com --update-snapshots (all/changed) não pula: é assim que os baselines nascem.
    const atualizando = ["all", "changed"].includes(testInfo.config.updateSnapshots);
    test.skip(!atualizando && !existsSync(pasta), `sem baseline em ${pasta}; rode o workflow "Atualizar snapshots"`);
    test.skip(process.platform !== "linux", "baselines são Linux (mesma imagem do CI)");
    await page.goto(rota.caminho);
    await page.evaluate(() => document.fonts.ready);
    // As imagens lazy passam a eager: carregar deixa de depender de o navegador perceber a rolagem a tempo. Com o CI
    // carregado, uma imagem ficava de fora no celular e a home saía diferente do baseline.
    await page.evaluate(() => {
      for (const img of Array.from(document.images)) img.loading = "eager";
    });
    // Rola a página inteira para disparar as imagens lazy (fullPage não rola), volta ao topo e espera as imagens.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((ok) => setTimeout(ok, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.evaluate(() =>
      Promise.race([
        Promise.all(
          Array.from(document.images)
            .filter((img) => !img.complete)
            .map(
              (img) =>
                new Promise((ok) => {
                  img.addEventListener("load", ok, { once: true });
                  img.addEventListener("error", ok, { once: true });
                }),
            ),
        ),
        new Promise((ok) => setTimeout(ok, 5000)),
      ]),
    );
    // Carregada não é o mesmo que pintada (decoding="async"): espera a decodificação e confere que nenhuma ficou
    // para trás. Se ficar, o erro diz qual, em vez de uma diferença de pixels sem explicação.
    const semCarregar = await page.evaluate(async () => {
      const imagens = Array.from(document.images).filter((img) => img.currentSrc);
      const limite = new Promise((ok) => setTimeout(ok, 5000));
      await Promise.race([Promise.all(imagens.map((img) => img.decode().catch(() => undefined))), limite]);
      return imagens.filter((img) => !img.complete).map((img) => img.currentSrc);
    });
    expect(semCarregar, "imagens que não carregaram antes da captura").toEqual([]);
    await page.waitForTimeout(200);
    await expect(page).toHaveScreenshot(`${rota.nome}.png`, { fullPage: true });
  });
}
