"use client";

import { useId, useState } from "react";
import { Botao, BotaoAcao } from "@/components/ui/botao";
import { classesEntrada } from "@/components/ui/campo";
import { LinkSeta } from "@/components/ui/link-seta";
import { type ModeloId, modeloPorId, modelos, simulador } from "@/content/simulador";
import {
  MAXIMO_PROCESSOS,
  type ProcessoSimulado,
  calcular,
  formatarHoras,
  lerNumero,
  limites,
  mensagemSimulacao,
  nomeDoProcesso,
  processoDoModelo,
  proximoModelo,
  simulacaoInicial,
  textoResultado,
} from "@/lib/simulador";
import { cn } from "@/lib/utils";
import { waUrl } from "@/lib/whatsapp";

const r = simulador.rotulos;
const res = simulador.resultado;

/** Campo numérico curto: vazio vale zero, e o valor nunca passa do limite do campo. */
function Numero({
  rotulo,
  valor,
  campo,
  aoMudar,
}: {
  rotulo: string;
  valor: number;
  campo: "vezes" | "minutos";
  aoMudar: (n: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold">
        {rotulo}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={valor === 0 ? "" : String(valor)}
        onChange={(e) => aoMudar(lerNumero(e.target.value, campo))}
        className={cn(classesEntrada, "text-[20px] font-bold tabular-nums")}
      />
    </div>
  );
}

/** Um processo: escolha, números, a parte do agente e o antes e depois em passos. */
function Processo({
  indice,
  p,
  podeRemover,
  aoMudar,
  aoRemover,
}: {
  indice: number;
  p: ProcessoSimulado;
  podeRemover: boolean;
  aoMudar: (novo: ProcessoSimulado) => void;
  aoRemover: () => void;
}) {
  const id = useId();
  const modelo = modeloPorId(p.modelo);
  return (
    <article className="border-line bg-painel border p-[22px] md:p-[32px]" data-processo={p.modelo}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="eyebrow text-verde text-[11px]">
          {r.processo} {indice + 1}
        </p>
        {podeRemover ? (
          <button
            type="button"
            onClick={aoRemover}
            className="text-fg-2 hover:text-fg cursor-pointer text-[13px] font-semibold underline underline-offset-4"
          >
            {r.remover}
          </button>
        ) : null}
      </div>

      <label htmlFor={`${id}-modelo`} className="mb-2 block text-[14px] font-semibold">
        {r.escolha}
      </label>
      <select
        id={`${id}-modelo`}
        value={p.modelo}
        onChange={(e) => aoMudar({ ...processoDoModelo(e.target.value as ModeloId), parte: p.parte })}
        className={cn(classesEntrada, "cursor-pointer font-semibold")}
      >
        {modelos.map((m) => (
          <option key={m.id} value={m.id}>
            {m.nome}
          </option>
        ))}
      </select>

      {p.modelo === "outro" ? (
        <div className="mt-4">
          <label htmlFor={`${id}-nome`} className="mb-2 block text-[14px] font-semibold">
            {r.nome}
          </label>
          <input
            id={`${id}-nome`}
            type="text"
            maxLength={60}
            value={p.nome}
            onChange={(e) => aoMudar({ ...p, nome: e.target.value })}
            aria-describedby={`${id}-nome-apoio`}
            className={classesEntrada}
          />
          <p id={`${id}-nome-apoio`} className="text-fg-2 mt-1.5 text-[13px] leading-[1.5]">
            {r.nomeApoio}
          </p>
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-2 gap-[14px]">
        <Numero rotulo={r.vezes} valor={p.vezes} campo="vezes" aoMudar={(vezes) => aoMudar({ ...p, vezes })} />
        <Numero
          rotulo={r.minutos}
          valor={p.minutos}
          campo="minutos"
          aoMudar={(minutos) => aoMudar({ ...p, minutos })}
        />
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <label htmlFor={`${id}-parte`} className="text-[14px] font-semibold">
            {r.parte}
          </label>
          <output htmlFor={`${id}-parte`} className="text-verde text-[20px] font-bold tabular-nums">
            {p.parte}%
          </output>
        </div>
        <input
          id={`${id}-parte`}
          type="range"
          min={limites.parte.min}
          max={limites.parte.max}
          step={limites.parte.passo}
          value={p.parte}
          onChange={(e) => aoMudar({ ...p, parte: lerNumero(e.target.value, "parte") })}
          aria-describedby={`${id}-parte-apoio`}
          className="accent-verde h-6 w-full cursor-pointer"
        />
        <p id={`${id}-parte-apoio`} className="text-fg-2 mt-1 text-[13px] leading-[1.5]">
          {r.parteApoio}
        </p>
      </div>

      <div className="border-line mt-7 grid gap-x-8 gap-y-6 border-t pt-6 sm:grid-cols-2">
        <div>
          <p className="eyebrow text-fg-2 mb-3 text-[11px]">{r.hoje}</p>
          <ol className="text-fg-2 flex flex-col gap-2.5 text-[14px] leading-[1.5]">
            {modelo.hoje.map((passo, i) => (
              <li key={passo} className="flex gap-3">
                <span aria-hidden="true" className="text-fg-2 w-4 shrink-0 text-[12px] font-bold tabular-nums">
                  {i + 1}
                </span>
                {passo}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="eyebrow text-verde mb-3 text-[11px]">{r.comAgente}</p>
          <ol className="flex flex-col gap-2.5 text-[14px] leading-[1.5]">
            {modelo.comAgente.map((passo) => (
              <li key={passo.texto} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-[7px] size-[7px] shrink-0",
                    passo.quem === "agente" ? "bg-verde-vivo" : "border-fg rounded-full border",
                  )}
                />
                <span>
                  <strong className="font-semibold">{passo.quem === "agente" ? r.agente : r.pessoa}:</strong>{" "}
                  {passo.texto}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}

/**
 * Simulador de automações: a pessoa mexe nos números e vê o tempo que volta para o time. `maximo` limita quantos
 * processos cabem (um na home, três na página). O botão final abre o WhatsApp com a simulação escrita.
 */
export function Simulador({ maximo = MAXIMO_PROCESSOS, origem }: { maximo?: number; origem: string }) {
  const [processos, setProcessos] = useState(simulacaoInicial);
  const conta = calcular(processos);
  const temConta = conta.horasHoje > 0;
  const mudar = (i: number, novo: ProcessoSimulado) => setProcessos((ps) => ps.map((p, j) => (j === i ? novo : p)));

  return (
    <div className="grid items-start gap-[14px] lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)]" data-simulador>
      <div className="flex flex-col gap-[14px]">
        {processos.map((p, i) => (
          <Processo
            key={i}
            indice={i}
            p={p}
            podeRemover={processos.length > 1}
            aoMudar={(novo) => mudar(i, novo)}
            aoRemover={() => setProcessos((ps) => ps.filter((_, j) => j !== i))}
          />
        ))}
        {maximo > 1 ? (
          processos.length < maximo ? (
            <BotaoAcao
              type="button"
              variante="secundario"
              tamanho="sm"
              className="self-start"
              onClick={() => setProcessos((ps) => [...ps, processoDoModelo(proximoModelo(ps))])}
            >
              <span aria-hidden="true">+</span> {r.adicionar}
            </BotaoAcao>
          ) : (
            <p className="text-fg-2 text-[13px]">{r.limite}</p>
          )
        ) : null}
      </div>

      <aside data-tom="noite" className="text-fg bg-(--bg) p-[26px] md:p-[34px] lg:sticky lg:top-24">
        <p className="eyebrow text-verde text-[11px]">{res.kicker}</p>
        <div aria-live="polite" data-resultado>
          {temConta ? (
            <>
              <p className="mt-5 flex items-baseline gap-3">
                <span className="text-verde text-[clamp(54px,6vw,76px)] leading-none font-bold tracking-[-0.04em] tabular-nums">
                  {formatarHoras(conta.horasDeVolta)}
                </span>
                <span className="text-fg-2 text-[16px]">{res.porMes}</span>
              </p>
              <p className="text-fg mt-5 text-[16px] leading-[1.6]">
                {textoResultado(res.hoje, { horas: formatarHoras(conta.horasHoje) })}
              </p>
              <p className="text-fg-2 mt-2 text-[15px] leading-[1.6]">
                {textoResultado(res.ano, {
                  horas: formatarHoras(conta.horasAno),
                  dias: `${conta.diasAno.toLocaleString("pt-BR")} ${conta.diasAno === 1 ? res.dia : res.dias}`,
                })}
              </p>
              <ul className="border-line mt-6 flex flex-col gap-4 border-t pt-6">
                {processos.map((p, i) => {
                  const item = conta.itens[i]!;
                  return (
                    <li key={i}>
                      <p className="mb-2 flex items-baseline justify-between gap-4 text-[13px]">
                        <span className="font-semibold">{nomeDoProcesso(p)}</span>
                        <span className="text-fg-2 shrink-0 tabular-nums">{formatarHoras(item.horasDeVolta)}</span>
                      </p>
                      <div className="bg-fg/15 h-2 w-full" aria-hidden="true">
                        <div
                          className="bg-verde-vivo h-full transition-[width] duration-300"
                          style={{ width: `${item.horasHoje ? (item.horasDeVolta / item.horasHoje) * 100 : 0}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="text-fg-2 mt-5 text-[16px] leading-[1.6]">{res.vazio}</p>
          )}
        </div>
        <p className="text-fg-2 mt-6 text-[13px] leading-[1.6]">{res.aviso}</p>
        <div className="mt-7 flex flex-col items-start gap-3">
          <Botao href={waUrl(mensagemSimulacao(processos))} origem={`simulador-${origem}`} tamanho="sm">
            {res.cta}
          </Botao>
          <p className="text-fg-2 text-[13px] leading-[1.5]">{res.ctaApoio}</p>
          {maximo === 1 ? (
            <LinkSeta href={simulador.home.link.href} seta="→" className="mt-2">
              {simulador.home.link.label}
            </LinkSeta>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
