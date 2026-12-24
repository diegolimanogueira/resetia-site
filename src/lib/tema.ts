/**
 * Tema do site. "claro" (neutro) desde 29/10: tons claros são a base e o carvão é o segundo tom, nas seções com
 * cena (tom "noite"), no fecho e no rodapé. "escuro" é o site todo em carvão e segue funcionando. Vai como
 * data-tema no <html> e troca os tokens em globals.css, a logo e o tom do CTA final.
 */
export const tema = "claro" as "claro" | "escuro";

/** Sufixo dos arquivos da marca em public/brand: "-light" é a versão para fundo claro. */
export const varianteMarca = tema === "claro" ? "light" : "dark";

/** Cor de fundo da página, para o manifesto (barra do navegador e splash do app instalado). */
export const corFundo = tema === "claro" ? "#F6F7F5" : "#0B0F0E";
