"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "./utils";
import { EtiquetaComMarcador } from "./etiqueta";
import { withHighlight } from "./heading";
import { useOrientacaoDoCard } from "./grade-de-cards";
import { Button } from "./button";
import { AcoesDoCard } from "./acoes-do-card";

/**
 * PartnerCard (card de convite ao parceiro)
 *
 * Card que convida ao cadastro: selo, título com destaque, texto curto, ação principal (no horizontal, o visual fica à
 * esquerda, como a mídia do Card, e as ações na ponta direita)
 * e link secundário opcional. Vertical ou horizontal; tamanhos p, m e g. Sem orientation, segue a GradeDeCards:
 * horizontal quando a grade virou lista.
 * Fundo de card com um brilho suave na cor primária no canto, como o hero do site.
 * Números (`numeros`, opcional): dois ou três números grandes lado a lado, separados por uma divisória, com o rótulo
 * embaixo (por exemplo, "240 lojas" e "+12 novas"); o número em destaque fica no tom do lenço (texto grande).
 * Ação (`cta.variante`): "principal" (pílula cheia, padrão); "contorno-rosa" (contorno na cor da marca, o botão deste
 * card quando ele destaca um número ou um lugar e outra ação cheia já está na mesma área, como no mapa de bairros);
 * "secundaria" (o contorno cinza do DS, para uma ação neutra, sem destaque da marca). `divisorDaAcao={false}` tira a linha acima da ação (card curto, em que a ação já fica
 * separada pelo respiro, como o destaque com números).
 */
type Size = "p" | "m" | "g";

export type PartnerCardProps = React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "vertical" | "horizontal";
  size?: Size;
  /** Texto do selo (eyebrow). */
  eyebrow?: React.ReactNode;
  /** Título; destaque entre **asteriscos**. */
  title: string;
  description?: React.ReactNode;
  /** Ação principal. `variante`: "principal" (cheia), "contorno-rosa" (contorno na cor da marca, o deste card ao lado de
   *  outra ação cheia) ou "secundaria" (o contorno cinza do DS, ação neutra). */
  cta: { label: string; href?: string; onClick?: () => void; variante?: "principal" | "contorno-rosa" | "secundaria"; /** Ação indisponível (só sem href): o botão desabilitado do DS. */ desabilitado?: boolean };
  /** Dois ou três números lado a lado, com o rótulo embaixo; `destaque` pinta o número no tom do lenço. */
  numeros?: { valor: React.ReactNode; rotulo: React.ReactNode; destaque?: boolean }[];
  /** Linha acima da ação (padrão: sim). false: só o respiro separa a ação do conteúdo. */
  divisorDaAcao?: boolean;
  /** Link secundário discreto. */
  secondary?: { label: string; href?: string; onClick?: () => void };
  /** Ícone, símbolo ou imagem (ocupa a área visual). */
  visual?: React.ReactNode;
  /** Superfície: card branco, rosa de apoio ou grafite. */
  surface?: "card" | "tint" | "dark";
};

const pad: Record<Size, string> = { p: "p-5", m: "p-6 sm:p-8", g: "p-8 sm:p-12" };
const titleSize: Record<Size, string> = {
  p: "text-body-lg leading-snug tracking-[-0.015em]",
  m: "text-h3 sm:text-h2 leading-tight tracking-[-0.025em]",
  g: "text-h2 sm:text-h1 leading-[1.1] tracking-[-0.03em]",
};
const descSize: Record<Size, string> = { p: "text-body-sm", m: "text-body", g: "text-body-lg" };
const visualBox: Record<Size, string> = { p: "h-12 w-12", m: "h-16 w-16", g: "h-24 w-24" };
const tamanhoDoBotao: Record<Size, "default" | "lg"> = { p: "default", m: "default", g: "lg" };

export function PartnerCard({
  orientation: orientacaoFixa, size = "m", eyebrow, title, description, cta, secondary, visual, surface = "card", numeros, divisorDaAcao = true, className, ...props
}: PartnerCardProps) {
  const daGrade = useOrientacaoDoCard();
  const horizontal = (orientacaoFixa ?? daGrade ?? "vertical") === "horizontal";
  const dark = surface === "dark";
  return (
    <div
      data-slot="partner-card"
      className={cn(
        "relative isolate overflow-hidden rounded-xl border transition-shadow duration-200 hover:shadow-[var(--shadow-lg)]",
        surface === "card" && "border-border bg-card text-card-foreground",
        surface === "tint" && "border-primary/15 bg-[var(--surface-tint,var(--primary-muted))] text-foreground",
        dark && "border-white/10 bg-[var(--graphite-950)] text-white shadow-[var(--shadow-md)]",
        pad[size],
        horizontal ? "flex flex-col gap-6 sm:flex-row sm:items-center" : "flex flex-col gap-5",
        className,
      )}
      {...props}
    >
      {/* brilho na cor primária, como o fundo do hero */}
      <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 -z-10 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />

      {visual && (
        <div className={cn("flex shrink-0 items-center justify-center rounded-lg", dark ? "bg-white/10" : "bg-[var(--primary-muted)]", visualBox[size])}>
          <span className={cn("flex items-center justify-center text-primary", size === "p" ? "[&>svg]:h-6 [&>svg]:w-6 [&>img]:h-7" : size === "m" ? "[&>svg]:h-8 [&>svg]:w-8 [&>img]:h-10" : "[&>svg]:h-12 [&>svg]:w-12 [&>img]:h-14")}>{visual}</span>
        </div>
      )}

      <div className={cn("@container/parceiro min-w-0", horizontal ? "flex-1" : "flex flex-1 flex-col")}>
        {eyebrow && (
          <div className="mb-3">
            {/* Etiqueta com marcador: a clara no card claro; só o contorno no card escuro. */}
            <EtiquetaComMarcador tamanho="pequena" variante={dark ? "contorno" : "clara"}>{eyebrow}</EtiquetaComMarcador>
          </div>
        )}
        <h3 className={cn("font-bold [text-wrap:pretty]", titleSize[size], dark ? "text-white" : "text-foreground")} style={{ fontFamily: "var(--font-sans)" }}>
          {/* Destaque no tom do lenço só em texto grande; o título pequeno (18 px) no fundo claro usa o pink de texto */}
          {withHighlight(title, size === "p" && !dark ? "text-primary-text" : "text-primary-destaque")}
        </h3>
        {description && <p className={cn("mt-2 max-w-prose leading-relaxed", descSize[size], dark ? "text-white/70" : surface === "tint" ? "text-[color:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]" : "text-muted-foreground")}>{description}</p>}
        {/* Ações (regra da ação nos cards): divisor e a linha da ação (AcoesDoCard), com a
            ação principal (pílula) na ponta direita e o secundário como botão link. No celular, os dois ocupam a largura
            toda, um embaixo do outro, o principal em cima; do tablet em diante, lado a lado, à direita. */}
        {numeros && numeros.length > 0 && (
          <dl data-slot="numeros-do-convite" className={cn("m-0 grid divide-x", numeros.length >= 3 ? "grid-cols-3" : "grid-cols-2", size === "p" ? "mt-4" : "mt-6", dark ? "divide-white/15" : "divide-border")}>
            {numeros.map((n, i) => (
              <div key={i} className="flex min-w-0 flex-col-reverse items-center px-2 text-center">
                <dt className={cn("text-body-sm", dark ? "text-white/70" : "text-muted-foreground")}>{n.rotulo}</dt>
                <dd className={cn("m-0 font-extrabold leading-tight tabular-nums tracking-[-0.02em]", size === "p" ? "text-h3" : "text-h2", n.destaque ? "text-primary-destaque" : dark ? "text-white" : "text-foreground")} style={{ fontFamily: "var(--font-sans)" }}>{n.valor}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className={cn("mt-auto", size === "p" ? "pt-4" : "pt-6")}>
          <AcoesDoCard divisor={divisorDaAcao} className={dark ? "border-white/10" : undefined}>
            {secondary && (
              <Button asChild={!!secondary.href} variant="link" size={tamanhoDoBotao[size]} onClick={secondary.href ? undefined : secondary.onClick} type={secondary.href ? undefined : "button"} className={dark ? "text-white/85 hover:text-white" : undefined}>
                {secondary.href ? <a href={secondary.href}>{secondary.label}</a> : secondary.label}
              </Button>
            )}
            <Button
              asChild={!!cta.href}
              variant={cta.variante === "secundaria" || cta.variante === "contorno-rosa" ? "secondary" : "default"}
              size={tamanhoDoBotao[size]}
              onClick={cta.href ? undefined : cta.onClick}
              type={cta.href ? undefined : "button"}
              disabled={!cta.href && cta.desabilitado ? true : undefined}
              data-variante={cta.variante ?? "principal"}
              className={cn(
                "group",
                // Contorno rosa: borda e texto em --primary-text (pink-600 no claro, 6,4:1 sobre o branco; pink-300 no escuro),
                // fundo transparente; hover e toque no rosa de destaque (--primary-muted, 5,2:1); desabilitado, o do DS.
                cta.variante === "contorno-rosa" && "border-[var(--primary-text)] text-[var(--primary-text)] hover:bg-[var(--primary-muted)] hover:text-[var(--primary-text)] active:bg-[var(--primary-muted)] dark:border-[var(--primary-text)] dark:bg-transparent dark:hover:bg-[var(--primary-muted)]",
                dark && "focus-visible:ring-offset-[var(--graphite-950)]",
              )}
            >
              {cta.href ? (
                <a href={cta.href}>{cta.label}<ArrowRight className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /></a>
              ) : (
                <>{cta.label}<ArrowRight className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /></>
              )}
            </Button>
          </AcoesDoCard>
        </div>
      </div>
    </div>
  );
}
