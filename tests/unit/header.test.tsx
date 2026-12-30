import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

let rotaAtual = "/";
vi.mock("next/navigation", () => ({ usePathname: () => rotaAtual }));

import { Header } from "@/components/layout/Header";

const renderHeader = (rota: string) => {
  rotaAtual = rota;
  return render(<Header />);
};
const principal = () => screen.getByRole("navigation", { name: "Principal" });

describe("Header", () => {
  it("é sticky e carvão em todas as páginas", () => {
    for (const rota of ["/", "/agentes-de-ia/", "/solucoes/governance/"]) {
      const { container, unmount } = renderHeader(rota);
      const header = container.querySelector("header")!;
      expect(header.getAttribute("data-tom")).toBe("carvao");
      expect(header.className).toContain("sticky");
      unmount();
    }
  });

  it("tem as seis páginas no menu e o botão do RESET AI Score ao lado, fora dele, visível em qualquer largura", () => {
    const { container } = renderHeader("/");
    const links = Array.from(principal().querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(links).toEqual(["/formacoes", "/solucoes", "/agentes-de-ia", "/mentorias", "/agenda", "/sobre"]);
    const botao = container.querySelector("header a[data-cta='menu']")!;
    expect(botao.getAttribute("href")).toBe("/ai-score");
    expect(botao.getAttribute("aria-label")).toBe("Descubra seu AI Score");
    // O botão não depende do menu: não fica dentro da navegação que some no celular.
    expect(principal().contains(botao)).toBe(false);
    expect(botao.className).not.toMatch(/(^|\s)hidden(\s|$)/);
  });

  it("marca a página ativa, inclusive em subpáginas e com barra final", () => {
    renderHeader("/solucoes/agent-factory/");
    expect(principal().querySelector("a[href='/solucoes']")!.getAttribute("aria-current")).toBe("true");
    expect(principal().querySelector("a[href='/formacoes']")!.getAttribute("aria-current")).toBeNull();
  });

  it("na home nenhum item do menu fica ativo; numa formação, Formações fica", () => {
    const { unmount } = renderHeader("/");
    expect(principal().querySelectorAll("[aria-current]")).toHaveLength(0);
    unmount();
    renderHeader("/formacoes/ia-para-lideres/");
    expect(principal().querySelector("a[href='/formacoes']")!.getAttribute("aria-current")).toBe("true");
  });

  it("o menu do celular abre e fecha pelo botão e pelo Esc", () => {
    renderHeader("/");
    const botao = screen.getByRole("button", { name: "Menu" });
    const painel = document.getElementById("menu-mobile")!;
    expect(botao.getAttribute("aria-expanded")).toBe("false");
    expect(painel.hidden).toBe(true);
    fireEvent.click(botao);
    expect(botao.getAttribute("aria-expanded")).toBe("true");
    expect(painel.hidden).toBe(false);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(botao.getAttribute("aria-expanded")).toBe("false");
  });
});
