"use client";

import * as React from "react";
import { cn } from "./utils";

/**
 * CartaoSobreOMapa: um cartão pequeno e fixo sobre o mapa (no canto de cima, à esquerda), com um título, um número em
 * destaque ("+46", na pílula vermelha da marca, o mesmo sinal do "+N" das regiões), um texto curto e uma ação que muda o
 * que o mapa mostra (por exemplo, "Conferir": o mapa passa a mostrar só as empresas para conferir). Fica dentro do
 * mapa, então não parece um card de navegação solto na página.
 *
 * Use pelo `cartao` do MapaCoropletico (num canto da esquerda, `cantoDoCartao` "superior" ou "inferior", sem cobrir
 * os botões de zoom) ou dentro de qualquer bloco com `position: relative`. Escolha o canto onde o mapa tem menos
 * regiões importantes, para o cartão não esconder o que a ação acabou de mostrar. Não use para o detalhe de uma região escolhida (isso é o TooltipInformacional) nem
 * para conteúdo longo: título, número, uma ou duas linhas e até duas ações.
 *
 * Estados: `ativo` marca que o mapa está no modo da ação (borda e fundo da marca, bem leves), com o texto e as ações do
 * modo (por exemplo, "Ver todas as lojas" para voltar). Entra com um esmaecer; sem animação com menos movimento.
 * Acessibilidade: é uma região com o nome do título; o número também vai escrito no texto ou no nome lido.
 */
type CartaoSobreOMapaProps = {
  titulo: React.ReactNode;
  /** O número em destaque, na pílula da marca ("+46"). */
  numero?: React.ReactNode;
  /** Uma ou duas linhas curtas. */
  texto?: React.ReactNode;
  /** Até duas ações (Button do DS, tamanho sm). */
  acoes?: React.ReactNode;
  /** O mapa está no modo desta ação (fundo e borda da marca, bem leves). */
  ativo?: boolean;
  /** Nível do título (padrão 3). */
  nivel?: 2 | 3 | 4;
  className?: string;
};

function CartaoSobreOMapa({ titulo, numero, texto, acoes, ativo = false, nivel = 3, className }: CartaoSobreOMapaProps) {
  const id = React.useId();
  const Titulo = `h${nivel}` as "h3";
  return (
    <section
      aria-labelledby={id}
      data-slot="cartao-sobre-o-mapa"
      data-ativo={ativo || undefined}
      className={cn(
        "pointer-events-auto w-[min(15rem,calc(100%-4.5rem))] rounded-md border p-3 shadow-[var(--shadow-md)] backdrop-blur-sm",
        "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-normal)]",
        ativo ? "border-primary/30 bg-[var(--primary-muted)]/95" : "border-[var(--border-strong)] bg-popover/95",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Titulo id={id} className="m-0 text-body-sm font-bold text-foreground">{titulo}</Titulo>
        {numero != null && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-primary px-2 text-body-sm font-bold tabular-nums text-primary-foreground">{numero}</span>
        )}
      </div>
      {texto && <p className="m-0 mt-1 text-label leading-snug text-muted-foreground [text-wrap:pretty]">{texto}</p>}
      {acoes && <div className="mt-2 flex flex-wrap items-center gap-2">{acoes}</div>}
    </section>
  );
}

export { CartaoSobreOMapa };
export type { CartaoSobreOMapaProps };
