"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Dica, SetaDoBalao } from "./tooltip";

/**
 * BalaoDeAcoesEmLote (as ações para os itens selecionados, num balão): igual nos dois DS (Dani Moscatelli e FindLook).
 *
 * Aparece logo acima da tabela quando há itens selecionados, como um balão: a seta embaixo aponta para a caixa
 * "selecionar todas" do cabeçalho da tabela (ou da lista, no celular). Dentro: quantos itens estão selecionados, as
 * ações em botões de contorno (só borda e texto, sem fundo; a de excluir em vermelho) e o X que limpa a seleção.
 *
 * - `tom`: "cinza" (fundo cinza claro, --muted) ou "rosa" (um rosa mais claro que o da linha selecionada, para o balão
 *   não se confundir com as linhas marcadas). As duas versões ficam lado a lado na documentação para a escolha.
 * - `seta`: distância, em px, do começo do balão até o centro da seta (padrão 18: a caixa do cabeçalho da tabela).
 * - Tablet e computador: a contagem à esquerda, as ações à direita e o X no fim, numa linha. Celular: a contagem e o X
 *   em cima; as ações numa linha própria embaixo, alinhadas à esquerda.
 * - A contagem é anunciada aos leitores de tela (aria-live) e o balão é uma região com nome. Entra com um esmaecimento
 *   curto (tokens de movimento); com "menos movimento", aparece sem animação.
 * - `children`: um link a mais depois da contagem (por exemplo, "Selecionar os 48 registros").
 */

export type AcaoDoBalao = { rotulo: string; icone?: React.ReactNode; onClick?: () => void; destrutiva?: boolean; desabilitada?: boolean };

export type BalaoDeAcoesEmLoteProps = {
  selecionados: number;
  onLimpar: () => void;
  acoes: AcaoDoBalao[];
  tom?: "cinza" | "rosa";
  seta?: number;
  itemNoSingular?: string;
  itemNoPlural?: string;
  selecionadaNoFeminino?: boolean;
  textoDaContagem?: (n: number) => string;
  rotuloDaRegiao?: string;
  rotuloLimpar?: string;
  children?: React.ReactNode;
  className?: string;
};

const TONS = {
  cinza: { caixa: "border-border bg-muted", seta: "[&>span]:border-border [&>span]:bg-muted" },
  // Rosa mais claro que o --primary-suave das linhas selecionadas: metade dele sobre o branco do card.
  rosa: {
    caixa: "border-primary/15 bg-[color-mix(in_srgb,var(--primary-suave)_50%,var(--card))]",
    seta: "[&>span]:border-primary/15 [&>span]:bg-[color-mix(in_srgb,var(--primary-suave)_50%,var(--card))]",
  },
} as const;

function BalaoDeAcoesEmLote({
  selecionados,
  onLimpar,
  acoes,
  tom = "cinza",
  seta = 18,
  itemNoSingular = "item",
  itemNoPlural = "itens",
  selecionadaNoFeminino = false,
  textoDaContagem,
  rotuloDaRegiao,
  rotuloLimpar = "Limpar seleção",
  children,
  className,
}: BalaoDeAcoesEmLoteProps) {
  if (!selecionados) return null;
  const sel = selecionadaNoFeminino ? "selecionada" : "selecionado";
  const contagem = textoDaContagem ? textoDaContagem(selecionados) : `${selecionados.toLocaleString("pt-BR")} ${selecionados === 1 ? `${itemNoSingular} ${sel}` : `${itemNoPlural} ${sel}s`}`;
  const t = TONS[tom];
  return (
    <div
      data-slot="balao-de-acoes-em-lote"
      data-tom={tom}
      role="region"
      aria-label={rotuloDaRegiao ?? `Ações para os ${itemNoPlural} ${sel}s`}
      className={cn(
        "relative flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border px-3 py-2 shadow-[var(--shadow-sm)]",
        "animate-in fade-in-0 slide-in-from-top-1 duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:animate-none",
        t.caixa,
        className,
      )}
    >
      <p className="m-0 mr-auto flex flex-wrap items-center gap-x-3 text-body-sm font-semibold text-foreground" aria-live="polite">
        {contagem}
        {children}
      </p>
      <Dica texto={rotuloLimpar} abrirNoToque={false}>
        <Button type="button" variant="ghost" size="icon" onClick={onLimpar} aria-label={rotuloLimpar} className="order-2 size-8 text-muted-foreground hover:text-foreground sm:order-3">
          <X aria-hidden />
        </Button>
      </Dica>
      <div className="order-3 flex w-full flex-wrap items-center gap-2 sm:order-2 sm:w-auto">
        {acoes.map((a) => (
          <Button
            key={a.rotulo}
            type="button"
            variant="outline"
            size="sm"
            disabled={a.desabilitada}
            onClick={a.onClick}
            className={cn("bg-transparent", a.destrutiva && "border-[var(--error-text)] text-error-text hover:bg-error-muted hover:text-error-text")}
          >
            {a.icone}
            {a.rotulo}
          </Button>
        ))}
      </div>
      <SetaDoBalao className={cn("absolute top-[calc(100%-1px)]", t.seta)} style={{ left: seta - 8 }} />
    </div>
  );
}

export { BalaoDeAcoesEmLote };
