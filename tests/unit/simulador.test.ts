import { describe, expect, it } from "vitest";
import { simulador } from "@/content/simulador";
import {
  type ProcessoSimulado,
  calcular,
  formatarHoras,
  lerNumero,
  mensagemSimulacao,
  nomeDoProcesso,
  processoDoModelo,
  proximoModelo,
  simulacaoInicial,
} from "@/lib/simulador";

const processo = (extra: Partial<ProcessoSimulado>): ProcessoSimulado => ({
  modelo: "relatorio",
  nome: "",
  vezes: 4,
  minutos: 180,
  parte: 50,
  ...extra,
});

describe("simulador de automações", () => {
  it("a conta é vezes × minutos, com a parte que o agente assume", () => {
    const conta = calcular([processo({})]);
    expect(conta.horasHoje).toBe(12);
    expect(conta.horasDeVolta).toBe(6);
    expect(conta.horasAno).toBe(72);
    expect(conta.diasAno).toBe(9);
  });

  it("soma até três processos e guarda a conta de cada um", () => {
    const conta = calcular([
      processo({}),
      processo({ modelo: "pedidos", vezes: 300, minutos: 8, parte: 70 }),
      processo({ modelo: "documentos", vezes: 120, minutos: 15, parte: 40 }),
    ]);
    expect(conta.itens.map((i) => i.horasHoje)).toEqual([12, 40, 30]);
    expect(conta.horasHoje).toBe(82);
    expect(conta.horasDeVolta).toBe(6 + 28 + 12);
  });

  it("campo vazio vale zero e nenhum número passa do limite", () => {
    expect(lerNumero("", "vezes")).toBe(0);
    expect(lerNumero("abc", "minutos")).toBe(0);
    expect(lerNumero("12x", "vezes")).toBe(12);
    expect(lerNumero("999999", "vezes")).toBe(5000);
    expect(lerNumero("999999", "minutos")).toBe(600);
    expect(lerNumero("5", "parte")).toBe(10);
    expect(lerNumero("100", "parte")).toBe(90);
    expect(calcular([processo({ vezes: 0 })]).horasDeVolta).toBe(0);
    expect(calcular([processo({ vezes: Number.NaN, minutos: -3 })]).horasHoje).toBe(0);
  });

  it("horas: uma casa abaixo de dez, inteiro acima, no formato brasileiro", () => {
    expect(formatarHoras(6)).toBe("6 h");
    expect(formatarHoras(7.46)).toBe("7,5 h");
    expect(formatarHoras(46.4)).toBe("46 h");
    expect(formatarHoras(1250)).toBe("1.250 h");
  });

  it("abre com o primeiro modelo e sugere um modelo ainda não usado", () => {
    const inicial = simulacaoInicial();
    expect(inicial).toEqual([processoDoModelo("relatorio")]);
    expect(proximoModelo(inicial)).toBe("pedidos");
    expect(proximoModelo([...inicial, processoDoModelo("pedidos")])).toBe("documentos");
  });

  it("no modelo 'outro' vale o nome digitado; sem nome, o rótulo do modelo", () => {
    expect(nomeDoProcesso(processo({ modelo: "outro", nome: "  Fechamento de caixa " }))).toBe("Fechamento de caixa");
    expect(nomeDoProcesso(processo({ modelo: "outro", nome: " " }))).toBe("Outro processo");
    expect(nomeDoProcesso(processo({ nome: "ignorado" }))).toBe("Relatório de indicadores");
  });

  it("a mensagem do WhatsApp leva cada processo e o tempo estimado, sem valor em reais", () => {
    const mensagem = mensagemSimulacao([
      processo({}),
      processo({ modelo: "pedidos", vezes: 300, minutos: 8, parte: 70 }),
    ]);
    expect(mensagem.split("\n")).toEqual([
      simulador.mensagem.abertura,
      "1. Relatório de indicadores: 4 vezes por mês, 180 min por vez, agente assume 50%.",
      "2. Triagem e resposta de pedidos por e-mail: 300 vezes por mês, 8 min por vez, agente assume 70%.",
      "Tempo de volta estimado: 34 h por mês.",
    ]);
    expect(mensagem).not.toMatch(/R\$/);
  });
});
