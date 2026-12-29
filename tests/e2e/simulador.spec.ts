import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";
import { criador } from "@/content/prompt";
import { achados, blocoPorId, cenarioPorId, simulador } from "@/content/simulador";
import { abrirEm, montarPrompt, pedidoInicial } from "@/lib/prompt";
import { bancadaInicial, mensagemFluxo, preencher, promptDoAgente, remover } from "@/lib/simulador";
import { waUrl } from "@/lib/whatsapp";

const r = simulador.rotulos;
const t = simulador.rodar;
const a = simulador.agente;
const atendimento = cenarioPorId("atendimento");
const nome = (id: Parameters<typeof blocoPorId>[0]) => blocoPorId(id).nome;

test.describe("Laboratório: construtor de fluxo", () => {
  test("roda um caso passo a passo, para na aprovação e fecha dizendo quem fez o quê", async ({ page }) => {
    await page.goto("/simulador/");
    const bancada = page.locator("#fluxo [data-bancada]");
    const registro = bancada.locator("[data-registro]");
    await expect(bancada.locator("[data-bloco]")).toHaveCount(atendimento.fluxo.length);
    await expect(bancada.locator("[data-diagnostico]")).toContainText(r.pronto);

    await bancada.getByRole("button", { name: t.botao }).click();
    // Para na aprovação: os passos do agente já saíram, a entrega ainda não.
    await expect(bancada.getByRole("button", { name: t.aprovar })).toBeVisible();
    await expect(registro).toContainText(atendimento.casos[0]!.saidas.redigir!);
    await expect(registro.locator("[data-passo]")).toHaveCount(atendimento.fluxo.indexOf("aprovar") + 1);
    await expect(bancada.locator("[data-bloco='aprovar']")).toHaveAttribute("data-estado", "espera");
    await expect(bancada.locator("[data-bloco='responder']")).toHaveAttribute("data-estado", "aguarda");

    await bancada.getByRole("button", { name: t.aprovar }).click();
    await expect(bancada.locator("[data-fim='certo']")).toContainText("3 passos do agente, 1 passo de pessoas");
    await expect(registro.locator("[data-passo]")).toHaveCount(atendimento.fluxo.length);
    await expect(registro).toContainText(atendimento.casos[0]!.saidas.registrar!);
    await expect(bancada.locator("[data-bloco='registrar']")).toHaveAttribute("data-estado", "feito");
  });

  test("o diagnóstico acompanha o fluxo e o caso delicado sem pessoa sai com alerta", async ({ page }) => {
    await page.goto("/simulador/");
    const bancada = page.locator("#fluxo [data-bancada]");
    const diagnostico = bancada.locator("[data-diagnostico]");

    await bancada.getByRole("button", { name: preencher(r.remover, { nome: nome("aprovar") }) }).click();
    await expect(diagnostico).toContainText(achados["sem-pessoa"].texto);
    await bancada.getByRole("button", { name: atendimento.casos[1]!.nome }).click();
    await bancada.getByRole("button", { name: t.botao }).click();
    await expect(bancada.locator("[data-fim='semPessoa']")).toContainText(t.fim.delicadoSemPessoa);

    // Põe a aprovação de volta, logo depois do texto: o alerta some e a simulação recomeça do zero.
    await bancada.getByRole("button", { name: preencher(r.adicionarDepois, { nome: nome("redigir") }) }).click();
    await bancada.locator("[data-opcao='aprovar']").click();
    await expect(diagnostico).toContainText(r.pronto);
    await expect(bancada.locator("[data-fim]")).toHaveCount(0);
    await expect(bancada.locator("[data-bloco]").nth(4)).toHaveAttribute("data-bloco", "aprovar");

    // Sem gatilho não roda; o topo oferece só gatilhos.
    await bancada.getByRole("button", { name: preencher(r.remover, { nome: nome("whatsapp") }) }).click();
    await expect(diagnostico).toContainText(achados["sem-gatilho"].texto);
    await expect(bancada.getByRole("button", { name: t.botao })).toBeDisabled();
    await bancada.getByRole("button", { name: r.escolherGatilho }).click();
    await expect(bancada.locator("[data-opcao]")).toHaveCount(5);
    await bancada.locator("[data-opcao='email']").click();
    await expect(bancada.locator("[data-bloco]").first()).toHaveAttribute("data-bloco", "email");
    await expect(bancada.getByRole("button", { name: t.botao })).toBeEnabled();

    // Montar do zero e voltar ao modelo.
    await bancada.getByRole("button", { name: r.limpar }).click();
    await expect(bancada.locator("[data-bloco]")).toHaveCount(0);
    await expect(diagnostico).toContainText(achados.vazio.texto);
    await bancada.getByRole("button", { name: r.restaurar }).click();
    await expect(bancada.locator("[data-bloco]")).toHaveCount(atendimento.fluxo.length);
  });

  test("o prompt do agente, a conta de tempo e a mensagem do WhatsApp mudam junto com o fluxo", async ({ page }) => {
    await page.goto("/simulador/");
    const bancada = page.locator("#fluxo [data-bancada]");
    const enviar = bancada.locator("a[data-cta='simulador-pagina']");
    await expect(enviar).toHaveAttribute("href", waUrl(mensagemFluxo(bancadaInicial())));

    await bancada.getByRole("tab", { name: r.abas.tempo }).click();
    const resultado = bancada.locator("[data-resultado]");
    await expect(resultado).toContainText("110 h");
    await expect(resultado).toContainText("120 h");
    await bancada.getByLabel(simulador.tempo.vezes).fill("60");
    await bancada.getByRole("textbox", { name: nome("redigir"), exact: true }).fill("20");
    await expect(resultado).toContainText("34 h");
    await bancada.getByLabel(simulador.tempo.vezes).fill("");
    await expect(resultado).toContainText(simulador.tempo.vazio);
    await bancada.getByLabel(simulador.tempo.vezes).fill("60");

    await bancada.getByRole("button", { name: preencher(r.remover, { nome: nome("classificar") }) }).click();
    const depois = { ...bancadaInicial(), fluxo: remover(atendimento.fluxo, "classificar"), vezes: 60 };
    await expect(enviar).toHaveAttribute("href", waUrl(mensagemFluxo({ ...depois, minutos: { redigir: 20 } })));

    await bancada.getByRole("tab", { name: r.abas.prompt }).click();
    await bancada.getByLabel(simulador.prompt.empresa).fill("Padaria Modelo");
    await expect(bancada.locator("[data-prompt]")).toHaveText(`${promptDoAgente(depois, "Padaria Modelo")}\n`);
  });

  test("trocar de processo troca o fluxo, os casos e o prompt", async ({ page }) => {
    await page.goto("/simulador/");
    const bancada = page.locator("#fluxo [data-bancada]");
    const documentos = cenarioPorId("documentos");
    await bancada.getByRole("button", { name: documentos.nome }).click();
    await expect(bancada.locator("[data-bloco]")).toHaveCount(documentos.fluxo.length);
    await expect(bancada.locator("[data-bloco]").first()).toHaveAttribute("data-bloco", "arquivo");
    await bancada.getByRole("button", { name: documentos.casos[1]!.nome }).click();
    await bancada.getByRole("button", { name: t.botao }).click();
    // Sem bloco de aprovação o fluxo vai até o fim sozinho; a diferença para na pessoa que trata a exceção.
    await expect(bancada.locator("[data-fim='comPessoa']")).toContainText(t.fim.delicadoComPessoa);
    await expect(bancada.locator("[data-registro]")).toContainText(documentos.casos[1]!.saidas.excecao!);
  });

  test("na home fica só a bancada de montar e rodar, com o link para o laboratório", async ({ page }) => {
    await page.goto("/");
    const secao = page.locator("#simulador");
    await expect(secao.locator("[data-bloco]")).toHaveCount(atendimento.fluxo.length);
    await expect(secao.getByRole("tab")).toHaveCount(0);
    await expect(secao.locator("a[data-cta='simulador-home']")).toHaveAttribute(
      "href",
      waUrl(mensagemFluxo(bancadaInicial(), false)),
    );
    await secao.getByRole("button", { name: t.botao }).click();
    await secao.getByRole("button", { name: t.ajustar }).click();
    await expect(secao.locator("[data-registro]")).toContainText(t.ajustado);
    await expect(secao.locator("[data-fim='certo']")).toBeVisible();
    await secao.getByRole("link", { name: simulador.home.link.label }).click();
    await expect(page).toHaveURL(/\/simulador\/$/);
  });
});

test.describe("Laboratório: criador de prompt", () => {
  test("monta o prompt com a tarefa, o contexto e as regras, e leva para o Claude ou o ChatGPT", async ({ page }) => {
    await page.goto("/simulador/");
    const criadorTela = page.locator("#prompt [data-criador]");
    const prompt = criadorTela.locator("[data-prompt]");
    const pedido = pedidoInicial();
    await expect(prompt).toHaveText(`${montarPrompt(pedido)}\n`);
    await expect(criadorTela.locator("[data-parte='contexto']")).toHaveAttribute("data-pronta", "false");
    await expect(criadorTela.locator("[data-contagem]")).toHaveText("5 de 6 partes prontas");

    await criadorTela.getByRole("button", { name: "Liderança" }).click();
    await criadorTela.getByRole("button", { name: "Preparar uma decisão" }).click();
    const contexto = "Rede de clínicas com 4 unidades. Precisamos decidir se abrimos a quinta neste ano.";
    await criadorTela.getByLabel(criador.campos.contexto).fill(contexto);
    await criadorTela.getByRole("button", { name: "Tabela" }).click();
    await criadorTela.getByRole("button", { name: "Formal" }).click();
    await criadorTela.getByRole("button", { name: "Perguntar antes" }).click();
    await criadorTela.getByRole("button", { name: "Dar duas versões" }).click();

    const esperado = montarPrompt({
      area: "lideranca",
      tarefa: "decisao",
      contexto,
      tom: "formal",
      formato: "tabela",
      regras: ["nao-inventar", "simples", "versoes"],
    });
    await expect(prompt).toHaveText(`${esperado}\n`);
    await expect(criadorTela.locator("[data-contagem]")).toHaveText("6 de 6 partes prontas");
    const claude = criadorTela.getByRole("link", { name: criador.acoes.claude });
    await expect(claude).toHaveAttribute("href", abrirEm.claude(esperado));
    await expect(claude).toHaveAttribute("target", "_blank");
    await expect(criadorTela.getByRole("link", { name: criador.acoes.chatgpt })).toHaveAttribute(
      "href",
      abrirEm.chatgpt(esperado),
    );
  });
});

// O build do CI aponta para um Supabase fictício: o teste responde no lugar da função do agente.
test.describe("Laboratório: agente de verdade", () => {
  const caso = "Oi, quero 30 kits para a reunião de quinta. Vocês entregam no centro?";
  const passos = {
    classificar: "Pedido de orçamento de 30 kits para quinta.",
    consultar: "A base confirma a entrega na cidade e o pedido mínimo de 20 kits.",
    redigir: "Olá! Entregamos sim. Para quinta, preciso fechar o pedido até terça.",
  };

  /** Responde pela função e guarda o que o site mandou. */
  async function funcao(page: Page, corpo: unknown, status = 200) {
    const pedidos: unknown[] = [];
    await page.route("**/functions/v1/ai-score", async (rota) => {
      pedidos.push(rota.request().postDataJSON());
      await rota.fulfill({ status, json: corpo });
    });
    return pedidos;
  }
  async function escrever(page: Page, texto: string) {
    await page.goto("/simulador/");
    const bancada = page.locator("#fluxo [data-bancada]");
    const pilula = bancada.getByRole("button", { name: a.pilula });
    // Build local sem as envs do Supabase: a bancada não oferece o agente. No CI ele tem de estar lá.
    if (process.env.CI) await expect(pilula).toBeVisible();
    test.skip((await pilula.count()) === 0, "build sem Supabase: a bancada não oferece o agente de verdade");
    await pilula.click();
    await bancada.getByLabel(a.rotulo).fill(texto);
    return bancada;
  }

  test("o caso escrito vai para o agente, e os passos dele aparecem no fluxo com a aprovação no meio", async ({
    page,
  }) => {
    const pedidos = await funcao(page, { status: "ok", delicado: true, passos });
    const bancada = await escrever(page, caso);
    const registro = bancada.locator("[data-registro]");
    await expect(bancada).toContainText(a.privacidade);
    await bancada.getByText(a.base.titulo).click();
    await expect(bancada).toContainText(atendimento.base[1]!);

    // Com o caso na tela, antes de rodar: sem problema grave de acessibilidade no campo e na base aberta.
    const axe = await new AxeBuilder({ page }).include("#fluxo").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(axe.violations.filter((v) => ["serious", "critical"].includes(v.impact ?? "")).map((v) => v.id)).toEqual([]);

    await bancada.getByRole("button", { name: a.botao, exact: true }).click();
    await expect(bancada.getByRole("button", { name: t.aprovar })).toBeVisible();
    await expect(registro).toContainText(passos.classificar);
    await expect(registro).toContainText(passos.redigir);
    // Só o processo, os blocos e o caso saem do navegador.
    expect(pedidos).toEqual([{ acao: "laboratorio", cenario: "atendimento", fluxo: atendimento.fluxo, entrada: caso }]);

    await bancada.getByRole("button", { name: t.aprovar }).click();
    // O agente marcou o caso como delicado, e o fluxo modelo tem uma pessoa antes da entrega.
    await expect(bancada.locator("[data-fim='comPessoa']")).toContainText(t.fim.delicadoComPessoa);
    await expect(registro.locator("[data-passo='responder']")).toContainText(nome("responder"));
    await expect(bancada.locator("[data-aviso]")).toHaveText(a.aviso);

    // Mudar o fluxo zera a rodada: o que o agente escreveu era para o fluxo anterior.
    await bancada
      .locator("[data-bloco='aprovar']")
      .getByRole("button", { name: /Remover/ })
      .click();
    await expect(registro.locator("[data-passo]")).toHaveCount(0);
    await expect(bancada.getByLabel(a.rotulo)).toHaveValue(caso);
  });

  test("caso curto não sai do navegador; limite e falha viram aviso, e os exemplos continuam rodando", async ({
    page,
  }) => {
    let resposta: { corpo: unknown; status: number } = { corpo: { status: "limite" }, status: 200 };
    const pedidos: unknown[] = [];
    await page.route("**/functions/v1/ai-score", async (rota) => {
      pedidos.push(rota.request().postDataJSON());
      await rota.fulfill({ status: resposta.status, json: resposta.corpo });
    });
    const bancada = await escrever(page, "Oi");
    const rodar = bancada.getByRole("button", { name: a.botao, exact: true });

    await rodar.click();
    await expect(bancada.locator("[data-agente='curto']")).toHaveText(a.curto);
    expect(pedidos).toHaveLength(0);

    await bancada.getByLabel(a.rotulo).fill(caso);
    await rodar.click();
    await expect(bancada.locator("[data-agente='limite']")).toHaveText(a.limite);

    resposta = { corpo: { erro: "interno" }, status: 500 };
    await rodar.click();
    await expect(bancada.locator("[data-agente='falhou']")).toHaveText(a.falhou);
    await expect(bancada.locator("[data-registro] [data-passo]")).toHaveCount(0);

    // Resposta pela metade também é falha: ninguém vê uma rodada incompleta.
    resposta = { corpo: { status: "ok", delicado: false, passos: { classificar: "Só um passo." } }, status: 200 };
    await rodar.click();
    await expect(bancada.locator("[data-agente='falhou']")).toBeVisible();
    expect(pedidos).toHaveLength(3);

    await bancada.getByRole("button", { name: atendimento.casos[0]!.nome }).click();
    await bancada.getByRole("button", { name: t.botao, exact: true }).click();
    await expect(bancada.locator("[data-registro]")).toContainText(atendimento.casos[0]!.saidas.classificar!);
    await expect(bancada.locator("[data-aviso]")).toHaveText(t.aviso);
  });

  test("na home a bancada fica só com os casos de exemplo", async ({ page }) => {
    await page.goto("/");
    const bancada = page.locator("#simulador [data-bancada]");
    await expect(bancada.getByRole("button", { name: atendimento.casos[0]!.nome })).toBeVisible();
    await expect(bancada.getByRole("button", { name: a.pilula })).toHaveCount(0);
  });
});
