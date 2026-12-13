import * as React from "react";

import { cn } from "./utils";

/**
 * IconeIlustrado (um ícone em tamanho de ilustração): um ícone da família do DS (o traço da Lucide) grande, na cor de
 * texto da marca, sobre uma mancha suave na cor de destaque clara, com um selo opcional no canto (um check, por
 * exemplo) e três traços de brilho opcionais. Dá rosto a uma janela ou a um bloco de detalhes (um pedido entregue, um
 * cadastro aprovado) sem desenhar uma ilustração à mão.
 *
 * - Fica ao lado do título (SobreposicaoCabecalho `ilustracao`) ou no topo de um bloco; nunca no lugar de um botão.
 * - O selo repete o que o texto já diz (o estado do item): ele não é a única forma de saber o estado.
 * - Decorativo: escondido dos leitores de tela; o título e o estado ao lado dizem o que ele mostra.
 * - Entra com um leve crescimento e o selo aparece logo depois (--duration-slow, --ease-back); com "menos movimento",
 *   aparece parado.
 * - Tamanhos: "md" (128 × 88 px, padrão) e "sm" (96 × 64 px). Só tokens: --primary-muted na mancha, --primary-text no
 *   ícone e nos brilhos, --primary e --primary-foreground no selo, com um anel na cor do card para destacar do ícone.
 */

const TAMANHOS = {
  sm: { caixa: "h-16 w-24", icone: "[&>svg]:size-10", selo: "size-6 ring-2 [&>svg]:size-3.5", brilho: "size-6" },
  md: { caixa: "h-22 w-32", icone: "[&>svg]:size-14", selo: "size-8 ring-4 [&>svg]:size-4", brilho: "size-8" },
} as const;

export type IconeIlustradoProps = {
  /** O ícone (Lucide), por exemplo <Package />. */
  icone: React.ReactNode;
  /** Selo no canto de baixo do ícone, por exemplo <Check />. Opcional. */
  selo?: React.ReactNode;
  /** Três traços de brilho acima, à esquerda. Padrão: ligados. */
  brilhos?: boolean;
  tamanho?: keyof typeof TAMANHOS;
  className?: string;
};

function IconeIlustrado({ icone, selo, brilhos = true, tamanho = "md", className }: IconeIlustradoProps) {
  const t = TAMANHOS[tamanho];
  return (
    <span
      aria-hidden
      data-slot="icone-ilustrado"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-90 motion-safe:duration-[var(--duration-slow)] motion-safe:ease-[var(--ease-back)]",
        t.caixa,
        className,
      )}
    >
      {/* A mancha: uma elipse inclinada na cor de destaque clara, atrás do ícone. */}
      <span className="absolute inset-x-0 bottom-0 h-3/4 -rotate-12 rounded-[50%] bg-[var(--primary-muted)]" />
      {brilhos && (
        <svg viewBox="0 0 32 32" fill="none" className={cn("absolute left-[8%] top-0 text-[var(--primary-text,var(--primary))]", t.brilho)}>
          <path d="M6 14l8 4M13 4l4 9M26 3l-2 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
      <span className={cn("relative flex text-[var(--primary-text,var(--primary))] [&>svg]:stroke-[1.5]", t.icone)}>
        {icone}
        {selo && (
          <span
            className={cn(
              "absolute -bottom-1 -right-2 flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-card [&>svg]:stroke-[3]",
              "motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in-0 motion-safe:delay-150 motion-safe:fill-mode-backwards motion-safe:duration-[var(--duration-slow)] motion-safe:ease-[var(--ease-back)]",
              t.selo,
            )}
          >
            {selo}
          </span>
        )}
      </span>
    </span>
  );
}

export { IconeIlustrado };
