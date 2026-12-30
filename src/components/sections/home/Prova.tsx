import { Imagem } from "@/components/ui/imagem";
import { clientes } from "@/content/clientes";
import { home } from "@/content/home";

/** Logos no tamanho de referência: a faixa é a prova de que a Reset não é novata (pedido do Diego em 24/12). */
const ESCALA = 1;

/**
 * Quantas vezes a lista se repete na esteira. Cada grupo anda a própria largura e recomeça, então a soma dos
 * outros grupos precisa cobrir a janela: com cinco logos, quatro grupos cobrem até o container mais largo.
 */
const GRUPOS = 4;

/**
 * Faixa de credibilidade logo abaixo do hero: logos dos clientes em cinza, para o verde seguir como único acento,
 * passando em esteira (CSS em globals.css). Só o primeiro grupo é lido por leitores de tela; com movimento
 * reduzido, é o único que aparece, parado.
 */
export function Prova() {
  return (
    <section
      data-tom="escuro"
      aria-label={clientes.faixa}
      className="gutter border-line text-fg border-y bg-(--bg) py-10 md:py-12"
    >
      <div className="container-site flex flex-col items-center gap-x-12 gap-y-6 md:flex-row">
        <p className="eyebrow text-fg shrink-0 text-[12px]">{clientes.faixa}</p>
        <div className="esteira-janela w-full min-w-0 md:flex-1">
          <div className="esteira">
            {Array.from({ length: GRUPOS }, (_, grupo) => (
              <ul
                key={grupo}
                aria-hidden={grupo > 0 ? true : undefined}
                className={grupo > 0 ? "esteira-grupo esteira-copia" : "esteira-grupo"}
              >
                {clientes.lista.map((c) => (
                  <li key={c.id}>
                    <Imagem
                      base={c.logo.base}
                      alt={grupo === 0 ? c.nome : ""}
                      width={Math.round(c.logo.largura * ESCALA)}
                      height={Math.round(c.logo.altura * ESCALA)}
                      formatos={[]}
                      className="opacity-90 grayscale"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <p className="container-site text-fg-2 mt-8 max-w-[70ch] text-center text-[16px] leading-[1.6] md:mt-10 md:text-[18px]">
        {home.prova.frase}
      </p>
    </section>
  );
}
