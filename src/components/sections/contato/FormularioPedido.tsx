"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Botao, BotaoAcao } from "@/components/ui/botao";
import { Campo, Marcador, classesEntrada } from "@/components/ui/campo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { LinkSeta } from "@/components/ui/link-seta";
import { contato as c } from "@/content/contato";
import { emailValido, normalizarWhatsapp } from "@/lib/ai-score/contato";
import { track } from "@/lib/analytics";
import { enviarPedido } from "@/lib/pedido-envio";
import { type CatalogoPedido, lerPedido, mensagemComDados, mensagemPedido } from "@/lib/pedidos";
import { reenviarPendentes } from "@/lib/supabase";
import { waUrl } from "@/lib/whatsapp";

type Texto = "nome" | "email" | "whatsapp" | "empresa" | "cargo" | "cidade";
type Erros = Partial<Record<Texto | "interesse" | "consentimento", string>>;
const vazio: Record<Texto, string> = { nome: "", email: "", whatsapp: "", empresa: "", cargo: "", cidade: "" };
/** Ordem dos campos na tela: o foco vai para o primeiro com erro. */
const ORDEM = ["nome", "email", "whatsapp", "empresa", "cargo", "cidade", "interesse", "consentimento"] as const;
const NAO_SEI = "nao-sei";

const semAssinatura = () => () => {};
const lerBusca = () => window.location.search;

/**
 * Formulário de /contato/: sete campos, a autorização e o envio. O tipo do pedido, a formação e o formato vêm do
 * endereço (o botão clicado já os informa); no HTML estático a página nasce como lista de espera. As formações e
 * os formatos chegam da página só com slug e nome.
 * Depois do envio mostra a confirmação, com o WhatsApp como passo opcional. Se o banco não respondeu, o WhatsApp
 * vira o caminho do pedido, com os dados na mensagem.
 */
export function FormularioPedido({ catalogo }: { catalogo: CatalogoPedido }) {
  const busca = useSyncExternalStore(semAssinatura, lerBusca, () => "");
  const pedido = useMemo(() => lerPedido(busca, catalogo), [busca, catalogo]);
  const t = c.tipos[pedido.tipo];

  const [campos, setCampos] = useState(vazio);
  const [escolha, setEscolha] = useState<string | null>(null);
  const interesse = escolha ?? pedido.formacao ?? "";
  const [aceite, setAceite] = useState(false);
  const [erros, setErros] = useState<Erros>({});
  const [fase, setFase] = useState<"formulario" | "enviando" | "recebido" | "falhou">("formulario");
  const aviso = useRef<HTMLHeadingElement>(null);

  // Pedido que ficou na fila por instabilidade em outra visita.
  useEffect(() => void reenviarPendentes(), []);
  useEffect(() => {
    if (fase === "recebido" || fase === "falhou") aviso.current?.focus();
  }, [fase]);

  const campo = (id: Texto) => ({
    id: `pedido-${id}`,
    rotulo: c.campos[id],
    value: campos[id],
    erro: erros[id],
    onChange: (e: { target: { value: string } }) => setCampos((atual) => ({ ...atual, [id]: e.target.value })),
  });

  const formacao = catalogo.formacoes.find((f) => f.slug === interesse);
  const mensagem = mensagemPedido(pedido.tipo, formacao, pedido.formato);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    const d = Object.fromEntries(Object.entries(campos).map(([k, v]) => [k, v.trim()])) as Record<Texto, string>;
    const encontrados: Erros = {
      nome: d.nome.length >= 2 ? undefined : c.erros.nome,
      email: emailValido(d.email) ? undefined : c.erros.email,
      whatsapp: d.whatsapp && !normalizarWhatsapp(d.whatsapp) ? c.erros.whatsapp : undefined,
      empresa: d.empresa ? undefined : c.erros.obrigatorio,
      cargo: d.cargo ? undefined : c.erros.obrigatorio,
      cidade: d.cidade ? undefined : c.erros.obrigatorio,
      interesse: interesse ? undefined : c.erros.interesse,
      consentimento: aceite ? undefined : c.erros.consentimento,
    };
    setErros(encontrados);
    const primeiro = ORDEM.find((id) => encontrados[id]);
    if (primeiro) return document.getElementById(`pedido-${primeiro}`)?.focus();

    setFase("enviando");
    const registrado = await enviarPedido({
      tipo: pedido.tipo,
      nome: d.nome,
      email: d.email.toLowerCase(),
      whatsapp: d.whatsapp ? normalizarWhatsapp(d.whatsapp) : null,
      empresa: d.empresa,
      cargo: d.cargo,
      cidade: d.cidade,
      interesse,
      formato: pedido.formato,
      de: pedido.de,
    });
    track("pedido_enviado", { tipo: pedido.tipo, interesse, registrado });
    setFase(registrado ? "recebido" : "falhou");
  }

  return (
    <div className="container-site grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-[80px]">
      <div>
        <Eyebrow>{c.kicker}</Eyebrow>
        <h1 className="display-h2 mb-6">{t.titulo}</h1>
        <p className="text-fg-2 max-w-[480px] text-[18px] leading-[1.7]">{t.lead}</p>
        {pedido.formato ? (
          <p className="border-verde mt-8 border-l-2 pl-4 text-[15px] leading-[1.6]">
            <span className="text-fg-2">{c.formato}: </span>
            <span className="font-semibold">{catalogo.formatos[pedido.formato]}</span>
          </p>
        ) : null}
      </div>

      {fase === "recebido" || fase === "falhou" ? (
        <div role="status" data-pedido={fase} className="border-line bg-painel self-start border p-[24px] md:p-[36px]">
          <h2
            ref={aviso}
            tabIndex={-1}
            className="mb-4 text-[28px] leading-[1.1] font-bold tracking-[-0.025em] outline-none"
          >
            {fase === "recebido" ? c.recebido.titulo : c.falhou.titulo}
          </h2>
          {fase === "recebido" ? (
            <>
              <p className="text-[17px] leading-[1.6]">{c.recebido.texto}</p>
              <p className="text-fg-2 mt-3 mb-7 text-[15px] leading-[1.6]">{c.recebido.apoio}</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Botao
                  href={waUrl(`${mensagem} ${c.mensagens.enviado}`)}
                  origem="contato-whatsapp"
                  variante="secundario"
                  tamanho="sm"
                >
                  {c.recebido.botao}
                </Botao>
                <LinkSeta href={c.recebido.voltar.href} seta="→">
                  {c.recebido.voltar.label}
                </LinkSeta>
              </div>
            </>
          ) : (
            <>
              <p className="text-fg-2 mb-7 text-[17px] leading-[1.6]">{c.falhou.texto}</p>
              <div className="flex flex-wrap gap-3">
                <Botao
                  href={waUrl(mensagemComDados(mensagem, { ...campos, email: campos.email.trim().toLowerCase() }))}
                  origem="contato-whatsapp-dados"
                  tamanho="sm"
                >
                  {c.falhou.botao}
                </Botao>
                <BotaoAcao type="button" variante="secundario" tamanho="sm" onClick={() => setFase("formulario")}>
                  {c.falhou.tentar}
                </BotaoAcao>
              </div>
            </>
          )}
        </div>
      ) : (
        <form
          noValidate
          onSubmit={enviar}
          className="border-line bg-painel grid content-start gap-5 self-start border p-[24px] md:p-[36px]"
        >
          <Campo {...campo("nome")} type="text" autoComplete="name" required maxLength={120} />
          <Campo {...campo("email")} type="email" inputMode="email" autoComplete="email" required maxLength={200} />
          <Campo
            {...campo("whatsapp")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            apoio={c.campos.whatsappApoio}
            maxLength={20}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Campo {...campo("empresa")} type="text" autoComplete="organization" required maxLength={160} />
            <Campo {...campo("cargo")} type="text" autoComplete="organization-title" required maxLength={120} />
          </div>
          <Campo {...campo("cidade")} type="text" autoComplete="address-level2" required maxLength={120} />
          <div>
            <label htmlFor="pedido-interesse" className="mb-2 block text-[14px] font-semibold">
              {c.campos.interesse}
            </label>
            <select
              id="pedido-interesse"
              required
              value={interesse}
              onChange={(e) => setEscolha(e.target.value)}
              aria-invalid={erros.interesse ? true : undefined}
              aria-describedby={erros.interesse ? "pedido-interesse-erro" : undefined}
              className={classesEntrada}
            >
              <option value="">{c.campos.interesseVazio}</option>
              {catalogo.formacoes.map((f) => (
                <option key={f.slug} value={f.slug}>
                  {f.nome}
                </option>
              ))}
              <option value={NAO_SEI}>{c.campos.naoSei}</option>
            </select>
            {erros.interesse ? (
              <p id="pedido-interesse-erro" className="border-fg mt-2 border-l-2 pl-2.5 text-[13px] font-semibold">
                {erros.interesse}
              </p>
            ) : null}
          </div>
          <div>
            <Marcador
              id="pedido-consentimento"
              required
              checked={aceite}
              onChange={(e) => setAceite(e.target.checked)}
              aria-invalid={erros.consentimento ? true : undefined}
              aria-describedby={erros.consentimento ? "pedido-consentimento-erro" : undefined}
              rotulo={
                <>
                  {c.consentimento.antes}{" "}
                  <Link href={c.consentimento.link.href} className="text-fg underline underline-offset-2">
                    {c.consentimento.link.label}
                  </Link>
                  {c.consentimento.depois}
                </>
              }
            />
            {erros.consentimento ? (
              <p id="pedido-consentimento-erro" className="border-fg mt-2 border-l-2 pl-2.5 text-[13px] font-semibold">
                {erros.consentimento}
              </p>
            ) : null}
          </div>
          <BotaoAcao type="submit" disabled={fase === "enviando"} className="w-full sm:w-auto sm:justify-self-start">
            {fase === "enviando" ? c.enviando : t.enviar}
          </BotaoAcao>
        </form>
      )}
    </div>
  );
}
