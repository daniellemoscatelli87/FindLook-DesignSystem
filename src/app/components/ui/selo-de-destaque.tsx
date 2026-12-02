import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "./utils";

/**
 * SeloDeDestaque: o selo que marca a opção em destaque numa escolha ("Recomendado", "Mais escolhido"). Pílula com a
 * estrela, texto em maiúsculas no vermelho do texto da marca (--primary-text), fundo no rosa do nível 2 (--primary-suave, o dos selos e chips ativos) e borda rosa sutil.
 * É o mesmo selo dos cards de plano e do título da coluna em destaque da tabela (comparação de planos, a opção
 * `cabecalho.selo` da TabelaAdaptavel e da TabelaMestre): o mesmo sinal significa sempre a mesma coisa.
 *
 * - Um selo por grupo de opções, só na opção que você quer destacar; texto curto (uma ou duas palavras).
 * - Não é botão nem filtro: não tem hover nem clique. Para um estado (pendente, ativo), use o ChipDeEstado.
 * - A estrela é decorativa; o texto diz o que é.
 */
export function SeloDeDestaque({ children, icone, className, ...props }: React.ComponentProps<"span"> & {
  /** Outro ícone no lugar da estrela (decorativo). */
  icone?: React.ReactNode;
}) {
  return (
    <span
      data-slot="selo-de-destaque"
      {...props}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-primary/20 bg-[var(--primary-suave)] px-2 py-1 text-caption font-bold uppercase tracking-[0.06em] text-[var(--primary-text,var(--primary))] [&_svg]:size-3 [&_svg]:shrink-0",
        className,
      )}
    >
      {icone ?? <Star aria-hidden className="fill-current" />}
      {children}
    </span>
  );
}
