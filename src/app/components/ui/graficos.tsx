"use client";

import * as React from "react";
import { Maximize2, Minus, Plus, Pointer } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Dica } from "./tooltip";
import { DicasDoGrafico } from "./dica-de-grafico";
import { GraficoDeRosca } from "./graficos-inteligencia";
import { IconeComBase } from "./painel-dados";

/**
 * Gráficos de participação e comparação (FindLook)
 *
 * Rosca: partes de um todo (até 5 partes), com o total ou o número de partes no centro e legenda com a porcentagem.
 * BarrasHorizontais: compara grupos numa medida; cada linha pode ter uma parte (barra simples) ou várias (barra empilhada).
 * MapaCoropletico: regiões de um mapa (bairros, por exemplo) pintadas por um valor, em 5 faixas com tokens próprios
 * (--mapa-1 a --mapa-5 = tons 7, 6, 4, 2 e 1 da paleta, do cinza ao rosa; sem valor, --mapa-vazio; borda --mapa-borda;
 * escolhida, pintada de --mapa-escolhida (preto) com a pílula do número grafite e borda branca), com legenda,
 * marcadores opcionais e escolha de uma região por clique ou toque. `zoom` liga a aproximação: botões + e − (44 px no
 * toque), "Ver o mapa inteiro", pinça com dois dedos e arrasto com um dedo quando aproximado; o toque numa região
 * continua escolhendo, e as pílulas ficam do mesmo tamanho na tela. As formas vêm de quem usa. faixaDoMapa(n, maximo) diz a faixa de um valor (para a lista ao lado).
 * `faixas` fixas (0–25, 26–75…) com a legenda em lista (LegendaDoMapa, também avulsa), `etiquetas`
 * (o número de cada região numa pílula e o "+N" no vermelho da marca), `semDado` (cor de quem está fora dos dados) e a
 * escolhida desenhada por último. corDoMapa(n, maximo, faixas) dá a cor de um valor. BarrasHorizontais: `href` ou
 * `onClick` por linha (a linha inteira vira link ou botão).
 *
 * Regras (método de dataviz do DS): cor por token da paleta da FindLook (--chart-1 a --chart-7),
 * fixa por categoria e em ordem de importância: o principal no tom 1, as outras séries pelos tons
 * de coresPorImportancia (graficos-paleta.ts: em sequência), contexto (referência, comparação secundária) nos tons 6 e 7 e
 * "Outros" em --chart-neutral; nunca mais de 2 tons intensos (1 e 2) no mesmo gráfico;
 * 2 px de espaço entre as partes; valor sempre escrito (legenda ou fim da barra), então a cor nunca é a única pista;
 * dica com o valor ao passar o mouse; nunca rolagem para o lado (o rótulo quebra de linha).
 * Movimento: as barras crescem e a rosca aparece ao montar; com "menos movimento", aparecem prontas.
 */

export type ParteDoGrafico = { rotulo: string; valor: number; cor: string };

const pct = (parte: number, todo: number) => (todo ? Math.round((parte / todo) * 100) : 0);
const fmt = new Intl.NumberFormat("pt-BR");

/** Marca que o componente já apareceu, para a transição de entrada (a CSS desliga com "menos movimento"). */
function useMontado() {
  const [montado, setMontado] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMontado(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return montado;
}

/* ── Rosca ───────────────────────────────────────────────────────
   A rosca do DS é a redesenhada (GraficoDeRosca, em graficos-inteligencia.tsx):
   anel fino, tons por importância (coresPorImportancia) da maior para a menor parte, "Outros" em cinza
   e por último, percentual escrito junto de cada parte. Esta função mantém a mesma assinatura para quem
   já usa <Rosca> (a Central de Inteligência do produto); a cor de cada parte vem da paleta, não de `cor`. */
function Rosca({
  partes,
  centro,
  rotuloCentro,
  rotulo,
  className,
}: {
  partes: ParteDoGrafico[];
  /** Texto grande no centro (por exemplo, o total). */
  centro: string;
  /** Texto pequeno abaixo do centro. */
  rotuloCentro?: string;
  /** Nome do gráfico, lido por leitores de tela junto com os valores. */
  rotulo: string;
  className?: string;
}) {
  return (
    <GraficoDeRosca
      rotulo={rotulo}
      className={className}
      centro={{ valor: centro, rotulo: rotuloCentro ?? "" }}
      partes={partes.map(p => ({ rotulo: p.rotulo, valor: p.valor, neutro: /^outr/i.test(p.rotulo.trim()) }))}
      tamanho={180}
    />
  );
}

/* ── Barras horizontais ──────────────────────────────────────── */
type LinhaDeBarra = {
  rotulo: string;
  /**
   * Uma parte = barra simples; várias = barra empilhada. `cor` é um token da paleta: as partes em ordem de importância
   * (var(--chart-N) pelos tons de coresPorImportancia), "Outros" em var(--chart-neutral) e por último.
   */
  partes: ParteDoGrafico[];
  /** Valor escrito no fim da linha (por exemplo, "14 lojas" ou "88%"). */
  texto: string;
  /** A linha inteira leva a outra tela: vira link, com o nome "rótulo, texto". */
  href?: string;
  /** Ou faz uma ação nesta tela: a linha inteira vira botão. */
  onClick?: () => void;
};

function BarrasHorizontais({
  linhas,
  maximo,
  legenda,
  rotulo,
  comoLink,
  className,
}: {
  linhas: LinhaDeBarra[];
  /** Valor da barra mais longa (padrão: o maior total das linhas). Use 100 para porcentagens. */
  maximo?: number;
  /** Legenda das cores, para barras empilhadas. */
  legenda?: { rotulo: string; cor: string }[];
  /** Nome do gráfico, lido por leitores de tela. */
  rotulo: string;
  /** Componente de link do produto (por exemplo, o Link do Next) para as linhas com href. */
  comoLink?: React.ElementType;
  className?: string;
}) {
  const montado = useMontado();
  const total = (l: LinhaDeBarra) => l.partes.reduce((s, p) => s + p.valor, 0);
  const max = maximo ?? Math.max(1, ...linhas.map(total));
  const comLinks = linhas.some((l) => l.href || l.onClick);
  const Link = comoLink ?? "a";
  const grade = "grid grid-cols-[minmax(4.5rem,8.5rem)_minmax(0,1fr)_auto] items-center gap-3";
  const conteudo = (l: LinhaDeBarra, i: number) => {
    const t = total(l);
    return (
      <>
        <span className={cn("min-w-0 break-words text-body-sm font-semibold leading-snug text-foreground", comLinks && "group-hover:underline")}>
          {l.rotulo}
        </span>
        <span className="h-3.5 min-w-0 rounded-full bg-muted" aria-hidden={comLinks || undefined}>
          <span
            role={comLinks ? undefined : "img"}
            aria-label={comLinks ? undefined : `${l.rotulo}: ${l.partes.map((p) => `${p.rotulo} ${fmt.format(p.valor)}`).join(", ")}`}
            className="flex h-full gap-0 overflow-hidden rounded-full motion-safe:transition-[width] motion-safe:duration-700 motion-safe:ease-out"
            style={{ width: montado ? `${Math.max(t > 0 ? 3 : 0, (t / max) * 100)}%` : "0%", transitionDelay: `${i * 60}ms` }}
          >
            {l.partes.filter((p) => p.valor > 0).map((p) => (
              <span key={p.rotulo} className="h-full" style={{ background: p.cor, flexGrow: p.valor, flexBasis: 0 }} data-dica={`${l.rotulo} · ${p.rotulo}: ${fmt.format(p.valor)}${l.partes.length > 1 ? ` (${pct(p.valor, t)}%)` : ""}`} data-dica-cor={p.cor} />
            ))}
          </span>
        </span>
        <span className="shrink-0 text-right text-body-sm tabular-nums text-muted-foreground">{l.texto}</span>
      </>
    );
  };
  const alvo = cn(grade, "group w-full rounded-none px-3 py-1.5 text-left font-normal transition-colors hover:bg-row-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring toque:min-h-11");
  return (
    <figure data-slot="barras-horizontais" className={cn("m-0", className)}>
      <DicasDoGrafico />
      {comLinks ? (
        <ol aria-label={rotulo} className="m-0 -mx-3 list-none space-y-1 p-0">
          {linhas.map((l, i) => (
            <li key={l.rotulo} className="min-w-0">
              {l.href ? <Link href={l.href} className={alvo}>{conteudo(l, i)}</Link>
                : l.onClick ? <button type="button" onClick={l.onClick} className={alvo}>{conteudo(l, i)}</button>
                : <div className={cn(grade, "px-3 py-1.5")}>{conteudo(l, i)}</div>}
            </li>
          ))}
        </ol>
      ) : (
        <ul aria-label={rotulo} className="m-0 list-none space-y-3 p-0">
          {linhas.map((l, i) => <li key={l.rotulo} className={grade}>{conteudo(l, i)}</li>)}
        </ul>
      )}
      {legenda && legenda.length > 0 && (
        <figcaption>
          <ul aria-label="Legenda" className="m-0 mt-4 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-body-sm text-foreground">
            {legenda.map((p) => (
              <li key={p.rotulo} className="flex items-center gap-1">
                <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: p.cor }} />
                {p.rotulo}
              </li>
            ))}
          </ul>
        </figcaption>
      )}
    </figure>
  );
}

/* ── Mapa coroplético ────────────────────────────────────────── */
type RegiaoDoMapa = { nome: string; d: string; cx?: number; cy?: number };

/** Faixa fixa do mapa: até quanto vai e o texto da legenda ("26 – 75 lojas"). Use Infinity na última. */
type FaixaDoMapa = { ate: number; rotulo: string };

/** O número escrito sobre uma região: a pílula com o valor e, opcional, o "+N" no vermelho da marca ao lado. Sem
 *  `texto` (vazio), só o "+N" (por exemplo, num modo que mostra só o que há para conferir). */
type EtiquetaDaRegiao = { texto: string; extra?: string };

/** As 5 faixas do mapa (tokens --mapa-1 a --mapa-5, do cinza ao rosa conforme o valor sobe), sem valor em --mapa-vazio. */
const ESCALA_DO_MAPA = ["var(--mapa-1)", "var(--mapa-2)", "var(--mapa-3)", "var(--mapa-4)", "var(--mapa-5)"];
/** Faixa (0 a 4) de um valor: divide de 0 ao máximo em 5 partes iguais; -1 quando não há valor. */
export const faixaDoMapa = (n: number, maximo: number) => (n <= 0 ? -1 : Math.min(ESCALA_DO_MAPA.length - 1, Math.floor((n / Math.max(1, maximo)) * ESCALA_DO_MAPA.length)));
/**
 * Cor de um valor: com `faixas`, a primeira faixa em que o valor cabe (a 1ª faixa no --mapa-1, a 5ª no
 * --mapa-5; até 5 faixas); sem, as 5 partes iguais de 0 ao máximo. Sem valor (0), --mapa-vazio. Serve também para o
 * ponto de cor de uma lista ao lado do mapa.
 */
export function corDoMapa(n: number, maximo: number, faixas?: FaixaDoMapa[]) {
  if (n <= 0) return "var(--mapa-vazio)";
  if (faixas?.length) {
    const i = faixas.findIndex((f) => n <= f.ate);
    return ESCALA_DO_MAPA[Math.min(ESCALA_DO_MAPA.length - 1, i < 0 ? faixas.length - 1 : i)]!;
  }
  return ESCALA_DO_MAPA[faixaDoMapa(n, maximo)]!;
}

/**
 * Legenda do mapa: em lista, com as faixas fixas (um quadrado da cor e o texto de cada faixa); sem `faixas`, a escala
 * contínua das 5 cores entre duas pontas (`pontas`, padrão "Menos" e "Mais"), a mesma do mapa sem faixas. Use dentro
 * ou fora do mapa.
 */
function LegendaDoMapa({ faixas, pontas = ["Menos", "Mais"], semValor, rotulo = "Legenda do mapa", className }: { faixas?: FaixaDoMapa[]; /** Textos das pontas da escala contínua (sem `faixas`). */ pontas?: [string, string]; /** Item a mais, para a cor de quem não tem valor ("Sem lojas"). */ semValor?: string; rotulo?: string; className?: string }) {
  if (!faixas?.length) {
    return (
      <div role="group" aria-label={rotulo} data-slot="legenda-do-mapa" data-continua="" className={cn("grid gap-2", className)}>
        <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-foreground">
          <span className="whitespace-nowrap">{pontas[0]}</span>
          <span aria-hidden className="flex gap-1">{ESCALA_DO_MAPA.map((c) => <span key={c} className="h-3 w-6 rounded-sm" style={{ background: c }} />)}</span>
          <span className="whitespace-nowrap">{pontas[1]}</span>
        </p>
        {semValor && (
          <p className="m-0 flex items-center gap-2.5 text-body-sm text-foreground">
            <span aria-hidden className="h-4 w-6 shrink-0 rounded-sm border border-[var(--mapa-borda)]" style={{ background: "var(--mapa-vazio)" }} />
            {semValor}
          </p>
        )}
      </div>
    );
  }
  return (
    <ul aria-label={rotulo} data-slot="legenda-do-mapa" className={cn("m-0 list-none space-y-1.5 p-0", className)}>
      {faixas.slice(0, ESCALA_DO_MAPA.length).map((f, i) => (
        <li key={f.rotulo} className="flex items-center gap-2.5 text-body-sm text-foreground">
          <span aria-hidden className="h-4 w-6 shrink-0 rounded-sm" style={{ background: ESCALA_DO_MAPA[i] }} />
          {f.rotulo}
        </li>
      ))}
      {semValor && (
        <li className="flex items-center gap-2.5 text-body-sm text-foreground">
          <span aria-hidden className="h-4 w-6 shrink-0 rounded-sm border border-[var(--mapa-borda)]" style={{ background: "var(--mapa-vazio)" }} />
          {semValor}
        </li>
      )}
    </ul>
  );
}

/* ── Zoom do mapa ──
   A vista é o viewBox: escala (1 a 4) e centro, em unidades do mapa. Os botões animam (200 ms, sem animação com menos
   movimento); a pinça e o arrasto acompanham o dedo. Com escala 1, o arrasto de um dedo rola a página (touch-action
   pan-y); aproximado, move o mapa (touch-action none). Um arrasto não vira toque numa região. */
const ZOOM_MAXIMO = 4;
const PASSO_DO_ZOOM = 1.6;
type Vista = { s: number; cx: number; cy: number };

function useZoomDoMapa(viewBox: string, ativo: boolean) {
  const [x0, y0, W, H] = viewBox.trim().split(/[\s,]+/).map(Number) as [number, number, number, number];
  const inicial = React.useMemo<Vista>(() => ({ s: 1, cx: x0 + W / 2, cy: y0 + H / 2 }), [x0, y0, W, H]);
  const [vista, setVista] = React.useState<Vista>(inicial);
  const vistaRef = React.useRef(vista);
  vistaRef.current = vista;
  const svgRef = React.useRef<SVGSVGElement>(null);
  const animacao = React.useRef<number | null>(null);
  const limitar = React.useCallback((v: Vista): Vista => {
    const s = Math.min(ZOOM_MAXIMO, Math.max(1, v.s));
    const mw = W / s / 2, mh = H / s / 2;
    return { s, cx: Math.min(x0 + W - mw, Math.max(x0 + mw, v.cx)), cy: Math.min(y0 + H - mh, Math.max(y0 + mh, v.cy)) };
  }, [x0, y0, W, H]);
  const irPara = React.useCallback((alvo: Vista) => {
    const fim = limitar(alvo);
    if (animacao.current) cancelAnimationFrame(animacao.current);
    const menos = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (menos) { setVista(fim); return; }
    const ini = vistaRef.current, t0 = performance.now(), dur = 200;
    const passo = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      setVista({ s: ini.s + (fim.s - ini.s) * e, cx: ini.cx + (fim.cx - ini.cx) * e, cy: ini.cy + (fim.cy - ini.cy) * e });
      animacao.current = k < 1 ? requestAnimationFrame(passo) : null;
    };
    animacao.current = requestAnimationFrame(passo);
  }, [limitar]);
  React.useEffect(() => () => { if (animacao.current) cancelAnimationFrame(animacao.current); }, []);
  const aproximar = () => irPara({ ...vistaRef.current, s: vistaRef.current.s * PASSO_DO_ZOOM });
  const afastar = () => irPara({ ...vistaRef.current, s: vistaRef.current.s / PASSO_DO_ZOOM });
  const voltar = () => irPara(inicial);

  // Gestos: ponteiros ativos, se houve arrasto (para não virar toque numa região) e a distância da pinça.
  const gesto = React.useRef<{ pontos: Map<number, { x: number; y: number }>; arrastou: boolean; inicio?: { x: number; y: number } }>({ pontos: new Map(), arrastou: false });
  React.useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !ativo) return;
    const g = gesto.current;
    // Ao começar um arrasto ou uma pinça, a dica curta que abriu no toque some (as dicas fecham com a rolagem).
    const fecharDica = () => window.dispatchEvent(new Event("scroll"));
    const unidades = () => { const r = svg.getBoundingClientRect(); return { r, u: W / vistaRef.current.s / Math.max(1, r.width) }; };
    const baixo = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      g.pontos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (g.pontos.size === 1) { g.arrastou = false; g.inicio = { x: e.clientX, y: e.clientY }; }
    };
    const move = (e: PointerEvent) => {
      const antes = g.pontos.get(e.pointerId);
      if (!antes) return;
      const agora = { x: e.clientX, y: e.clientY };
      if (g.pontos.size >= 2) {
        const [a, b] = [...g.pontos.entries()];
        const outro = a![0] === e.pointerId ? b![1] : a![1];
        const d0 = Math.hypot(antes.x - outro.x, antes.y - outro.y), d1 = Math.hypot(agora.x - outro.x, agora.y - outro.y);
        if (d0 > 0) {
          const { r, u } = unidades();
          const v = vistaRef.current;
          const mx = (agora.x + outro.x) / 2, my = (agora.y + outro.y) / 2;
          const px = v.cx - (W / v.s) / 2 + (mx - r.left) * u, py = v.cy - (H / v.s) / 2 + (my - r.top) * u;
          const s = Math.min(ZOOM_MAXIMO, Math.max(1, v.s * (d1 / d0)));
          const u2 = W / s / Math.max(1, r.width);
          setVista(limitar({ s, cx: px - (mx - r.left) * u2 + (W / s) / 2, cy: py - (my - r.top) * u2 + (H / s) / 2 }));
        }
        if (!g.arrastou) fecharDica();
        g.arrastou = true;
      } else if (g.inicio && (g.arrastou || Math.hypot(agora.x - g.inicio.x, agora.y - g.inicio.y) > 6)) {
        if (vistaRef.current.s > 1) {
          if (!g.arrastou) { try { svg.setPointerCapture(e.pointerId); } catch { /* sem captura */ } fecharDica(); }
          g.arrastou = true;
          const { u } = unidades();
          const v = vistaRef.current;
          setVista(limitar({ ...v, cx: v.cx - (agora.x - antes.x) * u, cy: v.cy - (agora.y - antes.y) * u }));
        }
      }
      g.pontos.set(e.pointerId, agora);
    };
    const cima = (e: PointerEvent) => { g.pontos.delete(e.pointerId); };
    // Um arrasto ou uma pinça não escolhem região: o clique que vem logo depois é ignorado.
    const clique = (e: MouseEvent) => { if (g.arrastou) { e.stopPropagation(); e.preventDefault(); g.arrastou = false; } };
    svg.addEventListener("pointerdown", baixo);
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", cima);
    svg.addEventListener("pointercancel", cima);
    svg.addEventListener("click", clique, true);
    return () => {
      svg.removeEventListener("pointerdown", baixo);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", cima);
      svg.removeEventListener("pointercancel", cima);
      svg.removeEventListener("click", clique, true);
    };
  }, [ativo, W, H, limitar]);

  const viewBoxAtual = vista.s === 1 ? viewBox : `${vista.cx - W / vista.s / 2} ${vista.cy - H / vista.s / 2} ${W / vista.s} ${H / vista.s}`;
  return { svgRef, escala: vista.s, viewBoxAtual, aproximar, afastar, voltar, irPara, larguraDaVista: W / vista.s };
}

function MapaCoropletico({
  viewBox,
  regioes,
  valores,
  rotulo,
  rotuloDoValor,
  escolhida,
  onEscolher,
  marcadores = [],
  nomesCurtos = {},
  legenda = ["Menos", "Mais"],
  faixas,
  mostrarLegenda = true,
  etiquetas,
  semDado,
  zoom = false,
  dicas = true,
  rotulosDoZoom,
  cartao,
  cantoDoCartao = "superior",
  previa,
  onPrevia,
  teclado = false,
  nomesNoZoom = false,
  escalaDosNomes = 2,
  focar,
  travado = false,
  onDestravar,
  avisoDaTrava = "Toque no mapa para navegar",
  className,
}: {
  viewBox: string;
  regioes: RegiaoDoMapa[];
  /** Valor de cada região, pelo nome. Regiões com 0 ficam em --mapa-vazio. */
  valores: Map<string, number>;
  /** Descrição do mapa para leitores de tela (diga também onde estão os mesmos números em texto). */
  rotulo: string;
  /** Texto da dica de cada região ("12 lojas"); recebe também o nome, para dicas mais completas. */
  rotuloDoValor: (n: number, nome: string) => string;
  /** Região escolhida (borda forte, desenhada por cima das vizinhas). Sem onEscolher, o mapa é só para ler. */
  escolhida?: string | null;
  onEscolher?: (nome: string | null) => void;
  /** Regiões marcadas com um ponto e o nome (usam cx e cy). */
  marcadores?: string[];
  /** Nome curto no marcador, para nomes longos. */
  nomesCurtos?: Record<string, string>;
  /** Textos das pontas da legenda contínua (sem `faixas`). */
  legenda?: [string, string];
  /** Faixas fixas, da menor para a maior, até 5: a cor segue a faixa e a legenda vira lista. */
  faixas?: FaixaDoMapa[];
  /** Mostra a legenda embaixo do mapa (padrão: sim). Use false para pôr a LegendaDoMapa em outro lugar. */
  mostrarLegenda?: boolean;
  /**
   * Número escrito sobre cada região (usam cx e cy): a pílula com o valor e o "+N" opcional ao lado, no
   * vermelho da marca. Devolva null para não escrever nada na região. Na escolhida, a pílula fica grafite.
   */
  etiquetas?: (nome: string, valor: number) => EtiquetaDaRegiao | null | undefined;
  /** Cor das regiões que não estão em `valores` (fora dos dados), por exemplo var(--accent). Padrão: --mapa-vazio. */
  semDado?: string;
  /** Liga o zoom: botões + e −, "Ver o mapa inteiro", pinça e arrasto quando aproximado. */
  zoom?: boolean;
  /** Mostra a dica de cada região (padrão: sim). Desligue enquanto um cartão do mapa estiver aberto (um balão por vez). */
  dicas?: boolean;
  rotulosDoZoom?: { grupo?: string; aproximar?: string; afastar?: string; inteiro?: string };
  /** Um CartaoSobreOMapa (ou outro cartão pequeno) fixo num canto da esquerda, sobre o mapa. */
  cartao?: React.ReactNode;
  /** Canto do cartão: "superior" (padrão) ou "inferior", à esquerda. Escolha o canto onde o mapa tem menos regiões
   *  importantes (os botões de zoom ficam no canto de cima, à direita). */
  cantoDoCartao?: "superior" | "inferior";
  /** Região em prévia (mouse em cima ou foco do teclado): contorno forte por cima das vizinhas. */
  previa?: string | null;
  /** Avisa a região sob o mouse (ou caneta) e a que recebe o foco do teclado; null quando sai do mapa ou perde o foco.
   *  O toque não tem prévia: toca e escolhe. Use para abrir o cartão da região já no hover (TooltipInformacional
   *  com `previa`) e fixá-lo no clique (onEscolher). Desligue as `dicas` curtas junto (um balão por vez). */
  onPrevia?: (nome: string | null) => void;
  /** Regiões pelo teclado: uma parada de Tab no mapa; as setas vão para a região vizinha naquela direção, Enter ou
   *  Espaço escolhem (ou tiram a escolha) e o foco avisa a prévia. O mapa passa a ser um grupo de botões com nome. */
  teclado?: boolean;
  /** Com zoom: escreve o nome de cada região dentro dela quando o mapa está aproximado (escalaDosNomes, padrão 2×) e o
   *  nome cabe inteiro na área (embaixo da pílula do número). Aparece com um esmaecer; com menos movimento, na hora. */
  nomesNoZoom?: boolean;
  escalaDosNomes?: number;
  /** Com zoom: leva o mapa até esta região (aproxima e centraliza), por exemplo a região achada numa busca. */
  focar?: string | null;
  /** Mapa travado (celular): um aviso por cima do mapa e nada de arrastar nem de dar zoom, para a página rolar
   *  normalmente; o aviso fica no centro do mapa, com o ícone de apontar (Pointer) num círculo rosa claro (IconeComBase clicável, redonda). O primeiro toque no mapa chama onDestravar e já escolhe a região tocada; o produto também destrava
   *  quando a pessoa vai ao mapa por outro caminho (um card que leva a uma região, a busca). */
  travado?: boolean;
  onDestravar?: () => void;
  avisoDaTrava?: React.ReactNode;
  className?: string;
}) {
  const z = useZoomDoMapa(viewBox, zoom && !travado);
  // Caixa de cada região, em unidades do mapa, para saber se o nome cabe nela (lida uma vez, depois de desenhar).
  const [caixas, setCaixas] = React.useState<Map<string, DOMRect>>(new Map());
  const [larguraNaTela, setLarguraNaTela] = React.useState(0);
  React.useEffect(() => {
    const svg = z.svgRef.current;
    if (!svg || (!nomesNoZoom && !focar)) return;
    const m = new Map<string, DOMRect>();
    svg.querySelectorAll<SVGPathElement>("path[data-regiao]").forEach((el) => { try { m.set(el.dataset.regiao!, el.getBBox()); } catch { /* sem caixa */ } });
    setCaixas(m);
    const medir = () => setLarguraNaTela(svg.getBoundingClientRect().width);
    medir();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    ro?.observe(svg);
    return () => ro?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regioes, nomesNoZoom, !!focar]);
  // Buscar e ir até a região: aproxima até ela caber com folga (no máximo 3×) e a põe no centro.
  const irParaVista = z.irPara;
  React.useEffect(() => {
    if (!zoom || !focar) return;
    const c = caixas.get(focar);
    if (!c) return;
    const [, , W, H] = viewBox.trim().split(/[\s,]+/).map(Number);
    const s = Math.max(1, Math.min(3, (W / Math.max(1, c.width)) * 0.35, (H / Math.max(1, c.height)) * 0.35));
    irParaVista({ s, cx: c.x + c.width / 2, cy: c.y + c.height / 2 });
  }, [focar, caixas, zoom, viewBox, irParaVista]);
  const [focoDoTeclado, setFocoDoTeclado] = React.useState<string | null>(null);
  const paradaDoTab = focoDoTeclado ?? escolhida ?? regioes[0]?.nome ?? null;
  const irPara = (de: RegiaoDoMapa, tecla: string) => {
    if (de.cx === undefined || de.cy === undefined) return null;
    const [dx, dy] = ({ ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] } as Record<string, [number, number]>)[tecla];
    let melhor: RegiaoDoMapa | null = null, nota = Infinity;
    for (const r of regioes) {
      if (r === de || r.cx === undefined || r.cy === undefined) continue;
      const vx = r.cx - de.cx, vy = r.cy - de.cy;
      const frente = vx * dx + vy * dy;
      if (frente <= 0) continue;
      const lado = Math.abs(vx * dy - vy * dx);
      const n = frente + lado * 2;
      if (n < nota) { nota = n; melhor = r; }
    }
    return melhor;
  };
  const rz = { grupo: "Zoom do mapa", aproximar: "Aproximar o mapa", afastar: "Afastar o mapa", inteiro: "Ver o mapa inteiro", ...rotulosDoZoom };
  const montado = useMontado();
  const maximo = Math.max(1, ...valores.values());
  // O marcador (ponto e etiqueta) foi desenhado para o mapa de Curitiba (1027 de largura); em mapas menores, encolhe na
  // mesma proporção, para a etiqueta nunca ficar maior que a região.
  const larguraDoMapa = Number(viewBox.trim().split(/[\s,]+/)[2]) || 1027;
  // Com zoom, as pílulas e as linhas ficam do mesmo tamanho na tela (dividem pela escala).
  const k = Math.min(1, larguraDoMapa / 1027) / z.escala;
  // A escolhida é desenhada por último, para o contorno ficar por cima das vizinhas.
  const emOrdem = escolhida ? [...regioes.filter((r) => r.nome !== escolhida), ...regioes.filter((r) => r.nome === escolhida)] : regioes;
  // A prévia não muda a ordem das regiões (mover um nó no meio de um clique cancela o clique): o contorno forte é
  // desenhado à parte, por cima, sem receber o ponteiro.
  const regiaoEmPrevia = previa && previa !== escolhida ? regioes.find((r) => r.nome === previa) : undefined;
  const cor = (nome: string) => (!valores.has(nome) && semDado ? semDado : corDoMapa(valores.get(nome) ?? 0, maximo, faixas));
  return (
    <figure data-slot="mapa-coropletico" data-zoom={zoom ? z.escala.toFixed(2) : undefined} className={cn("relative m-0", className)}>
      <svg
        ref={z.svgRef}
        viewBox={z.viewBoxAtual}
        role={teclado ? "group" : "img"}
        aria-label={rotulo}
        onPointerLeave={onPrevia ? (e) => { if (e.pointerType !== "touch") onPrevia(null); } : undefined}
        style={zoom && !travado ? { touchAction: z.escala > 1 ? "none" : "pan-y" } : undefined}
        className={cn("mx-auto h-auto w-full motion-safe:transition-opacity motion-safe:duration-500", montado ? "opacity-100" : "opacity-0 motion-reduce:opacity-100", zoom && z.escala > 1 && "cursor-grab active:cursor-grabbing")}
      >
        {/* Dica do DS ao passar o mouse ou tocar numa região ("Mossunguê: 390 lojas"), no lugar do <title> do navegador. */}
        {dicas && <DicasDoGrafico emSvg />}
        {emOrdem.map((r) => {
          const n = valores.get(r.nome) ?? 0;
          const ativa = escolhida === r.nome;
          const emPrevia = !ativa && previa === r.nome;
          return (
            <path
              key={r.nome}
              d={r.d}
              fill={ativa ? "var(--mapa-escolhida)" : cor(r.nome)}
              stroke={ativa ? "var(--card)" : "var(--mapa-borda)"}
              strokeWidth={(ativa ? 4 : 2) / z.escala}
              strokeLinejoin="round"
              data-escolhida={ativa || undefined}
              data-previa={emPrevia || undefined}
              data-regiao={r.nome}
              style={teclado ? ({ "--foco-do-mapa": `${8 / z.escala}px` } as React.CSSProperties) : undefined}
              className={cn(
                "transition-[fill,stroke-width] duration-200 motion-reduce:transition-none",
                onEscolher ? "cursor-pointer hover:opacity-85" : "cursor-default",
                teclado && "outline-none focus-visible:[stroke:var(--ring)] focus-visible:[stroke-width:var(--foco-do-mapa)]",
              )}
              onClick={onEscolher ? () => onEscolher(ativa ? null : r.nome) : undefined}
              onPointerEnter={onPrevia ? (e) => { if (e.pointerType !== "touch") onPrevia(r.nome); } : undefined}
              data-dica={`${r.nome}: ${rotuloDoValor(n, r.nome)}`}
              {...(teclado ? {
                role: "button",
                tabIndex: paradaDoTab === r.nome ? 0 : -1,
                "aria-label": `${r.nome}: ${rotuloDoValor(n, r.nome)}`,
                "aria-pressed": ativa,
                onFocus: () => { setFocoDoTeclado(r.nome); onPrevia?.(r.nome); },
                onBlur: () => onPrevia?.(null),
                onKeyDown: (e: React.KeyboardEvent<SVGPathElement>) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onEscolher?.(ativa ? null : r.nome); return; }
                  if (e.key.startsWith("Arrow")) {
                    e.preventDefault();
                    const proxima = irPara(r, e.key);
                    if (proxima) (e.currentTarget.ownerSVGElement?.querySelector(`[data-regiao="${CSS.escape(proxima.nome)}"]`) as SVGPathElement | null)?.focus();
                  }
                },
              } : {})}
            />
          );
        })}
        {regiaoEmPrevia && <path aria-hidden data-contorno-da-previa="" d={regiaoEmPrevia.d} fill="none" stroke="var(--foreground)" strokeWidth={5 / z.escala} strokeLinejoin="round" pointerEvents="none" />}
        {etiquetas && (
          <g aria-hidden pointerEvents="none" fontFamily="var(--font-display)" fontWeight={700} textAnchor="middle" dominantBaseline="central">
            {emOrdem.map((r) => {
              if (r.cx === undefined || r.cy === undefined) return null;
              const e = etiquetas(r.nome, valores.get(r.nome) ?? 0);
              if (!e) return null;
              const ativa = escolhida === r.nome;
              const largura = e.texto ? (e.texto.length * 19 + 22) * k : 0;
              const larguraExtra = e.extra ? (e.extra.length * 17 + 20) * k : 0;
              const x0 = r.cx - (largura + (larguraExtra ? larguraExtra + (largura ? 4 * k : 0) : 0)) / 2;
              const xExtra = x0 + largura + (largura ? 4 * k : 0);
              return (
                <g key={`e-${r.nome}`} data-etiqueta={r.nome} data-extra={e.extra || undefined}>
                  {e.texto && (
                    <>
                      <rect x={x0} y={r.cy - 20 * k} width={largura} height={40 * k} rx={20 * k} fill={ativa ? "var(--foreground)" : "var(--card)"} stroke={ativa ? "var(--card)" : "var(--border-strong)"} strokeWidth={2 * k} />
                      <text x={x0 + largura / 2} y={r.cy + k} fontSize={30 * k} fill={ativa ? "var(--background)" : "var(--foreground)"}>{e.texto}</text>
                    </>
                  )}
                  {e.extra && (
                    <>
                      <rect x={xExtra} y={r.cy - 18 * k} width={larguraExtra} height={36 * k} rx={18 * k} fill="var(--primary)" stroke={ativa ? "var(--foreground)" : "var(--card)"} strokeWidth={2 * k} />
                      <text x={xExtra + larguraExtra / 2} y={r.cy + k} fontSize={26 * k} fill="var(--primary-foreground)">{e.extra}</text>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        )}
        {nomesNoZoom && zoom && z.escala >= escalaDosNomes && larguraNaTela > 0 && (() => {
          const px = larguraNaTela / z.larguraDaVista; // pixels na tela por unidade do mapa
          const fonte = 12 / px;
          return (
            <g aria-hidden pointerEvents="none" data-nomes-das-regioes="" fontFamily="var(--font-sans)" fontWeight={600} textAnchor="middle" dominantBaseline="central" className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-normal)]">
              {regioes.map((r) => {
                const c = caixas.get(r.nome);
                if (!c || r.cx === undefined || r.cy === undefined) return null;
                const temPilula = !!etiquetas?.(r.nome, valores.get(r.nome) ?? 0);
                const y = temPilula ? r.cy + 20 * k + 4 / px + fonte * 0.6 : r.cy;
                const larguraDoNome = (r.nome.length * 12 * 0.58 + 8) / px;
                const cabe = larguraDoNome <= c.width * 0.85 && y + fonte * 0.6 <= c.y + c.height - 2 / px && y - fonte * 0.6 >= c.y;
                if (!cabe) return null;
                return (
                  <text key={`n-${r.nome}`} data-nome-da-regiao={r.nome} x={r.cx} y={y} fontSize={fonte} fill="var(--foreground)" stroke="var(--card)" strokeWidth={3 / px} strokeLinejoin="round" paintOrder="stroke">{r.nome}</text>
                );
              })}
            </g>
          );
        })()}
        {marcadores.map((nome) => {
          const r = regioes.find((x) => x.nome === nome);
          if (!r || r.cx === undefined || r.cy === undefined) return null;
          const texto = nomesCurtos[nome] ?? nome;
          return (
            <g key={nome} className="pointer-events-none">
              <circle cx={r.cx} cy={r.cy} r={24 * k} fill="var(--primary)" stroke="var(--card)" strokeWidth={7 * k} />
              <rect x={r.cx + 32 * k} y={r.cy - 38 * k} width={(texto.length * 24 + 44) * k} height={76 * k} rx={38 * k} fill="var(--card)" stroke="var(--border-strong)" strokeWidth={2 * k} />
              {/* Tamanho em unidades do mapa (proporcional ao desenho), não em pixels da tela */}
              <text x={r.cx + 54 * k} y={r.cy + 13 * k} fontSize={40 * k} className="fill-foreground font-semibold">{texto}</text>
            </g>
          );
        })}
      </svg>
      {cartao && <div data-cartao-do-mapa="" data-canto={cantoDoCartao} className={cn("pointer-events-none absolute left-2 z-10 flex max-w-full", cantoDoCartao === "inferior" ? "bottom-2" : "top-2")}>{cartao}</div>}
      {travado && (
        // O aviso trava o mapa: a página rola por cima dele; um toque destrava e escolhe a região tocada.
        <button
          type="button"
          data-trava-do-mapa=""
          onClick={(e) => {
            const { clientX: x, clientY: y } = e;
            onDestravar?.();
            if (!onEscolher || (x === 0 && y === 0)) return;
            requestAnimationFrame(() => {
              const alvo = document.elementFromPoint(x, y);
              const nome = alvo instanceof SVGElement ? alvo.getAttribute("data-regiao") : null;
              if (nome) onEscolher(nome);
            });
          }}
          className="absolute inset-0 z-20 flex items-center justify-center rounded-md bg-card/45 outline-none focus-visible:ring-2 focus-visible:ring-ring motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-[var(--duration-normal)]"
        >
          <span className="inline-flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-4 text-body-sm font-semibold text-foreground shadow-[var(--shadow-md)]">
            <IconeComBase tom="clicavel" redonda><Pointer aria-hidden /></IconeComBase>
            <span className="[text-wrap:balance]">{avisoDaTrava}</span>
          </span>
        </button>
      )}
      {zoom && !travado && (
        <div role="group" aria-label={rz.grupo} data-zoom-do-mapa="" className="absolute right-2 top-2 flex flex-col gap-2">
          <Dica texto={rz.aproximar} lado="left" abrirNoToque={false}>
            <Button type="button" variant="outline" size="icon" aria-label={rz.aproximar} disabled={z.escala >= ZOOM_MAXIMO - 0.01} onClick={z.aproximar} className="bg-card toque:size-11"><Plus aria-hidden /></Button>
          </Dica>
          <Dica texto={rz.afastar} lado="left" abrirNoToque={false}>
            <Button type="button" variant="outline" size="icon" aria-label={rz.afastar} disabled={z.escala <= 1.01} onClick={z.afastar} className="bg-card toque:size-11"><Minus aria-hidden /></Button>
          </Dica>
          {z.escala > 1.01 && (
            <Dica texto={rz.inteiro} lado="left" abrirNoToque={false}>
              <Button type="button" variant="outline" size="icon" aria-label={rz.inteiro} onClick={z.voltar} className="bg-card toque:size-11 motion-safe:animate-in motion-safe:fade-in-0"><Maximize2 aria-hidden /></Button>
            </Dica>
          )}
        </div>
      )}
      {mostrarLegenda && (
        faixas?.length ? (
          <figcaption className="mt-3"><LegendaDoMapa faixas={faixas} /></figcaption>
        ) : (
          <figcaption className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-label text-muted-foreground">
            <span className="whitespace-nowrap">{legenda[0]}</span>
            <span aria-hidden className="flex gap-1">
              {ESCALA_DO_MAPA.map((c) => <span key={c} className="h-2 w-6 rounded-full" style={{ background: c }} />)}
            </span>
            <span className="whitespace-nowrap">{legenda[1]}</span>
          </figcaption>
        )
      )}
    </figure>
  );
}

export { Rosca, BarrasHorizontais, MapaCoropletico, LegendaDoMapa };
export type { LinhaDeBarra, RegiaoDoMapa, FaixaDoMapa, EtiquetaDaRegiao };
