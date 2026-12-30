import { expect, test, type Page } from "@playwright/test";
import { contato } from "@/content/contato";
import { formacaoPorSlug, formatos } from "@/content/formacoes";
import { mensagemFormacao } from "@/content/formacoes-mensagens";
import { linkPedido, mensagemComDados } from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

const c = contato;
const lideres = formacaoPorSlug("ia-para-lideres")!;
const DADOS = {
  nome: "Pessoa Teste",
  email: "Pessoa@Empresa.com.br",
  whatsapp: "(11) 99999-0000",
  empresa: "Empresa Teste",
  cargo: "Gerente",
  cidade: "Campinas",
};

/** O site builda com o Supabase configurado (produção e CI) ou sem ele (modo demonstração). */
async function modo(page: Page) {
  await page.goto("/ai-score/");
  return page.locator("main").getAttribute("data-ai-score-modo");
}

async function preencher(page: Page, dados: Partial<typeof DADOS> = DADOS) {
  for (const [campo, valor] of Object.entries(dados))
    await page.getByLabel(c.campos[campo as keyof typeof DADOS], { exact: true }).fill(valor);
}

/** Simula a tabela `pedidos` do Supabase e guarda o que o formulário enviou. */
async function simularBanco(page: Page, status: number) {
  const enviados: Array<Record<string, unknown>> = [];
  await page.route("**/rest/v1/site_pedidos", async (rota) => {
    enviados.push(rota.request().postDataJSON() as Record<string, unknown>);
    await rota.fulfill({ status, json: {} });
  });
  return enviados;
}

test.describe("formulário de contato: vaga, lista de espera e proposta", () => {
  test("o botão de uma formação abre o formulário com a formação e o formato já escolhidos", async ({ page }) => {
    await page.goto("/formacoes/ia-para-lideres/");
    await page.locator("a[data-cta='lista-ia-para-lideres-turma-aberta']").click();
    await expect(page).toHaveURL(/\/contato\/\?tipo=lista&formacao=ia-para-lideres&formato=turma-aberta/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.tipos.lista.titulo);
    await expect(page.getByLabel(c.campos.interesse)).toHaveValue("ia-para-lideres");
    await expect(page.locator("main")).toContainText(`${c.formato}: ${formatos["turma-aberta"].nome}`);
    await expect(page.locator("meta[name='robots']")).toHaveAttribute("content", /noindex/);
  });

  test("cada pedido tem o próprio título e botão; sem tipo, é a lista de espera", async ({ page }) => {
    for (const tipo of ["vaga", "lista", "empresa"] as const) {
      await page.goto(linkPedido(tipo));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.tipos[tipo].titulo);
      await expect(page.getByRole("button", { name: c.tipos[tipo].enviar })).toBeVisible();
    }
    await page.goto("/contato/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(c.tipos.lista.titulo);
    await expect(page.getByLabel(c.campos.interesse)).toHaveValue("");
  });

  test("sem preencher, mostra os erros, leva o foco ao primeiro campo e não envia nada", async ({ page }) => {
    const enviados = await simularBanco(page, 201);
    await page.goto(linkPedido("lista"));
    await page.getByRole("button", { name: c.tipos.lista.enviar }).click();
    await expect(page.getByLabel(c.campos.nome, { exact: true })).toBeFocused();
    await expect(page.getByText(c.erros.nome)).toBeVisible();
    await expect(page.getByText(c.erros.email)).toBeVisible();
    await expect(page.getByText(c.erros.obrigatorio)).toHaveCount(3);
    await expect(page.getByText(c.erros.interesse)).toBeVisible();
    await expect(page.getByText(c.erros.consentimento)).toBeVisible();
    // O WhatsApp é opcional, mas quando vem precisa ter DDD.
    await preencher(page, { ...DADOS, whatsapp: "123" });
    await page.getByLabel(c.campos.interesse).selectOption("nao-sei");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: c.tipos.lista.enviar }).click();
    await expect(page.getByText(c.erros.whatsapp)).toBeVisible();
    await expect(page.getByLabel(c.campos.whatsapp, { exact: true })).toBeFocused();
    expect(enviados).toEqual([]);
  });

  test("com o banco respondendo: grava o pedido e confirma, com o WhatsApp como passo opcional", async ({ page }) => {
    test.skip((await modo(page)) !== "producao", "sem Supabase configurado não há gravação");
    const enviados = await simularBanco(page, 201);
    const de = "lista-ia-para-lideres-turma-aberta-marco-topo";
    await page.goto(linkPedido("vaga", { formacao: lideres.slug, formato: "turma-aberta", de }));
    await preencher(page);
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: c.tipos.vaga.enviar }).click();

    const aviso = page.locator("[data-pedido='recebido']");
    await expect(aviso.getByRole("heading", { name: c.recebido.titulo })).toBeFocused();
    await expect(aviso).toContainText(c.recebido.texto);
    await expect(page.locator("form")).toHaveCount(0);
    const whatsapp = aviso.locator("a[data-cta='contato-whatsapp']");
    await expect(whatsapp).toHaveText(new RegExp(c.recebido.botao));
    await expect(whatsapp).toHaveAttribute(
      "href",
      waUrl(`${mensagemFormacao(lideres, "turma-aberta")} ${c.mensagens.enviado}`),
    );

    expect(enviados).toHaveLength(1);
    expect(enviados[0]).toMatchObject({
      tipo: "vaga",
      nome: DADOS.nome,
      email: "pessoa@empresa.com.br",
      whatsapp: "5511999990000",
      empresa: DADOS.empresa,
      cargo: DADOS.cargo,
      cidade: DADOS.cidade,
      interesse: lideres.slug,
      formato: "turma-aberta",
    });
    expect(enviados[0].id).toMatch(/^[0-9a-f-]{36}$/);
    expect((enviados[0].origem as { botao?: string }).botao).toBe(de);
    // Status e datas são do servidor: o formulário não manda.
    expect(Object.keys(enviados[0])).not.toContain("criado_em");
  });

  test("sem resposta do banco: o pedido segue pelo WhatsApp com os dados, e dá para tentar de novo", async ({
    page,
  }) => {
    await simularBanco(page, 503);
    await page.goto(linkPedido("empresa", { de: "empresa-topo" }));
    await preencher(page, { ...DADOS, whatsapp: "" });
    await page.getByLabel(c.campos.interesse).selectOption("nao-sei");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: c.tipos.empresa.enviar }).click();

    const aviso = page.locator("[data-pedido='falhou']");
    await expect(aviso.getByRole("heading", { name: c.falhou.titulo })).toBeFocused();
    const href = (await aviso.locator("a[data-cta='contato-whatsapp-dados']").getAttribute("href"))!;
    const { nome, empresa, cargo, cidade } = DADOS;
    expect(href).toBe(
      waUrl(
        mensagemComDados(c.mensagens.empresa, {
          nome,
          empresa,
          cargo,
          cidade,
          email: "pessoa@empresa.com.br",
        }),
      ),
    );
    // Voltar ao formulário mantém o que a pessoa escreveu.
    await aviso.getByRole("button", { name: c.falhou.tentar }).click();
    await expect(page.getByLabel(c.campos.nome, { exact: true })).toHaveValue(DADOS.nome);
    await expect(page.getByLabel(c.campos.interesse)).toHaveValue("nao-sei");
  });
});
