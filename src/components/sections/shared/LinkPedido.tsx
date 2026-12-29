import Link from "next/link";
import type { ReactNode } from "react";
import type { FormatoId } from "@/content/formacoes";
import { linkPedido } from "@/lib/pedidos";
import { cn } from "@/lib/utils";

const classes = "text-verde hover:text-fg inline-flex items-center gap-1.5 text-[14px] font-bold whitespace-nowrap";

/**
 * Link de texto verde de um pedido, nas linhas da agenda e nos cards de turma. Para o formulário de contato abre na
 * mesma aba, com →; para o WhatsApp (mentorias) abre em outra, com ↗. O `origem` vira o data-cta.
 */
export function LinkPedido({
  href,
  origem,
  children,
  className,
}: {
  href: string;
  origem: string;
  children: ReactNode;
  className?: string;
}) {
  return /^https?:\/\//.test(href) ? (
    <a href={href} target="_blank" rel="noopener" data-cta={origem} className={cn(classes, className)}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <Link href={href} data-cta={origem} className={cn(classes, className)}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** "Quero uma vaga" de uma turma: leva ao formulário com a formação e o formato já escolhidos. */
export function PedidoDeVaga({
  formacao,
  formato,
  de,
  children,
  className,
}: {
  formacao: string;
  formato: FormatoId;
  de: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <LinkPedido href={linkPedido("vaga", { formacao, formato, de })} origem={de} className={className}>
      {children}
    </LinkPedido>
  );
}
