import * as React from "react";
import { Lightbulb, StickyNote } from "lucide-react";

import { cn } from "./utils";

/**
 * Nota
 *
 * Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um "Para quem: ..." num card.
 * Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some.
 * Por isso não usa as cores de estado nem a base colorida do ícone dos alertas.
 *  - Sempre três partes: ícone, termo em destaque e descrição. O termo vem do tipo ("Dica:" ou "Observação:") e pode
 *    ser trocado por `rotulo` ("Para quem:", "Exemplo fictício:").
 *  - Ícone de 16 px, sem base, alinhado com a primeira linha: "dica" (lâmpada) para uma sugestão de como fazer;
 *    "observacao" (bloco de anotação) para um esclarecimento. O "i" fica para os alertas de informação, para o mesmo
 *    sinal não ter dois sentidos. `icone` troca o ícone.
 *  - Termo em negrito, em --foreground; descrição em 14 px, linhas de 20 px, em cinza (--muted-foreground); cada linha
 *    vai até o fim antes de quebrar.
 *  - Aparência (proposta em avaliação): "barra" (traço cinza de 2 px à esquerda, sem fundo) ou "fundo" (fundo cinza
 *    claro, sem borda, cantos --radius-md).
 *  - Ocupa a largura do conteúdo em volta; não tem fechar nem ação.
 */
type TipoDaNota = "dica" | "observacao";
type AparenciaDaNota = "barra" | "fundo";
const ICONE_DO_TIPO: Record<TipoDaNota, React.ElementType> = { dica: Lightbulb, observacao: StickyNote };
const TERMO_DO_TIPO: Record<TipoDaNota, string> = { dica: "Dica:", observacao: "Observação:" };

type NotaProps = React.ComponentProps<"div"> & {
  tipo?: TipoDaNota;
  /** Termo em destaque no começo (padrão: "Dica:" ou "Observação:", conforme o tipo). */
  rotulo?: React.ReactNode;
  /** Troca o ícone do tipo (ícone lucide). */
  icone?: React.ReactNode;
  aparencia?: AparenciaDaNota;
};

function Nota({ tipo = "observacao", rotulo, icone, aparencia = "barra", className, children, ...props }: NotaProps) {
  const Icone = ICONE_DO_TIPO[tipo];
  return (
    <div
      data-slot="nota"
      data-tipo={tipo}
      data-aparencia={aparencia}
      className={cn(
        "flex min-w-0 items-start gap-2 text-left text-body-sm leading-5 text-wrap text-muted-foreground",
        aparencia === "barra" ? "border-l-2 border-[color:var(--border-strong)] py-0.5 pl-3" : "rounded-md bg-secondary px-3 py-2",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="flex h-5 shrink-0 items-center text-muted-foreground [&>svg]:size-4">
        {icone ?? <Icone />}
      </span>
      <p className="m-0 min-w-0">
        <strong className="font-bold text-foreground">{rotulo ?? TERMO_DO_TIPO[tipo]}</strong> {children}
      </p>
    </div>
  );
}

export { Nota };
export type { NotaProps, TipoDaNota, AparenciaDaNota };
