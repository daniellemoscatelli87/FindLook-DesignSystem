"use client";

import * as React from "react";
import { cn } from "./utils";
import { IconeComBase, type TomDaBase } from "./painel-dados";

/**
 * CardComBarraLateral (card com a barra colorida à esquerda): igual nos dois DS (Dani Moscatelli e FindLook).
 *
 * Um card que pertence a outra coisa ou a destaca: os detalhes de uma linha aberta da tabela, um aviso de onde vêm os
 * dados de uma tela, uma nota dentro de uma ficha, um trecho citado. À esquerda, uma barra vertical de 4 px na cor do
 * tom, na altura toda; os cantos são arredondados só do lado direito, e o lado esquerdo é reto, para a barra se
 * encaixar no card sem sobrar canto.
 *
 * Dois jeitos de usar:
 * - livre: o conteúdo que você quiser em `children` (por exemplo, os DetalhesDaLinha da tabela);
 * - aviso com ícone: `icone`, `titulo` e `descricao`. O ícone fica grande (IconeComBase tamanho "lg"), à esquerda,
 *   alinhado ao topo do título; o título em negrito e o texto ficam à direita, sem divisória entre eles. O ícone segue
 *   a regra da base do ícone: num card que só informa, `tomDoIcone="informativo"` (o padrão), com a base no cinza um
 *   tom mais forte (--secondary) para aparecer sobre o branco do card. `children`, se houver, vem embaixo do texto.
 *
 * - `tom`: a cor da barra: "marca" (padrão), "neutro" (cinza), "sucesso", "aviso", "erro" ou "info". A barra nunca é o
 *   único sinal: o conteúdo diz o que é (título, rótulo ou ícone).
 * - Fundo do card (--card), borda fina (--border) em cima, à direita e embaixo, e cantos de 12 px (--radius-md) à direita.
 * - Responsividade: no celular (abaixo de 640 px), a barra vai para o TOPO do card, na largura toda; a lógica fica
 *   espelhada: o lado de cima é reto (para a barra se encaixar), os cantos arredondados ficam embaixo e a borda fina
 *   fica à esquerda, à direita e embaixo. No aviso com ícone, o ícone continua à esquerda do título.
 * - `as`: o elemento (padrão div; use "section" ou "aside" quando fizer sentido). `nivelDoTitulo`: 2, 3 ou 4 para o
 *   título ser um título da página (padrão: um parágrafo em negrito).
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

export type CardComBarraLateralProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  tom?: TomDaBarra;
  as?: React.ElementType;
  /** Aviso com ícone: o ícone (Lucide), mostrado grande na base do DS. */
  icone?: React.ReactNode;
  /** Tom da base do ícone (regra da base do ícone). Padrão: "informativo" (card que só informa). */
  tomDoIcone?: TomDaBase;
  titulo?: React.ReactNode;
  descricao?: React.ReactNode;
  nivelDoTitulo?: 2 | 3 | 4;
};

function CardComBarraLateral({ tom = "marca", as: Comp = "div", icone, tomDoIcone = "informativo", titulo, descricao, nivelDoTitulo, className, children, ...props }: CardComBarraLateralProps) {
  const aviso = icone != null || titulo != null;
  const Titulo = (nivelDoTitulo ? `h${nivelDoTitulo}` : "p") as React.ElementType;
  return (
    <Comp
      data-slot="card-com-barra-lateral"
      data-tom={tom}
      data-variante={aviso ? "aviso" : undefined}
      className={cn(
        // A barra ocupa a borda esquerda inteira (de 1 px acima a 1 px abaixo), então o canto esquerdo fica reto e justo.
        // No celular, o mesmo desenho girado: a barra no topo (de 1 px à esquerda a 1 px à direita), cantos embaixo.
        "relative rounded-b-md border border-t-0 border-border bg-card pt-1 sm:rounded-b-none sm:rounded-r-md sm:border-l-0 sm:border-t sm:pl-1 sm:pt-0",
        "before:pointer-events-none before:absolute before:-left-px before:-right-px before:top-0 before:h-1 before:content-['']",
        "sm:before:-bottom-px sm:before:-top-px sm:before:left-0 sm:before:right-auto sm:before:h-auto sm:before:w-1",
        BARRA[tom],
        aviso && "p-4 pt-5 sm:pl-5 sm:pt-4",
        className,
      )}
      {...props}
    >
      {aviso ? (
        <div className="flex items-start gap-4">
          {icone != null && (
            // No branco do card, a base cinza do ícone que só informa usa o cinza um tom mais forte (--secondary), para a
            // base aparecer; o ícone continua na cor da marca.
            <IconeComBase tom={tomDoIcone} tamanho="lg" className={tomDoIcone === "informativo" || tomDoIcone === "neutro" ? "bg-secondary" : undefined}>{icone}</IconeComBase>
          )}
          <div className="min-w-0 flex-1">
            {titulo != null && <Titulo className="m-0 text-body font-bold leading-snug text-foreground">{titulo}</Titulo>}
            {descricao != null && <p className="m-0 mt-1 text-body-sm leading-relaxed text-muted-foreground">{descricao}</p>}
            {children}
          </div>
        </div>
      ) : (
        children
      )}
    </Comp>
  );
}

export { CardComBarraLateral };
export type { TomDaBarra };
