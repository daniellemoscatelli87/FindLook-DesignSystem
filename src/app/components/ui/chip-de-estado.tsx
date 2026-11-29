import * as React from "react";
import { cn } from "./utils";

/**
 * Chip de estado (a etiqueta de estado): o estado de um item (etapa da loja, situação da peça, cadastro) sempre em
 * texto e com um ícone, no tom do estado. Mesma API do ChipDeEstado do design system Dani Moscatelli. Regra: estado
 * nunca só por cor ou forma; o texto é obrigatório. Vai na coluna do fim de uma LinhaDeLista (tags e ações), que no
 * celular desce para uma linha própria embaixo do texto. Para os cinco estados de informação fixos (confirmado, a
 * confirmar…), use o StatusChip.
 *
 * Decisões da dona do produto (29/11/2026), iguais nos dois design systems:
 * - SEMPRE com ícone, um ícone por estado, que diz o que o estado significa (só Lucide). A exceção é "Online" e
 *   "Offline", que levam o ponto (ponto="aceso" / "apagado") no lugar do ícone. No código, `icone` continua opcional
 *   só para não quebrar quem já usa o chip sem ícone; a regra da documentação é usar sempre.
 * - As cores são as mesmas dos alertas, com o mesmo sentido em todo lugar: verde (sucesso) = deu certo; amarelo
 *   (aviso) = atenção, em andamento, aguardando; vermelho suave (erro) = erro, recusado; cinza (neutro) = registro,
 *   resolvido; azul (info) = informação (mais usado nos alertas).
 * - "Novo / pede ação" (Não lida, Nova, 3 novas, Não vista): tom="novo", o único chip PREENCHIDO, na cor da marca
 *   (--primary) com texto branco (4,7:1 no Dani Moscatelli, 4,6:1 no FindLook), a forma mais forte, como o contador do
 *   sino. Assim ele se separa do erro (vermelho suave) pela forma, não só pela cor. tom="marca" é o mesmo chip
 *   (continua funcionando, agora preenchido).
 * Tons suaves: texto escuro do tom sobre a tinta do tom, todos com 4,5:1 ou mais sobre o card. Use poucos tons por
 * lista e o mesmo tom para o mesmo sentido em toda a tela.
 * ponto (decisões da dona do produto, 28 e 29/11/2026: "Onde 'no ar' aparecer ele tem que vir no formato de tag com a
 * bolinha piscando"; "no 'fora do ar' tem que ter a bolinha cinza apagada", com os textos "Online" e "Offline"):
 * - "aceso": bolinha na cor do tom antes do texto, com um halo que pulsa (parado com "menos movimento");
 * - "apagado": bolinha cinza (--muted-foreground), parada, no mesmo tamanho e lugar, sem halo.
 * A bolinha é decorativa (aria-hidden); o texto ("Online", "Offline", "Ao vivo") carrega o sentido.
 * "Online" = tom="sucesso" ponto="aceso"; "Offline" = tom="neutro" ponto="apagado".
 */

type TomDoChip = "novo" | "marca" | "neutro" | "sucesso" | "info" | "aviso" | "erro";

const TONS: Record<TomDoChip, string> = {
  // Novo / pede ação: o único chip preenchido (cor da marca, texto branco). "marca" é o mesmo chip.
  novo: "border-primary bg-primary text-primary-foreground",
  marca: "border-primary bg-primary text-primary-foreground",
  neutro: "border-border bg-muted text-foreground",
  sucesso: "border-success/30 bg-success-muted text-success-text",
  info: "border-info/30 bg-info-muted text-info-text",
  // aviso: o --warning-text sobre a tinta de aviso fica em 4,4:1; com 15% de --foreground passa de 4,5:1 (5,6:1).
  aviso: "border-warning/40 bg-warning-muted text-[color:color-mix(in_oklab,var(--warning-text)_85%,var(--foreground))]",
  erro: "border-error/30 bg-error-muted text-error-text",
};

/** Cor da bolinha acesa: o tom cheio do chip (no chip preenchido, branca). A apagada é sempre cinza. */
const PONTOS: Record<TomDoChip, string> = {
  novo: "bg-primary-foreground",
  marca: "bg-primary-foreground",
  neutro: "bg-muted-foreground",
  sucesso: "bg-success",
  info: "bg-info",
  aviso: "bg-warning",
  erro: "bg-error",
};

type ChipDeEstadoProps = Omit<React.ComponentProps<"span">, "children"> & {
  tom?: TomDoChip;
  /**
   * Ícone Lucide do estado (14 px no sm): um por estado, o que diz o que o estado significa (veja a tabela em Rótulos ›
   * Etiquetas). Regra: sempre com ícone, menos "Online" e "Offline", que levam o ponto. Opcional no código só por
   * compatibilidade.
   */
  icone?: React.ReactNode;
  /** Tamanho: "sm" (24 px de altura, padrão em listas) ou "md" (28 px). */
  tamanho?: "sm" | "md";
  /**
   * Bolinha antes do texto. "aceso" (estado ao vivo, como "Online"): cor do tom com halo pulsando, parada com "menos
   * movimento". "apagado" (o oposto, como "Offline"): cinza, parada, sem halo. Sem ponto: nenhuma bolinha.
   */
  ponto?: "aceso" | "apagado";
  children: React.ReactNode;
};

function ChipDeEstado({ tom = "neutro", icone, tamanho = "sm", ponto, className, children, ...props }: ChipDeEstadoProps) {
  return (
    <span
      data-slot="chip-de-estado"
      data-tom={tom}
      data-ponto={ponto}
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-semibold leading-none [&>svg]:shrink-0",
        tamanho === "sm" ? "h-6 gap-1 px-2.5 text-label" : "h-7 gap-1.5 px-3 text-body-sm",
        TONS[tom],
        className,
      )}
      {...props}
    >
      {ponto && (
        <span aria-hidden data-slot="chip-de-estado-ponto" className="relative inline-flex size-2 shrink-0">
          {ponto === "aceso" && <span className={cn("absolute inset-0 rounded-full opacity-75 motion-safe:animate-ping motion-reduce:hidden", PONTOS[tom])} />}
          <span className={cn("relative inline-flex size-2 rounded-full", ponto === "aceso" ? PONTOS[tom] : "bg-muted-foreground")} />
        </span>
      )}
      {icone && <span aria-hidden className={cn("inline-flex", tamanho === "sm" ? "[&>svg]:size-3.5" : "[&>svg]:size-4")}>{icone}</span>}
      {children}
    </span>
  );
}

export { ChipDeEstado };
export type { TomDoChip, ChipDeEstadoProps };
