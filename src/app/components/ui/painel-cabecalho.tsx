"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, EllipsisVertical } from "lucide-react";
import { cn } from "./utils";
import { Heading } from "./heading";
import { Button, buttonVariants } from "./button";
import { BotaoDeAcoes, type OpcaoDeAcao } from "./botao-de-acoes";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./breadcrumb";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "./alert-dialog";

/**
 * Cabeçalho da página (CabecalhoDaPagina): o cabeçalho único das telas administrativas, o mesmo componente e a mesma
 * API nos dois design systems; só os tokens mudam. Um componente modular: só o título é obrigatório, e cada parte que
 * falta sai sem deixar espaço vazio. Fica fora de qualquer card, direto no fundo da página; o conteúdo vem embaixo.
 *
 * Partes, nesta ordem, no computador (a partir de 1280 px de tela):
 *  1. linha de navegação e ações: trilha (Breadcrumb do DS) à esquerda e ações da página à direita, centralizadas na
 *     altura. Sem trilha e sem ações, a linha some;
 *  2. pré-título (preTitulo): saudação, nome do módulo ou categoria, menor que o título, na cor da marca;
 *  3. título (Heading tamanho "page", h1): quebra de linha natural, nunca reticências; o trecho entre ** ** fica na cor
 *     da marca. Usa a largura toda, porque as ações ficam na linha de cima;
 *  4. descrição: texto secundário, várias linhas, no máximo cerca de 65 caracteres por linha;
 *  5. abas da página (AbasDaPagina): só as sublinhadas, alinhadas à esquerda, na largura toda, com a linha divisória.
 *
 * Ações (no máximo dois botões): acaoPrincipal (botão cheio, na ponta direita), acaoSecundaria (botão secundário, à
 * esquerda da principal) e maisAcoes (o menu "Mais ações", o BotaoDeAcoes do DS). Com principal, secundária e mais
 * ações, a secundária entra no topo do menu, para nunca passar de dois botões. Ações destrutivas ficam no menu, por
 * último, e pedem confirmação (confirmacao). Sem ações complementares, o menu não aparece.
 *
 * Celular e tablet (abaixo de 1280 px de tela): a trilha vira "voltar" (seta para a página de cima e o nome da página
 * atual); as abas rolam para o lado quando não cabem, com a aba ativa sempre à vista; as ações vão para uma barra
 * flutuante no pé da tela, à direita: o botão redondo de mais ações (secundária e menu) e a ação principal em pílula.
 * A barra respeita a área segura do aparelho e reserva espaço no fim da rolagem, para não cobrir o conteúdo.
 *
 * A barra é desenhada no fim do <body> (portal); dentro de um elemento marcado com data-destino-da-barra (moldura de
 * demonstração), vai para ele, e essa moldura precisa criar o próprio contexto de posição (contain: layout ou
 * transform), para a barra ficar no pé dela. modo fixa um dos dois desenhos, para demonstrações.
 */

/* ── Tipos ───────────────────────────────────────────────────── */
type ItemDaTrilha = {
  rotulo: string;
  href?: string;
  onClick?: () => void;
};

type AcaoDaPagina = {
  rotulo: string;
  /** Ícone Lucide antes do texto (decorativo). */
  icone?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  desabilitada?: boolean;
};

type AcaoDoMenuDaPagina = {
  rotulo: string;
  icone?: React.ReactNode;
  onSelect?: () => void;
  href?: string;
  /** Apagar, excluir: cor de erro, por último, depois de um separador. */
  destrutiva?: boolean;
  /** Pede confirmação antes de executar onSelect (obrigatória nas ações destrutivas que não se desfazem). */
  confirmacao?: { titulo: string; descricao?: string; confirmar?: string };
  desabilitada?: boolean;
};

type TextosDoCabecalho = {
  /** Nome do botão de mais ações. Padrão: "Mais ações". */
  maisAcoes?: string;
  /** Começo do nome do botão de voltar. Padrão: "Voltar para" (+ nome da página de cima). */
  voltarPara?: string;
  /** Nome da barra de ações do celular. Padrão: "Ações da página". */
  acoesDaPagina?: string;
  cancelar?: string;
  /** Nome da trilha para leitores de tela (padrão: o do Breadcrumb do DS). Dê um nome único se houver mais de uma na página. */
  trilha?: string;
};

type CabecalhoDaPaginaProps = {
  /** Título; o trecho entre ** ** fica em destaque, na cor da marca. O único item obrigatório. */
  titulo: string;
  /** Linha curta acima do título, na cor da marca (saudação, módulo, categoria). */
  preTitulo?: React.ReactNode;
  /** Nome antigo de preTitulo (continua funcionando). */
  saudacao?: React.ReactNode;
  descricao?: React.ReactNode;
  /** Trilha: da página mais alta até a atual (a última é a página atual). No celular e no tablet, vira "voltar". */
  trilha?: ItemDaTrilha[];
  acaoPrincipal?: AcaoDaPagina;
  acaoSecundaria?: AcaoDaPagina;
  /** Ações complementares, no menu "Mais ações". */
  maisAcoes?: AcaoDoMenuDaPagina[];
  /** Forma antiga: ações livres (botões do DS). Prefira acaoPrincipal, acaoSecundaria e maisAcoes. */
  acoes?: React.ReactNode;
  /** Abas da página: use AbasDaPagina. */
  abas?: React.ReactNode;
  /** Componente de link do roteador do produto (ex.: Link do Next.js), para a trilha e as ações com href. */
  componenteDeLink?: React.ElementType;
  /** Ações na barra flutuante no celular e no tablet. Padrão: true. Com false, ficam na linha de cima em toda largura. */
  barraNoCelular?: boolean;
  /** "auto" (padrão) segue a largura da tela; "computador" e "compacto" fixam um desenho, para demonstrações. */
  modo?: "auto" | "computador" | "compacto";
  /** Nível do título (padrão h1; use 2 ou 3 quando já houver um h1 na página). */
  nivel?: 1 | 2 | 3;
  /** Id do título, para aria-labelledby ou para levar o foco a ele ao trocar de página. */
  idDoTitulo?: string;
  textos?: TextosDoCabecalho;
  className?: string;
};

/* ── Largura em que o desenho do computador começa ───────────── */
const MIDIA_COMPACTA = "(max-width: 1279.98px)";

/* Classes por modo (escritas por extenso, para o Tailwind encontrar). */
const SO_COMPUTADOR = { auto: "max-xl:hidden", computador: "", compacto: "hidden" } as const;
const SO_COMPACTO = { auto: "xl:hidden", computador: "hidden", compacto: "" } as const;

// No servidor não existe layout: useEffect lá, useLayoutEffect no navegador.
const useLayoutSeguro = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

function useMovimentoReduzido() {
  const [reduzido, setReduzido] = React.useState(false);
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setReduzido(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return reduzido;
}

function useCompacto(modo: "auto" | "computador" | "compacto") {
  const [compacto, setCompacto] = React.useState(modo === "compacto");
  React.useEffect(() => {
    if (modo !== "auto") { setCompacto(modo === "compacto"); return; }
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(MIDIA_COMPACTA);
    const f = () => setCompacto(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [modo]);
  return compacto;
}

/** Primeiro ancestral com rolagem vertical própria até o destino da barra (ou o body, quando a página rola inteira). */
function areaDeRolagem(el: HTMLElement | null, limite: HTMLElement): HTMLElement | null {
  for (let p = el?.parentElement; p && p !== limite; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
  }
  // Na página de verdade, quem rola é a própria página; numa moldura de demonstração sem rolagem, nada a reservar.
  return limite === document.body ? document.body : null;
}

/* ── Link ou botão (trilha e ações com href) ─────────────────── */
type DestinoProps = { href?: string; onClick?: () => void; componenteDeLink?: React.ElementType; children: React.ReactNode } & Omit<React.HTMLAttributes<HTMLElement>, "onClick">;
const Destino = React.forwardRef<HTMLElement, DestinoProps>(function Destino({ href, onClick, componenteDeLink, children, ...props }, ref) {
  if (href) {
    const L = componenteDeLink ?? "a";
    return <L ref={ref} href={href} onClick={onClick} {...props}>{children}</L>;
  }
  return <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} {...props}>{children}</button>;
});

/* ── Cabeçalho ───────────────────────────────────────────────── */
function CabecalhoDaPagina({
  titulo, preTitulo, saudacao, descricao, trilha, acaoPrincipal, acaoSecundaria, maisAcoes, acoes, abas, componenteDeLink,
  barraNoCelular = true, modo = "auto", nivel = 1, idDoTitulo, textos, className,
}: CabecalhoDaPaginaProps) {
  const tx = { maisAcoes: "Mais ações", voltarPara: "Voltar para", acoesDaPagina: "Ações da página", cancelar: "Cancelar", ...textos };
  const raiz = React.useRef<HTMLElement>(null);
  const compacto = useCompacto(modo);
  const [destino, setDestino] = React.useState<HTMLElement | null>(null);
  const [pendente, setPendente] = React.useState<AcaoDoMenuDaPagina | null>(null);
  // Botão que abriu o menu: recebe o foco de volta quando a confirmação fecha.
  const gatilho = React.useRef<HTMLElement | null>(null);
  const pre = preTitulo ?? saudacao;

  /* Regra dos dois botões: com principal, secundária e mais ações, a secundária entra no topo do menu. */
  const menu = maisAcoes?.filter(Boolean) ?? [];
  const secundariaNoMenu = !!(acaoPrincipal && acaoSecundaria && menu.length);
  const secundariaVisivel = acaoSecundaria && !secundariaNoMenu ? acaoSecundaria : undefined;
  const itensDoMenu: AcaoDoMenuDaPagina[] = [
    ...(secundariaNoMenu && acaoSecundaria ? [{ rotulo: acaoSecundaria.rotulo, icone: acaoSecundaria.icone, onSelect: acaoSecundaria.onClick, href: acaoSecundaria.href, desabilitada: acaoSecundaria.desabilitada }] : []),
    // Destrutivas sempre por último.
    ...menu.filter((a) => !a.destrutiva),
    ...menu.filter((a) => a.destrutiva),
  ];
  const temEstruturadas = !!(acaoPrincipal || acaoSecundaria || itensDoMenu.length);
  const temAcoes = temEstruturadas || !!acoes;
  const naBarra = barraNoCelular && temEstruturadas;

  /** Executa a ação do menu, ou abre a confirmação (depois que o menu fecha, para o foco voltar certo). */
  const escolher = (a: AcaoDoMenuDaPagina) => {
    gatilho.current = document.querySelector<HTMLElement>('[aria-haspopup="menu"][data-state="open"]');
    if (a.confirmacao) window.setTimeout(() => setPendente(a), 0);
    else a.onSelect?.();
  };
  const opcoes: OpcaoDeAcao[] = itensDoMenu.map((a) => ({
    rotulo: a.rotulo, icone: a.icone, destrutiva: a.destrutiva, desabilitada: a.desabilitada,
    ...(a.href && !a.confirmacao ? { href: a.href } : { onSelect: () => escolher(a) }),
  }));

  // A barra vai para o fim do <body>, ou para a moldura de demonstração marcada com data-destino-da-barra.
  React.useEffect(() => {
    setDestino((raiz.current?.closest("[data-destino-da-barra]") as HTMLElement | null) ?? document.body);
  }, []);
  const mostrarBarra = naBarra && compacto && !!destino;

  // Espaço no fim da rolagem: a barra (48 px), a distância da base (16 px ou a área segura) e 24 px de folga.
  React.useEffect(() => {
    if (!mostrarBarra || !destino) return;
    const area = areaDeRolagem(raiz.current, destino);
    if (!area || area.dataset.reservaDaBarra) return;
    const antes = area.style.paddingBottom;
    const base = parseFloat(getComputedStyle(area).paddingBottom) || 0;
    area.dataset.reservaDaBarra = "sim";
    area.style.paddingBottom = `calc(${base}px + 5.5rem + env(safe-area-inset-bottom, 0px))`;
    return () => { area.style.paddingBottom = antes; delete area.dataset.reservaDaBarra; };
  }, [mostrarBarra, destino]);

  /** Botão de uma ação: no cabeçalho, o tamanho padrão; na barra flutuante, 48 px (classe). */
  const botao = (a: AcaoDaPagina, variante: "default" | "secondary", flutuante = false) => {
    const tamanho = flutuante ? "lg" : "default";
    const classe = flutuante ? cn("pointer-events-auto h-12 shadow-[var(--shadow-lg)]", variante === "secondary" && "bg-card dark:bg-card") : undefined;
    if (a.href && !a.desabilitada) {
      const L = componenteDeLink ?? "a";
      return <Button asChild variant={variante} size={tamanho} className={classe}><L href={a.href} onClick={a.onClick}>{a.icone}{a.rotulo}</L></Button>;
    }
    return <Button type="button" variant={variante} size={tamanho} onClick={a.onClick} disabled={a.desabilitada} className={classe}>{a.icone}{a.rotulo}</Button>;
  };

  const so = (desenho: "computador" | "compacto") => (desenho === "computador" ? SO_COMPUTADOR[modo] : SO_COMPACTO[modo]);
  const pai = trilha && trilha.length > 1 ? trilha[trilha.length - 2] : undefined;
  const atual = trilha?.[trilha.length - 1];

  /* Linha de cima do computador: trilha à esquerda, ações à direita. */
  const acoesComputador = temAcoes && (
    // Celular (abaixo de 640 px), quando as ações ficam aqui: uma por linha, na largura toda.
    <div data-slot="acoes-da-pagina" className={cn("ml-auto flex max-w-full flex-wrap items-center justify-end gap-2 max-sm:grid max-sm:w-full max-sm:grid-cols-1 max-sm:[&>*]:w-full", naBarra && so("computador"))}>
      {temEstruturadas ? (
        <>
          {secundariaVisivel && botao(secundariaVisivel, "secondary")}
          {opcoes.length > 0 && <BotaoDeAcoes rotulo={tx.maisAcoes} opcoes={opcoes} />}
          {acaoPrincipal && botao(acaoPrincipal, "default")}
        </>
      ) : acoes}
    </div>
  );
  const linhaComputador = (trilha?.length || temAcoes) ? (
    // No celular e no tablet, esta linha só aparece quando as ações ficam nela (forma antiga ou barraNoCelular={false}).
    <div data-slot="cabecalho-da-pagina-topo" className={cn("mb-6 flex min-h-10 flex-wrap items-center gap-x-6 gap-y-3", !(temAcoes && !naBarra) && so("computador"))}>
      {trilha && trilha.length > 0 && (
        <Breadcrumb className={so("computador")} {...(tx.trilha ? { "aria-label": tx.trilha } : {})}>
          <BreadcrumbList>
            {trilha.map((item, i) => {
              const ultimo = i === trilha.length - 1;
              return (
                <React.Fragment key={item.rotulo + i}>
                  {i > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {ultimo ? (
                      <BreadcrumbPage>{item.rotulo}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Destino href={item.href} onClick={item.onClick} componenteDeLink={componenteDeLink}>{item.rotulo}</Destino>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      )}
      {acoesComputador}
    </div>
  ) : null;

  return (
    <header
      ref={raiz}
      data-slot="cabecalho-da-pagina"
      data-modo={modo}
      className={cn("min-w-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-[var(--duration-slow)]", className)}
    >
      {/* Celular e tablet: voltar para a página de cima + nome da página atual. */}
      {pai && (
        <Breadcrumb data-slot="cabecalho-da-pagina-voltar" className={cn("-ml-3 mb-6 flex min-h-11 items-center gap-2", so("compacto"))} {...(tx.trilha ? { "aria-label": tx.trilha } : {})}>
          <Button asChild variant="ghost" size="icon-lg" className="shrink-0 text-foreground">
            <Destino href={pai.href} onClick={pai.onClick} componenteDeLink={componenteDeLink} aria-label={`${tx.voltarPara} ${pai.rotulo}`}>
              <ArrowLeft aria-hidden className="size-5" />
            </Destino>
          </Button>
          <span aria-hidden className="min-w-0 truncate text-body-lg font-semibold text-foreground">{atual?.rotulo}</span>
        </Breadcrumb>
      )}

      {/* Computador: trilha e ações na mesma linha. Sem barra flutuante, as ações ficam aqui também no compacto. */}
      {linhaComputador}

      {pre && <p data-slot="pre-titulo" className="mb-2 text-body font-semibold text-primary-text sm:text-body-lg">{pre}</p>}
      <Heading level={nivel} size="page" id={idDoTitulo} tabIndex={idDoTitulo ? -1 : undefined} className="leading-[1.1] outline-none">
        {titulo}
      </Heading>
      {descricao && <p data-slot="descricao-da-pagina" className="mt-3 max-w-[65ch] text-body leading-relaxed text-muted-foreground [text-wrap:pretty]">{descricao}</p>}

      {abas && <div data-slot="abas-da-pagina-lugar" className="mt-6">{abas}</div>}

      {/* Barra flutuante do celular e do tablet. */}
      {mostrarBarra && destino && createPortal(
        <div
          role="group"
          aria-label={tx.acoesDaPagina}
          data-slot="barra-de-acoes-da-pagina"
          className={cn(
            "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-end gap-3 px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6",
            // No celular, uma faixa do fundo da página sobe por trás dos botões, para eles lerem bem sobre o conteúdo.
            "max-sm:bg-gradient-to-t max-sm:from-background max-sm:via-background/85 max-sm:to-transparent",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-[var(--duration-slow)]",
          )}
        >
          {itensDoMenu.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="secondary" size="icon-lg" aria-label={tx.maisAcoes} className="pointer-events-auto size-12 bg-card shadow-[var(--shadow-lg)] dark:bg-card">
                  <EllipsisVertical aria-hidden className="size-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end" sideOffset={8} className="min-w-56">
                {itensDoMenu.map((a, i) => (
                  <React.Fragment key={a.rotulo + i}>
                    {i > 0 && a.destrutiva && !itensDoMenu[i - 1]!.destrutiva && <DropdownMenuSeparator />}
                    <DropdownMenuItem
                      variant={a.destrutiva ? "destructive" : "default"}
                      disabled={a.desabilitada}
                      onSelect={() => escolher(a)}
                      asChild={!!a.href && !a.confirmacao}
                      className="min-h-11"
                    >
                      {a.href && !a.confirmacao ? <a href={a.href}>{a.icone}{a.rotulo}</a> : <>{a.icone}{a.rotulo}</>}
                    </DropdownMenuItem>
                  </React.Fragment>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {/* Sem principal, a secundária é a pílula da barra (de contorno). */}
          {secundariaVisivel && !acaoPrincipal && botao(secundariaVisivel, "secondary", true)}
          {acaoPrincipal && botao(acaoPrincipal, "default", true)}
        </div>,
        destino,
      )}

      {/* Confirmação das ações destrutivas do menu. */}
      <AlertDialog open={!!pendente} onOpenChange={(v) => { if (!v) setPendente(null); }}>
        <AlertDialogContent onCloseAutoFocus={(e) => { if (gatilho.current?.isConnected) { e.preventDefault(); gatilho.current.focus(); } }}>
          <AlertDialogHeader>
            <AlertDialogTitle>{pendente?.confirmacao?.titulo}</AlertDialogTitle>
            {pendente?.confirmacao?.descricao && <AlertDialogDescription>{pendente.confirmacao.descricao}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tx.cancelar}</AlertDialogCancel>
            <AlertDialogAction
              className={pendente?.destrutiva ? buttonVariants({ variant: "destructive" }) : undefined}
              onClick={() => { const a = pendente; setPendente(null); a?.onSelect?.(); }}
            >
              {pendente?.confirmacao?.confirmar ?? pendente?.rotulo}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}

/* ── Abas da página (sublinhadas) ────────────────────────────── */
type AbaDaPagina = {
  valor: string;
  rotulo: string;
  /** Com href, as abas viram links de navegação (uma página por aba), com aria-current na atual. */
  href?: string;
  /** Quantidade opcional ao lado do rótulo. */
  quantidade?: number;
};

type AbasDaPaginaProps = {
  abas: AbaDaPagina[];
  /** Valor da aba ativa. */
  valor: string;
  onChange?: (valor: string) => void;
  /** Nome do grupo de abas para leitores de tela. Padrão: "Seções da página". */
  rotulo?: string;
  /** Liga cada aba ao painel: id `${idBase}-aba-${valor}`; o painel usa id `${idBase}-painel` e role="tabpanel". */
  idBase?: string;
  componenteDeLink?: React.ElementType;
  className?: string;
};

/**
 * AbasDaPagina: as abas sublinhadas do cabeçalho da página. Aba ativa com o texto e o indicador na cor da marca (o
 * indicador desliza até a aba escolhida); as outras em cinza, ficando escuras no hover; linha divisória sutil na largura
 * toda. Nunca quebram de linha: quando não cabem, rolam para o lado (o canto esmaecido mostra que há mais) e a aba
 * ativa fica sempre à vista. Sem href: role="tablist", setas, Home e End trocam de aba. Com href: links numa <nav>.
 * 44 px de toque; com "menos movimento", o indicador muda sem deslizar.
 */
function AbasDaPagina({ abas, valor, onChange, rotulo = "Seções da página", idBase, componenteDeLink, className }: AbasDaPaginaProps) {
  const trilho = React.useRef<HTMLDivElement>(null);
  const refs = React.useRef<(HTMLElement | null)[]>([]);
  const [indicador, setIndicador] = React.useState<{ x: number; w: number } | null>(null);
  const [pronto, setPronto] = React.useState(false);
  const [bordas, setBordas] = React.useState({ esq: false, dir: false });
  const reduzido = useMovimentoReduzido();
  const comoLinks = abas.some((a) => a.href);
  const ativa = Math.max(0, abas.findIndex((a) => a.valor === valor));

  const medir = React.useCallback(() => {
    const el = refs.current[ativa];
    const t = trilho.current;
    if (el) setIndicador({ x: el.offsetLeft, w: el.offsetWidth });
    if (t) setBordas({ esq: t.scrollLeft > 1, dir: t.scrollLeft + t.clientWidth < t.scrollWidth - 1 });
  }, [ativa]);

  useLayoutSeguro(() => { medir(); }, [medir, abas]);
  // O indicador só desliza depois da primeira medida (na entrada, aparece já no lugar).
  React.useEffect(() => { const id = requestAnimationFrame(() => setPronto(true)); return () => cancelAnimationFrame(id); }, []);
  React.useEffect(() => {
    const t = trilho.current;
    if (!t || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => medir());
    ro.observe(t);
    if (t.firstElementChild) ro.observe(t.firstElementChild);
    return () => ro.disconnect();
  }, [medir]);
  // A aba ativa fica sempre à vista (com uma folga de 32 px para o canto esmaecido).
  React.useEffect(() => {
    const el = refs.current[ativa];
    const t = trilho.current;
    if (!el || !t || t.scrollWidth <= t.clientWidth) return;
    const folga = 32;
    const esq = el.offsetLeft - folga;
    const dir = el.offsetLeft + el.offsetWidth + folga;
    const behavior: ScrollBehavior = reduzido || !pronto ? "auto" : "smooth";
    if (esq < t.scrollLeft) t.scrollTo({ left: Math.max(0, esq), behavior });
    else if (dir > t.scrollLeft + t.clientWidth) t.scrollTo({ left: dir - t.clientWidth, behavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativa]);

  const mover = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? abas.length - 1 : (i + dir + abas.length) % abas.length;
    refs.current[n]?.focus();
    onChange?.(abas[n]!.valor);
  };

  const mascara = bordas.esq || bordas.dir
    ? `linear-gradient(to right, ${bordas.esq ? "transparent 0, #000 2rem" : "#000 0"}, ${bordas.dir ? "#000 calc(100% - 2rem), transparent 100%" : "#000 100%"})`
    : undefined;

  const classeDaAba = (ativo: boolean) => cn(
    "relative inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-t-sm px-4 pb-3 pt-2 text-body-sm font-medium sm:text-body",
    "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
    ativo ? "text-primary-text" : "text-muted-foreground hover:text-foreground",
  );
  // O rótulo reserva a largura do negrito, para a aba não mudar de tamanho quando fica ativa.
  const conteudo = (a: AbaDaPagina, ativo: boolean) => (
    <>
      <span className="grid">
        <span className={cn("col-start-1 row-start-1", ativo && "font-semibold")}>{a.rotulo}</span>
        <span aria-hidden className="invisible col-start-1 row-start-1 h-0 font-semibold">{a.rotulo}</span>
      </span>
      {a.quantidade !== undefined && (
        <span className={cn("rounded-full px-2 text-label font-semibold tabular-nums", ativo ? "bg-primary-suave text-primary-text" : "bg-muted text-muted-foreground")}>
          {a.quantidade.toLocaleString("pt-BR")}
        </span>
      )}
    </>
  );

  const itens = abas.map((a, i) => {
    const ativo = i === ativa;
    const ref = (el: HTMLElement | null) => { refs.current[i] = el; };
    if (comoLinks) {
      const L = componenteDeLink ?? "a";
      return (
        <li key={a.valor} className="flex">
          <L ref={ref} href={a.href} aria-current={ativo ? "page" : undefined} onClick={() => onChange?.(a.valor)} className={classeDaAba(ativo)}>
            {conteudo(a, ativo)}
          </L>
        </li>
      );
    }
    return (
      <button
        key={a.valor}
        ref={ref}
        type="button"
        role="tab"
        id={idBase ? `${idBase}-aba-${a.valor}` : undefined}
        aria-controls={idBase ? `${idBase}-painel` : undefined}
        aria-selected={ativo}
        tabIndex={ativo ? 0 : -1}
        onClick={() => onChange?.(a.valor)}
        onKeyDown={(e) => mover(e, i)}
        className={classeDaAba(ativo)}
      >
        {conteudo(a, ativo)}
      </button>
    );
  });

  const lista = comoLinks
    ? <ul className="flex">{itens}</ul>
    : <div role="tablist" aria-label={rotulo} aria-orientation="horizontal" className="flex">{itens}</div>;

  const corpo = (
    <div data-slot="abas-da-pagina" className={cn("relative min-w-0", className)}>
      {/* Linha divisória sutil, na largura toda. */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border" />
      <div
        ref={trilho}
        onScroll={medir}
        className="relative overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={mascara ? { maskImage: mascara, WebkitMaskImage: mascara } : undefined}
      >
        <div className="relative w-max min-w-full">
          {lista}
          {indicador && (
            <span
              aria-hidden
              data-slot="abas-da-pagina-indicador"
              className={cn(
                "pointer-events-none absolute bottom-0 left-0 h-[3px] rounded-full bg-primary",
                pronto && "transition-[transform,width] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
              )}
              style={{ width: indicador.w, transform: `translateX(${indicador.x}px)` }}
            />
          )}
        </div>
      </div>
    </div>
  );

  return comoLinks ? <nav aria-label={rotulo}>{corpo}</nav> : corpo;
}

export { CabecalhoDaPagina, AbasDaPagina };
export type { CabecalhoDaPaginaProps, AbasDaPaginaProps, AbaDaPagina, AcaoDaPagina, AcaoDoMenuDaPagina, ItemDaTrilha, TextosDoCabecalho };

/* ════════════════════════════════════════════════════════════
   Peças só do FindLook (fora da parte comum aos dois design systems, que vai até aqui)
   ════════════════════════════════════════════════════════════ */
import { CalendarDays, ChevronDown, X, ArrowRight } from "lucide-react";
import { DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel } from "./dropdown-menu";

/** Destaca em primária o trecho entre ** **, como no Heading do DS (mantido para quem já o importa). */
function destacar(texto: string) {
  return texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith("**") ? <span key={i} className="text-[var(--primary-destaque,var(--primary))]">{parte.slice(2, -2)}</span> : parte,
  );
}

/* ── Seletor de período ──────────────────────────────────────── */
const periodosPadrao = [
  { valor: "7", rotulo: "Últimos 7 dias" },
  { valor: "30", rotulo: "Últimos 30 dias" },
  { valor: "90", rotulo: "Últimos 90 dias" },
  { valor: "12m", rotulo: "Últimos 12 meses" },
];

function SeletorDePeriodo({ valor, onChange, periodos = periodosPadrao, className }: { valor: string; onChange: (v: string) => void; periodos?: { valor: string; rotulo: string }[]; className?: string }) {
  const atual = periodos.find(p => p.valor === valor) ?? periodos[0]!;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Período: ${atual.rotulo}. Trocar período`}
        className={cn(
          "inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md border border-input bg-card px-3 text-button font-semibold text-foreground transition-colors hover:bg-accent toque:h-11",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
      >
        <CalendarDays aria-hidden className="h-4 w-4 text-muted-foreground" />
        {atual.rotulo}
        <ChevronDown aria-hidden className="h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuLabel>Período</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={valor} onValueChange={onChange}>
          {periodos.map(p => <DropdownMenuRadioItem key={p.valor} value={p.valor}>{p.rotulo}</DropdownMenuRadioItem>)}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ── Botão dividido ──────────────────────────────────────────── */
type AcaoDoMenu = { rotulo: string; icone?: React.ReactNode; onSelect?: () => void };

function BotaoDividido({ rotulo, icone, onClick, acoes, rotuloMenu = "Mais opções", className }: { rotulo: string; icone?: React.ReactNode; onClick?: () => void; acoes: AcaoDoMenu[]; rotuloMenu?: string; className?: string }) {
  const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  return (
    <div data-slot="botao-dividido" className={cn("inline-flex h-10 rounded-md bg-primary text-primary-foreground shadow-sm toque:h-11", className)}>
      <button type="button" onClick={onClick} className={cn("inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-l-md pl-3 pr-4 text-button font-semibold transition-colors hover:bg-[var(--primary-hover)]", foco)}>
        {icone && <span aria-hidden className="[&>svg]:h-4 [&>svg]:w-4">{icone}</span>}
        {rotulo}
      </button>
      <span aria-hidden className="my-2 w-px bg-primary-foreground/40" />
      <DropdownMenu>
        <DropdownMenuTrigger aria-label={`${rotuloMenu}: ${rotulo}`} className={cn("inline-flex w-10 items-center justify-center rounded-r-md transition-colors hover:bg-[var(--primary-hover)] toque:w-11", foco)}>
          <ChevronDown aria-hidden className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          {acoes.map((a, i) => (
            <React.Fragment key={a.rotulo}>
              {i > 0 && i === acoes.length - 1 && acoes.length > 2 && <DropdownMenuSeparator />}
              <DropdownMenuItem onSelect={a.onSelect}>{a.icone}{a.rotulo}</DropdownMenuItem>
            </React.Fragment>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

/* ── Banner promocional fechável ─────────────────────────────── */
type BannerPromocionalProps = {
  titulo: string;
  texto: string;
  acao: string;
  onAcao?: () => void;
  onFechar?: () => void;
  /** Ilustração ou foto à esquerda (decorativa). */
  imagem?: React.ReactNode;
  className?: string;
};

function BannerPromocional({ titulo, texto, acao, onAcao, onFechar, imagem, className }: BannerPromocionalProps) {
  return (
    <aside data-slot="banner-promocional" aria-label={titulo} className={cn("relative flex items-stretch overflow-hidden rounded-lg border border-primary/20 bg-[var(--primary-muted)]", className)}>
      {imagem && <div aria-hidden className="hidden w-28 shrink-0 items-center justify-center bg-primary/10 text-[var(--primary-text,var(--primary))] @md:flex">{imagem}</div>}
      <div className="min-w-0 flex-1 p-4 pr-12">
        <p className="text-body font-bold text-foreground">{titulo}</p>
        {/* Texto de apoio sobre o rosa claro: --muted-foreground com 15% de --foreground (6,1:1; o cinza puro dava 4,35:1). */}
        <p className="mt-1 text-body-sm leading-snug text-[color:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]">{texto}</p>
        <button
          type="button"
          onClick={onAcao}
          // "Um botão principal por área visível": o banner usa o botão
          // secundário (contorno, fundo branco); o botão principal fica com a ação da página.
          className="ml-auto mt-3 flex w-fit h-10 items-center justify-center gap-1 rounded-md max-sm:w-full border border-input bg-card px-4 text-button font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {acao} <ArrowRight aria-hidden className="h-4 w-4" />
        </button>
      </div>
      {onFechar && (
        <button
          type="button"
          onClick={onFechar}
          aria-label={`Fechar aviso: ${titulo}`}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}

export { SeletorDePeriodo, BotaoDividido, BannerPromocional, periodosPadrao, destacar };
