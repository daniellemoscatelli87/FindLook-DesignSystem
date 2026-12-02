"use client";

import * as React from "react";
import { cn } from "./utils";

/**
 * CardComBarraLateral (card com a barra colorida à esquerda): igual nos dois DS (Dani Moscatelli e FindLook).
 *
 * Um card que pertence a outra coisa ou a destaca: os detalhes de uma linha aberta da tabela, um aviso dentro de uma
 * ficha, um trecho citado. À esquerda, uma barra vertical de 4 px na cor do tom, na altura toda; os cantos são
 * arredondados só do lado direito, e o lado esquerdo é reto, para a barra se encaixar no card sem sobrar canto.
 *
 * - `tom`: "marca" (padrão: a cor da marca), "neutro" (cinza), "sucesso", "aviso", "erro" ou "info". A barra nunca é o
 *   único sinal: o conteúdo diz o que é (título, rótulo ou ícone).
 * - Fundo do card (--card), borda fina (--border) em cima, à direita e embaixo, e cantos de 12 px (--radius-md) à direita.
 * - `as`: o elemento (padrão div; use "section" ou "aside" quando fizer sentido).
 */

type TomDaBarra = "marca" | "neutro" | "sucesso" | "aviso" | "erro" | "info";

const BARRA: Record<TomDaBarra, string> = {
  marca: "before:bg-primary",
  neutro: "before:bg-[var(--border-strong)]",
  sucesso: "before:bg-success",
  aviso: "before:bg-warning",
  erro: "before:bg-error",
  info: "before:bg-info",
};

export type CardComBarraLateralProps = React.HTMLAttributes<HTMLElement> & {
  tom?: TomDaBarra;
  as?: React.ElementType;
};

function CardComBarraLateral({ tom = "marca", as: Comp = "div", className, children, ...props }: CardComBarraLateralProps) {
  return (
    <Comp
      data-slot="card-com-barra-lateral"
      data-tom={tom}
      className={cn(
        // A barra ocupa a borda esquerda inteira (de 1 px acima a 1 px abaixo), então o canto esquerdo fica reto e justo.
        "relative rounded-r-md border border-l-0 border-border bg-card pl-1",
        "before:pointer-events-none before:absolute before:-bottom-px before:-top-px before:left-0 before:w-1 before:content-['']",
        BARRA[tom],
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { CardComBarraLateral };
export type { TomDaBarra };
