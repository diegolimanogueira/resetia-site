// Gera src/app/opengraph-image.png (1200×630) e o .alt.txt com next/og (Satori), sem rota em runtime.
// Em export estático a rota opengraph-image.tsx vira um arquivo sem extensão (content-type errado nos
// hosts estáticos); a convenção de arquivo .png resolve. Rodar: npm run images.
// Site de 2027: carvão, com o globo conectado do hero à direita (public/cenas/globo.jpg) e a bandeira do ano.
import { ImageResponse } from "next/og.js";
import { readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import sharp from "sharp";

const nome = "Reset IA";
const dominio = "www.resetia.com.br";
// Mesmo título do hero da home (src/content/home.ts).
const [linha1, linha2] = ["Lidere pessoas", "e agentes de IA."];
const alt = `${nome} — ${linha1} ${linha2}`;

const [inter700, inter400, icone, globo] = await Promise.all([
  readFile("node_modules/@fontsource/inter/files/inter-latin-700-normal.woff"),
  readFile("node_modules/@fontsource/inter/files/inter-latin-400-normal.woff"),
  readFile("public/brand/icone-dark.png"),
  // Só o globo, em quadrado, para ocupar a metade direita.
  sharp("design/cenas/globo-terra.jpg")
    .extract({ left: 1180, top: 0, width: 1530, height: 1530 })
    .resize(760, 760)
    .jpeg({ quality: 82 })
    .toBuffer(),
]);
const iconeSrc = `data:image/png;base64,${icone.toString("base64")}`;
const globoSrc = `data:image/jpeg;base64,${globo.toString("base64")}`;

const arvore = h(
  "div",
  {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "64px 72px",
      background: "#0B0F0E",
      color: "#F6F7F5",
      fontFamily: "Inter",
      position: "relative",
    },
  },
  h("img", {
    src: globoSrc,
    width: 760,
    height: 760,
    style: { position: "absolute", right: -150, top: -65, width: 760, height: 760 },
  }),
  h("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1200,
      height: 630,
      background: "linear-gradient(90deg, #0B0F0E 34%, rgba(11,15,14,0.55) 54%, rgba(11,15,14,0) 74%)",
    },
  }),
  h("img", { src: iconeSrc, width: 84, height: 84, style: { width: 84, height: 84 } }),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column" } },
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          fontWeight: 700,
          lineHeight: 0.98,
          letterSpacing: "-0.04em",
        },
      },
      h("span", null, linha1),
      h("span", { style: { color: "#00E676" } }, linha2),
    ),
    h("div", { style: { width: 140, height: 6, background: "#00E676", marginTop: 36 } }),
  ),
  h(
    "div",
    {
      style: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 26,
        color: "#F6F7F5",
        letterSpacing: "0.02em",
      },
    },
    h("span", null, `${nome} · Especialista em Claude para negócios`),
    h("span", null, dominio),
  ),
);

const resposta = new ImageResponse(arvore, {
  width: 1200,
  height: 630,
  fonts: [
    { name: "Inter", data: inter700, weight: 700, style: "normal" },
    { name: "Inter", data: inter400, weight: 400, style: "normal" },
  ],
});
const png = Buffer.from(await resposta.arrayBuffer());
await writeFile("src/app/opengraph-image.png", png);
await writeFile("src/app/opengraph-image.alt.txt", alt + "\n");
console.log(`og image → src/app/opengraph-image.png (${Math.round(png.length / 1024)} KB)`);
