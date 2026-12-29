"use client";

import { useState } from "react";
import { BotaoAcao } from "@/components/ui/botao";
import { cn } from "@/lib/utils";

/** O prompt como ele é copiado, com os títulos das seções (linhas que começam com "# ") em destaque. */
export function TextoPrompt({ texto, className }: { texto: string; className?: string }) {
  return (
    <pre
      data-prompt
      className={cn(
        "border-line bg-painel border p-4 font-sans text-[13px] leading-[1.65] whitespace-pre-wrap",
        className,
      )}
    >
      {texto.split("\n").map((linha, i) => (
        <span key={i} className={linha.startsWith("#") ? "text-azul font-bold" : undefined}>
          {linha}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}

/**
 * Botão que copia um texto e diz se deu certo. O aviso vale só para o texto que foi copiado: quando o texto muda,
 * o aviso some sozinho.
 */
export function Copiar({
  texto,
  rotulos,
  className,
}: {
  texto: string;
  rotulos: { botao: string; copiado: string; falhou: string };
  className?: string;
}) {
  const [feito, setFeito] = useState<{ texto: string; deuCerto: boolean } | null>(null);
  const atual = feito?.texto === texto ? feito : null;
  const copiar = () =>
    (navigator.clipboard?.writeText(texto) ?? Promise.reject(new Error("sem área de transferência"))).then(
      () => setFeito({ texto, deuCerto: true }),
      () => setFeito({ texto, deuCerto: false }),
    );
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}>
      <BotaoAcao type="button" tamanho="sm" onClick={copiar}>
        {rotulos.botao}
      </BotaoAcao>
      <p role="status" className="text-fg-2 text-[13px]">
        {atual ? (atual.deuCerto ? rotulos.copiado : rotulos.falhou) : ""}
      </p>
    </div>
  );
}
