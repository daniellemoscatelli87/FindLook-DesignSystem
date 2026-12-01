"use client";

import * as React from "react";
import { ChevronRight, X } from "lucide-react";
import { IconeComBase } from "./painel-dados";
import { cn } from "./utils";

/**
 * FaixaDeDestaques: uma faixa de ponta a ponta, no rosa claro de apoio (--surface-tint, borda --primary-muted), com
 * dois ou três destaques curtos lado a lado, separados por uma divisória curta. Cada destaque é um ícone na base, uma
 * frase em negrito com a parte importante na cor da marca (DestaqueDaFaixa: "+12 empresas novas", "A Região 5 é a que
 * tem mais lojas") e, se preciso, uma linha de apoio. Fica no topo de um card, acima do conteúdo que resume (um mapa,
 * um gráfico), para a pessoa ver primeiro o que importa.
 *
 * Destaque com ação (`onClick` ou `href`): o destaque inteiro é o botão ou o link, com o ícone na base rosa (clicável)
 * e a seta no fim. Com `onClick` e `ativo` (true ou false), vira um botão de ligar e desligar (aria-pressed): ligado,
 * fica no branco do card com a borda da marca e o X no lugar da seta (tocar de novo desliga). Sem ação, o destaque só
 * informa: ícone na base cinza, sem seta. O hover sobe o destaque para o branco do card, com a sombra xs (nunca rosa).
 *
 * Telas: a partir de 672 px de largura da faixa, os destaques ficam lado a lado com a divisória vertical; abaixo disso,
 * um embaixo do outro, com a divisória horizontal. Não rola para o lado: as frases quebram linha.
 * Acessibilidade: é uma lista com nome (`rotulo`); o destaque com ação tem o nome da frase (ou `rotulo` do item);
 * a cor nunca é o único sinal (seta, X e o texto de apoio dizem o estado); alvo de 44 px ou mais.
 */

type ItemDaFaixaDeDestaques = {
  id: string;
  icone: React.ReactNode;
  /** A frase do destaque; a parte importante vai em DestaqueDaFaixa. */
  titulo: React.ReactNode;
  /** Linha de apoio, curta (por exemplo, o que o toque faz ou o estado ligado). */
  texto?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLElement>;
  href?: string;
  /** O Link do roteador do produto no lugar do <a>. */
  comoLink?: React.ElementType;
  /** Com onClick: botão de ligar e desligar (true ligado, false desligado). */
  ativo?: boolean;
  /** Nome lido pelo leitor de tela, quando a frase sozinha não diz o que o toque faz. */
  rotulo?: string;
};

type FaixaDeDestaquesProps = {
  itens: ItemDaFaixaDeDestaques[];
  /** Nome da lista para leitores de tela (por exemplo, "Destaques do mapa"). */
  rotulo: string;
  className?: string;
};

/** A parte importante da frase, na cor de texto da marca (--primary-text, 4,5:1 ou mais sobre o rosa claro). */
function DestaqueDaFaixa({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span data-slot="destaque-da-faixa" className={cn("text-[var(--primary-text,var(--primary))]", className)}>{children}</span>;
}

const display = "font-[family-name:var(--font-display)]";
const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-tint)]";

function FaixaDeDestaques({ itens, rotulo, className }: FaixaDeDestaquesProps) {
  const colunas = itens.length >= 3 ? "@2xl:grid-cols-3" : itens.length === 2 ? "@2xl:grid-cols-2" : "";
  return (
    <div data-slot="faixa-de-destaques" className={cn("@container min-w-0", className)}>
      <ul
        aria-label={rotulo}
        className={cn(
          "m-0 grid list-none grid-cols-1 gap-2 rounded-lg border border-[var(--primary-muted)] bg-[var(--surface-tint)] p-2",
          "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-normal)]",
          colunas,
        )}
      >
        {itens.map((item, i) => (
          <li key={item.id} data-destaque={item.id} className="relative flex min-w-0">
            {i > 0 && (
              // Divisória curta: horizontal com os destaques empilhados; vertical, na metade da altura, lado a lado.
              <span
                aria-hidden
                className="absolute inset-x-4 -top-1 h-px bg-[var(--primary-muted)] @2xl:inset-x-auto @2xl:-left-1 @2xl:top-1/4 @2xl:h-1/2 @2xl:w-px"
              />
            )}
            <ConteudoDoDestaque item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ConteudoDoDestaque({ item }: { item: ItemDaFaixaDeDestaques }) {
  const { icone, titulo, texto, onClick, href, comoLink, ativo, rotulo } = item;
  const temAcao = onClick !== undefined || href !== undefined;
  const alternar = onClick !== undefined && href === undefined && ativo !== undefined;
  const corpo = (
    <>
      <IconeComBase tom={temAcao ? "clicavel" : "informativo"} tamanho="lg" className={cn("mr-1", !temAcao && "bg-card")}>{icone}</IconeComBase>
      <span className="min-w-0 flex-1">
        <span className={cn(display, "block text-subtitle font-bold leading-snug tracking-[-0.01em] text-foreground [text-wrap:pretty] @5xl:text-h4")}>{titulo}</span>
        {/* Sobre o rosa claro, o cinza de apoio um pouco mais escuro mantém 4,5:1. */}
        {texto && <span className="mt-0.5 block text-body-sm leading-snug text-[color:color-mix(in_oklab,var(--muted-foreground)_70%,var(--foreground))]">{texto}</span>}
      </span>
      {temAcao && (alternar && ativo
        ? <X aria-hidden className="h-5 w-5 shrink-0 text-[var(--primary-text,var(--primary))]" />
        : <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-[var(--primary-text,var(--primary))] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-safe:group-hover:translate-x-0.5" />)}
    </>
  );
  const classe = cn(
    "group flex min-h-11 w-full min-w-0 items-center gap-3 rounded-md border border-transparent px-3 py-3 text-left @2xl:px-4 @2xl:py-4",
    temAcao && "cursor-pointer transition-[background-color,border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:bg-card hover:shadow-[var(--shadow-xs)] active:scale-[0.995] motion-reduce:transform-none",
    temAcao && foco,
    alternar && ativo && "border-primary/30 bg-card shadow-[var(--shadow-xs)]",
  );
  if (href !== undefined) {
    const Comp = comoLink ?? "a";
    return <Comp href={href} onClick={onClick} aria-label={rotulo} data-slot="destaque-da-faixa-acao" className={classe}>{corpo}</Comp>;
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-label={rotulo} aria-pressed={alternar ? ativo : undefined} data-slot="destaque-da-faixa-acao" data-ativo={alternar && ativo ? "" : undefined} className={classe}>
        {corpo}
      </button>
    );
  }
  return <div data-slot="destaque-da-faixa-acao" className={classe}>{corpo}</div>;
}

export { FaixaDeDestaques, DestaqueDaFaixa };
export type { FaixaDeDestaquesProps, ItemDaFaixaDeDestaques };
