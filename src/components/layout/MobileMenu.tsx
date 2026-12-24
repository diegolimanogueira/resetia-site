"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Botao } from "@/components/ui/botao";
import { nav, navDiagnostico, rotaAtiva, site } from "@/content/site";
import { waGeral } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Menu do celular e do tablet: botão que abre um painel logo abaixo do header. Esc e clique em link fecham. */
export function MobileMenu({ pathname }: { pathname: string }) {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <>
      <button
        ref={botao}
        type="button"
        aria-label="Menu"
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        onClick={() => setAberto((v) => !v)}
        className="text-verde -mr-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center min-[1100px]:hidden"
      >
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor">
          {aberto ? (
            <path d="M6 6l14 14M20 6L6 20" strokeWidth="1.8" />
          ) : (
            <path d="M3 7h20M3 13h20M3 19h20" strokeWidth="1.8" />
          )}
        </svg>
      </button>
      <div
        id="menu-mobile"
        hidden={!aberto}
        className="gutter border-line bg-fundo absolute inset-x-0 top-[72px] max-h-[calc(100dvh-72px)] overflow-y-auto border-b pt-2 pb-7 min-[1100px]:hidden"
      >
        <nav aria-label="Menu" className="flex flex-col">
          {nav.map((l) => {
            const ativo = rotaAtiva(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : ativo ? "true" : undefined}
                onClick={fechar}
                className={cn("border-line border-b py-4 text-[20px] font-semibold", ativo && "text-verde")}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Botao href={navDiagnostico.href} origem="menu-mobile-ai-score" onClick={fechar} className="w-full">
            {navDiagnostico.label}
          </Botao>
          <Botao
            href={waGeral()}
            variante="secundario"
            origem="menu-mobile-whatsapp"
            onClick={fechar}
            className="w-full"
          >
            {site.barraMobile}
          </Botao>
        </div>
      </div>
    </>
  );
}
