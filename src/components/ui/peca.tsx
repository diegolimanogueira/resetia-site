import { Imagem } from "@/components/ui/imagem";
import { cn } from "@/lib/utils";

/**
 * Peça desenhada em código (design/telas, gerada por scripts/telas.mjs): 1200×800, em AVIF, WebP e JPG.
 * Ao contrário da Cena, ela explica algo (o que se leva de uma formação, a tela de uma solução), então tem alt.
 */
export function Peca({
  base,
  alt,
  prioridade = false,
  className,
}: {
  /** Caminho sem extensão em /public, ex.: "/cursos/ia-para-lideres". */
  base: string;
  alt: string;
  /** Acima da dobra: carrega sem lazy. */
  prioridade?: boolean;
  className?: string;
}) {
  return (
    <Imagem
      base={base}
      alt={alt}
      width={1200}
      height={800}
      formatos={["avif", "webp"]}
      fallback="jpg"
      loading={prioridade ? "eager" : "lazy"}
      className={cn("h-auto w-full", className)}
    />
  );
}
