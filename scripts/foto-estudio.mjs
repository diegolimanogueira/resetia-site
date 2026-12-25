// Foto real do Diego no estúdio (captação de 05/09/2026), para a seção "Quem ensina" das páginas de formação.
// A origem fica em design/fotos/diego-estudio.jpg, já na orientação certa. Rodar: node scripts/foto-estudio.mjs.
// Saída: retrato 4:5 (960×1200) em AVIF, WebP e JPG em public/brand. As saídas são commitadas.
import sharp from "sharp";

const origem = sharp("design/fotos/diego-estudio.jpg");
const { width } = await origem.metadata();
const altura = Math.round(width * 1.25);
// Do alto do cabelo até o peito: o corte começa a 40% da largura, contados do topo da foto vertical.
const corte = origem.extract({ left: 0, top: Math.round(width * 0.4), width, height: altura }).resize(960, 1200);
await corte.clone().avif({ quality: 55 }).toFile("public/brand/diego-estudio.avif");
await corte.clone().webp({ quality: 78 }).toFile("public/brand/diego-estudio.webp");
await corte.clone().jpeg({ quality: 80, mozjpeg: true }).toFile("public/brand/diego-estudio.jpg");
console.log("public/brand/diego-estudio.{avif,webp,jpg}");
