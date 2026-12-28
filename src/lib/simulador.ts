import {
  type AchadoId,
  type BlocoId,
  type Caso,
  type CenarioId,
  type TipoBloco,
  achados,
  blocoPorId,
  blocos,
  cenarioPorId,
  cenarios,
  simulador,
} from "@/content/simulador";

/** O que a pessoa montou na bancada: o processo, os passos em ordem e os números da conta de tempo. */
export interface Bancada {
  cenario: CenarioId;
  fluxo: BlocoId[];
  vezes: number;
  /** Minutos que a pessoa ajustou. O que não estiver aqui usa o ponto de partida do bloco. */
  minutos: Partial<Record<BlocoId, number>>;
}

export const limites = {
  vezes: { min: 0, max: 5000 },
  minutos: { min: 0, max: 600 },
} as const;
/** Um dia de trabalho, para traduzir horas por ano em dias. */
const HORAS_POR_DIA = 8;
/** Passos que dão ao agente algo em que se apoiar antes de escrever. */
const CONSULTAS: BlocoId[] = ["extrair", "consultar", "comparar"];

/** A bancada abre com o fluxo modelo do processo, pronto para rodar. */
export function bancadaInicial(id: CenarioId = cenarios[0]!.id): Bancada {
  const c = cenarioPorId(id);
  return { cenario: id, fluxo: [...c.fluxo], vezes: c.vezes, minutos: {} };
}

const tipo = (id: BlocoId) => blocoPorId(id).tipo;
const temTipo = (fluxo: BlocoId[], t: TipoBloco) => fluxo.some((id) => tipo(id) === t);
const antesDe = (fluxo: BlocoId[], id: BlocoId) => fluxo.slice(0, Math.max(0, fluxo.indexOf(id)));

/** Blocos que cabem na posição: no topo só gatilho; depois, o que ainda não está no fluxo. Cada bloco entra uma vez. */
export const blocosPara = (fluxo: BlocoId[], posicao: number) =>
  blocos.filter((b) => !fluxo.includes(b.id) && (posicao === 0) === (b.tipo === "gatilho"));

export const inserir = (fluxo: BlocoId[], id: BlocoId, posicao: number) => [
  ...fluxo.slice(0, posicao),
  id,
  ...fluxo.slice(posicao),
];

export const remover = (fluxo: BlocoId[], id: BlocoId) => fluxo.filter((b) => b !== id);

/** Troca o passo de lugar com o vizinho. O gatilho fica sempre no topo. Devolve o mesmo fluxo se não der. */
export function mover(fluxo: BlocoId[], id: BlocoId, delta: -1 | 1) {
  const i = fluxo.indexOf(id);
  const j = i + delta;
  if (i < 0 || j < 0 || j >= fluxo.length || tipo(fluxo[i]!) === "gatilho" || tipo(fluxo[j]!) === "gatilho")
    return fluxo;
  const novo = [...fluxo];
  [novo[i], novo[j]] = [novo[j]!, novo[i]!];
  return novo;
}

/** O que falta ou merece atenção no fluxo, na ordem em que aparece na tela. Vazio = fluxo pronto. */
export function diagnosticar(fluxo: BlocoId[]): AchadoId[] {
  if (fluxo.length === 0) return ["vazio"];
  const a: AchadoId[] = [];
  const temPessoa = temTipo(fluxo, "pessoa");
  if (tipo(fluxo[0]!) !== "gatilho") a.push("sem-gatilho");
  if (!temTipo(fluxo, "acao")) a.push("sem-acao");
  if (!temTipo(fluxo, "agente")) a.push("sem-agente");
  if (fluxo.includes("redigir") && !antesDe(fluxo, "redigir").some((id) => CONSULTAS.includes(id)))
    a.push("escreve-sem-base");
  if (fluxo.includes("responder") && !antesDe(fluxo, "responder").includes("redigir")) a.push("responde-sem-texto");
  if (!temPessoa) a.push("sem-pessoa");
  else if (fluxo.includes("responder") && !temTipo(antesDe(fluxo, "responder"), "pessoa"))
    a.push("responde-sem-aprovar");
  if (temTipo(fluxo, "acao") && !fluxo.includes("registrar")) a.push("sem-registro");
  return a;
}

export const podeRodar = (fluxo: BlocoId[]) => !diagnosticar(fluxo).some((id) => achados[id].nivel === "erro");

interface PassoRodado {
  bloco: BlocoId;
  texto: string;
  /** O agente escreveu sem nenhuma consulta antes. */
  semBase: boolean;
  /** A simulação para aqui até alguém aprovar. */
  pausa: boolean;
}

/**
 * Passa um caso de exemplo pelo fluxo. Cada bloco devolve a saída que o caso traz para ele (ou a saída padrão do
 * bloco). Caso delicado só fecha bem se uma pessoa aparecer antes da primeira ação.
 */
export function executar(fluxo: BlocoId[], caso: Caso) {
  const semBase = diagnosticar(fluxo).includes("escreve-sem-base");
  const passos: PassoRodado[] = fluxo.map((id) => {
    const b = blocoPorId(id);
    const padrao = b.tipo === "gatilho" || (id === "excecao" && !caso.delicado);
    return {
      bloco: id,
      texto: padrao ? b.saida : (caso.saidas[id] ?? b.saida),
      semBase: id === "redigir" && semBase,
      pausa: id === "aprovar",
    };
  });
  const entrega = fluxo.findIndex((id) => tipo(id) === "acao");
  const pessoaAntes = temTipo(entrega < 0 ? fluxo : fluxo.slice(0, entrega), "pessoa");
  const conta = (t: TipoBloco) => fluxo.filter((id) => tipo(id) === t).length;
  return {
    passos,
    agente: conta("agente"),
    pessoa: conta("pessoa"),
    delicado: caso.delicado ? (pessoaAntes ? ("comPessoa" as const) : ("semPessoa" as const)) : null,
  };
}

const dentro = (n: number, { min, max }: { min: number; max: number }) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;

/** Número digitado → inteiro dentro do limite do campo (vazio vira 0). */
export const lerNumero = (texto: string, campo: keyof typeof limites) =>
  dentro(Number(texto.replace(/\D/g, "")), limites[campo]);

export const minutosDe = (b: Bancada, id: BlocoId) => dentro(b.minutos[id] ?? blocoPorId(id).minutos, limites.minutos);

/**
 * Tempo por mês: os passos do agente e as ações voltam para o time; os passos de pessoa continuam com pessoas.
 * A conta usa os minutos de cada passo e as vezes por mês que a pessoa informou.
 */
export function calcularTempo(b: Bancada) {
  const minutos = (tipos: TipoBloco[]) =>
    b.fluxo.filter((id) => tipos.includes(tipo(id))).reduce((s, id) => s + minutosDe(b, id), 0);
  const vezes = dentro(b.vezes, limites.vezes);
  const horasDeVolta = (vezes * minutos(["agente", "acao"])) / 60;
  const horasFicam = (vezes * minutos(["pessoa"])) / 60;
  const horasAno = horasDeVolta * 12;
  return {
    horasHoje: horasDeVolta + horasFicam,
    horasDeVolta,
    horasFicam,
    horasAno,
    diasAno: Math.round(horasAno / HORAS_POR_DIA),
  };
}

/** "6 h", "7,5 h", "1.250 h": uma casa só abaixo de dez horas. */
export function formatarHoras(horas: number) {
  const valor = horas < 10 ? Math.round(horas * 10) / 10 : Math.round(horas);
  return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} h`;
}

/** Troca `{chave}` pelo valor. Serve para os textos com número no meio. */
export const preencher = (modelo: string, valores: Record<string, string | number>) =>
  modelo.replace(/\{(\w+)\}/g, (_, chave: string) => String(valores[chave] ?? ""));

/** Mensagem do WhatsApp com o fluxo montado. Na home, sem a conta de tempo (ela não aparece lá). */
export function mensagemFluxo(b: Bancada, comTempo = true) {
  const m = simulador.mensagem;
  const horas = calcularTempo(b).horasDeVolta;
  return [
    m.abertura,
    preencher(m.processo, { processo: cenarioPorId(b.cenario).nome }),
    preencher(m.fluxo, { fluxo: b.fluxo.map((id) => blocoPorId(id).nome).join(" → ") || m.vazio }),
    ...(comTempo && horas > 0 ? [preencher(m.tempo, { vezes: b.vezes, horas: formatarHoras(horas) })] : []),
  ].join("\n");
}

/** O prompt do agente, montado a partir dos blocos: quando entra, o que faz, onde para e o que entrega. */
export function promptDoAgente(b: Bancada, empresa = "") {
  const p = simulador.prompt;
  const linhas = (t: TipoBloco) => b.fluxo.filter((id) => tipo(id) === t).map((id) => blocoPorId(id).prompt);
  const lista = (itens: string[], vazio: string, numerada = false) =>
    itens.length ? itens.map((t, i) => `${numerada ? `${i + 1}.` : "-"} ${t}`).join("\n") : vazio;
  const secoes: [string, string][] = [
    [
      p.secoes.papel,
      preencher(p.papel, { papel: cenarioPorId(b.cenario).papel, empresa: empresa.trim() || p.semEmpresa }),
    ],
    [p.secoes.quando, linhas("gatilho")[0] ?? p.semGatilho],
    [p.secoes.passos, lista(linhas("agente"), p.semPassos, true)],
    [p.secoes.pessoa, lista(linhas("pessoa"), p.semPessoa)],
    [p.secoes.regras, lista(p.regras, "")],
    [p.secoes.entrega, lista(linhas("acao"), p.semEntrega)],
  ];
  return secoes.map(([titulo, corpo]) => `# ${titulo}\n${corpo}`).join("\n\n");
}
