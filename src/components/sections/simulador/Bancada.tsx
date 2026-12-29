"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Botao, BotaoAcao } from "@/components/ui/botao";
import { classesEntrada } from "@/components/ui/campo";
import { Copiar, TextoPrompt } from "@/components/ui/copiar";
import { LinkSeta } from "@/components/ui/link-seta";
import { Pilula } from "@/components/ui/pilula";
import {
  type BlocoId,
  type Caso,
  type TipoBloco,
  achados,
  blocoPorId,
  cenarioPorId,
  cenarios,
  simulador,
} from "@/content/simulador";
import {
  type Bancada as Estado,
  bancadaInicial,
  blocosPara,
  calcularTempo,
  casoDoAgente,
  diagnosticar,
  executar,
  formatarHoras,
  inserir,
  lerNumero,
  limitesAgente,
  mensagemFluxo,
  minutosDe,
  mover,
  passosDoAgente,
  podeRodar,
  preencher,
  promptDoAgente,
  remover,
} from "@/lib/simulador";
import { agenteLigado, pedirRodada } from "@/lib/simulador-agente";
import { cn } from "@/lib/utils";
import { waUrl } from "@/lib/whatsapp";

const r = simulador.rotulos;
const t = simulador.rodar;
const a = simulador.agente;
/** Intervalo entre um passo e outro da simulação. Com movimento reduzido, os passos saem de uma vez. */
const RITMO_MS = 700;

type Aba = keyof typeof r.abas;
/** A simulação em andamento: quantos passos já apareceram e o que a pessoa decidiu na aprovação. */
interface Rodada {
  visiveis: number;
  aprovacao: "aprovado" | "ajustado" | null;
}
/** Como está o pedido ao agente de verdade: esperando a resposta ou por que não deu. */
type Pedido = "pedindo" | "curto" | "semAgente" | "falhou" | "limite";

/** Forma de cada tipo de bloco: losango é gatilho, quadrado verde é agente, círculo é pessoa, quadrado azul é ação. */
const formas: Record<TipoBloco, string> = {
  gatilho: "rotate-45 border-2 border-azul",
  agente: "bg-verde-vivo",
  pessoa: "border-fg rounded-full border-2",
  acao: "bg-azul",
};
const barras: Record<TipoBloco, string> = {
  gatilho: "border-l-azul",
  agente: "border-l-verde-vivo",
  pessoa: "border-l-fg",
  acao: "border-l-azul",
};

function Forma({ tipo, className }: { tipo: TipoBloco; className?: string }) {
  return <span aria-hidden="true" className={cn("size-[11px] shrink-0", formas[tipo], className)} />;
}

const classesIcone =
  "border-line text-fg-2 hover:border-fg hover:text-fg grid size-8 cursor-pointer place-items-center border text-[15px] leading-none transition-colors duration-200 disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:text-fg-2";

/** Ponto de inserção entre dois passos: a linha do fluxo, o botão de mais e, aberto, a lista de blocos que cabem ali. */
function Insercao({
  fluxo,
  posicao,
  aberta,
  percorrida,
  aoAbrir,
  aoEscolher,
}: {
  fluxo: BlocoId[];
  posicao: number;
  aberta: boolean;
  percorrida: boolean;
  aoAbrir: (aberta: boolean) => void;
  aoEscolher: (id: BlocoId) => void;
}) {
  const opcoes = blocosPara(fluxo, posicao);
  const anterior = fluxo[posicao - 1];
  const rotulo = anterior ? preencher(r.adicionarDepois, { nome: blocoPorId(anterior).nome }) : r.escolherGatilho;
  return (
    <div data-insercao={posicao}>
      {posicao === 0 ? (
        <button
          type="button"
          aria-expanded={aberta}
          onClick={() => aoAbrir(!aberta)}
          className="border-azul text-azul hover:border-fg hover:text-fg flex w-full cursor-pointer items-center justify-center gap-2 border border-dashed p-[14px] text-[14px] font-semibold transition-colors duration-200"
        >
          <span aria-hidden="true">+</span> {rotulo}
        </button>
      ) : (
        <div className="relative flex h-[36px] items-center justify-center">
          <span
            aria-hidden="true"
            className={cn("absolute inset-y-0 left-1/2 w-px", percorrida ? "bg-verde-vivo" : "bg-fg/25")}
          />
          <button
            type="button"
            aria-expanded={aberta}
            aria-label={rotulo}
            onClick={() => aoAbrir(!aberta)}
            className="border-fg/40 text-fg hover:border-verde hover:text-verde relative grid size-7 cursor-pointer place-items-center rounded-full border bg-(--bg) text-[16px] leading-none transition-colors duration-200"
          >
            <span aria-hidden="true">{aberta ? "×" : "+"}</span>
          </button>
        </div>
      )}
      {aberta ? (
        <div role="group" aria-label={r.escolher} className="border-line mb-2 border bg-(--bg) p-[14px]">
          <p className="mb-3 text-[13px] font-bold">{r.escolher}</p>
          {opcoes.length ? (
            <ul className="grid gap-2 sm:grid-cols-2">
              {opcoes.map((b) => (
                <li key={b.id}>
                  <button
                    type="button"
                    data-opcao={b.id}
                    onClick={() => aoEscolher(b.id)}
                    className="border-line bg-painel hover:border-fg flex h-full w-full cursor-pointer items-start gap-2.5 border p-3 text-left transition-colors duration-200"
                  >
                    <Forma tipo={b.tipo} className="mt-[5px]" />
                    <span>
                      <span className="block text-[14px] leading-[1.3] font-bold">{b.nome}</span>
                      <span className="text-fg-2 mt-0.5 block text-[12px] leading-[1.4]">{b.faz}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-fg-2 text-[13px]">{r.semBlocos}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

/** Campo numérico curto: vazio vale zero, e o valor nunca passa do limite do campo. */
function Numero({
  id,
  valor,
  campo,
  aoMudar,
  className,
}: {
  id: string;
  valor: number;
  campo: "vezes" | "minutos";
  aoMudar: (n: number) => void;
  className?: string;
}) {
  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={valor === 0 ? "" : String(valor)}
      onChange={(e) => aoMudar(lerNumero(e.target.value, campo))}
      className={cn(classesEntrada, "font-bold tabular-nums", className)}
    />
  );
}

/**
 * Bancada do laboratório: a pessoa escolhe um processo, monta o fluxo com blocos, lê o diagnóstico e roda um caso
 * de exemplo passo a passo (a aprovação para e espera o clique). Na página do laboratório (`completo`), ela
 * também pode escrever o próprio caso: aí os passos do agente são feitos de verdade por um modelo, no servidor
 * (lib/simulador-agente), e o painel traz ainda o prompt do agente e a conta de tempo. Na home fica só a
 * simulação dos casos de exemplo. O botão final abre o WhatsApp com o fluxo escrito.
 */
export function Bancada({ completo = false, origem }: { completo?: boolean; origem: string }) {
  const id = useId();
  const [bancada, setBancada] = useState<Estado>(bancadaInicial);
  const [casoId, setCasoId] = useState(cenarios[0]!.casos[0]!.id);
  const [insercao, setInsercao] = useState<number | null>(null);
  const [aba, setAba] = useState<Aba>("rodar");
  const [rodada, setRodada] = useState<Rodada | null>(null);
  const [empresa, setEmpresa] = useState("");
  // Caso escrito pela pessoa, para o agente de verdade: o texto, o pedido em andamento e o que o agente devolveu.
  const [meu, setMeu] = useState(false);
  const [texto, setTexto] = useState("");
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [casoAgente, setCasoAgente] = useState<Caso | null>(null);
  const vez = useRef(0);

  const cenario = cenarioPorId(bancada.cenario);
  const exemplo = cenario.casos.find((c) => c.id === casoId) ?? cenario.casos[0]!;
  const caso = meu && casoAgente ? casoAgente : exemplo;
  const { fluxo } = bancada;
  const lista = diagnosticar(fluxo);
  const pode = podeRodar(fluxo);
  const resultado = executar(fluxo, caso);
  const esperando = Boolean(rodada && resultado.passos[rodada.visiveis - 1]?.pausa && !rodada.aprovacao);
  const terminou = Boolean(rodada && rodada.visiveis >= resultado.passos.length && !esperando);
  const tempo = calcularTempo(bancada);
  const prompt = promptDoAgente(bancada, empresa);

  // Qualquer mudança no fluxo ou no caso zera a simulação: o que estava na tela já não vale, e a resposta de um
  // pedido que ainda estiver a caminho é descartada.
  const zerar = () => {
    vez.current += 1;
    setRodada(null);
    setPedido(null);
    setCasoAgente(null);
  };
  const mudar = (novo: Partial<Estado>) => {
    setBancada((b) => ({ ...b, ...novo }));
    zerar();
  };
  const rodarComAgente = async () => {
    const entrada = texto.trim();
    zerar();
    if (entrada.length < limitesAgente.entrada.min) return setPedido("curto");
    if (passosDoAgente(fluxo).length === 0) return setPedido("semAgente");
    const minha = vez.current;
    setPedido("pedindo");
    const resposta = await pedirRodada(bancada.cenario, fluxo, entrada);
    if (minha !== vez.current) return;
    if (typeof resposta === "string") return setPedido(resposta);
    setPedido(null);
    setCasoAgente(casoDoAgente(entrada, resposta));
    setRodada({ visiveis: 1, aprovacao: null });
  };
  const trocarFluxo = (novo: BlocoId[]) => {
    mudar({ fluxo: novo });
    setInsercao(null);
  };

  useEffect(() => {
    if (!rodada || esperando || rodada.visiveis >= resultado.passos.length) return;
    const lento = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const relogio = setTimeout(
      () => setRodada((atual) => atual && { ...atual, visiveis: atual.visiveis + 1 }),
      lento ? RITMO_MS : 0,
    );
    return () => clearTimeout(relogio);
  }, [rodada, esperando, resultado.passos.length]);

  const estadoDe = (i: number) => {
    if (!rodada) return "parado";
    if (i > rodada.visiveis - 1) return "aguarda";
    if (i < rodada.visiveis - 1 || terminou) return "feito";
    return esperando ? "espera" : "ativo";
  };
  const contar = (n: number) => `${n} ${n === 1 ? t.passo : t.passos}`;

  const painelRodar = (
    <>
      <p className="eyebrow text-verde mb-3 text-[11px]">{t.caso}</p>
      <div className="flex flex-wrap gap-2">
        {cenario.casos.map((c) => (
          <Pilula
            key={c.id}
            ativa={!meu && c.id === exemplo.id}
            onClick={() => {
              setCasoId(c.id);
              setMeu(false);
              zerar();
            }}
          >
            {c.nome}
          </Pilula>
        ))}
        {completo && agenteLigado() ? (
          <Pilula
            ativa={meu}
            data-caso="meu"
            onClick={() => {
              setMeu(true);
              zerar();
            }}
          >
            {a.pilula}
          </Pilula>
        ) : null}
      </div>
      {meu ? (
        <div className="mt-5" data-meu-caso>
          <label htmlFor={`${id}-caso`} className="text-fg-2 text-[11px] font-bold tracking-[.12em] uppercase">
            {a.rotulo}
          </label>
          <textarea
            id={`${id}-caso`}
            rows={4}
            maxLength={limitesAgente.entrada.max}
            placeholder={cenario.dica}
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value);
              zerar();
            }}
            className={cn(classesEntrada, "mt-1.5 resize-y text-[15px] leading-[1.55]")}
          />
          <p className="text-fg-2 mt-2 text-[12px] leading-[1.5]">{a.privacidade}</p>
          <details className="mt-3 text-[13px] leading-[1.55]">
            <summary className="cursor-pointer font-semibold underline underline-offset-4">{a.base.titulo}</summary>
            <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
              {cenario.base.map((linha) => (
                <li key={linha}>{linha}</li>
              ))}
            </ul>
            <p className="text-fg-2 mt-2">{a.base.nota}</p>
          </details>
        </div>
      ) : (
        <div className="border-l-azul mt-5 border-l-2 pl-4">
          <p className="text-fg-2 text-[11px] font-bold tracking-[.12em] uppercase">{t.chega}</p>
          <p className="mt-1 text-[15px] leading-[1.55]">{exemplo.entrada}</p>
        </div>
      )}
      <BotaoAcao
        type="button"
        tamanho="sm"
        className="mt-5 disabled:cursor-not-allowed"
        disabled={!pode || pedido === "pedindo"}
        onClick={meu ? rodarComAgente : () => setRodada({ visiveis: 1, aprovacao: null })}
      >
        <span aria-hidden="true">▶</span> {meu ? (casoAgente ? a.denovo : a.botao) : rodada ? t.denovo : t.botao}
      </BotaoAcao>
      {pode ? null : <p className="text-fg-2 mt-3 text-[13px] leading-[1.5]">{t.impedido}</p>}

      <div aria-live="polite" data-registro>
        {meu && pedido ? (
          <p data-agente={pedido} className="border-fg mt-5 border-l-2 pl-2.5 text-[14px] leading-[1.5] font-semibold">
            {a[pedido]}
          </p>
        ) : null}
        {rodada ? (
          <ol className="mt-6 flex flex-col gap-4">
            {resultado.passos.slice(0, rodada.visiveis).map((p, i) => {
              const b = blocoPorId(p.bloco);
              const parado = p.pausa && esperando && i === rodada.visiveis - 1;
              return (
                <li key={p.bloco} data-passo={p.bloco} className="flex gap-3 text-[14px] leading-[1.5]">
                  <Forma tipo={b.tipo} className="mt-[5px]" />
                  <div className="min-w-0">
                    <p className="font-bold">{b.nome}</p>
                    {parado ? (
                      <>
                        <p className="text-fg-2">{t.espera}</p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <BotaoAcao
                            type="button"
                            tamanho="sm"
                            onClick={() => setRodada({ ...rodada, aprovacao: "aprovado" })}
                          >
                            {t.aprovar}
                          </BotaoAcao>
                          <BotaoAcao
                            type="button"
                            tamanho="sm"
                            variante="secundario"
                            onClick={() => setRodada({ ...rodada, aprovacao: "ajustado" })}
                          >
                            {t.ajustar}
                          </BotaoAcao>
                        </div>
                      </>
                    ) : (
                      <p className="text-fg-2">{p.pausa && rodada.aprovacao === "ajustado" ? t.ajustado : p.texto}</p>
                    )}
                    {p.semBase ? <p className="border-fg mt-1.5 border-l-2 pl-2.5 font-semibold">{t.semBase}</p> : null}
                  </div>
                </li>
              );
            })}
          </ol>
        ) : null}
        {terminou ? (
          <div data-fim={resultado.delicado ?? "certo"} className="border-line mt-6 border-t pt-5">
            <p className="text-[15px] leading-[1.55] font-semibold">
              <span aria-hidden="true" className="text-verde">
                ✓{" "}
              </span>
              {preencher(t.fim.certo, { agente: contar(resultado.agente), pessoa: contar(resultado.pessoa) })}
            </p>
            {resultado.delicado ? (
              <p
                className={cn(
                  "mt-2 text-[14px] leading-[1.55]",
                  resultado.delicado === "semPessoa" ? "border-fg border-l-2 pl-2.5 font-semibold" : "text-fg-2",
                )}
              >
                {resultado.delicado === "semPessoa" ? t.fim.delicadoSemPessoa : t.fim.delicadoComPessoa}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      {meu && !casoAgente ? null : (
        <p className="text-fg-2 mt-6 text-[12px] leading-[1.5]" data-aviso>
          {meu ? a.aviso : t.aviso}
        </p>
      )}
    </>
  );

  const painelPrompt = (
    <>
      <p className="text-[17px] leading-[1.25] font-bold">{simulador.prompt.titulo}</p>
      <p className="text-fg-2 mt-1.5 text-[14px] leading-[1.5]">{simulador.prompt.apoio}</p>
      <label htmlFor={`${id}-empresa`} className="mt-5 mb-2 block text-[14px] font-semibold">
        {simulador.prompt.empresa}
      </label>
      <input
        id={`${id}-empresa`}
        type="text"
        maxLength={60}
        autoComplete="organization"
        value={empresa}
        onChange={(e) => setEmpresa(e.target.value)}
        className={classesEntrada}
      />
      <TextoPrompt texto={prompt} className="mt-4" />
      <Copiar texto={prompt} rotulos={simulador.copiar} className="mt-4" />
      <p className="text-fg-2 mt-5 text-[13px] leading-[1.55]">{simulador.prompt.nota}</p>
    </>
  );

  const m = simulador.tempo;
  const painelTempo = (
    <>
      <label htmlFor={`${id}-vezes`} className="mb-2 block text-[14px] font-semibold">
        {m.vezes}
      </label>
      <Numero
        id={`${id}-vezes`}
        valor={bancada.vezes}
        campo="vezes"
        aoMudar={(vezes) => setBancada((b) => ({ ...b, vezes }))}
        className="max-w-[160px] text-[20px]"
      />
      <p className="mt-6 text-[14px] font-semibold">{m.minutos}</p>
      <p className="text-fg-2 mt-1 text-[13px] leading-[1.5]">{m.minutosApoio}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {fluxo
          .filter((b) => blocoPorId(b).tipo !== "gatilho")
          .map((b) => (
            <li key={b} className="flex items-center justify-between gap-3">
              <label htmlFor={`${id}-min-${b}`} className="flex items-center gap-2.5 text-[14px] leading-[1.3]">
                <Forma tipo={blocoPorId(b).tipo} />
                {blocoPorId(b).nome}
              </label>
              <Numero
                id={`${id}-min-${b}`}
                valor={minutosDe(bancada, b)}
                campo="minutos"
                aoMudar={(n) => setBancada((atual) => ({ ...atual, minutos: { ...atual.minutos, [b]: n } }))}
                className="w-[76px] shrink-0 px-3 py-2 text-right text-[15px]"
              />
            </li>
          ))}
      </ul>
      <div aria-live="polite" data-resultado className="border-line mt-6 border-t pt-6">
        <p className="eyebrow text-verde text-[11px]">{m.kicker}</p>
        {tempo.horasDeVolta > 0 ? (
          <>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="text-verde text-[clamp(48px,5.4vw,68px)] leading-none font-bold tracking-[-0.04em] tabular-nums">
                {formatarHoras(tempo.horasDeVolta)}
              </span>
              <span className="text-fg-2 text-[16px]">{m.porMes}</span>
            </p>
            <p className="mt-5 text-[15px] leading-[1.6]">
              {preencher(m.hoje, { horas: formatarHoras(tempo.horasHoje) })}
            </p>
            {tempo.horasFicam > 0 ? (
              <p className="text-fg-2 mt-1.5 text-[15px] leading-[1.6]">
                {preencher(m.ficam, { horas: formatarHoras(tempo.horasFicam) })}
              </p>
            ) : null}
            <p className="text-fg-2 mt-1.5 text-[15px] leading-[1.6]">
              {preencher(m.ano, {
                horas: formatarHoras(tempo.horasAno),
                dias: `${tempo.diasAno.toLocaleString("pt-BR")} ${tempo.diasAno === 1 ? m.dia : m.dias}`,
              })}
            </p>
          </>
        ) : (
          <p className="text-fg-2 mt-4 text-[15px] leading-[1.6]">{m.vazio}</p>
        )}
      </div>
      <p className="text-fg-2 mt-5 text-[12px] leading-[1.55]">{m.aviso}</p>
    </>
  );

  const paineis: Record<Aba, ReactNode> = { rodar: painelRodar, prompt: painelPrompt, tempo: painelTempo };

  return (
    <div data-bancada>
      <p className="mb-3 text-[14px] font-semibold">{r.cenarios}</p>
      <div className="flex flex-wrap gap-2">
        {cenarios.map((c) => (
          <Pilula
            key={c.id}
            ativa={c.id === cenario.id}
            onClick={() => {
              setBancada(bancadaInicial(c.id));
              setCasoId(c.casos[0]!.id);
              setInsercao(null);
              zerar();
            }}
          >
            {c.nome}
          </Pilula>
        ))}
      </div>
      <p className="text-fg-2 mt-3 mb-6 text-[15px] leading-[1.55]">{cenario.resumo}</p>

      <div className="grid items-start gap-[14px] lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
        <div data-tom="marinho" className="pontilhado text-fg bg-(--bg) p-[18px] md:p-[30px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <p className="eyebrow text-[11px]">{r.seuFluxo}</p>
            <div className="flex gap-5 text-[13px] font-semibold">
              <button
                type="button"
                onClick={() => trocarFluxo([])}
                className="text-fg-2 hover:text-fg cursor-pointer underline underline-offset-4"
              >
                {r.limpar}
              </button>
              <button
                type="button"
                onClick={() => trocarFluxo([...cenario.fluxo])}
                className="text-fg-2 hover:text-fg cursor-pointer underline underline-offset-4"
              >
                {r.restaurar}
              </button>
            </div>
          </div>

          {fluxo[0] && blocoPorId(fluxo[0]).tipo === "gatilho" ? null : (
            <Insercao
              fluxo={fluxo}
              posicao={0}
              aberta={insercao === 0}
              percorrida={false}
              aoAbrir={(aberta) => setInsercao(aberta ? 0 : null)}
              aoEscolher={(b) => trocarFluxo(inserir(fluxo, b, 0))}
            />
          )}
          <ol data-fluxo>
            {fluxo.map((b, i) => {
              const bloco = blocoPorId(b);
              const estado = estadoDe(i);
              const nome = { nome: bloco.nome };
              return (
                <li key={b} data-bloco={b} data-estado={estado}>
                  <div
                    className={cn(
                      "bg-painel flex items-start gap-3 border border-l-[3px] p-3 transition-[border-color,opacity] duration-300 sm:p-[14px]",
                      estado === "ativo" || estado === "espera" ? "border-verde" : ["border-line", barras[bloco.tipo]],
                      estado === "aguarda" && "opacity-60",
                    )}
                  >
                    <Forma tipo={bloco.tipo} className="mt-[6px]" />
                    <div className="min-w-0 flex-1">
                      <p className="text-fg-2 text-[11px] font-bold tracking-[.12em] uppercase">
                        {simulador.tipos[bloco.tipo]}
                        {estado === "feito" ? (
                          <span aria-hidden="true" className="text-verde">
                            {" "}
                            ✓
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-0.5 text-[16px] leading-[1.25] font-bold">{bloco.nome}</p>
                      <p className="text-fg-2 mt-1 text-[13px] leading-[1.45] max-sm:hidden">{bloco.faz}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {bloco.tipo === "gatilho" ? null : (
                        <>
                          <button
                            type="button"
                            aria-label={preencher(r.subir, nome)}
                            disabled={mover(fluxo, b, -1) === fluxo}
                            onClick={() => trocarFluxo(mover(fluxo, b, -1))}
                            className={classesIcone}
                          >
                            <span aria-hidden="true">↑</span>
                          </button>
                          <button
                            type="button"
                            aria-label={preencher(r.descer, nome)}
                            disabled={mover(fluxo, b, 1) === fluxo}
                            onClick={() => trocarFluxo(mover(fluxo, b, 1))}
                            className={classesIcone}
                          >
                            <span aria-hidden="true">↓</span>
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        aria-label={preencher(r.remover, nome)}
                        onClick={() => trocarFluxo(remover(fluxo, b))}
                        className={classesIcone}
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                  </div>
                  <Insercao
                    fluxo={fluxo}
                    posicao={i + 1}
                    aberta={insercao === i + 1}
                    percorrida={estado === "feito"}
                    aoAbrir={(aberta) => setInsercao(aberta ? i + 1 : null)}
                    aoEscolher={(novo) => trocarFluxo(inserir(fluxo, novo, i + 1))}
                  />
                </li>
              );
            })}
          </ol>

          <div aria-live="polite" data-diagnostico className="border-line mt-4 border-t pt-5">
            <p className="eyebrow mb-3 text-[11px]">{r.diagnostico}</p>
            {lista.length ? (
              <ul className="flex flex-col gap-2.5">
                {lista.map((achado) => {
                  const { nivel, texto } = achados[achado];
                  return (
                    <li key={achado} data-achado={achado} className="flex gap-2.5 text-[14px] leading-[1.5]">
                      <span
                        aria-hidden="true"
                        className={cn("mt-[6px] size-[9px] shrink-0", nivel === "erro" ? "bg-fg" : "border-fg border")}
                      />
                      <span>
                        <strong className="font-bold">{r.niveis[nivel]}:</strong> {texto}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-[14px] leading-[1.5] font-semibold">
                <span aria-hidden="true" className="text-verde">
                  ✓{" "}
                </span>
                {r.pronto}
              </p>
            )}
          </div>
        </div>

        <div data-tom="noite" className="text-fg bg-(--bg) lg:sticky lg:top-24">
          {completo ? (
            <>
              <div role="tablist" aria-label={r.painel} className="border-line flex border-b">
                {(Object.keys(r.abas) as Aba[]).map((a) => (
                  <button
                    key={a}
                    type="button"
                    role="tab"
                    id={`${id}-aba-${a}`}
                    aria-selected={aba === a}
                    aria-controls={`${id}-painel`}
                    onClick={() => setAba(a)}
                    className={cn(
                      "-mb-px flex-1 cursor-pointer border-b-2 px-3 py-[15px] text-[14px] font-semibold transition-colors duration-200",
                      aba === a ? "border-verde text-fg" : "text-fg-2 hover:text-fg border-transparent",
                    )}
                  >
                    {r.abas[a]}
                  </button>
                ))}
              </div>
              <div
                role="tabpanel"
                id={`${id}-painel`}
                aria-labelledby={`${id}-aba-${aba}`}
                data-painel={aba}
                className="p-[22px] md:p-[30px]"
              >
                {paineis[aba]}
              </div>
            </>
          ) : (
            <div data-painel="rodar" className="p-[22px] md:p-[30px]">
              {painelRodar}
            </div>
          )}
          <div className="border-line flex flex-col items-start gap-3 border-t p-[22px] md:p-[30px]">
            <Botao href={waUrl(mensagemFluxo(bancada, completo))} origem={`simulador-${origem}`} tamanho="sm">
              {simulador.enviar.cta}
            </Botao>
            <p className="text-fg-2 text-[13px] leading-[1.5]">{simulador.enviar.apoio}</p>
            {completo ? null : (
              <LinkSeta href={simulador.home.link.href} seta="→" className="mt-2">
                {simulador.home.link.label}
              </LinkSeta>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
