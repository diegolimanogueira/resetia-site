"use client";

import { type ReactNode, useId, useState } from "react";
import { Botao } from "@/components/ui/botao";
import { classesEntrada } from "@/components/ui/campo";
import { Copiar, TextoPrompt } from "@/components/ui/copiar";
import { Pilula } from "@/components/ui/pilula";
import { areas, criador, formatos, regras, tons } from "@/content/prompt";
import { simulador } from "@/content/simulador";
import { type Pedido, abrirEm, anatomia, montarPrompt, pedidoInicial, tarefaDe } from "@/lib/prompt";
import { cn } from "@/lib/utils";

const c = criador.campos;

/** Grupo de pílulas com rótulo: área, tarefa, tom, formato e regras. */
function Grupo({ rotulo, children, emColuna }: { rotulo: string; children: ReactNode; emColuna?: boolean }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-2.5 text-[14px] font-semibold">
        {rotulo}
      </p>
      <div className={cn("flex gap-2", emColuna ? "flex-col items-start" : "flex-wrap")}>{children}</div>
    </div>
  );
}

/**
 * Criador de prompt: a pessoa escolhe a área e a tarefa, escreve o contexto e ajusta tom, formato e regras. O prompt
 * é montado na hora, ao lado, com a lista do que um bom prompt tem. Tudo acontece no navegador; o texto só sai
 * dali se a pessoa copiar ou abrir no Claude ou no ChatGPT.
 */
export function CriadorPrompt() {
  const id = useId();
  const [pedido, setPedido] = useState<Pedido>(pedidoInicial);
  const mudar = (novo: Partial<Pedido>) => setPedido((p) => ({ ...p, ...novo }));
  const area = areas.find((a) => a.id === pedido.area)!;
  const tarefa = tarefaDe(pedido);
  const prompt = montarPrompt(pedido);
  const partes = anatomia(pedido);
  const a = criador.anatomia;

  return (
    <div data-criador className="grid items-start gap-[14px] lg:grid-cols-2">
      <div className="border-line bg-painel flex flex-col gap-7 border p-[22px] md:p-[32px]">
        <Grupo rotulo={c.area}>
          {areas.map((x) => (
            <Pilula key={x.id} ativa={x.id === area.id} onClick={() => mudar({ area: x.id, tarefa: x.tarefas[0]!.id })}>
              {x.nome}
            </Pilula>
          ))}
        </Grupo>
        <Grupo rotulo={c.tarefa} emColuna>
          {area.tarefas.map((x) => (
            <Pilula key={x.id} ativa={x.id === tarefa.id} onClick={() => mudar({ tarefa: x.id })}>
              {x.nome}
            </Pilula>
          ))}
        </Grupo>
        <div>
          <label htmlFor={`${id}-contexto`} className="mb-2 block text-[14px] font-semibold">
            {c.contexto}
          </label>
          <textarea
            id={`${id}-contexto`}
            rows={4}
            maxLength={600}
            value={pedido.contexto}
            onChange={(e) => mudar({ contexto: e.target.value })}
            aria-describedby={`${id}-contexto-apoio`}
            className={cn(classesEntrada, "resize-y")}
          />
          <p id={`${id}-contexto-apoio`} className="text-fg-2 mt-1.5 text-[13px] leading-[1.5]">
            {c.contextoApoio}
          </p>
        </div>
        <Grupo rotulo={c.tom}>
          {tons.map((x) => (
            <Pilula key={x.id} ativa={x.id === pedido.tom} onClick={() => mudar({ tom: x.id })}>
              {x.nome}
            </Pilula>
          ))}
        </Grupo>
        <Grupo rotulo={c.formato}>
          {formatos.map((x) => (
            <Pilula key={x.id} ativa={x.id === pedido.formato} onClick={() => mudar({ formato: x.id })}>
              {x.nome}
            </Pilula>
          ))}
        </Grupo>
        <Grupo rotulo={c.regras}>
          {regras.map((x) => {
            const ativa = pedido.regras.includes(x.id);
            return (
              <Pilula
                key={x.id}
                ativa={ativa}
                onClick={() =>
                  mudar({ regras: ativa ? pedido.regras.filter((r) => r !== x.id) : [...pedido.regras, x.id] })
                }
              >
                {x.nome}
              </Pilula>
            );
          })}
        </Grupo>
      </div>

      <div data-tom="marinho" className="text-fg bg-(--bg) p-[22px] md:p-[32px] lg:sticky lg:top-24">
        <p className="eyebrow mb-4 text-[11px]">{criador.resultado}</p>
        <TextoPrompt texto={prompt} />
        <Copiar texto={prompt} rotulos={simulador.copiar} className="mt-4" />
        <div className="mt-3 flex flex-wrap gap-2">
          <Botao href={abrirEm.claude(prompt)} variante="secundario" tamanho="sm" origem="prompt-claude">
            {criador.acoes.claude}
          </Botao>
          <Botao href={abrirEm.chatgpt(prompt)} variante="secundario" tamanho="sm" origem="prompt-chatgpt">
            {criador.acoes.chatgpt}
          </Botao>
        </div>

        <div className="border-line mt-6 border-t pt-5">
          <p className="text-[15px] font-bold">{a.titulo}</p>
          <p className="text-fg-2 mt-1 text-[13px]" data-contagem>
            {a.contagem
              .replace("{prontas}", String(partes.filter((p) => p.pronta).length))
              .replace("{total}", String(partes.length))}
          </p>
          <ul className="mt-3 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
            {partes.map(({ id: parte, pronta }) => (
              <li
                key={parte}
                data-parte={parte}
                data-pronta={pronta}
                className="flex gap-2.5 text-[14px] leading-[1.4]"
              >
                <span aria-hidden="true" className={cn("w-3 shrink-0", pronta ? "text-verde" : "text-fg-2")}>
                  {pronta ? "✓" : "○"}
                </span>
                <span>
                  {a.partes[parte].nome}
                  {pronta ? null : (
                    <span className="text-fg-2 block text-[13px] leading-[1.45]">{a.partes[parte].falta}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-fg-2 mt-6 text-[12px] leading-[1.55]">{criador.privacidade}</p>
      </div>
    </div>
  );
}
