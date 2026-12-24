// Gera as mídias da direção de arte de 2027 (public/cenas) a partir das matrizes em design/cenas.
// Imagens: AVIF + WebP + JPG (sharp). Vídeos: laço sem emenda e sem áudio, em WebM (VP9) e MP4 (H.264), com ffmpeg.
// Rodar: npm run images:cenas. As saídas são commitadas; o build não depende deste script nem do ffmpeg.
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { stat } from "node:fs/promises";

const ORIGEM = "design/cenas";
const DESTINO = "public/cenas";
const kb = async (p) => `${Math.round((await stat(p)).size / 1024)} KB`;

/** `recorte` é opcional, em fração da imagem. O JPG só vai para navegador sem AVIF nem WebP. */
const imagens = [
  // Hero: no desktop o quadro inteiro (o terço esquerdo escuro recebe o texto); no celular, só o globo.
  { origem: "globo-terra", saida: "globo", largura: 1920 },
  { origem: "globo-terra", saida: "globo-m", largura: 900, recorte: { left: 0.4, top: 0, width: 0.56, height: 1 } },
  // Fecho: a rede de pessoas e agentes, com o líder no centro.
  { origem: "rede", saida: "rede", largura: 1920 },
  { origem: "rede", saida: "rede-m", largura: 900, recorte: { left: 0.36, top: 0.08, width: 0.64, height: 0.84 } },
  { origem: "brasil", saida: "brasil", largura: 1400, recorte: { left: 0.3, top: 0, width: 0.7, height: 1 } },
  { origem: "sala", saida: "sala", largura: 1400, recorte: { left: 0.22, top: 0, width: 0.78, height: 1 } },
  { origem: "lideres", saida: "lideres", largura: 1200 },
  { origem: "champions", saida: "champions", largura: 1200 },
  { origem: "agentes", saida: "agentes", largura: 1200 },
  { origem: "mentoria", saida: "mentoria", largura: 1200 },
  // As três camadas da oferta: liderança em cima, time no meio, agentes embaixo.
  { origem: "camadas", saida: "camadas", largura: 1000, recorte: { left: 0.06, top: 0.08, width: 0.88, height: 0.88 } },
];

for (const { origem, saida, largura, recorte } of imagens) {
  const entrada = `${ORIGEM}/${origem}.jpg`;
  const meta = await sharp(entrada).metadata();
  const area = recorte && {
    left: Math.round(meta.width * recorte.left),
    top: Math.round(meta.height * recorte.top),
    width: Math.round(meta.width * recorte.width),
    height: Math.round(meta.height * recorte.height),
  };
  const base = () => (area ? sharp(entrada).extract(area) : sharp(entrada)).resize({ width: largura });
  await base().avif({ quality: 46, effort: 7 }).toFile(`${DESTINO}/${saida}.avif`);
  await base().webp({ quality: 70 }).toFile(`${DESTINO}/${saida}.webp`);
  await base().jpeg({ quality: 72, mozjpeg: true }).toFile(`${DESTINO}/${saida}.jpg`);
  const { width, height } = await sharp(`${DESTINO}/${saida}.jpg`).metadata();
  console.log(
    `${saida}: ${width}×${height} · avif ${await kb(`${DESTINO}/${saida}.avif`)} · webp ${await kb(`${DESTINO}/${saida}.webp`)} · jpg ${await kb(`${DESTINO}/${saida}.jpg`)}`,
  );
}

/**
 * Dois jeitos de fechar o laço:
 * - "vaivem": toca até `ate` segundos e volta de ré. Para cena em que algo gira (o globo): não há salto.
 * - "fusao": começa no segundo 1 e funde o último segundo no trecho 0–1. Para câmera parada (só a luz anda).
 */
const videos = [
  { origem: "globo-terra", saida: "globo", largura: 1600, modo: "vaivem", ate: 6 },
  { origem: "rede", saida: "rede", largura: 1600, modo: "fusao", duracao: 5 },
];

for (const { origem, saida, largura, modo, ate, duracao } of videos) {
  const entrada = `${ORIGEM}/${origem}.mp4`;
  if (!existsSync(entrada)) {
    console.log(`${entrada} não existe: pulando`);
    continue;
  }
  const escala = `fps=24,scale=${largura}:-2:flags=lanczos`;
  const filtro =
    modo === "vaivem"
      ? [
          `[0:v]${escala},trim=0:${ate},setpts=PTS-STARTPTS,split[ida][copia]`,
          `[copia]reverse[volta]`,
          `[ida][volta]concat=n=2:v=1,format=yuv420p[v]`,
        ].join(";")
      : [
          `[0:v]${escala},split[a][b]`,
          `[a]trim=1:${duracao},setpts=PTS-STARTPTS[corpo]`,
          `[b]trim=0:1,setpts=PTS-STARTPTS[inicio]`,
          `[corpo][inicio]xfade=transition=fade:duration=1:offset=${duracao - 2},format=yuv420p[v]`,
        ].join(";");
  const comum = ["-v", "error", "-y", "-i", entrada, "-filter_complex", filtro, "-map", "[v]", "-an"];
  execFileSync("ffmpeg", [
    ...comum,
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "27", "-profile:v", "high", "-movflags", "+faststart"],
    `${DESTINO}/${saida}.mp4`,
  ]);
  execFileSync("ffmpeg", [
    ...comum,
    ...["-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "40", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2"],
    `${DESTINO}/${saida}.webm`,
  ]);
  console.log(`${saida}: mp4 ${await kb(`${DESTINO}/${saida}.mp4`)} · webm ${await kb(`${DESTINO}/${saida}.webm`)}`);
}
