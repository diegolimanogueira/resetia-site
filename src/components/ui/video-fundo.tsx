"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

/**
 * Vídeo de fundo em laço, por cima da imagem parada. Só carrega no desktop, com movimento permitido e sem
 * economia de dados, e só toca enquanto está na tela: no celular e com movimento reduzido fica a imagem.
 * Sem som e fora da leitura de tela (é decorativo).
 */
export function VideoFundo({ base, className }: { base: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const pode =
      window.matchMedia("(min-width: 861px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !conexao?.saveData;
    if (!pode) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada?.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setTocando(true)}
      className={cn("transition-opacity duration-700", tocando ? "opacity-100" : "opacity-0", className)}
    >
      <source src={asset(`${base}.webm`)} type="video/webm" />
      <source src={asset(`${base}.mp4`)} type="video/mp4" />
    </video>
  );
}
