"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { site } from "@/content/site";
import { waGeral } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const assinarScroll = (notificar: () => void) => {
  window.addEventListener("scroll", notificar, { passive: true });
  return () => window.removeEventListener("scroll", notificar);
};

/** Questionário e resultado do AI Score e admin: o botão cobriria os botões de avançar e enviar. */
const SEM_BARRA = /^\/(ai-score\/(avaliacao|resultado)|admin)(\/|$)/;

/** Os outros botões de ação da página: os CTAs do conteúdo e do rodapé e o envio de formulário. */
const ACOES = "main [data-cta], footer [data-cta], main button[type='submit']";

/** O que não pode ficar por baixo do botão: qualquer coisa em que a pessoa clica ou digita. */
const CLICAVEL = "a, button, input, select, textarea, summary, label";

/**
 * WhatsApp à mão depois da primeira rolagem (600px): um ícone redondo no canto, em todas as larguras. Ele some
 * sempre que outro botão de ação está na tela ou quando ficaria por cima de um link, botão ou campo, para não
 * cobrir nem disputar o clique (pedido do Diego em 29/12: a versão anterior, com texto, cobria botões e textos).
 * Fora da tela fica invisível e inerte. O ícone vem pronto do servidor (children): importar o conjunto de ícones
 * aqui levaria todos os traçados para o JavaScript de todas as páginas.
 */
export function BarraMobile({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const rolou = useSyncExternalStore(
    assinarScroll,
    () => window.scrollY > 600,
    () => false,
  );
  const [acoesNaTela, setAcoesNaTela] = useState(0);
  const [cobrindo, setCobrindo] = useState(false);
  const botao = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const naTela = new Set<Element>();
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) naTela.add(e.target);
        else naTela.delete(e.target);
      }
      setAcoesNaTela(naTela.size);
    });
    // Observar de novo o mesmo elemento não faz nada, então dá para repetir a cada mudança da página.
    const observar = () => {
      for (const el of document.querySelectorAll(ACOES)) observador.observe(el);
    };
    // O que está por baixo do botão: o centro e os quatro cantos de uma caixa um pouco maior que ele.
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const eu = botao.current;
      if (!eu) return;
      const { left, top, width, height } = eu.getBoundingClientRect();
      const [x, y, folga] = [left + width / 2, top + height / 2, 36];
      const pontos = [
        [0, 0],
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([dx, dy]) => [x + dx! * folga, y + dy! * folga]);
      setCobrindo(
        pontos.some(([px, py]) =>
          document.elementsFromPoint(px!, py!).some((el) => !eu.contains(el) && el.closest(CLICAVEL) !== null),
        ),
      );
    };
    const agendar = () => {
      quadro ||= requestAnimationFrame(medir);
    };
    const aoMudar = () => {
      observar();
      agendar();
    };
    aoMudar();
    const mudancas = new MutationObserver(aoMudar);
    mudancas.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      observador.disconnect();
      mudancas.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      cancelAnimationFrame(quadro);
    };
  }, [pathname]);

  if (SEM_BARRA.test(pathname)) return null;
  const visivel = rolou && acoesNaTela === 0 && !cobrindo;

  return (
    <a
      ref={botao}
      href={waGeral()}
      target="_blank"
      rel="noopener"
      data-cta="barra-mobile"
      data-barra-mobile
      aria-label={site.barraMobile}
      inert={!visivel}
      className={cn(
        "bg-verde-vivo text-carvao fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full md:right-6 md:bottom-6",
        "transition-[transform,visibility,opacity] duration-300 ease-out motion-safe:hover:-translate-y-0.5",
        visivel ? "visible scale-100 opacity-100" : "invisible scale-75 opacity-0",
      )}
    >
      {children}
    </a>
  );
}
