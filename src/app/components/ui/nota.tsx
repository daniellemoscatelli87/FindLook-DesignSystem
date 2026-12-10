import * as React from "react";
import { Lightbulb, StickyNote } from "lucide-react";

import { cn } from "./utils";

/**
 * Nota
 *
 * Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação ("Exemplo fictício: ...",
 * "A disponibilidade deve ser confirmada..."), um "Para quem: ..." num card. Não é um alerta nem um aviso temporário:
 * não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some. Por isso não se parece com eles:
 *  - sem caixa: sem fundo, sem borda e sem cantos; o texto fica direto sobre a superfície em volta;
 *  - sem as cores de estado: ícone e texto em cinza (--muted-foreground);
 *  - ícone pequeno, sem base, de 16 px, alinhado com a primeira linha: "dica" (lâmpada) para uma sugestão de como
 *    fazer; "observacao" (bloco de anotação) para um esclarecimento. O "i" fica para os alertas de informação, para o
 *    mesmo sinal não ter dois sentidos. `icone` troca o ícone; `false` tira;
 *  - texto em 14 px, linhas de 20 px; `rotulo` opcional em negrito, em --foreground, no começo da frase ("Para quem:");
 *  - cada linha vai até o fim antes de quebrar;
 *  - ocupa a largura do conteúdo em volta; não tem fechar nem ação.
 */
type TipoDaNota = "dica" | "observacao";
const ICONE_DO_TIPO: Record<TipoDaNota, React.ElementType> = { dica: Lightbulb, observacao: StickyNote };

type NotaProps = React.ComponentProps<"div"> & {
  tipo?: TipoDaNota;
  /** Começo da frase em negrito (por exemplo, "Para quem:"). */
  rotulo?: React.ReactNode;
  /** Troca o ícone do tipo (ícone lucide); `false` tira. */
  icone?: React.ReactNode | false;
};

function Nota({ tipo = "observacao", rotulo, icone, className, children, ...props }: NotaProps) {
  const Icone = ICONE_DO_TIPO[tipo];
  return (
    <div
      data-slot="nota"
      data-tipo={tipo}
      className={cn("flex min-w-0 items-start gap-2 text-left text-body-sm leading-5 text-wrap text-muted-foreground", className)}
      {...props}
    >
      {icone !== false && (
        <span aria-hidden className="flex h-5 shrink-0 items-center text-muted-foreground [&>svg]:size-4">
          {icone ?? <Icone />}
        </span>
      )}
      <p className="m-0 min-w-0">
        {rotulo && <strong className="font-bold text-foreground">{rotulo} </strong>}
        {children}
      </p>
    </div>
  );
}

export { Nota };
export type { NotaProps, TipoDaNota };
