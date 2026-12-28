import { Botao } from "@/components/ui/botao";
import { type Formacao, formacoes } from "@/content/formacoes";

/**
 * Barra fixa da página de uma formação, logo abaixo do header: o nome, os atalhos para as seções e o pedido de
 * vaga sempre à vista. Só no desktop; no celular o pedido fica na barra de baixo do site.
 */
export function BarraFormacao({ f }: { f: Formacao }) {
  const d = formacoes.detalhe;
  return (
    <nav
      aria-label={`Nesta página: ${f.nome}`}
      data-tom="marinho-2"
      data-nao-imprimir
      className="gutter border-line text-fg sticky top-[72px] z-40 hidden border-b bg-(--bg)/92 backdrop-blur-[14px] md:block"
    >
      <div className="container-site flex h-[58px] items-center justify-between gap-8">
        <p className="text-[15px] font-bold tracking-[-0.01em] whitespace-nowrap">{f.nome}</p>
        <ul className="flex items-center gap-7">
          {d.atalhos.map((a) => (
            <li key={a.href}>
              <a href={a.href} className="text-fg-2 hover:text-azul text-[13px] font-semibold whitespace-nowrap">
                {a.label}
              </a>
            </li>
          ))}
        </ul>
        <Botao href="#formatos" tamanho="sm" origem={`barra-${f.slug}`}>
          {d.vaga}
        </Botao>
      </div>
    </nav>
  );
}
