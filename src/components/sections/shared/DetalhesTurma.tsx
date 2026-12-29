import { type ItemAgenda, detalhesDaTurma } from "@/content/agenda";
import { cn } from "@/lib/utils";

/** Data, local e investimento de uma turma, quando já fechados. Sem nenhum campo preenchido, não renderiza nada. */
export function DetalhesTurma({ item, className }: { item: ItemAgenda; className?: string }) {
  const detalhes = detalhesDaTurma(item);
  if (detalhes.length === 0) return null;
  return (
    <dl data-detalhes-turma className={cn("text-[14px] leading-[1.5]", className)}>
      {detalhes.map((d) => (
        <div key={d.campo} data-investimento={d.campo === "investimento" ? "" : undefined}>
          <dt className="text-fg-2 inline">{d.rotulo}: </dt>
          <dd className="text-fg inline font-semibold">{d.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
