import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Botão de escolha em pílula: cheio quando ativo (`aria-pressed`), contorno quando não. Vale em qualquer tom. */
export function Pilula({
  ativa,
  className,
  ...rest
}: { ativa: boolean; className?: string } & Omit<ComponentProps<"button">, "type" | "className">) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      className={cn(
        "cursor-pointer rounded-full border-[1.5px] px-4 py-2 text-left text-[14px] leading-[1.3] font-semibold transition-colors duration-200",
        ativa ? "border-fg bg-fg text-(color:--bg)" : "border-fg/30 text-fg hover:border-fg",
        className,
      )}
      {...rest}
    />
  );
}
