"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Botao } from "@/components/ui/botao";
import { nav, navDiagnostico, rotaAtiva, site } from "@/content/site";
import { cn } from "@/lib/utils";

const semBarra = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/**
 * Header sticky em todas as páginas, com fundo sólido: o conteúdo não aparece por baixo ao rolar. O RESET AI Score
 * é o botão verde e fica à vista em todas as larguras (em tela estreita, com o rótulo curto). Os seis links
 * abrem a partir de 1024 px; abaixo disso entra o menu do celular.
 */
export function Header() {
  const pathname = semBarra(usePathname() ?? "/");

  return (
    <header
      data-tom="carvao"
      className="gutter border-line bg-fundo text-fg sticky top-0 z-50 flex h-[72px] items-center justify-between border-b"
    >
      {/* Sem pré-carregamento: a home traz o simulador, e a logo aparece em toda página. Quem entra pelo AI Score
          não baixa o simulador à toa (era isso que estourava o orçamento de JS do Lighthouse). */}
      <Link href="/" prefetch={false} aria-label={site.nome} className="mr-4 flex shrink-0 items-center">
        <Logo altura={36} />
      </Link>
      <nav aria-label="Principal" className="hidden items-center gap-[10px] min-[1100px]:gap-[18px] lg:flex xl:gap-7">
        {nav.map((l) => {
          const ativo = rotaAtiva(pathname, l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : ativo ? "true" : undefined}
              className={cn(
                "border-b-2 py-1 text-[13px] font-medium whitespace-nowrap transition-colors xl:text-[14px]",
                ativo ? "border-verde text-fg" : "text-fg border-transparent",
              )}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex shrink-0 items-center gap-1.5 min-[1100px]:ml-[18px] lg:ml-[10px] xl:ml-7">
        <Botao
          href={navDiagnostico.href}
          tamanho="sm"
          origem="menu"
          aria-label={navDiagnostico.label}
          aria-current={rotaAtiva(pathname, navDiagnostico.href) ? "page" : undefined}
        >
          <span className="min-[480px]:hidden">{site.ctaMenuCurto}</span>
          <span className="hidden min-[480px]:inline">{navDiagnostico.label}</span>
        </Botao>
        <MobileMenu pathname={pathname} />
      </div>
    </header>
  );
}
