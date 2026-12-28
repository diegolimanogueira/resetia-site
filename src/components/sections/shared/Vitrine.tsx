"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

type Opcao = [id: string, nome: string];

export interface ItemVitrine {
  slug: string;
  publico: string[];
  formatos: string[];
  /** O card já pronto, montado no servidor: o conteúdo das formações não vai para o JavaScript do navegador. */
  cartao: ReactNode;
}

interface Textos {
  titulo: string;
  publico: string;
  formato: string;
  todos: string;
  contagem: { uma: string; varias: string };
  vazio: string;
  limpar: string;
}

/** Um filtro da vitrine: botões de escolha única, com "Todos" na frente. */
function Filtro({
  rotulo,
  todos,
  opcoes,
  valor,
  aoMudar,
}: {
  rotulo: string;
  todos: string;
  opcoes: Opcao[];
  valor: string | null;
  aoMudar: (v: string | null) => void;
}) {
  const botao = (ativo: boolean) =>
    cn(
      "cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors",
      ativo ? "border-azul bg-azul text-(--bg)" : "border-line text-fg hover:border-azul hover:text-azul",
    );
  return (
    <div role="group" aria-label={rotulo} className="flex flex-wrap items-center gap-2">
      <p className="eyebrow text-fg-2 mr-2 w-full text-[11px] md:w-[92px]">{rotulo}</p>
      <button
        type="button"
        aria-pressed={valor === null}
        className={botao(valor === null)}
        onClick={() => aoMudar(null)}
      >
        {todos}
      </button>
      {opcoes.map(([id, nome]) => (
        <button
          key={id}
          type="button"
          aria-pressed={valor === id}
          className={botao(valor === id)}
          onClick={() => aoMudar(valor === id ? null : id)}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}

/**
 * Vitrine das formações: as seis em uma grade só, com filtro por público e por formato. Sem JavaScript, todas
 * aparecem. Este componente só guarda o filtro e esconde os cards: textos, opções e cards chegam prontos da
 * página, para o conteúdo não pesar no JavaScript.
 */
export function Vitrine({
  textos: v,
  publicos,
  formatos,
  itens,
}: {
  textos: Textos;
  publicos: Opcao[];
  formatos: Opcao[];
  itens: ItemVitrine[];
}) {
  const [publico, setPublico] = useState<string | null>(null);
  const [formato, setFormato] = useState<string | null>(null);
  const visivel = (i: ItemVitrine) =>
    (!publico || i.publico.includes(publico)) && (!formato || i.formatos.includes(formato));
  const total = itens.filter(visivel).length;
  return (
    <div>
      <div className="border-line bg-painel border p-[22px] md:p-[28px]">
        <h2 className="mb-5 text-[20px] font-bold tracking-[-0.015em]">{v.titulo}</h2>
        <div className="flex flex-col gap-4">
          <Filtro rotulo={v.publico} todos={v.todos} opcoes={publicos} valor={publico} aoMudar={setPublico} />
          <Filtro rotulo={v.formato} todos={v.todos} opcoes={formatos} valor={formato} aoMudar={setFormato} />
        </div>
      </div>
      <p aria-live="polite" className="text-fg-2 mt-6 mb-5 text-[14px] font-semibold">
        {total} {total === 1 ? v.contagem.uma : v.contagem.varias}
      </p>
      {total === 0 ? (
        <p className="border-line border p-8 text-[16px]">
          {v.vazio}{" "}
          <button
            type="button"
            className="text-azul cursor-pointer font-bold underline"
            onClick={() => {
              setPublico(null);
              setFormato(null);
            }}
          >
            {v.limpar}
          </button>
        </p>
      ) : null}
      <ul className="grid gap-[14px] md:grid-cols-2 min-[74rem]:grid-cols-3">
        {itens.map((i) => (
          <li key={i.slug} hidden={!visivel(i)} className="[&:not([hidden])]:flex [&>article]:w-full">
            {i.cartao}
          </li>
        ))}
      </ul>
    </div>
  );
}
