"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "./utils";

/**
 * Degradê animado (tema claro)
 *
 * Fundo cinza bem claro com duas duplas de focos de cor difusos. Cada dupla tem um foco rosa e um amarelo
 * pastel lado a lado, próximos e sem se sobrepor, que andam juntos e se aproximam e se afastam um pouco.
 * As duas duplas atravessam a área e se cruzam no meio.
 *
 * Regra de equilíbrio: a segunda dupla é sempre o espelho da primeira em relação ao centro. Quando uma está em
 * cima à esquerda, a outra está embaixo à direita; as cores nunca se acumulam de um lado só. Por isso as duas
 * duplas têm o mesmo tempo de volta (20 s).
 *
 * Fica atrás do conteúdo (-z-10): a área precisa de `relative isolate overflow-hidden`. Use atrás de um card de
 * borda (por exemplo, as telas de conta) ou de um hero curto, nunca atrás de texto corrido sem card.
 * Com "menos movimento", os focos ficam parados no ponto de partida.
 * Cores: paleta pastel, tokens --degrade-base, --degrade-rosa, --degrade-rosa-claro e --degrade-amarelo (amarelo
 * pastel só decorativo; o amarelo de aviso continua só para aviso).
 */
export type DegradeAnimadoProps = React.ComponentProps<"div">;

/* Caminho da primeira dupla, em % da área, a partir do centro. A segunda dupla usa o mesmo caminho com o sinal
   trocado (espelho em relação ao centro). */
const CAMINHO = { x: [-38, -2, 35, 10, -38], y: [-30, 2, -25, 30, -30] };
const VOLTA = 20;
const RESPIRO = 7;

type Foco = { tamanho: number; cor: string; opacidade: number; lado: 1 | -1 };

/* Em cada dupla, o rosa e o amarelo ficam de lados opostos (lado). Na dupla espelhada, os lados também se invertem. */
const DUPLAS: Foco[][] = [
  [
    { tamanho: 400, cor: "var(--degrade-rosa)", opacidade: 0.8, lado: -1 },
    { tamanho: 360, cor: "var(--degrade-amarelo)", opacidade: 0.9, lado: 1 },
  ],
  [
    { tamanho: 400, cor: "var(--degrade-rosa-claro)", opacidade: 1, lado: 1 },
    { tamanho: 360, cor: "var(--degrade-amarelo)", opacidade: 0.9, lado: -1 },
  ],
];

function DegradeAnimado({ className, ...props }: DegradeAnimadoProps) {
  const parado = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      data-slot="degrade-animado"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[var(--degrade-base)]", className)}
      {...props}
    >
      {DUPLAS.map((dupla, d) => {
        const sinal = d === 0 ? 1 : -1;
        const x = CAMINHO.x.map((v) => `${v * sinal}%`);
        const y = CAMINHO.y.map((v) => `${v * sinal}%`);
        return (
          <motion.div
            key={d}
            className="absolute inset-0"
            initial={{ x: x[0], y: y[0] }}
            animate={parado ? undefined : { x, y }}
            transition={{ duration: VOLTA, repeat: Infinity, ease: "easeInOut" }}
          >
            {dupla.map((f, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: f.tamanho,
                  height: f.tamanho,
                  marginLeft: -f.tamanho / 2,
                  marginTop: -f.tamanho / 2,
                  scale: 1.35,
                  opacity: f.opacidade,
                  background: `radial-gradient(closest-side, ${f.cor} 0%, transparent 100%)`,
                }}
                initial={{ x: `${42 * f.lado}%`, y: `${8 * f.lado}%` }}
                animate={parado ? undefined : { x: [`${42 * f.lado}%`, `${50 * f.lado}%`, `${42 * f.lado}%`], y: [`${8 * f.lado}%`, `${2 * f.lado}%`, `${8 * f.lado}%`] }}
                transition={{ x: { duration: RESPIRO, repeat: Infinity, ease: "easeInOut" }, y: { duration: RESPIRO * 1.3, repeat: Infinity, ease: "easeInOut" } }}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}

export { DegradeAnimado };
