"use client";

import * as React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { cn } from "./utils";
import { EtiquetaComMarcador } from "./etiqueta";
import { withHighlight } from "./heading";
import { useOrientacaoDoCard } from "./grade-de-cards";
import { Button } from "./button";
import { AcoesDoCard } from "./acoes-do-card";
import { IconeComBase } from "./painel-dados";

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
 * `divisorDaAcao={false}` tira a linha acima da ação (card curto, em que a ação já fica separada pelo respiro, como o
 * destaque com números). `cta.desabilitado` (só sem href): a ação indisponível, com o botão desabilitado do DS.
 * Formato enxuto (`formato="enxuto"`): a versão horizontal e curta, para telas estreitas: o card inteiro é a ação
 * (link com `cta.href` ou botão com `cta.onClick`), com o ícone na base, o título em até duas linhas (14 px no celular,
 * 16 px a partir de 640 px; o destaque na cor da marca) e a seta no fim; sem selo, descrição, números nem botão. O nome lido é o título e a ação (`cta.label`).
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
  /**
   * Ação principal. `variante`: "principal" (pílula cheia, padrão); "contorno-marca" (contorno rosa: a ação continua com a
   * cor da marca quando já há outro botão cheio na mesma área, como no mapa); "secundaria" (contorno cinza do DS, para
   * uma ação neutra).
   */
  cta: { label: string; href?: string; onClick?: () => void; variante?: "principal" | "contorno-marca" | "secundaria"; /** Ação indisponível (só sem href): o botão desabilitado do DS. */ desabilitado?: boolean };
  /** Dois ou três números lado a lado, com o rótulo embaixo; `destaque` pinta o número no tom do lenço. */
  numeros?: { valor: React.ReactNode; rotulo: React.ReactNode; destaque?: boolean }[];
  /** Linha acima da ação (padrão: sim). false: só o respiro separa a ação do conteúdo. */
  divisorDaAcao?: boolean;
  /** "completo" (padrão) ou "enxuto": horizontal e curto, o card inteiro tocável (ícone, título em até 2 linhas e seta). */
  formato?: "completo" | "enxuto";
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
  orientation: orientacaoFixa, size = "m", eyebrow, title, description, cta, secondary, visual, surface = "card", numeros, divisorDaAcao = true, formato = "completo", className, ...props
}: PartnerCardProps) {
  if (formato === "enxuto") return <PartnerCardEnxuto title={title} cta={cta} visual={visual} className={className} />;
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
        // horizontal: o ícone fica alinhado ao topo da etiqueta (início do conteúdo), nunca centralizado na altura
        horizontal ? "flex flex-col gap-6 sm:flex-row sm:items-start" : "flex flex-col gap-5",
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
          <AcoesDoCard divisor={divisorDaAcao} className={dark ? "[--ds-divisor-cor:rgb(255_255_255/0.16)]" : undefined}>
            {secondary && (
              <Button asChild={!!secondary.href} variant="link" size={tamanhoDoBotao[size]} onClick={secondary.href ? undefined : secondary.onClick} type={secondary.href ? undefined : "button"} className={dark ? "text-white/85 hover:text-white" : undefined}>
                {secondary.href ? <a href={secondary.href}>{secondary.label}</a> : secondary.label}
              </Button>
            )}
            <Button asChild={!!cta.href} variant={cta.variante === "contorno-marca" ? "contorno-marca" : cta.variante === "secundaria" ? "secondary" : "default"} size={tamanhoDoBotao[size]} onClick={cta.href ? undefined : cta.onClick} type={cta.href ? undefined : "button"} disabled={!cta.href && cta.desabilitado ? true : undefined} className={cn("group", dark && "focus-visible:ring-offset-[var(--graphite-950)]")}>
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

/** Formato enxuto do PartnerCard: horizontal, o card inteiro é a ação (link ou botão). */
function PartnerCardEnxuto({ title, cta, visual, className }: Pick<PartnerCardProps, "title" | "cta" | "visual" | "className">) {
  const classe = cn(
    "group relative isolate flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-border bg-card p-3 text-left text-foreground",
    "transition-[border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-xs)] active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    className,
  );
  const corpo = (
    <>
      {/* brilho na cor primária, no lado da seta */}
      <span aria-hidden className="pointer-events-none absolute -right-10 top-1/2 -z-10 h-32 w-44 -translate-y-1/2 rounded-full bg-primary/10 blur-2xl" />
      {visual && <IconeComBase tom="clicavel" tamanho="lg">{visual}</IconeComBase>}
      <span className="min-w-0 flex-1 text-body-sm leading-snug sm:text-body [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
        {withHighlight(title, "font-bold text-primary-text")}
        <span className="sr-only">. {cta.label}</span>
      </span>
      <ChevronRight aria-hidden className="size-5 shrink-0 text-[var(--primary-text,var(--primary))] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </>
  );
  return cta.href ? (
    <a href={cta.href} data-slot="partner-card" data-formato="enxuto" className={classe}>{corpo}</a>
  ) : (
    <button type="button" onClick={cta.onClick} disabled={cta.desabilitado} data-slot="partner-card" data-formato="enxuto" className={cn(classe, "disabled:cursor-not-allowed disabled:opacity-60")}>{corpo}</button>
  );
}
