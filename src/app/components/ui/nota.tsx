import * as React from "react";
import { Info, Lightbulb } from "lucide-react";

import { cn } from "./utils";

/**
 * Nota
 *
 * Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, um esclarecimento ("Exemplo fictício: ..."),
 * um "Para quem: ..." num card. Não é um alerta: não conta um acontecimento nem um estado (sucesso, aviso, erro), por
 * isso não usa as cores de estado. Para avisar algo que aconteceu ou que pede atenção, use o Alert.
 *  - Caixa neutra: fundo --muted com borda fina --border (para aparecer sobre qualquer fundo), cantos --radius-md,
 *    respiro de 8 × 12 px.
 *  - Ícone pequeno, sem base, de 16 px, na cor --muted-foreground, alinhado com a primeira linha:
 *    "dica" (lâmpada) para uma sugestão de como fazer; "observacao" (i) para um esclarecimento. `icone` troca o ícone.
 *  - Texto em 14 px, linhas de 20 px, em --muted-foreground; `rotulo` opcional em negrito, em --foreground, no começo
 *    da frase ("Para quem:").
 *  - Ocupa a largura do conteúdo em volta; não tem fechar nem ação.
 */
type TipoDaNota = "dica" | "observacao";
const ICONE_DO_TIPO: Record<TipoDaNota, React.ElementType> = { dica: Lightbulb, observacao: Info };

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
      className={cn("flex min-w-0 items-start gap-2 rounded-md border border-border bg-muted px-3 py-2 text-left text-body-sm leading-5 text-muted-foreground", className)}
      {...props}
    >
      {icone !== false && (
        <span aria-hidden className="flex h-5 shrink-0 items-center text-muted-foreground [&>svg]:size-4">
          {icone ?? <Icone />}
        </span>
      )}
      <p className="m-0 min-w-0 text-pretty">
        {rotulo && <strong className="font-bold text-foreground">{rotulo} </strong>}
        {children}
      </p>
    </div>
  );
}

export { Nota };
export type { NotaProps, TipoDaNota };
