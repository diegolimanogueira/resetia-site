import { afterEach, describe, expect, it, vi } from "vitest";
import { areas, criador, regras } from "@/content/prompt";
import { type BlocoId, blocoPorId, blocos, cenarioPorId, cenarios, simulador } from "@/content/simulador";
import { abrirEm, anatomia, montarPrompt, pedidoInicial, tarefaDe } from "@/lib/prompt";
import {
  bancadaInicial,
  blocosPara,
  calcularTempo,
  casoDoAgente,
  diagnosticar,
  executar,
  formatarHoras,
  inserir,
  lerNumero,
  lerRodada,
  limitesAgente,
  mensagemFluxo,
  mover,
  passosDoAgente,
  podeRodar,
  promptDoAgente,
  remover,
} from "@/lib/simulador";
import { laboratorio } from "@/lib/simulador-servidor";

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

describe("laboratório: agente de verdade", () => {
  const fluxo = atendimento.fluxo;
  const caso = "Oi, quero 30 kits para a reunião de quinta. Vocês entregam no centro?";
  const pedido = { cenario: "atendimento", fluxo, entrada: caso };
  const rodada = {
    delicado: false,
    passos: { classificar: "Pedido de orçamento.", consultar: "Achou a regra.", redigir: "Olá! Entregamos sim." },
  };

  it("o servidor só aceita processo e blocos que existem, fluxo que roda com passo do agente e caso no tamanho", () => {
    expect(laboratorio.lerPedido({ ...pedido, entrada: `  ${caso}  `, sistema: "outra coisa" })).toEqual(pedido);
    const recusados: Record<string, unknown>[] = [
      { cenario: "outro" },
      { fluxo: ["whatsapp", "apagar", "responder"] },
      { fluxo: ["whatsapp", "classificar", "classificar", "responder"] },
      { fluxo: ["whatsapp", "aprovar", "responder"] },
      { fluxo: ["classificar", "responder"] },
      { fluxo: ["whatsapp", "classificar"] },
      { fluxo: "whatsapp" },
      { entrada: "x".repeat(limitesAgente.entrada.min - 1) },
      { entrada: "x".repeat(limitesAgente.entrada.max + 1) },
      { entrada: null },
    ];
    for (const mais of recusados)
      expect(laboratorio.lerPedido({ ...pedido, ...mais }), JSON.stringify(mais)).toBeNull();
  });

  it("o prompt do servidor é o da aba Prompt, e a base da empresa só entra com o passo de consulta", () => {
    const comBase = laboratorio.sistemaDoAgente(pedido as never);
    expect(comBase).toContain(promptDoAgente(bancadaInicial(), "empresa do exemplo"));
    for (const linha of atendimento.base) expect(comBase).toContain(`- ${linha}`);
    expect(comBase).toContain(
      "- classificar: Entende o pedido\n- consultar: Consulta a base\n- redigir: Escreve o texto",
    );

    const semConsulta = fluxo.filter((id) => id !== "consultar");
    const semBase = laboratorio.sistemaDoAgente({ ...pedido, fluxo: semConsulta } as never);
    for (const linha of atendimento.base) expect(semBase).not.toContain(linha);
    expect(semBase).toMatch(/não enxerga nenhuma informação da empresa/);
    // O caso vai na mensagem, nunca no prompt de sistema.
    expect(comBase).not.toContain(caso);
    expect(laboratorio.mensagemDoCaso(caso)).toContain(caso);
  });

  it("o esquema pede um texto por passo do agente, na ordem do fluxo, e mais nada", () => {
    const esquema = laboratorio.esquemaRodada(fluxo);
    expect(esquema.properties.passos.required).toEqual(["classificar", "consultar", "redigir"]);
    expect(esquema.properties.passos.required).toEqual(passosDoAgente(fluxo));
    expect(esquema.properties.passos.additionalProperties).toBe(false);
    expect(esquema.required).toEqual(["passos", "delicado"]);
  });

  it("a rodada só vale completa: um texto por passo, em uma linha e dentro do limite", () => {
    const suja = { delicado: true, passos: { ...rodada.passos, redigir: "  Olá!\n\nEntregamos   sim. ", sobra: "x" } };
    expect(lerRodada(suja, fluxo)).toEqual({ delicado: true, passos: rodada.passos });
    const longa = lerRodada({ ...rodada, passos: { ...rodada.passos, redigir: "a".repeat(5000) } }, fluxo)!;
    expect(longa.passos.redigir).toHaveLength(limitesAgente.passo);
    expect(longa.passos.redigir).toMatch(/…$/);
    for (const ruim of [
      null,
      "texto",
      { passos: rodada.passos },
      { delicado: "sim", passos: rodada.passos },
      { delicado: false, passos: { ...rodada.passos, redigir: "   " } },
      { delicado: false, passos: { classificar: "a", consultar: "b" } },
      { delicado: false, passos: { ...rodada.passos, redigir: 3 } },
    ])
      expect(lerRodada(ruim, fluxo), JSON.stringify(ruim)).toBeNull();
  });

  it("a rodada vira um caso: o agente escreve os passos dele, e o resto segue como nos exemplos", () => {
    const r = executar(fluxo, casoDoAgente(caso, rodada));
    expect(r.passos.map((p) => p.texto)).toEqual([
      blocoPorId("whatsapp").saida,
      "Pedido de orçamento.",
      "Achou a regra.",
      "Olá! Entregamos sim.",
      blocoPorId("aprovar").saida,
      blocoPorId("responder").saida,
      blocoPorId("registrar").saida,
    ]);
    expect(r.delicado).toBeNull();

    // Caso que o agente marcou como delicado: a exceção age, e sem pessoa antes da entrega o fim avisa.
    const delicado = casoDoAgente(caso, { ...rodada, delicado: true });
    const comExcecao = executar(["whatsapp", "classificar", "excecao", "responder"], delicado);
    expect(comExcecao.passos[2]!.texto).toBe(simulador.agente.excecao);
    expect(comExcecao.delicado).toBe("comPessoa");
    expect(executar(["whatsapp", "classificar", "responder"], delicado).delicado).toBe("semPessoa");
  });
});

describe("laboratório: chamada ao agente no navegador", () => {
  const fluxo = atendimento.fluxo;
  const ok = { status: "ok", delicado: false, passos: { classificar: "a", consultar: "b", redigir: "c" } };

  async function carregar(ativo = true) {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", ativo ? "https://projeto.supabase.co" : "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", ativo ? "chave-anon" : "");
    return import("@/lib/simulador-agente");
  }
  const responder = (corpo: unknown, status = 200) => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(corpo), { status }));
    vi.stubGlobal("fetch", fetchMock);
    return fetchMock;
  };
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("manda só o processo, os blocos e o caso, e devolve a rodada conferida", async () => {
    const { agenteLigado, pedirRodada } = await carregar();
    const fetchMock = responder(ok);
    expect(agenteLigado()).toBe(true);
    expect(await pedirRodada("atendimento", fluxo, "Quero 30 kits para quinta.")).toEqual({
      delicado: false,
      passos: ok.passos,
    });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://projeto.supabase.co/functions/v1/ai-score");
    expect(JSON.parse(String(init.body))).toEqual({
      acao: "laboratorio",
      cenario: "atendimento",
      fluxo,
      entrada: "Quero 30 kits para quinta.",
    });
  });

  it("limite, resposta incompleta, erro do servidor e rede fora viram mensagem, nunca uma rodada pela metade", async () => {
    const { pedirRodada } = await carregar();
    const pedir = () => pedirRodada("atendimento", fluxo, "Quero 30 kits para quinta.");
    responder({ status: "limite" });
    expect(await pedir()).toBe("limite");
    responder({ status: "indisponivel" });
    expect(await pedir()).toBe("falhou");
    responder({ ...ok, passos: { classificar: "a" } });
    expect(await pedir()).toBe("falhou");
    responder({ erro: "pedido" }, 400);
    expect(await pedir()).toBe("falhou");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("rede")));
    expect(await pedir()).toBe("falhou");
  });

  it("sem o Supabase configurado, a bancada não oferece o agente e nada vai para a rede", async () => {
    const { agenteLigado, pedirRodada } = await carregar(false);
    const fetchMock = responder(ok);
    expect(agenteLigado()).toBe(false);
    expect(await pedirRodada("atendimento", fluxo, "Quero 30 kits para quinta.")).toBe("falhou");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
