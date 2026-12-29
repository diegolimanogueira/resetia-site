import { describe, expect, it } from "vitest";
import { areas, criador, regras } from "@/content/prompt";
import { type BlocoId, blocoPorId, blocos, cenarioPorId, cenarios, simulador } from "@/content/simulador";
import { abrirEm, anatomia, montarPrompt, pedidoInicial, tarefaDe } from "@/lib/prompt";
import {
  bancadaInicial,
  blocosPara,
  calcularTempo,
  diagnosticar,
  executar,
  formatarHoras,
  inserir,
  lerNumero,
  mensagemFluxo,
  mover,
  podeRodar,
  promptDoAgente,
  remover,
} from "@/lib/simulador";

const atendimento = cenarioPorId("atendimento");
const [orcamento, reclamacao] = atendimento.casos as [(typeof atendimento.casos)[0], (typeof atendimento.casos)[0]];

describe("laboratório: construtor de fluxo", () => {
  it("o fluxo modelo de cada processo já nasce pronto para rodar, sem nada no diagnóstico", () => {
    for (const c of cenarios) {
      expect(diagnosticar(c.fluxo), c.id).toEqual([]);
      expect(podeRodar(c.fluxo), c.id).toBe(true);
    }
  });

  it("o diagnóstico separa o que impede de rodar do que só merece atenção", () => {
    expect(diagnosticar([])).toEqual(["vazio"]);
    expect(podeRodar([])).toBe(false);
    // Sem gatilho e sem ação não roda.
    expect(diagnosticar(["classificar", "aprovar"])).toEqual(["sem-gatilho", "sem-acao"]);
    expect(podeRodar(["classificar", "aprovar"])).toBe(false);
    // Roda, mas avisa: escreve sem consultar, ninguém confere e nada fica registrado.
    const solto: BlocoId[] = ["whatsapp", "redigir", "responder"];
    expect(diagnosticar(solto)).toEqual(["escreve-sem-base", "sem-pessoa", "sem-registro"]);
    expect(podeRodar(solto)).toBe(true);
    // Pessoa depois da entrega não conta como conferência.
    expect(diagnosticar(["whatsapp", "consultar", "redigir", "responder", "aprovar", "registrar"])).toEqual([
      "responde-sem-aprovar",
    ]);
    expect(diagnosticar(["whatsapp", "classificar", "aprovar", "responder", "registrar"])).toEqual([
      "responde-sem-texto",
    ]);
    expect(diagnosticar(["whatsapp", "aprovar", "registrar"])).toEqual(["sem-agente"]);
  });

  it("no topo só entra gatilho, cada bloco entra uma vez e o gatilho não sai do topo", () => {
    expect(blocosPara([], 0).map((b) => b.tipo)).toEqual(Array(5).fill("gatilho"));
    const depois = blocosPara(atendimento.fluxo, 3);
    expect(depois.some((b) => b.tipo === "gatilho")).toBe(false);
    expect(depois.some((b) => atendimento.fluxo.includes(b.id))).toBe(false);
    expect(depois).toHaveLength(blocos.filter((b) => b.tipo !== "gatilho").length - (atendimento.fluxo.length - 1));

    expect(inserir(["whatsapp", "responder"], "redigir", 1)).toEqual(["whatsapp", "redigir", "responder"]);
    expect(remover(["whatsapp", "redigir"], "redigir")).toEqual(["whatsapp"]);
    expect(mover(["whatsapp", "redigir", "responder"], "responder", -1)).toEqual(["whatsapp", "responder", "redigir"]);
    const fluxo: BlocoId[] = ["whatsapp", "redigir"];
    expect(mover(fluxo, "redigir", -1)).toBe(fluxo);
    expect(mover(fluxo, "whatsapp", 1)).toBe(fluxo);
    expect(mover(fluxo, "redigir", 1)).toBe(fluxo);
  });
});

describe("laboratório: simulação de um caso", () => {
  it("cada passo traz a saída do caso, e a aprovação para a simulação", () => {
    const r = executar(atendimento.fluxo, orcamento);
    expect(r.passos.map((p) => p.bloco)).toEqual(atendimento.fluxo);
    expect(r.passos[0]!.texto).toBe(blocoPorId("whatsapp").saida);
    expect(r.passos[1]!.texto).toBe(orcamento.saidas.classificar);
    expect(r.passos.filter((p) => p.pausa).map((p) => p.bloco)).toEqual(["aprovar"]);
    expect(r.passos.some((p) => p.semBase)).toBe(false);
    expect([r.agente, r.pessoa, r.delicado]).toEqual([3, 1, null]);
  });

  it("caso delicado só fecha bem quando uma pessoa aparece antes da primeira ação", () => {
    expect(executar(atendimento.fluxo, reclamacao).delicado).toBe("comPessoa");
    expect(executar(remover(atendimento.fluxo, "aprovar"), reclamacao).delicado).toBe("semPessoa");
    expect(executar(["whatsapp", "consultar", "redigir", "responder", "aprovar"], reclamacao).delicado).toBe(
      "semPessoa",
    );
  });

  it("avisa no passo quando o agente escreve sem consultar, e a exceção só age em caso delicado", () => {
    const r = executar(["whatsapp", "redigir", "excecao", "responder"], orcamento);
    expect(r.passos.find((p) => p.bloco === "redigir")!.semBase).toBe(true);
    expect(r.passos.find((p) => p.bloco === "excecao")!.texto).toBe(blocoPorId("excecao").saida);
    const delicado = executar(["whatsapp", "consultar", "redigir", "excecao", "responder"], reclamacao);
    expect(delicado.passos.find((p) => p.bloco === "excecao")!.texto).toBe(reclamacao.saidas.excecao);
  });

  it("todo caso tem saída própria para os passos do fluxo modelo do seu processo", () => {
    for (const c of cenarios) {
      expect(c.casos, c.id).toHaveLength(2);
      for (const caso of c.casos) {
        const semSaida = c.fluxo.filter(
          (id) => !["gatilho", "pessoa"].includes(blocoPorId(id).tipo) && !caso.saidas[id],
        );
        expect(semSaida, `${c.id}/${caso.id}`).toEqual([]);
      }
    }
  });
});

describe("laboratório: tempo, mensagem e prompt do agente", () => {
  it("a conta soma os minutos de cada passo: agente e ações voltam, pessoa continua", () => {
    // 300 vezes × (2 + 6 + 8 + 3 + 3) min do agente e das ações = 110 h; a aprovação (2 min) fica: 10 h.
    const tempo = calcularTempo(bancadaInicial());
    expect([tempo.horasDeVolta, tempo.horasFicam, tempo.horasHoje]).toEqual([110, 10, 120]);
    expect([tempo.horasAno, tempo.diasAno]).toEqual([1320, 165]);
    const ajustado = calcularTempo({ ...bancadaInicial(), vezes: 60, minutos: { redigir: 20, aprovar: 0 } });
    expect([ajustado.horasDeVolta, ajustado.horasFicam]).toEqual([34, 0]);
    expect(calcularTempo({ ...bancadaInicial(), fluxo: [] }).horasHoje).toBe(0);
  });

  it("números digitados ficam dentro do limite e as horas saem no formato do site", () => {
    expect(lerNumero("12 vezes", "vezes")).toBe(12);
    expect(lerNumero("", "minutos")).toBe(0);
    expect(lerNumero("99999", "vezes")).toBe(5000);
    expect(lerNumero("999", "minutos")).toBe(600);
    expect([formatarHoras(6), formatarHoras(7.46), formatarHoras(1250)]).toEqual(["6 h", "7,5 h", "1.250 h"]);
  });

  it("a mensagem do WhatsApp leva o processo e os passos em ordem; a conta de tempo só na página do laboratório", () => {
    const completa = mensagemFluxo(bancadaInicial());
    expect(completa).toContain("Processo: Pedido pelo WhatsApp");
    expect(completa).toContain("Mensagem no WhatsApp → Entende o pedido → Consulta a base");
    expect(completa).toContain("Acontece 300 vezes por mês. Tempo de volta estimado: 110 h por mês.");
    expect(mensagemFluxo(bancadaInicial(), false)).not.toMatch(/Tempo de volta/);
    expect(mensagemFluxo({ ...bancadaInicial("relatorio"), fluxo: [] })).toContain(simulador.mensagem.vazio);
  });

  it("o prompt do agente acompanha os blocos: quando entra, o que faz, onde para e o que entrega", () => {
    const prompt = promptDoAgente(bancadaInicial(), "  Padaria Modelo ");
    expect(prompt.match(/^# .+$/gm)).toEqual(Object.values(simulador.prompt.secoes).map((s) => `# ${s}`));
    expect(prompt).toContain("Você é o agente de IA que atende os pedidos que chegam pelo WhatsApp na Padaria Modelo.");
    expect(prompt).toContain(blocoPorId("whatsapp").prompt);
    expect(prompt).toContain(`1. ${blocoPorId("classificar").prompt}`);
    expect(prompt).toContain(`3. ${blocoPorId("redigir").prompt}`);
    expect(prompt).toContain(`- ${blocoPorId("aprovar").prompt}`);
    expect(prompt).toContain(`- ${blocoPorId("registrar").prompt}`);
    expect(prompt).not.toContain(blocoPorId("extrair").prompt);

    const vazio = promptDoAgente({ ...bancadaInicial(), fluxo: [] });
    expect(vazio).toContain(simulador.prompt.semEmpresa);
    for (const falta of ["semGatilho", "semPassos", "semPessoa", "semEntrega"] as const)
      expect(vazio).toContain(simulador.prompt[falta]);
  });
});

describe("laboratório: criador de prompt", () => {
  it("monta o prompt em seções, com a tarefa escolhida, o formato, as regras marcadas e o lugar do material", () => {
    const pedido = pedidoInicial();
    const prompt = montarPrompt(pedido);
    expect(prompt.match(/^# .+$/gm)).toEqual(Object.values(criador.secoes).map((s) => `# ${s}`));
    const t = areas[0]!.tarefas[0]!;
    expect(prompt).toContain(t.papel);
    expect(prompt).toContain(`3. ${t.passos[2]}`);
    expect(prompt).toContain(criador.semContexto);
    expect(prompt).toContain(`[Cole aqui ${t.material}.]`);
    expect(prompt).toContain(criador.idioma);
    for (const r of regras) expect(prompt.includes(r.texto), r.id).toBe(r.padrao);

    const comContexto = montarPrompt({ ...pedido, contexto: "  Loja de móveis planejados para apartamentos.  " });
    expect(comContexto).toContain("# Contexto\nLoja de móveis planejados para apartamentos.\n");
    expect(comContexto).not.toContain(criador.semContexto);
    expect(montarPrompt({ ...pedido, regras: [] })).not.toContain(`# ${criador.secoes.regras}`);
  });

  it("trocar de área sem escolher tarefa cai na primeira tarefa da área", () => {
    const pedido = { ...pedidoInicial(), area: "lideranca" as const };
    expect(tarefaDe(pedido).id).toBe("ata");
    expect(montarPrompt(pedido)).toContain("Você é um chefe de gabinete organizado.");
  });

  it("a lista de partes marca o contexto e as regras como pendentes até a pessoa preencher", () => {
    const pendentes = (p: ReturnType<typeof pedidoInicial>) =>
      anatomia(p)
        .filter((x) => !x.pronta)
        .map((x) => x.id);
    expect(anatomia(pedidoInicial())).toHaveLength(6);
    expect(pendentes(pedidoInicial())).toEqual(["contexto"]);
    expect(pendentes({ ...pedidoInicial(), contexto: "curto demais" })).toEqual(["contexto"]);
    expect(
      pendentes({ ...pedidoInicial(), contexto: "Loja de móveis planejados para apartamentos pequenos." }),
    ).toEqual([]);
    expect(pendentes({ ...pedidoInicial(), regras: [] })).toEqual(["contexto", "regras"]);
  });

  it("os links abrem o Claude e o ChatGPT com o prompt na caixa de mensagem", () => {
    expect(abrirEm.claude("Olá, mundo")).toBe("https://claude.ai/new?q=Ol%C3%A1%2C%20mundo");
    expect(abrirEm.chatgpt("a b")).toBe("https://chatgpt.com/?q=a%20b");
  });
});
