import type { ComponentProps } from "react";
import type { Tom } from "@/content/types";
import { cn } from "@/lib/utils";

const espacos = {
  /** Seção comum: 75px no celular, 120px no desktop (reset360). */
  secao: "py-[75px] md:py-[120px]",
  /**
   * Seção que termina em um link ou em cards soltos: menos respiro embaixo, para não somar com o topo da
   * seção seguinte (eram 240px de vazio no desktop).
   */
  fimCurto: "pt-[75px] pb-[44px] md:pt-[120px] md:pb-[56px]",
  /** Fim curto e, na seção seguinte de mesmo tom, começo curto: as duas leem como um bloco só. */
  comecoCurto: "pt-[20px] pb-[75px] md:pt-[40px] md:pb-[120px]",
  nenhum: "",
};

/**
 * Seção com tom (carvao = fundo base, escuro, contraste ou noite). O atributo data-tom define --bg em globals.css;
 * filhos usam text-fg, text-fg-2 e border-line.
 */
export function Section({
  tom = "carvao",
  espaco = "secao",
  className,
  ...rest
}: ComponentProps<"section"> & { tom?: Tom; espaco?: keyof typeof espacos }) {
  return (
    <section data-tom={tom} className={cn("gutter text-fg relative bg-(--bg)", espacos[espaco], className)} {...rest} />
  );
}
