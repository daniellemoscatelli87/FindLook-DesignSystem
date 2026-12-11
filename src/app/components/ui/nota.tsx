import * as React from "react";
import { Lightbulb, StickyNote } from "lucide-react";

import { cn } from "./utils";
import { IconeComBase } from "./painel-dados";

/**
 * Nota
 *
 * Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um "Para quem" num card.
 * Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado (sucesso, aviso, erro) e não some.
 * Por isso não usa as cores de estado.
 *  - Caixa com borda fina (--border), fundo claro (--muted clareado sobre o card) e cantos --radius-lg.
 *  - Três partes: ícone, termo em destaque e descrição. O termo vem do tipo ("Dica" ou "Observação") e pode ser trocado
 *    por `rotulo` ("Para quem", "Exemplo fictício"); um ":" no fim do termo é tirado, porque o termo fica sozinho.
 *  - Coluna da esquerda: o ícone numa base redonda de 44 px (base rosa clara, ícone na cor da marca) e, embaixo, o
 *    termo em negrito, centralizado. Uma linha vertical separa essa coluna da descrição, à direita.
 *  - Em espaço estreito (menos de 28 rem, como no celular ou num card de preço): ícone de 32 px e termo lado a lado no
 *    topo, linha horizontal embaixo deles e a descrição abaixo, na largura toda.
 *  - Ícone: "dica" (lâmpada) para uma sugestão de como fazer; "observacao" (bloco de anotação) para um esclarecimento.
 *    O "i" fica para os alertas de informação, para o mesmo sinal não ter dois sentidos. `icone` troca o ícone.
 *  - Descrição em 14 px, linhas de 20 px, em --foreground suave (--muted-foreground); cada linha vai até o fim antes de
 *    quebrar.
 *  - Uma onda decorativa em dois tons de cinza fica no canto inferior direito, por trás do texto, só como enfeite
 *    (escondida dos leitores de tela).
 *  - Ocupa a largura do conteúdo em volta; não tem fechar nem ação.
 *
 * Variante "branca" (`variante="branca"`): o mesmo conteúdo num card branco (--card).
 *  - O ícone fica sozinho à esquerda, numa base redonda de 40 px; à direita, o termo em negrito em cima e a descrição
 *    embaixo. Sem linha de separação.
 *  - A onda fica no canto inferior esquerdo, perto do ícone, na mesma cor da base do ícone (--primary-muted).
 *  - Sobre um fundo cinza (a página, por exemplo), fica sem borda: o fundo já separa o card. Sobre um fundo branco ou
 *    muito claro, use `borda`: uma borda fina de 1 px na cor das bordas, para o card não se misturar com a página.
 */
type TipoDaNota = "dica" | "observacao";
type VarianteDaNota = "caixa" | "branca";
const ICONE_DO_TIPO: Record<TipoDaNota, React.ElementType> = { dica: Lightbulb, observacao: StickyNote };
const TERMO_DO_TIPO: Record<TipoDaNota, string> = { dica: "Dica", observacao: "Observação" };

type NotaProps = React.ComponentProps<"div"> & {
  tipo?: TipoDaNota;
  /** Termo em destaque (padrão: "Dica" ou "Observação", conforme o tipo). */
  rotulo?: React.ReactNode;
  /** Troca o ícone do tipo (ícone lucide). */
  icone?: React.ReactNode;
  /** "caixa" (padrão): caixa com borda, termo embaixo do ícone. "branca": card branco (sem borda; com `borda`, borda fina), termo acima da descrição. */
  variante?: VarianteDaNota;
  /** Só na variante "branca": borda fina, para usar sobre fundo branco ou muito claro. */
  borda?: boolean;
};

/** Onda da variante branca: canto inferior esquerdo, na cor da base do ícone. */
function OndaDaNotaBranca() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 240 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-8 w-28 -scale-x-100 @min-[28rem]/nota:h-10 @min-[28rem]/nota:w-44"
    >
      <path d="M0 120 C 70 112, 120 92, 170 70 S 228 22, 240 0 L 240 120 Z" className="fill-[color:var(--primary-muted)] opacity-60" />
      <path d="M70 120 C 130 114, 175 100, 205 80 S 236 46, 240 34 L 240 120 Z" className="fill-[color:var(--primary-muted)]" />
    </svg>
  );
}

/** Onda do canto: duas camadas de cinza bem claro, sem cor de marca nem de estado. */
function OndaDaNota() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 240 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute right-0 bottom-0 h-12 w-28 @min-[28rem]/nota:h-20 @min-[28rem]/nota:w-48"
    >
      <path d="M0 120 C 70 112, 120 92, 170 70 S 228 22, 240 0 L 240 120 Z" className="fill-[color:color-mix(in_oklab,var(--foreground)_2.5%,transparent)]" />
      <path d="M70 120 C 130 114, 175 100, 205 80 S 236 46, 240 34 L 240 120 Z" className="fill-[color:color-mix(in_oklab,var(--foreground)_4.5%,transparent)]" />
    </svg>
  );
}

function Nota({ tipo = "observacao", rotulo, icone, variante = "caixa", borda = false, className, children, ...props }: NotaProps) {
  const Icone = ICONE_DO_TIPO[tipo];
  const termo = rotulo ?? TERMO_DO_TIPO[tipo];
  const termoLimpo = typeof termo === "string" ? termo.replace(/\s*:\s*$/, "") : termo;
  if (variante === "branca") {
    return (
      <div
        data-slot="nota"
        data-tipo={tipo}
        data-variante="branca"
        data-borda={borda || undefined}
        className={cn("@container/nota relative isolate min-w-0 overflow-hidden rounded-lg bg-card text-left text-body-sm leading-5 text-wrap", borda && "border border-border", className)}
        {...props}
      >
        <OndaDaNotaBranca />
        <div className="relative flex items-start gap-4 p-4 @min-[28rem]/nota:px-6 @min-[28rem]/nota:py-5">
          <IconeComBase tom="clicavel" redonda tamanho="sm" className="@min-[28rem]/nota:h-10 @min-[28rem]/nota:w-10 @min-[28rem]/nota:[&>svg]:h-5 @min-[28rem]/nota:[&>svg]:w-5">
            {icone ?? <Icone />}
          </IconeComBase>
          <p className="m-0 flex min-w-0 flex-1 flex-col gap-1 self-center">
            <strong className="font-bold text-foreground @min-[28rem]/nota:text-body @min-[28rem]/nota:leading-6">{termoLimpo}</strong>
            <span className="sr-only">: </span>
            <span className="text-muted-foreground">{children}</span>
          </p>
        </div>
      </div>
    );
  }
  return (
    <div
      data-slot="nota"
      data-tipo={tipo}
      className={cn(
        "@container/nota relative isolate min-w-0 overflow-hidden rounded-lg border border-border bg-[color:color-mix(in_oklab,var(--muted)_45%,var(--card))] text-left text-body-sm leading-5 text-wrap",
        className,
      )}
      {...props}
    >
      <OndaDaNota />
      <div className="relative flex flex-col gap-3 p-4 @min-[28rem]/nota:flex-row @min-[28rem]/nota:items-stretch @min-[28rem]/nota:gap-6 @min-[28rem]/nota:px-6 @min-[28rem]/nota:py-5">
        <div
          data-slot="nota-termo"
          className="flex items-center gap-3 border-b border-border pb-3 @min-[28rem]/nota:w-28 @min-[28rem]/nota:shrink-0 @min-[28rem]/nota:flex-col @min-[28rem]/nota:justify-center @min-[28rem]/nota:gap-2 @min-[28rem]/nota:border-r @min-[28rem]/nota:border-b-0 @min-[28rem]/nota:pr-6 @min-[28rem]/nota:pb-0 @min-[28rem]/nota:box-content"
        >
          <IconeComBase tom="clicavel" redonda tamanho="sm" className="@min-[28rem]/nota:h-11 @min-[28rem]/nota:w-11 @min-[28rem]/nota:[&>svg]:h-5 @min-[28rem]/nota:[&>svg]:w-5">
            {icone ?? <Icone />}
          </IconeComBase>
          <strong className="min-w-0 font-bold text-foreground @min-[28rem]/nota:text-center @min-[28rem]/nota:text-body @min-[28rem]/nota:leading-6">{termoLimpo}</strong>
        </div>
        <p className="m-0 min-w-0 text-muted-foreground @min-[28rem]/nota:flex-1 @min-[28rem]/nota:self-center">
          <span className="sr-only">: </span>
          {children}
        </p>
      </div>
    </div>
  );
}

export { Nota };
export type { NotaProps, TipoDaNota, VarianteDaNota };
