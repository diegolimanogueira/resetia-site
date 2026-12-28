// Gera as peças desenhadas em código (design/telas/*.html) como imagens do site.
// - entrega-*.html: telas do que a Reset já entregou, sem marca de cliente e com dados de demonstração → public/entregas
// - curso-*.html: o que se leva de cada formação → public/cursos
// Cada HTML tem 780×520 e é capturado em 2x; a saída tem 1200×800 em AVIF, WebP e JPG.
// Rodar: npm run images:telas. As saídas são commitadas; o build não depende deste script.
// Fora do CI, aponte CHROMIUM para o executável do navegador se o Playwright não achar o dele.
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ORIGEM = "design/telas";
const destinos = { entrega: "public/entregas", curso: "public/cursos" };
const kb = async (p) => `${Math.round((await stat(p)).size / 1024)} KB`;

const navegador = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const pagina = await navegador.newPage({ viewport: { width: 780, height: 520 }, deviceScaleFactor: 2 });

for (const arquivo of (await readdir(ORIGEM)).filter((a) => a.endsWith(".html")).sort()) {
  const [tipo, ...resto] = arquivo.replace(".html", "").split("-");
  const destino = destinos[tipo];
  if (!destino) throw new Error(`${arquivo}: o nome deve começar com entrega- ou curso-`);
  const saida = `${destino}/${resto.join("-")}`;
  await mkdir(destino, { recursive: true });
  await pagina.goto(pathToFileURL(resolve(ORIGEM, arquivo)).href);
  await pagina.evaluate(() => document.fonts.ready);
  const captura = await pagina.screenshot({ type: "png" });
  const base = () => sharp(captura).resize({ width: 1200 });
  await base().avif({ quality: 55, effort: 7 }).toFile(`${saida}.avif`);
  await base().webp({ quality: 78 }).toFile(`${saida}.webp`);
  await base().jpeg({ quality: 78, mozjpeg: true }).toFile(`${saida}.jpg`);
  console.log(
    `${saida}: avif ${await kb(`${saida}.avif`)} · webp ${await kb(`${saida}.webp`)} · jpg ${await kb(`${saida}.jpg`)}`,
  );
}

await navegador.close();
