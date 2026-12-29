import { describe, expect, it } from "vitest";
import { contato } from "@/content/contato";
import { formacoes, formatos } from "@/content/formacoes";
import { mensagemFormacao } from "@/content/formacoes-mensagens";
import {
  type CatalogoPedido,
  lerPedido,
  linkPedido,
  mensagemComDados,
  mensagemPedido,
  pedidoDaOferta,
} from "@/lib/pedidos";
import { waUrl } from "@/lib/whatsapp";

const lideres = formacoes.lista.find((f) => f.slug === "ia-para-lideres")!;
const catalogo: CatalogoPedido = {
  formacoes: formacoes.lista.map(({ slug, nome }) => ({ slug, nome })),
  formatos: Object.fromEntries(Object.entries(formatos).map(([id, f]) => [id, f.nome])),
};

describe("pedidos do site (formulário de contato)", () => {
  it("o link do botão volta inteiro na leitura do endereço", () => {
    const link = linkPedido("vaga", {
      formacao: lideres.slug,
      formato: "turma-aberta",
      de: "lista-ia-para-lideres-topo",
    });
    expect(link).toBe(
      "/contato/?tipo=vaga&formacao=ia-para-lideres&formato=turma-aberta&de=lista-ia-para-lideres-topo",
    );
    expect(lerPedido(link.split("?")[1], catalogo)).toEqual({
      tipo: "vaga",
      formacao: "ia-para-lideres",
      formato: "turma-aberta",
      de: "lista-ia-para-lideres-topo",
    });
    expect(linkPedido("empresa")).toBe("/contato/?tipo=empresa");
  });

  it("sem tipo é lista de espera, e o que o site não conhece fica de fora", () => {
    expect(lerPedido("", catalogo)).toEqual({ tipo: "lista", formacao: undefined, formato: undefined, de: undefined });
    expect(lerPedido("?tipo=outro&formacao=nao-existe&formato=toString&de=<script>", catalogo)).toEqual({
      tipo: "lista",
      formacao: undefined,
      formato: undefined,
      de: undefined,
    });
  });

  it("proposta e lista de espera passam pelo formulário; aula aberta e oficina online seguem no WhatsApp", () => {
    expect(pedidoDaOferta(lideres, "in-company", "x")).toBe(
      linkPedido("empresa", { formacao: lideres.slug, formato: "in-company", de: "x" }),
    );
    for (const formato of ["turma-aberta", "oficina"] as const)
      expect(pedidoDaOferta(lideres, formato, "x")).toBe(
        linkPedido("lista", { formacao: lideres.slug, formato, de: "x" }),
      );
    for (const formato of ["aula-aberta", "online"] as const)
      expect(pedidoDaOferta(lideres, formato, "x")).toBe(waUrl(mensagemFormacao(lideres, formato)));
  });

  it("a mensagem do WhatsApp é a da formação escolhida ou a geral do tipo", () => {
    expect(mensagemPedido("lista", lideres, "oficina")).toBe(mensagemFormacao(lideres, "oficina"));
    expect(mensagemPedido("empresa", lideres, "oficina")).toBe(mensagemFormacao(lideres, "in-company"));
    expect(mensagemPedido("lista")).toBe(contato.mensagens.lista);
    expect(mensagemPedido("vaga")).toBe(contato.mensagens.lista);
    expect(mensagemPedido("empresa")).toBe(contato.mensagens.empresa);
  });

  it("sem resposta do banco, a mensagem leva os dados preenchidos, um por linha", () => {
    const texto = mensagemComDados("Olá!", {
      nome: "Pessoa Teste",
      email: "pessoa@empresa.com.br",
      empresa: "Empresa Teste",
      cargo: "Gerente",
      cidade: "Campinas",
    });
    expect(texto.split("\n")).toEqual([
      "Olá!",
      "",
      "Nome: Pessoa Teste",
      "Empresa: Empresa Teste",
      "Cargo: Gerente",
      "Cidade: Campinas",
      "E-mail: pessoa@empresa.com.br",
    ]);
  });

  it("os três pedidos têm título, texto e botão; nada de prazo de resposta nem de valor", () => {
    for (const t of Object.values(contato.tipos)) {
      expect(t.titulo.length).toBeGreaterThan(5);
      expect(t.lead.length).toBeGreaterThan(20);
      expect(t.enviar.length).toBeGreaterThan(5);
    }
    const tudo = JSON.stringify(contato);
    expect(tudo).not.toMatch(/R\$|\d+\s*(horas?|dias?)\b|—/);
    expect(contato.consentimento.link.href).toBe("/privacidade/");
  });
});
