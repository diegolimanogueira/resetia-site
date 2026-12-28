import { expect, test } from "@playwright/test";
import { criador } from "@/content/prompt";
import { achados, blocoPorId, cenarioPorId, simulador } from "@/content/simulador";
import { abrirEm, montarPrompt, pedidoInicial } from "@/lib/prompt";
import { bancadaInicial, mensagemFluxo, preencher, promptDoAgente, remover } from "@/lib/simulador";
import { waUrl } from "@/lib/whatsapp";

const r = simulador.rotulos;
const t = simulador.rodar;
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
