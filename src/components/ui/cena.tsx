import type { CenaId } from "@/content/types";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

/** Largura e altura de cada arquivo em public/cenas (gerados por scripts/cenas.mjs). */
const dimensoes: Record<CenaId, [number, number]> = {
  lideres: [1200, 800],
  champions: [1200, 800],
  agentes: [1200, 800],
  mentoria: [1200, 800],
  brasil: [1400, 1125],
  sala: [1400, 1010],
  camadas: [1000, 1250],
};

/**
 * Cena da direção de arte de 2027: ilustração gerada por IA (peões de vidro são pessoas, cubos verdes são
 * agentes). É decorativa, então o alt fica vazio. `fundir` esmaece as bordas no fundo escuro.
 */
export function Cena({
  id,
  prioridade = false,
  fundir = false,
  className,
}: {
  id: CenaId;
  /** Acima da dobra: carrega sem lazy. */
  prioridade?: boolean;
  fundir?: boolean;
  className?: string;
}) {
  const [largura, altura] = dimensoes[id];
  return (
    <picture>
      <source srcSet={asset(`/cenas/${id}.avif`)} type="image/avif" />
      <source srcSet={asset(`/cenas/${id}.webp`)} type="image/webp" />
      <img
        src={asset(`/cenas/${id}.jpg`)}
        alt=""
        width={largura}
        height={altura}
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-auto w-full", fundir && "cena-fundir", className)}
      />
    </picture>
  );
}

/**
 * Cena larga de fundo (hero e fecho): no celular usa o recorte `-m`, só com o objeto; no desktop, o quadro inteiro,
 * com o terço esquerdo escuro para o texto. Uma única <img>, para o navegador baixar só o arquivo da tela.
 */
export function CenaFundo({
  base,
  prioridade = false,
  className,
}: {
  /** Caminho sem extensão em /public/cenas, ex.: "globo". */
  base: "globo" | "rede";
  prioridade?: boolean;
  className?: string;
}) {
  const desktop = "(min-width: 861px)";
  return (
    <picture>
      <source media={desktop} srcSet={asset(`/cenas/${base}.avif`)} type="image/avif" />
      <source media={desktop} srcSet={asset(`/cenas/${base}.webp`)} type="image/webp" />
      <source srcSet={asset(`/cenas/${base}-m.avif`)} type="image/avif" />
      <source srcSet={asset(`/cenas/${base}-m.webp`)} type="image/webp" />
      <img
        src={asset(`/cenas/${base}-m.jpg`)}
        alt=""
        width={900}
        height={900}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
