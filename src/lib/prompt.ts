import { type AreaId, type ParteId, areas, criador, formatos, regras, tons } from "@/content/prompt";

/** O que a pessoa escolheu no criador de prompt. */
export interface Pedido {
  area: AreaId;
  tarefa: string;
  contexto: string;
  tom: string;
  formato: string;
  regras: string[];
}

/** A partir de quantos caracteres o contexto conta como escrito. */
const CONTEXTO_MINIMO = 40;

const areaDe = (id: AreaId) => areas.find((a) => a.id === id)!;

/** A tarefa escolhida; se a área mudou e a tarefa não é dela, vale a primeira da área. */
export const tarefaDe = (p: Pedido) =>
  areaDe(p.area).tarefas.find((t) => t.id === p.tarefa) ?? areaDe(p.area).tarefas[0]!;

export const pedidoInicial = (): Pedido => ({
  area: areas[0]!.id,
  tarefa: areas[0]!.tarefas[0]!.id,
  contexto: "",
  tom: tons[0]!.id,
  formato: formatos[0]!.id,
  regras: regras.filter((r) => r.padrao).map((r) => r.id),
});

/** Monta o prompt em seções: papel, contexto, tarefa, como fazer, formato, regras e o lugar do material. */
export function montarPrompt(p: Pedido) {
  const s = criador.secoes;
  const t = tarefaDe(p);
  const texto = (lista: { id: string; texto: string }[], id: string) => lista.find((o) => o.id === id)?.texto ?? "";
  const marcadas = regras.filter((r) => p.regras.includes(r.id)).map((r) => `- ${r.texto}`);
  const secoes: [string, string][] = [
    [s.papel, t.papel],
    [s.contexto, p.contexto.trim() || criador.semContexto],
    [s.tarefa, t.tarefa],
    [s.passos, t.passos.map((passo, i) => `${i + 1}. ${passo}`).join("\n")],
    [s.formato, [texto(formatos, p.formato), texto(tons, p.tom), criador.idioma].filter(Boolean).join(" ")],
    ...(marcadas.length ? [[s.regras, marcadas.join("\n")] as [string, string]] : []),
    [s.material, `"""\n${criador.material.replace("{material}", t.material)}\n"""`],
  ];
  return secoes.map(([titulo, corpo]) => `# ${titulo}\n${corpo}`).join("\n\n");
}

/** As seis partes de um bom prompt e quais já estão prontas. Papel, tarefa, formato e material vêm da escolha. */
export function anatomia(p: Pedido): { id: ParteId; pronta: boolean }[] {
  const pronta: Record<ParteId, boolean> = {
    papel: true,
    contexto: p.contexto.trim().length >= CONTEXTO_MINIMO,
    tarefa: true,
    formato: true,
    regras: p.regras.length > 0,
    material: true,
  };
  return (Object.keys(pronta) as ParteId[]).map((id) => ({ id, pronta: pronta[id] }));
}

/** Abre a ferramenta com o prompt já escrito na caixa de mensagem. */
export const abrirEm = {
  claude: (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`,
  chatgpt: (prompt: string) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`,
};
