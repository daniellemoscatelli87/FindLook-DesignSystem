"use client";

import * as React from "react";
import { Heart, Flame, PackageCheck, RefreshCw, Bell, ChevronRight, Check, Clock } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { EtiquetaComMarcador } from "./etiqueta";
import { AcoesDoCard } from "./acoes-do-card";
import { IconeModa, type NomeIconeModa } from "./fashion-icons";
import { useOrientacaoDoCard } from "./grade-de-cards";

/**
 * ProductCard (card de peça)
 *
 * Card de uma peça na busca, nos favoritos ou na vitrine da loja. Segue a anatomia do Card do sistema:
 * superfície `--card`, borda `--border`, raio `--radius`, sombra `--shadow-sm`; imagem em superfície de apoio
 * (`--surface-tint`); ação principal com o Button padrão; favorito como botão de alternância com estado
 * acessível (aria-pressed); estoque sempre com ícone + texto, nunca só cor.
 *
 * Sempre presentes: estoque com quantidade e "Atualizado há …", acima do divisor; abaixo dele, só a ação.
 * Nome da peça inteiro, quebrando a linha (sem reticências nem o title do navegador).
 * Escassez: `quantidade <= estoque.poucasAte` (padrão 3) mostra a tag na primária ("Só 2 restantes" /
 * "Última peça") e a contagem na primária. Esgotada (0): imagem e textos em preto e branco, só o favorito
 * e o botão coloridos, botão "Avise-me" com sino.
 * `orientation="horizontal"`: imagem à esquerda, conteúdo à direita (listas e resultados em linha). Sem orientation, segue a
 * GradeDeCards: horizontal quando a grade virou lista. Na horizontal, a ação fica
 * abaixo do divisor, no canto inferior direito (Card com ação: divisor e botão no canto inferior direito).
 * Desconto: `precoAntigo` mostra o preço anterior riscado, na primária, acima do atual; o percentual "-N%" fica ao lado do atual.
 * Ações: "Ver peça" (primária, com chevron) ou, esgotada, "Avise-me" (contorno na primária, com sino), à direita da
 * linha da ação, depois do divisor; no celular, na largura toda (regra da ação nos cards).
 * Vitrine da loja: mostrarFavorito={false} esconde o coração; estoque.texto troca "N disponíveis" (por
 * exemplo, pelos tamanhos) e estoque.legenda troca "Atualizado há …" (por exemplo, "Publicada há 3 dias"); cta.icone troca
 * o chevron; selecao mostra o botão "Marcar" (alternância com aria-pressed e check), para juntar várias peças numa
 * mensagem só (BarraDeSelecao). Com poucasAte={0} a tag de escassez não aparece.
 * Peça sugerida (uma lista de peças parecidas com um pedido): `destaque` põe uma etiqueta curta sobre a imagem, no lugar
 * da "Novo" (por exemplo, "A mais parecida"); na horizontal (imagem estreita), ela vai para o alto do conteúdo, acima do
 * nome, como a tag de escassez; `descricao` mostra, abaixo da loja, uma frase curta que explica a peça (por
 * que ela foi sugerida), em até 3 linhas; `cta={null}` tira a linha da ação, para quando não há o que fazer com a peça
 * (a loja não tem como receber mensagem, por exemplo). Sem ação, o card não ganha divisor.
 */
export type ProductStock = {
  quantidade: number;
  /** Texto relativo, já formatado pelo produto: "há 2 h", "ontem", "há 3 dias". */
  atualizadoHa: string;
  /** Troca "N disponíveis" (por exemplo, "Tamanhos P, M e G"). */
  texto?: string;
  /** Troca "Atualizado há …" (por exemplo, "Publicada há 3 dias"). */
  legenda?: string;
  /** Limite para a tag de escassez (inclusive). Padrão: 3. */
  poucasAte?: number;
};

export type ProductCardProps = Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  nome: string;
  loja: string;
  estilo?: string;
  preco: number | string;
  /** Preço anterior, quando há desconto: aparece riscado acima do atual, com o percentual calculado (só com números). */
  precoAntigo?: number | string;
  /** Peça recém-cadastrada: etiqueta "Novo" sobre a imagem (EtiquetaComMarcador pequena), canto inferior esquerdo. */
  novo?: boolean;
  /** Etiqueta curta de destaque sobre a imagem, no lugar da "Novo" (por exemplo, "A mais parecida"); na horizontal, acima do nome. */
  destaque?: string;
  /** Frase curta abaixo da loja que explica a peça (por exemplo, por que ela foi sugerida). Até 3 linhas. */
  descricao?: React.ReactNode;
  /** Imagem da peça; sem ela, um ícone de moda ocupa a área. */
  imagem?: { src: string; alt: string };
  icone?: NomeIconeModa;
  favorito?: boolean;
  onFavoritar?: (favorito: boolean) => void;
  estoque: ProductStock;
  /** Ação principal. `null` tira a linha da ação (sem divisor). */
  cta?: { label?: string; href?: string; onClick?: () => void; /** Troca o chevron (por exemplo, o ícone de conversa). */ icone?: React.ReactNode } | null;
  /** Mostra o coração de favorito. Padrão: true. */
  mostrarFavorito?: boolean;
  /** Botão "Marcar" (alternância), para escolher várias peças. */
  selecao?: { marcada: boolean; onMarcar: (marcada: boolean) => void; rotulo?: string };
  /** Densidade compacta para listas em telas estreitas. */
  compacto?: boolean;
  orientation?: "vertical" | "horizontal";
};

const formatarPreco = (v: number | string) =>
  typeof v === "number" ? v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : v;

export function ProductCard({
  nome, loja, estilo, preco, precoAntigo, novo = false, destaque, descricao, imagem, icone = "camiseta", favorito = false, onFavoritar, estoque, cta, mostrarFavorito = true, selecao, compacto = false, orientation: orientacaoFixa, className, ...props
}: ProductCardProps) {
  const [fav, setFav] = React.useState(favorito);
  React.useEffect(() => setFav(favorito), [favorito]);
  const toggle = () => { const v = !fav; setFav(v); onFavoritar?.(v); };
  const daGrade = useOrientacaoDoCard();
  const orientation = orientacaoFixa ?? daGrade ?? "vertical";
  const horizontal = orientation === "horizontal";
  const poucasAte = estoque.poucasAte ?? 3;
  const escasso = estoque.quantidade > 0 && estoque.quantidade <= poucasAte;
  const esgotado = estoque.quantidade <= 0;
  const Cta = cta?.href ? "a" : "button";
  const ctaLabel = cta?.label ?? (esgotado ? "Avise-me" : "Ver peça");
  const desconto = typeof preco === "number" && typeof precoAntigo === "number" && precoAntigo > preco ? Math.round((1 - preco / precoAntigo) * 100) : null;
  const tagCls = "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-caption font-bold uppercase tracking-[0.08em] shadow-[var(--shadow-sm)]";
  // na vertical a tag de estoque fica sobre a imagem; na horizontal (imagem estreita) vai para o conteúdo
  const tagEstoque = escasso ? (
    <span className={cn(tagCls, "bg-primary text-primary-foreground")}><Flame className="h-3.5 w-3.5" aria-hidden />{estoque.quantidade === 1 ? "Última peça" : `Só ${estoque.quantidade} restantes`}</span>
  ) : esgotado ? (
    <span className={cn(tagCls, "bg-muted text-muted-foreground")}>Esgotada</span>
  ) : null;

  return (
    <article
      data-slot="product-card"
      data-orientation={orientation}
      className={cn(
        "group/pc overflow-hidden rounded-[var(--radius)] border border-border bg-card text-card-foreground transition-shadow duration-200 hover:shadow-[var(--shadow-md)]",
        horizontal ? "flex" : "flex flex-col",
        className,
      )}
      {...props}
    >
      {/* Imagem: a área em preto e branco quando esgotada; o favorito fica fora dela e mantém a cor */}
      {/* Horizontal: a foto ocupa 2/5 da largura (1/3 no compacto), entre 7 e 12rem, na altura inteira do card; o texto fica
          com o resto, sem sobra de espaço entre o preço e o estoque. */}
      <div className={cn("relative shrink-0", horizontal ? (compacto ? "w-1/3 min-w-28 max-w-36" : "w-2/5 min-w-28 max-w-48") : "w-full")}>
        <div className={cn("flex h-full items-center justify-center bg-[var(--surface-tint,var(--muted))]", horizontal ? "min-h-40" : compacto ? "aspect-[4/3]" : "aspect-square", esgotado && "grayscale")}>
          {imagem ? (
            <img src={imagem.src} alt={imagem.alt} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <IconeModa nome={icone} size={compacto ? 48 : horizontal ? 64 : 88} strokeWidth={1.5} className="text-[var(--primary-text,var(--primary))] opacity-80" titulo={nome} />
          )}
          {!horizontal && tagEstoque && <span className="absolute left-3 top-3">{tagEstoque}</span>}
          {((destaque && !horizontal) || novo) && <span className="absolute bottom-3 left-3"><EtiquetaComMarcador tamanho="pequena">{destaque && !horizontal ? destaque : "Novo"}</EtiquetaComMarcador></span>}
        </div>
        {mostrarFavorito && <button
          type="button"
          aria-pressed={fav}
          aria-label={fav ? `Remover ${nome} dos favoritos` : `Salvar ${nome} nos favoritos`}
          onClick={toggle}
          className={cn(
            "absolute right-3 top-3 inline-flex items-center justify-center rounded-full border bg-card shadow-[var(--shadow-sm)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            horizontal && compacto ? "h-8 w-8" : "h-10 w-10",
            fav ? "border-primary/20 text-primary" : "border-border text-muted-foreground hover:text-primary",
          )}
        >
          <Heart className={horizontal && compacto ? "h-4 w-4" : "h-5 w-5"} fill={fav ? "currentColor" : "none"} aria-hidden />
        </button>}
      </div>

      {/* Conteúdo */}
      <div className={cn("flex min-w-0 flex-1 flex-col", compacto ? "gap-2 p-4" : horizontal ? "gap-2 p-4 sm:p-5" : "gap-3 p-5")}>
        <div className={cn("flex min-w-0 flex-col", !horizontal && "flex-1", compacto || horizontal ? "gap-2" : "gap-3", esgotado && "grayscale")}>
          <div>
            {horizontal && tagEstoque && <div className="mb-2">{tagEstoque}</div>}
            {horizontal && destaque && <div className="mb-2"><EtiquetaComMarcador tamanho="pequena">{destaque}</EtiquetaComMarcador></div>}
            {/* Nome em até duas linhas (regra dos títulos nos cards); o que passar termina em reticências. O nome inteiro
                continua no texto (leitores de tela) e no title (quem usa o mouse). */}
            <h3 title={nome} className={cn("line-clamp-2 font-semibold tracking-[-0.01em] text-foreground [overflow-wrap:anywhere]", compacto || horizontal ? "text-body" : "text-subtitle")} style={{ fontFamily: "var(--font-sans)" }}>{nome}</h3>
            <p className="mt-1 truncate text-body-sm text-muted-foreground">{loja}{estilo ? ` · ${estilo}` : ""}</p>
            {descricao && <p data-slot="product-card-descricao" className="mt-2 line-clamp-3 text-body-sm text-foreground">{descricao}</p>}
          </div>
          <div>
            {precoAntigo !== undefined && (
              <p className="text-body-sm font-semibold text-[var(--primary-text,var(--primary))] line-through decoration-[var(--primary-text,var(--primary))]/70"><span className="sr-only">De </span>{formatarPreco(precoAntigo)}</p>
            )}
            <p className="flex flex-wrap items-center gap-2">
              <span className={cn("font-bold tracking-[-0.02em] text-foreground", compacto || horizontal ? "text-subtitle" : "text-h3")}>{precoAntigo !== undefined && <span className="sr-only">por </span>}{formatarPreco(preco)}</span>
              {desconto !== null && desconto > 0 && (
                <span className="rounded-full bg-[var(--primary-muted)] px-2 py-1 text-caption font-bold text-[var(--primary-text,var(--primary))]">-{desconto}%</span>
              )}
            </p>
          </div>
          <div className={cn("flex flex-col gap-1 text-label text-muted-foreground", !horizontal && "mt-auto")}>
            <span className={cn("inline-flex items-center gap-1 font-semibold", esgotado ? "text-muted-foreground" : escasso ? "text-[var(--primary-text,var(--primary))]" : "text-foreground")}>
              <PackageCheck className={cn("h-3.5 w-3.5", !esgotado && !escasso && "text-[var(--success)]")} aria-hidden />
              {esgotado ? "Sem peças no momento" : estoque.texto ?? (estoque.quantidade === 1 ? "1 disponível" : `${estoque.quantidade} disponíveis`)}
            </span>
            <span className="inline-flex items-center gap-1">{estoque.legenda ? <Clock className="h-3 w-3" aria-hidden /> : <RefreshCw className="h-3 w-3" aria-hidden />}{estoque.legenda ?? `Atualizado ${estoque.atualizadoHa}`}</span>
          </div>
        </div>
        {/* Linha da ação (regra da ação nos cards): divisor e os botões à direita; no celular, na largura toda.
            "Marcar" (secundária) vem antes de "Ver peça" (principal), que fica na ponta direita (e em cima, no celular). */}
        {cta !== null && <AcoesDoCard className={horizontal ? "mt-auto pt-3" : undefined}>
          {selecao && !esgotado && (
            <button
              type="button"
              aria-pressed={selecao.marcada}
              aria-label={`${selecao.marcada ? "Desmarcar" : "Marcar"} ${nome}`}
              onClick={() => selecao.onMarcar(!selecao.marcada)}
              className={cn(
                "ds-acoes-do-card__botao inline-flex h-9 justify-center items-center gap-1.5 rounded-full border px-3 text-[0.8125rem] font-semibold transition-colors duration-[var(--duration-fast,150ms)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                selecao.marcada ? "border-primary bg-[var(--primary-muted)] text-[var(--primary-text,var(--primary))]" : "border-[var(--border-strong,var(--border))] text-foreground hover:bg-muted",
              )}
            >
              <span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-[4px] border", selecao.marcada ? "border-primary bg-primary text-primary-foreground" : "border-[var(--border-strong,var(--border))]")}>
                {selecao.marcada && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
              {selecao.rotulo ?? (selecao.marcada ? "Marcada" : "Marcar")}
            </button>
          )}
          <Button asChild size={compacto || horizontal ? "sm" : "default"} variant={esgotado ? "contorno-marca" : "default"} className="whitespace-nowrap rounded-full px-5">
            <Cta {...(cta?.href ? { href: cta.href } : { type: "button", onClick: cta?.onClick })}>
              {esgotado && <Bell aria-hidden />}{!esgotado && cta?.icone}{ctaLabel}{!esgotado && !cta?.icone && <ChevronRight aria-hidden />}
            </Cta>
          </Button>
        </AcoesDoCard>}
      </div>
    </article>
  );
}
