"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "./utils";
import { rolarAte, alturaDoCabecalho } from "./menu-de-ancoras";

// No servidor não existe layout: useEffect lá, useLayoutEffect no navegador (a medida entra antes da pintura).
const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * HeroComAba e AbaSaibaMais (hero com a aba "Saiba mais")
 *
 * O hero das páginas do site do estúdio Dani Moscatelli (página inicial, Projeto Piloto e Rede de Parceiros), trazido como está para as landings da FindLook: um painel
 * grande e arredondado com uma aba branca recortada no centro da base, com "Saiba mais" e a seta numa cápsula. A aba
 * tem a cor da seção seguinte, então ela e a seção viram uma peça só. Tocar na aba leva à seção seguinte com rolagem
 * suave (instantânea com "menos movimento") e põe o foco nela; no celular e no tablet, a rolagem para com a seção colada
 * logo abaixo do cabeçalho, num movimento só.
 *
 * - Computador (a partir de 1024 px): painel com 16 px de respiro em volta e cantos de 32 px; aba de 320 × 56 com o
 *   topo em cantos de 40 px, texto de 16 px e cápsula de 20 × 32. A aba sobe da base ao abrir a página.
 * - Celular e tablet: o hero vai de ponta a ponta; a seção seguinte começa com cantos de 28 px e a aba pequena
 *   (132 × 28, texto de 12 px) fica no centro, com área de toque de 44 px.
 * - alvo: id da seção seguinte ("#sobre"); sem ele, a aba leva ao elemento logo depois do hero.
 * - corDaAba: cor da seção seguinte, por token (padrão: var(--card), o branco). fundo: cor do painel (padrão: o cinza
 *   do fundo da página).
 * - telaCheia (padrão): o painel ocupa a primeira tela e, na dobra (a borda de baixo da primeira tela), aparecem a
 *   aba e o começo da seção seguinte (o título); a aba nunca fica no meio. No celular e no tablet, a altura é a da
 *   tela visível (100svh, com 100vh de reserva) menos o que fica acima do hero (o cabeçalho do site) e menos a
 *   espiada da seção seguinte (--hero-espiada, 96 px); numa caixa com rolagem própria (raiz), a altura da caixa
 *   nessa conta. No computador, a primeira tela menos o respiro, como antes.
 * - sobePorCima (padrão): no celular e no tablet, o hero fica parado atrás e a seção seguinte sobe por cima dele ao
 *   rolar, começando pelos cantos arredondados com a aba no centro (como nas páginas do site). Ao chegar ao cabeçalho, o
 *   começo arredondado gruda logo abaixo dele e o resto da página continua rolando por baixo, sem passar por baixo nem
 *   por cima do cabeçalho. A aba some assim que a pessoa começa a rolar e volta no topo. As seções depois do hero
 *   precisam estar no mesmo contêiner, ter fundo (por padrão, o branco do card) e somar pelo menos uma tela. No
 *   computador, o hero rola junto com a página, como antes.
 * - topo: altura do que fica acima do hero na primeira tela. "auto" (padrão) mede a distância do hero ao começo da
 *   página (0 quando o cabeçalho flutua por cima do hero); em CSS puro, a variável --altura-cabecalho.
 * - deslocamento: altura do cabeçalho fixo, onde a seção gruda e para ("auto": a maior entre o topo e a altura do
 *   cabeçalho do site, --altura-cabecalho).
 * - tela: força o desenho de celular ou de computador (demonstrações).
 *
 * Classes de CSS puro (páginas em HTML): .ds-hero-com-aba > .ds-hero-com-aba-painel > a.ds-aba-saiba-mais com
 * span.ds-aba-saiba-mais-seta; com data-sobe, logo depois do hero, div.ds-hero-com-aba-tampa com a aba do celular. Mesma API no DS Dani Moscatelli.
 */

type Raiz = React.RefObject<HTMLElement | null>;

/** Lê um token de movimento do DS: a duração em ms e a curva (cubic-bezier) como função. */
function tokenDeMovimento(duracao: string, curva: string): [number, (x: number) => number] {
  const raiz = getComputedStyle(document.documentElement);
  const d = raiz.getPropertyValue(duracao).trim();
  const ms = d.endsWith("ms") ? parseFloat(d) : d.endsWith("s") ? parseFloat(d) * 1000 : NaN;
  const n = raiz.getPropertyValue(curva).match(/-?[\d.]+/g)?.map(Number) ?? [];
  const [x1, y1, x2, y2] = n.length === 4 ? n : [0.42, 0, 0.58, 1];
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const fx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const fy = (t: number) => ((ay * t + by) * t + cy) * t;
  const curvaFn = (x: number) => {
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 24; i++) {
      const v = fx(t);
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return fy(t);
  };
  return [Number.isFinite(ms) && ms > 0 ? ms : 600, curvaFn];
}

/**
 * Celular e tablet: leva a seção até a parada (logo abaixo do cabeçalho, com a tampa colada) num movimento só, com os
 * tokens de movimento do DS (--duration-xslow, --ease-in-out); instantâneo com "menos movimento". Se a pessoa tocar,
 * rolar ou usar o teclado no meio, a rolagem dela assume. O foco vai para a seção.
 */
function rolarAteColar(el: HTMLElement, caixa: HTMLElement | null, parada: number) {
  const inicio = caixa ? caixa.scrollTop : window.scrollY;
  const topoDaCaixa = caixa ? caixa.getBoundingClientRect().top + caixa.clientTop : 0;
  const maximo = caixa ? caixa.scrollHeight - caixa.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  const destino = Math.round(Math.min(maximo, Math.max(0, el.getBoundingClientRect().top - topoDaCaixa + inicio - parada)));
  const ir = (y: number) => (caixa ?? window).scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.classList.add("ds-alvo-de-ancora");
  el.focus({ preventScroll: true });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(destino - inicio) < 1) {
    ir(destino);
    return;
  }
  const [duracao, curva] = tokenDeMovimento("--duration-xslow", "--ease-in-out");
  const fonte: HTMLElement | Window = caixa ?? window;
  let quadro = 0;
  let comeco = 0;
  const parar = () => {
    cancelAnimationFrame(quadro);
    fonte.removeEventListener("wheel", parar);
    fonte.removeEventListener("touchstart", parar);
    window.removeEventListener("keydown", parar);
  };
  const passo = (agora: number) => {
    if (!comeco) comeco = agora;
    const x = Math.min(1, (agora - comeco) / duracao);
    ir(inicio + (destino - inicio) * curva(x));
    if (x < 1) quadro = requestAnimationFrame(passo);
    else parar();
  };
  fonte.addEventListener("wheel", parar, { passive: true });
  fonte.addEventListener("touchstart", parar, { passive: true });
  window.addEventListener("keydown", parar);
  quadro = requestAnimationFrame(passo);
}

export type AbaSaibaMaisProps = Omit<React.ComponentProps<"a">, "children"> & {
  rotulo?: string;
  /** id da seção de destino ("#sobre"). Sem ele, a seção logo depois do hero. */
  alvo?: string;
  raiz?: Raiz;
  deslocamento?: number | "auto";
};

function AbaSaibaMais({ rotulo = "Saiba mais", alvo, raiz, deslocamento = "auto", href, onClick, className, ...props }: AbaSaibaMaisProps) {
  const destino = alvo ?? href;
  const ir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const caixa = raiz?.current ?? null;
    let el: HTMLElement | null = null;
    if (destino && destino.startsWith("#") && destino.length > 1) {
      const id = destino.slice(1);
      el = caixa?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? document.getElementById(id);
    } else if (!destino) {
      const tampa = e.currentTarget.closest<HTMLElement>(".ds-hero-com-aba-tampa");
      let depois = (tampa ?? e.currentTarget.closest<HTMLElement>(".ds-hero-com-aba"))?.nextElementSibling as HTMLElement | null;
      if (depois?.classList.contains("ds-hero-com-aba-tampa")) depois = depois.nextElementSibling as HTMLElement | null;
      el = depois;
    }
    if (!el) return;
    e.preventDefault();
    // No celular e no tablet, a tampa gruda abaixo do cabeçalho: a rolagem para com ela colada (o topo dela, a parada,
    // mais a altura dela), num movimento só.
    const heroDaAba = e.currentTarget.closest<HTMLElement>(".ds-hero-com-aba");
    const tampa = e.currentTarget.closest<HTMLElement>(".ds-hero-com-aba-tampa")
      ?? (heroDaAba?.nextElementSibling?.classList.contains("ds-hero-com-aba-tampa") ? heroDaAba.nextElementSibling as HTMLElement : null);
    const estilo = tampa ? getComputedStyle(tampa) : null;
    if (tampa && estilo && estilo.display !== "none" && estilo.position === "sticky") {
      rolarAteColar(el, raiz?.current ?? null, parseFloat(estilo.top) + tampa.offsetHeight);
      return;
    }
    rolarAte(el, { raiz, deslocamento });
  };
  return (
    <a data-slot="aba-saiba-mais" href={destino ?? "#"} onClick={ir} className={cn("ds-aba-saiba-mais", className)} {...props}>
      {rotulo}
      <span className="ds-aba-saiba-mais-seta" aria-hidden>
        <ArrowDown strokeWidth={2} />
      </span>
    </a>
  );
}

export type HeroComAbaProps = React.ComponentProps<"section"> & {
  rotulo?: string;
  alvo?: string;
  corDaAba?: string;
  fundo?: string;
  telaCheia?: boolean;
  tela?: "auto" | "celular" | "computador";
  raiz?: Raiz;
  deslocamento?: number | "auto";
  /** No celular e no tablet, o hero fica parado atrás e a seção seguinte sobe por cima dele (padrão: sim). */
  sobePorCima?: boolean;
  /** Altura do que fica acima do hero na primeira tela (o cabeçalho do site), para a aba e a espiada caírem na dobra. "auto"
   *  (padrão) mede a distância do hero ao começo da página ou da caixa com rolagem própria. */
  topo?: number | "auto";
  /** Classes do painel arredondado (o fundo, o respiro interno do conteúdo). */
  classNamePainel?: string;
};

function HeroComAba({
  rotulo,
  alvo,
  corDaAba,
  fundo,
  telaCheia = true,
  tela = "auto",
  raiz,
  deslocamento,
  topo = "auto",
  sobePorCima = true,
  classNamePainel,
  className,
  style,
  children,
  ...props
}: HeroComAbaProps) {
  const vars = {
    ...(corDaAba ? { "--hero-aba-cor": corDaAba } : {}),
    ...(fundo ? { "--hero-fundo": fundo } : {}),
  } as React.CSSProperties;
  const refHero = React.useRef<HTMLElement>(null);
  const refTampa = React.useRef<HTMLDivElement>(null);
  const refAcima = React.useRef(0);
  const tamp = tela === "auto" ? undefined : tela;

  /* Tela cheia: a aba e a espiada na dobra. A altura da tela visível vem do CSS (100svh); aqui entram só a altura do que fica
     acima do hero (--hero-topo) e, numa caixa com rolagem própria, a altura da caixa (--hero-tela). */
  useLayoutSeguro(() => {
    const hero = refHero.current;
    if (!hero || !telaCheia) return;
    // A caixa (raiz) recebe a ref depois dos filhos: quando ainda não existe, a medida espera o próximo quadro
    // (antes da pintura).
    let caixa = raiz?.current ?? null;
    const medir = () => {
      const tela = caixa ? caixa.clientHeight : window.innerHeight;
      let acima = 0;
      if (typeof topo === "number") acima = topo;
      else {
        // Com a seção subindo por cima, o hero fica grudado e a posição dele na tela muda ao rolar: o começo dele na
        // página sai da tampa, que rola normalmente logo abaixo.
        const tampa = refTampa.current;
        const visivel = tampa && tampa.offsetParent !== null;
        const ref = visivel ? tampa! : hero;
        const extra = visivel ? hero.offsetHeight - tampa!.offsetHeight : 0;
        const y = (caixa
          ? ref.getBoundingClientRect().top - caixa.getBoundingClientRect().top + caixa.scrollTop
          : ref.getBoundingClientRect().top + window.scrollY) - extra;
        acima = y > 0 && y < tela / 2 ? y : 0;
      }
      refAcima.current = Math.round(acima);
      hero.style.setProperty("--hero-topo", `${Math.round(acima)}px`);
      if (caixa) hero.style.setProperty("--hero-tela", `${caixa.clientHeight}px`);
    };
    const observador = typeof ResizeObserver !== "undefined" ? new ResizeObserver(medir) : null;
    const comecar = () => {
      caixa = raiz?.current ?? null;
      medir();
      if (caixa) observador?.observe(caixa);
    };
    let quadro = 0;
    if (raiz && !caixa) quadro = requestAnimationFrame(comecar);
    else comecar();
    window.addEventListener("resize", medir);
    return () => {
      cancelAnimationFrame(quadro);
      observador?.disconnect();
      window.removeEventListener("resize", medir);
      hero.style.removeProperty("--hero-topo");
      hero.style.removeProperty("--hero-tela");
    };
  }, [raiz, telaCheia, topo]);

  /* Ao rolar, no celular e no tablet: a aba some (volta no topo); a tampa gruda logo abaixo do cabeçalho (a parada,
     --hero-parada) e, colada, o hero passa para a frente das seções, recortado na faixa acima dos cantos dela
     (data-colada), como nas páginas do site. */
  React.useEffect(() => {
    const tampa = refTampa.current;
    const hero = refHero.current;
    if (!tampa || !hero || !sobePorCima) return;
    let caixa: HTMLElement | null = null;
    let quadro = 0;
    let parada = -1;
    const ver = () => {
      quadro = 0;
      const y = caixa ? caixa.scrollTop : window.scrollY;
      tampa.toggleAttribute("data-rolou", y > 8);
      const nova = typeof deslocamento === "number" ? deslocamento : Math.max(refAcima.current, alturaDoCabecalho(caixa));
      if (nova !== parada) {
        parada = nova;
        hero.style.setProperty("--hero-parada", `${parada}px`);
        tampa.style.setProperty("--hero-parada", `${parada}px`);
      }
      // Colada: a tampa chegou à linha da parada (o topo da tela ou da caixa mais a parada).
      const linha = (caixa ? caixa.getBoundingClientRect().top + caixa.clientTop : 0) + parada;
      const colada = getComputedStyle(tampa).position === "sticky" && tampa.getBoundingClientRect().top <= linha + 0.5;
      hero.toggleAttribute("data-colada", colada);
    };
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(ver); };
    caixa = raiz?.current ?? null;
    const alvo: HTMLElement | Window = caixa ?? window;
    alvo.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    ver();
    return () => {
      cancelAnimationFrame(quadro);
      alvo.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      hero.removeAttribute("data-colada");
      hero.style.removeProperty("--hero-parada");
      tampa.style.removeProperty("--hero-parada");
    };
  }, [raiz, sobePorCima, deslocamento]);

  return (
    <>
      <section
        ref={refHero}
        data-slot="hero-com-aba"
        data-tela={tamp}
        data-tela-cheia={telaCheia ? "" : undefined}
        data-sobe={sobePorCima ? "" : undefined}
        className={cn("ds-hero-com-aba", className)}
        style={{ ...vars, ...style }}
        {...props}
      >
        <div className={cn("ds-hero-com-aba-painel", classNamePainel)}>
          {children}
          <AbaSaibaMais rotulo={rotulo} alvo={alvo} raiz={raiz} deslocamento={deslocamento} />
        </div>
      </section>
      {sobePorCima && (
        // Celular e tablet: o começo arredondado da seção seguinte, com a aba, que sobe por cima do hero parado.
        <div ref={refTampa} data-slot="hero-com-aba-tampa" data-tela={tamp} data-sobe="" className="ds-hero-com-aba-tampa" style={vars}>
          <AbaSaibaMais rotulo={rotulo} alvo={alvo} raiz={raiz} deslocamento={deslocamento} />
        </div>
      )}
    </>
  );
}

export { HeroComAba, AbaSaibaMais };
