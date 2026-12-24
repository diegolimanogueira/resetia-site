import { type ModeloId, modeloPorId, modelos, simulador } from "@/content/simulador";

/** Um processo da simulação, com os números de quem preenche. */
export interface ProcessoSimulado {
  modelo: ModeloId;
  /** Nome digitado, só no modelo "outro". */
  nome: string;
  vezes: number;
  minutos: number;
  /** Parte do trabalho que o agente assume, em %. */
  parte: number;
}

export const MAXIMO_PROCESSOS = 3;
export const limites = {
  vezes: { min: 0, max: 5000 },
  minutos: { min: 0, max: 600 },
  parte: { min: 10, max: 90, passo: 5, inicial: 50 },
} as const;
/** Um dia de trabalho, para traduzir horas por ano em dias. */
const HORAS_POR_DIA = 8;

export const processoDoModelo = (id: ModeloId): ProcessoSimulado => {
  const m = modeloPorId(id);
  return { modelo: id, nome: "", vezes: m.vezes, minutos: m.minutos, parte: limites.parte.inicial };
};

/** A simulação abre com o primeiro modelo, já preenchido. */
export const simulacaoInicial = (): ProcessoSimulado[] => [processoDoModelo(modelos[0]!.id)];

/** Próximo modelo ainda não usado, para o botão "Adicionar outro processo". */
export const proximoModelo = (processos: ProcessoSimulado[]): ModeloId =>
  (modelos.find((m) => m.id !== "outro" && !processos.some((p) => p.modelo === m.id)) ?? modelos[0]!).id;

const dentro = (n: number, { min, max }: { min: number; max: number }) =>
  Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : min;

/** Número digitado → inteiro dentro do limite do campo (vazio vira 0). */
export const lerNumero = (texto: string, campo: "vezes" | "minutos" | "parte") =>
  dentro(Number(texto.replace(/\D/g, "")), limites[campo]);

export const nomeDoProcesso = (p: ProcessoSimulado) =>
  p.modelo === "outro" && p.nome.trim() ? p.nome.trim() : modeloPorId(p.modelo).nome;

/** Horas por mês de hoje e as que voltam, por processo e no total, mais o ano e os dias de trabalho. */
export function calcular(processos: ProcessoSimulado[]) {
  const itens = processos.map((p) => {
    const horasHoje = (dentro(p.vezes, limites.vezes) * dentro(p.minutos, limites.minutos)) / 60;
    return { horasHoje, horasDeVolta: (horasHoje * dentro(p.parte, limites.parte)) / 100 };
  });
  const horasHoje = itens.reduce((s, i) => s + i.horasHoje, 0);
  const horasDeVolta = itens.reduce((s, i) => s + i.horasDeVolta, 0);
  const horasAno = horasDeVolta * 12;
  return { itens, horasHoje, horasDeVolta, horasAno, diasAno: Math.round(horasAno / HORAS_POR_DIA) };
}

/** "6 h", "7,5 h", "1.250 h": uma casa só abaixo de dez horas. */
export function formatarHoras(horas: number) {
  const valor = horas < 10 ? Math.round(horas * 10) / 10 : Math.round(horas);
  return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} h`;
}

const trocar = (modelo: string, valores: Record<string, string | number>) =>
  modelo.replace(/\{(\w+)\}/g, (_, chave: string) => String(valores[chave] ?? ""));

export const textoResultado = (modelo: string, valores: Record<string, string | number>) => trocar(modelo, valores);

/** Mensagem do WhatsApp com os processos e o tempo estimado. */
export function mensagemSimulacao(processos: ProcessoSimulado[]) {
  const m = simulador.mensagem;
  const linhas = processos.map((p, i) =>
    trocar(m.linha, { n: i + 1, nome: nomeDoProcesso(p), vezes: p.vezes, minutos: p.minutos, parte: p.parte }),
  );
  return [m.abertura, ...linhas, trocar(m.fecho, { horas: formatarHoras(calcular(processos).horasDeVolta) })].join(
    "\n",
  );
}
