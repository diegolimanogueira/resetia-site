"use client";

import { useState } from "react";
import { CardFormacao, CardSobDemanda } from "@/components/sections/shared/CardFormacao";
import { type FormatoId, type PublicoId, formacoes, formatos, publicos } from "@/content/formacoes";
import { cn } from "@/lib/utils";

/** Um filtro da vitrine: botões de escolha única, com "Todos" na frente. */
function Filtro<T extends string>({
  rotulo,
  opcoes,
  valor,
  aoMudar,
}: {
  rotulo: string;
  opcoes: [T, string][];
  valor: T | null;
  aoMudar: (v: T | null) => void;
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
        {formacoes.vitrine.todos}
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
 * aparecem. As três com página própria levam à página; as sob demanda abrem o pedido pelo WhatsApp.
 */
export function Vitrine() {
  const v = formacoes.vitrine;
  const [publico, setPublico] = useState<PublicoId | null>(null);
  const [formato, setFormato] = useState<FormatoId | null>(null);
  const visivel = formacoes.lista.filter(
    (f) => (!publico || f.publico.includes(publico)) && (!formato || f.ofertas.some((o) => o.formato === formato)),
  );
  const total = visivel.length;
  return (
    <div>
      <div className="border-line bg-painel border p-[22px] md:p-[28px]">
        <h2 className="mb-5 text-[20px] font-bold tracking-[-0.015em]">{v.titulo}</h2>
        <div className="flex flex-col gap-4">
          <Filtro
            rotulo={v.publico}
            opcoes={Object.entries(publicos) as [PublicoId, string][]}
            valor={publico}
            aoMudar={setPublico}
          />
          <Filtro
            rotulo={v.formato}
            opcoes={(Object.keys(formatos) as FormatoId[]).map((id) => [id, formatos[id].nome])}
            valor={formato}
            aoMudar={setFormato}
          />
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
        {formacoes.lista.map((f) => (
          <li key={f.slug} hidden={!visivel.includes(f)} className="[&:not([hidden])]:flex [&>article]:w-full">
            {f.seo ? <CardFormacao f={f} /> : <CardSobDemanda f={f} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
