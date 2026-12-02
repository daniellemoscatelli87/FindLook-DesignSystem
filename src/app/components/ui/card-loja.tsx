"use client";

import * as React from "react";
import { Check, Clock, Info, MapPin } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { AcoesDoCard } from "./acoes-do-card";

/**
 * Card de loja (FindLook): o cartão que abre ao tocar num pino do mapa e o item da lista "Lojas no mapa".
 *
 * CardDeLoja (o card de perfil da loja): nome (obrigatório, até 2 linhas), estilo · bairro, uma linha de apoio opcional
 * (info, com relógio), foto opcional (vertical ou horizontal), selo "Exemplo fictício" (quando a loja é de exemplo) e a
 * ação "Ver perfil" na linha da ação do DS (AcoesDoCard). Sem foto, é o cartão compacto do pino do mapa.
 * A ação pode estar indisponível: o motivo aparece em texto, ligado ao botão por aria-describedby.
 * ItemDeLoja: linha da lista ao lado do mapa; tocar seleciona a loja (aria-pressed) e leva o mapa até ela.
 * A loja selecionada ganha fundo rosa claro e um check (o estado não depende só da cor).
 * Numa GradeDeCards, o CardDeLoja estica até a altura da linha e a ação desce para a base.
 */


type AcaoDaLoja = {
  rotulo: string;
  href?: string;
  onClick?: () => void;
  /** Motivo de a ação ainda não estar disponível (por exemplo, "Perfil disponível quando a loja entrar na rede"). */
  indisponivel?: string;
};

type CardDeLojaProps = {
  nome: string;
  estilo?: string;
  bairro?: string;
  /** Foto da fachada, do interior ou da vitrine (opcional). Com foto, o card ganha a mídia e o divisor antes da ação. */
  foto?: { src: string; alt: string };
  /** Uma linha curta de apoio, com ícone de relógio ("Aberto até 19h"). */
  info?: string;
  /** Com foto: "vertical" (foto em cima, padrão) ou "horizontal" (foto à esquerda, para listas; no celular vira vertical). */
  orientacao?: "vertical" | "horizontal";
  /** Mostra o selo "Exemplo fictício": use em toda loja que não é real. */
  exemplo?: boolean;
  rotuloExemplo?: string;
  acao?: AcaoDaLoja;
  /** Nível do título (padrão h3). */
  nivel?: 2 | 3 | 4;
  className?: string;
};

function BotaoDaLoja({ acao, idMotivo }: { acao: AcaoDaLoja; idMotivo: string }) {
  if (acao.indisponivel) {
    return (
      <Button type="button" aria-disabled="true" aria-describedby={idMotivo} className="cursor-not-allowed opacity-60" onClick={(e) => e.preventDefault()}>
        {acao.rotulo}
      </Button>
    );
  }
  return acao.href ? (
    <Button asChild><a href={acao.href} onClick={acao.onClick}>{acao.rotulo}</a></Button>
  ) : (
    <Button type="button" onClick={acao.onClick}>{acao.rotulo}</Button>
  );
}

function CardDeLoja({ nome, estilo, bairro, foto, info, orientacao = "vertical", exemplo = false, rotuloExemplo = "Exemplo fictício", acao, nivel = 3, className }: CardDeLojaProps) {
  const id = React.useId();
  const Titulo = `h${nivel}` as "h2" | "h3" | "h4";
  const detalhe = [estilo, bairro].filter(Boolean).join(" · ");
  const horizontal = !!foto && orientacao === "horizontal";
  return (
    <article
      data-slot="card-de-loja"
      data-orientacao={foto ? orientacao : "compacto"}
      aria-labelledby={`${id}-nome`}
      className={cn(
        "flex w-full min-w-0 overflow-hidden border border-border bg-card",
        foto ? "rounded-xl" : "rounded-lg",
        horizontal ? "flex-col sm:flex-row" : "flex-col",
        className,
      )}
    >
      {foto && (
        <div className={cn("shrink-0 overflow-hidden bg-muted", horizontal ? "aspect-[16/10] w-full sm:aspect-auto sm:min-h-40 sm:w-2/5 sm:max-w-56" : "aspect-[16/10] w-full")}>
          <img src={foto.src} alt={foto.alt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      )}
      <div className={cn("flex min-w-0 flex-1 flex-col items-start", foto ? "p-5" : "p-4")}>
        <Titulo id={`${id}-nome`} title={nome} className="line-clamp-2 text-body font-bold leading-snug text-foreground [overflow-wrap:anywhere]">{nome}</Titulo>
        {detalhe && (
          <p className="mt-1 flex items-start gap-1 text-body-sm text-muted-foreground">
            <MapPin className="mt-1 size-3.5 shrink-0 text-primary-text" aria-hidden />
            {detalhe}
          </p>
        )}
        {info && (
          <p className="mt-1 flex items-start gap-1 text-body-sm text-muted-foreground">
            <Clock className="mt-1 size-3.5 shrink-0 text-muted-foreground" aria-hidden />
            {info}
          </p>
        )}
        {exemplo && (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning-muted px-2 py-1 text-caption font-semibold text-foreground">
            <Info className="size-3 text-warning-text" aria-hidden /> {rotuloExemplo}
          </span>
        )}
        {acao && (
          <div className={cn("mt-auto self-stretch", foto ? "pt-4" : "pt-3")}>
            {/* A linha da ação do DS: no card pequeno, o botão ocupa a largura toda; com foto, divisor suave em cima. */}
            <AcoesDoCard divisor={!!foto}>
              <BotaoDaLoja acao={acao} idMotivo={`${id}-motivo`} />
            </AcoesDoCard>
            {acao.indisponivel && <p id={`${id}-motivo`} className="mt-1 text-label text-muted-foreground">{acao.indisponivel}</p>}
          </div>
        )}
      </div>
    </article>
  );
}

type ItemDeLojaProps = {
  nome: string;
  estilo?: string;
  bairro?: string;
  selecionada?: boolean;
  onSelecionar?: () => void;
  className?: string;
};

function ItemDeLoja({ nome, estilo, bairro, selecionada = false, onSelecionar, className }: ItemDeLojaProps) {
  const detalhe = [estilo, bairro].filter(Boolean).join(" · ");
  return (
    <button
      type="button"
      data-slot="item-de-loja"
      onClick={onSelecionar}
      aria-pressed={selecionada}
      className={cn(
        // Linha de lista: hover e seleção na linha inteira, sem cantos; foco por dentro.
        "flex w-full min-w-0 items-center gap-3 rounded-none px-2 py-2 text-left transition-colors hover:bg-row-hover aria-pressed:bg-primary-suave aria-pressed:hover:bg-primary-suave",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
        className,
      )}
    >
      <MapPin className={cn("size-4 shrink-0 text-primary-text", selecionada && "fill-primary-muted")} aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-body-sm leading-5 font-semibold text-foreground">{nome}</span>
        {detalhe && <span className="block truncate text-label leading-4 text-muted-foreground">{detalhe}</span>}
      </span>
      {selecionada && <Check className="size-4 shrink-0 text-primary-text" aria-hidden />}
    </button>
  );
}

export { CardDeLoja, ItemDeLoja };
export type { CardDeLojaProps, ItemDeLojaProps, AcaoDaLoja };
