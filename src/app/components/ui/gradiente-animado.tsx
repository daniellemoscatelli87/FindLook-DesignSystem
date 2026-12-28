"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "./utils";

/**
 * Gradiente animado
 *
 * Fundo com focos de cor difusos que andam devagar, cada um no seu ritmo, e se misturam como luz e sombra.
 * O padrão é a escala de cinza: seis focos do branco ao cinza médio sobre o cinza bem claro da página
 * (no tema escuro, tons de grafite sobre o fundo escuro).
 *
 * Cores personalizáveis: passe até 8 cores em `cores` (qualquer cor de CSS, com a transparência que quiser; use
 * os tokens da paleta). Cada cor ocupa um foco, na ordem.
 *
 * Regra de equilíbrio: os focos andam em pares. O segundo foco de cada par faz o mesmo caminho espelhado em
 * relação ao centro, então a tela nunca fica pesada de um lado só. Com as cores padrão, o par de um foco escuro é
 * um foco claro. Uma volta leva de 30 a 48 segundos, conforme o par.
 *
 * Fica atrás do conteúdo (-z-10): a área precisa de `relative isolate overflow-hidden`. Use atrás de um card
 * (por exemplo, as telas de conta) ou de um hero curto, nunca atrás de texto corrido sem card.
 * Com "menos movimento", os focos ficam parados no ponto de partida.
 * Tokens: --gradiente-animado-base e --gradiente-animado-1 a --gradiente-animado-6 (as cores padrão).
 */
export type GradienteAnimadoProps = React.ComponentProps<"div"> & {
  /** Até 8 cores, uma por foco. Sem `cores`, usa a escala de cinza padrão. */
  cores?: string[];
};

type Caminho = { left: number[]; top: number[]; volta: number };

/* Quatro caminhos, em % da área. Cada um tem o seu espelho em relação ao centro. */
const CAMINHOS: Caminho[] = [
  { left: [18, 45, 78, 55, 18], top: [22, 60, 30, 78, 22], volta: 30 },
  { left: [80, 60, 25, 40, 80], top: [18, 45, 35, 80, 18], volta: 36 },
  { left: [50, 82, 62, 20, 50], top: [85, 60, 20, 40, 85], volta: 42 },
  { left: [30, 70, 55, 15, 30], top: [50, 15, 80, 60, 50], volta: 48 },
];
const espelho = (c: Caminho): Caminho => ({ left: c.left.map((v) => 100 - v), top: c.top.map((v) => 100 - v), volta: c.volta });

/* Os 8 focos: par 1, par 2, par 3, par 4. Tamanho: o maior entre a % da largura da área e o mínimo em px. */
const TAMANHOS = [
  [62, 900],
  [54, 780],
  [48, 700],
  [42, 620],
];
const FOCOS = CAMINHOS.flatMap((c, i) => [
  { caminho: c, tamanho: TAMANHOS[i] },
  { caminho: espelho(c), tamanho: TAMANHOS[i] },
]);

const CORES_PADRAO = [1, 2, 3, 4, 5, 6].map((n) => `var(--gradiente-animado-${n})`);
const MAXIMO = FOCOS.length;

function GradienteAnimado({ cores, className, ...props }: GradienteAnimadoProps) {
  const parado = useReducedMotion();
  const lista = (cores && cores.length > 0 ? cores : CORES_PADRAO).slice(0, MAXIMO);
  return (
    <div
      aria-hidden="true"
      data-slot="gradiente-animado"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[var(--gradiente-animado-base)]", className)}
      {...props}
    >
      {lista.map((cor, i) => {
        const { caminho, tamanho } = FOCOS[i];
        const medida = `max(${tamanho[0]}%, ${tamanho[1]}px)`;
        return (
          <motion.span
            key={i}
            className="absolute aspect-square rounded-full"
            style={{
              width: medida,
              left: `${caminho.left[0]}%`,
              top: `${caminho.top[0]}%`,
              x: "-50%",
              y: "-50%",
              background: `radial-gradient(closest-side, ${cor}, transparent)`,
            }}
            animate={parado ? undefined : { left: caminho.left.map((v) => `${v}%`), top: caminho.top.map((v) => `${v}%`), scale: [1, 1.15, 0.95, 1.1, 1] }}
            transition={{ duration: caminho.volta, ease: "easeInOut", repeat: Infinity }}
          />
        );
      })}
    </div>
  );
}

export { GradienteAnimado };
