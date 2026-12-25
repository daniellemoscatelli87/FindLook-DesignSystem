"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip as ReTooltip, XAxis, YAxis } from "recharts";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ChevronRight as Seta, Clock, Info, Lock, TriangleAlert, X, AlertCircle } from "lucide-react";
import { cn } from "./utils";
import { Dica } from "./tooltip";
import { ConteudoDaDicaDeGrafico, propsDaDicaDeGrafico } from "./dica-de-grafico";
import { Progress } from "./progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { AcoesDoCard } from "./acoes-do-card";

/**
 * Dados do painel administrativo
 *
 * Formatação pt-BR, card de indicador (KPI), gráfico de desempenho com legenda que liga e desliga
 * séries, item de atividade, item de ação (insight / próxima ação), lista de tendências,
 * item de checklist, anel de pontuação, carrossel de dicas, faixa de benefícios, uso com limite
 * (PainelDeUso, o destaque do topo, e CardDeUso, um card por tipo de uso) e andamento de uma tarefa
 * (FaixaDeEstado, ProgressoRotulado e ResumoEmLinha).
 */

const display = "font-[family-name:var(--font-display)]";
const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-offset-background";

/* ── Ícone com base (três estados) ──
   Bloco igual nos dois DS (Dani Moscatelli e FindLook); só os tamanhos da base mudam de um para o outro. */
/**
 * O tom diz o que o componente faz, nunca a importância do ícone:
 * clicavel: ícone colorido (--primary-text) na base colorida clara (--primary-muted). Para o que se pode tocar: card
 *           clicável, linha de lista clicável, link.
 * informativo: ícone colorido (--primary-text) na base cinza (--base-do-icone, meio a meio de --muted e --secondary). Para o que só informa e não se toca:
 *           bloco de benefícios, card parado, cabeçalho de card que não é clicável.
 * desabilitado: ícone cinza na base cinza (--disabled e --disabled-foreground). Para card ou item desabilitado ou
 *           indisponível.
 * vidro: o informativo dentro de um card de vidro (GlassCard), sobre o fundo escuro com luzes: ícone colorido
 *           (--primary-text) numa base de vidro (branco translúcido com desfoque e borda clara), no lugar do cinza,
 *           que apagaria o vidro. No tema claro, vidro branco; no escuro, vidro claro sobre o grafite.
 * Nomes antigos, que continuam valendo: marca = clicavel; neutro = informativo.
 * Tons de estado (sucesso, aviso, erro, info): o ícone de um estado (pagamento confirmado, cadastro pendente, falha
 * na importação, novidade), na tinta clara do tom com o ícone na cor de texto do tom (3:1 ou mais). Use só quando o
 * ícone diz o estado.
 * Ícone sem base (inline, ao lado do texto) não usa este componente.
 */
type TomDoIcone = "clicavel" | "informativo" | "vidro" | "desabilitado" | "marca" | "neutro";
type TomDaBase = TomDoIcone | "sucesso" | "aviso" | "erro" | "info";
type TomResolvido = Exclude<TomDaBase, "marca" | "neutro">;
const CORES_DA_BASE: Record<TomResolvido, string> = {
  clicavel: "bg-[var(--primary-muted)] text-[var(--primary-text,var(--primary))]",
  informativo: "bg-base-do-icone text-[var(--primary-text,var(--primary))]",
  vidro: "border border-white/70 bg-white/50 text-[var(--primary-text,var(--primary))] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
  desabilitado: "bg-disabled text-disabled-foreground",
  sucesso: "bg-success-muted text-success-text",
  aviso: "bg-warning-muted text-warning-text",
  erro: "bg-error-muted text-error-text",
  info: "bg-info-muted text-info-text",
};
/** Troca os nomes antigos pelos novos: marca vira clicavel; neutro vira informativo. */
function resolverTomDoIcone(tom: TomDaBase): TomResolvido {
  return tom === "marca" ? "clicavel" : tom === "neutro" ? "informativo" : tom;
}
/** Tom de um ícone dentro de uma peça que não se toca (cabeçalho de card, estado vazio, item de registro): fica
 *  informativo, a não ser que a peça esteja desabilitada. Aceita os nomes antigos sem mudar o desenho para clicável. */
function tomSemClique(tom: TomDaBase | undefined): TomResolvido {
  if (!tom) return "informativo";
  const r = resolverTomDoIcone(tom);
  return r === "clicavel" ? "informativo" : r;
}
const TAMANHO_DA_BASE = { sm: "h-8 w-8 [&>svg]:h-4 [&>svg]:w-4", md: "h-9 w-9 [&>svg]:h-[18px] [&>svg]:w-[18px]", lg: "h-11 w-11 [&>svg]:h-5 [&>svg]:w-5" };
function IconeComBase({ tom, tamanho = "md", redonda = false, children, className }: { tom: TomDaBase; tamanho?: keyof typeof TAMANHO_DA_BASE; redonda?: boolean; children: React.ReactNode; className?: string }) {
  const resolvido = resolverTomDoIcone(tom);
  return (
    <span
      aria-hidden
      data-slot="icone-com-base"
      data-tom={resolvido}
      className={cn(
        "flex shrink-0 items-center justify-center",
        redonda ? "rounded-full" : "rounded-md",
        CORES_DA_BASE[resolvido],
        TAMANHO_DA_BASE[tamanho],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ── Superfície dos cards ──
   Padrão "Só borda" do DS (card parado): borda de 1 px (border-border), fundo branco e nenhuma sombra em repouso.
   Sombra fica só no que abre por cima da tela. */
const superficieDoCard = "border border-border bg-card";

/* ── Formatação pt-BR ────────────────────────────────────────── */
const fmtNumero = new Intl.NumberFormat("pt-BR");
const fmtPreco = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
function formatarNumero(n: number) { return fmtNumero.format(n); }
function formatarPreco(n: number) { return fmtPreco.format(n).replace(/ /g, " "); }
/** +18,6% / −4% (sinal sempre visível; vírgula decimal). */
function formatarVariacao(n: number) {
  const abs = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(Math.abs(n));
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${abs}%`;
}

/* ── Variação (seta + texto; nunca só cor) ───────────────────── */
function Variacao({ valor, comparacao, className }: { valor: number; comparacao?: string; /** Mantida por compatibilidade: não muda o desenho. */ pilula?: boolean; className?: string }) {
  const sobe = valor >= 0;
  const Icone = sobe ? ArrowUpRight : ArrowDownRight;
  const leitura = `${sobe ? "Alta" : "Queda"} de ${formatarVariacao(Math.abs(valor)).replace("+", "")}${comparacao ? ` ${comparacao}` : ""}`;
  // Mesmo desenho da variação dos Cards de KPI: seta + número na cor da tendência, comparação em texto suave.
  return (
    <span className={cn("inline-flex items-center gap-1 text-body-sm font-semibold", sobe ? "text-success" : "text-primary-text", className)}>
      <Icone aria-hidden className="h-3.5 w-3.5" />
      <span aria-hidden>{formatarVariacao(valor)}</span>
      {comparacao && <span aria-hidden className="ml-1 font-normal text-muted-foreground">{comparacao}</span>}
      <span className="sr-only">{leitura}</span>
    </span>
  );
}

/* ── Explicação acessível (toque, teclado e mouse): a Dica longa do DS ── */
function Explicacao({ termo, children }: { termo: string; children: React.ReactNode }) {
  // Dica longa do DS (padrão único de balões): abre no mouse, no foco e no toque, branca com borda e seta.
  return (
    <Dica variante="longa" texto={children}>
      <button type="button" data-alvo-compacto aria-label={`O que é ${termo}?`} className={cn("relative inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground after:absolute after:-inset-2.5 after:content-['']", foco)}>
        <Info aria-hidden className="h-3.5 w-3.5" />
      </button>
    </Dica>
  );
}

/* ── Card de indicador (KPI) ─────────────────────────────────── */
type CardIndicadorProps = {
  icone: React.ReactNode;
  /** Sem valor (critério sem dados, por exemplo): use `semValor` com o motivo, e o número vira "—". */
  valor?: number;
  /** Motivo de não haver valor ("Dados insuficientes. Entra no cálculo quando houver histórico."). */
  semValor?: React.ReactNode;
  /** Linha discreta embaixo do número (peso, registros, contribuição…), no lugar da variação. */
  rodape?: React.ReactNode;
  /** Total de que o valor faz parte (por exemplo, 48 de 75 bairros): aparece "de 75", menor, ao lado do número. */
  total?: number;
  rotulo: string;
  /**
   * Como o número aparece: "numero" (padrão, 1.234) ou "percentual" (o valor em pontos: 67 vira "67%").
   * Para outro formato (moeda, horas), passe `formatar`, que recebe o número e devolve o texto; ele vale também para o total.
   */
  formato?: "numero" | "percentual";
  formatar?: (n: number) => string;
  /**
   * Linha curta embaixo do número (como no DS Dani Moscatelli): o contexto ("nos últimos 7 dias") ou, no
   * ResumoDeResultado, a resposta que o número descreve ("Preços mais atrativos").
   */
  apoio?: React.ReactNode;
  variacao?: number;
  comparacao?: string;
  explicacao?: React.ReactNode;
  /** Minigráfico opcional (por exemplo, uma linha de tendência), entre o número e a variação. */
  grafico?: React.ReactNode;
  /** "linha": variação abaixo do rótulo; "pilula": variação no canto superior. */
  estilo?: "linha" | "pilula";
  /**
   * Card inteiro clicável: leva à lista filtrada ("48 lojas a contatar" abre a lista delas). Hover cinza
   * (--muted) com a borda mais forte e a seta aparecendo no canto, como o ItemDeAcao. Com href, a explicação (i) não
   * aparece: nada clicável dentro de um link; ponha a explicação na página de destino.
   */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /** Link do produto (por exemplo, o Link do Next.js) no lugar do <a>. */
  comoLink?: React.ElementType;
  className?: string;
};

/**
 * Mesma anatomia dos Cards de KPI do DS: rótulo, número, ícone com base à direita e variação embaixo. Ícone pela regra
 * dos três estados: card parado, informativo (colorido na base cinza); card com href ou onClick, clicável
 * (colorido na base colorida).
 * Diagramação: o ícone de explicação fica sempre colado à última
 * palavra do rótulo (não quebra sozinho para outra linha). O cabeçalho (rótulo e ícone) tem altura mínima de 40 px, que
 * cabe um rótulo de até duas linhas, e o número vem logo abaixo dele; a variação fica na base do card. Assim, numa linha
 * de cards, os números ficam na mesma altura, tenham eles variação ou não. Em card estreito (menos de 176 px, como na
 * grade 2 × 2 do celular), o ícone sai para o rótulo ter a largura toda e nunca ser cortado.
 */
function CardIndicador({ icone, valor, semValor, rodape, total, rotulo, formato = "numero", formatar, apoio, variacao, comparacao, explicacao, grafico, href, onClick, comoLink, className }: CardIndicadorProps) {
  const mostrar = (n: number) => (formatar ? formatar(n) : formato === "percentual" ? `${formatarNumero(n)}%` : formatarNumero(n));
  const palavras = rotulo.split(" ");
  const ultima = palavras.pop() ?? "";
  const clicavel = Boolean(href || onClick);
  const Raiz: React.ElementType = clicavel ? (comoLink ?? "a") : "div";
  return (
    <Raiz
      data-slot="card-indicador"
      {...(clicavel ? { href: href ?? "#", onClick } : {})}
      className={cn(
        "@container/indicador flex flex-col rounded-lg p-5",
        superficieDoCard,
        clicavel && cn("group transition-colors duration-[var(--duration-fast)] hover:border-[var(--border-strong)] hover:bg-muted", foco),
        className,
      )}
    >
      <div className="flex min-h-10 items-start justify-between gap-3">
        <p className="min-w-0 pt-1 text-body-sm font-medium leading-snug text-muted-foreground">
          {palavras.length > 0 && `${palavras.join(" ")} `}
          <span className="whitespace-nowrap">
            {ultima}
            {explicacao && !clicavel && <span className="ml-1 inline-flex align-middle"><Explicacao termo={rotulo}>{explicacao}</Explicacao></span>}
          </span>
        </p>
        <IconeComBase tom={clicavel ? "clicavel" : "informativo"} className="@max-[11rem]/indicador:hidden">{icone}</IconeComBase>
      </div>
      <p className="mt-2 text-h3 font-bold leading-none tracking-[-0.025em] text-foreground">
        {valor === undefined ? <span className="text-muted-foreground">—</span> : mostrar(valor)}
        {valor !== undefined && total !== undefined && <span className="ml-1 text-body font-semibold tracking-normal text-muted-foreground">de {mostrar(total)}</span>}
      </p>
      {valor === undefined && semValor && <p className="mt-2 text-label leading-snug text-muted-foreground">{semValor}</p>}
      {apoio && <p className="mt-2 text-body-sm leading-snug text-muted-foreground">{apoio}</p>}
      {grafico && <div aria-hidden className="mt-4 h-12">{grafico}</div>}
      {(variacao !== undefined || clicavel) && (
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          {variacao !== undefined ? <Variacao valor={variacao} comparacao={comparacao} /> : <span />}
          {clicavel && <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none" />}
        </div>
      )}
      {rodape && <p className="mt-2 text-label leading-snug text-muted-foreground">{rodape}</p>}
    </Raiz>
  );
}

/* ── Gráfico de desempenho ───────────────────────────────────── */
type Serie = { chave: string; rotulo: string; cor: string };

type GraficoDeDesempenhoProps = {
  dados: Record<string, string | number>[];
  chaveX: string;
  series: Serie[];
  /** Séries visíveis no início (padrão: todas). */
  visiveisIniciais?: string[];
  altura?: number;
  /** Destaca o último valor da primeira série visível. */
  destacarUltimo?: boolean;
  /** Teto fixo do eixo Y (por exemplo, 100 para pontuações de 0 a 100). Sem ele, o teto acompanha os dados. */
  tetoY?: number;
  className?: string;
};

function GraficoDeDesempenho({ dados, chaveX, series, visiveisIniciais, altura = 220, destacarUltimo = true, tetoY, className }: GraficoDeDesempenhoProps) {
  const [visiveis, setVisiveis] = React.useState<string[]>(visiveisIniciais ?? series.map(s => s.chave));
  const idBase = React.useId().replace(/:/g, "");
  const alternar = (chave: string) => setVisiveis(v => v.includes(chave) ? (v.length > 1 ? v.filter(c => c !== chave) : v) : [...v, chave]);
  const principal = series.find(s => visiveis.includes(s.chave));
  const ultimo = dados[dados.length - 1];
  const resumo = series.filter(s => visiveis.includes(s.chave)).map(s => `${s.rotulo}: ${formatarNumero(Number(ultimo?.[s.chave] ?? 0))}`).join("; ");

  return (
    <div data-slot="grafico-de-desempenho" className={cn("min-w-0", className)}>
      {series.length > 1 && (
        <div role="group" aria-label="Séries exibidas no gráfico" className="mb-3 flex flex-wrap gap-x-4 gap-y-1">
          {series.map(s => {
            const ativa = visiveis.includes(s.chave);
            return (
              <button key={s.chave} type="button" aria-pressed={ativa} onClick={() => alternar(s.chave)} className={cn("inline-flex items-center gap-1 rounded-sm py-1 text-label transition-opacity", ativa ? "text-foreground" : "text-muted-foreground opacity-60 hover:opacity-100", foco)}>
                <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: s.cor }} />
                {s.rotulo}
              </button>
            );
          })}
        </div>
      )}
      <div role="img" aria-label={`Gráfico de área. Último dia, ${ultimo?.[chaveX]}: ${resumo}.`} style={{ height: altura }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dados} margin={{ top: 28, right: 12, left: -12, bottom: 0 }}>
            <defs>
              {series.map(s => (
                <linearGradient key={s.chave} id={`${idBase}-${s.chave}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.cor} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={s.cor} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey={chaveX} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} interval="preserveStartEnd" minTickGap={24} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} tickFormatter={(v: number) => formatarNumero(v)} width={52} domain={[0, tetoY ?? ((max: number) => Math.max(1, Math.ceil(max * 1.18)))]} allowDecimals={false} />
            <ReTooltip
              cursor={{ stroke: "var(--border)" }}
              {...propsDaDicaDeGrafico}
              content={<ConteudoDaDicaDeGrafico formatar={(v) => formatarNumero(Number(v))} nomes={Object.fromEntries(series.map(s => [s.chave, s.rotulo]))} />}
            />
            {series.filter(s => visiveis.includes(s.chave)).map(s => (
              <Area key={s.chave} type="monotone" dataKey={s.chave} stroke={s.cor} strokeWidth={2.5} fill={`url(#${idBase}-${s.chave})`} isAnimationActive={false} />
            ))}
            {destacarUltimo && principal && ultimo && (
              <ReferenceDot
                x={ultimo[chaveX] as string}
                y={Number(ultimo[principal.chave])}
                r={5}
                fill="var(--card)"
                stroke={principal.cor}
                strokeWidth={2.5}
                label={({ viewBox }: { viewBox: { x: number; y: number } }) => {
                  const texto = formatarNumero(Number(ultimo[principal.chave]));
                  const w = texto.length * 7.5 + 16;
                  return (
                    <g>
                      <rect x={viewBox.x - w / 2} y={viewBox.y - 30} width={w} height={20} rx={6} fill={principal.cor} />
                      <text x={viewBox.x} y={viewBox.y - 16} textAnchor="middle" fill="var(--primary-foreground)" fontSize={12} fontWeight={700}>{texto}</text>
                    </g>
                  );
                }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Item de atividade ───────────────────────────────────────── */
/** Até duas iniciais do nome, sem palavras de ligação ("Loja da Ana" → "LA"; "Brechó" → "BR"). */
function iniciais(nome: string): string {
  const palavras = nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/)
    .filter((p) => p && !/^(d[aeo]s?|e|&)$/i.test(p));
  if (palavras.length === 0) return "?";
  if (palavras.length === 1) return palavras[0]!.slice(0, 2).toUpperCase();
  return (palavras[0]![0]! + palavras[1]![0]!).toUpperCase();
}

/**
 * Item de atividade. icone: o ícone do tipo de evento; ou iniciais (o nome de quem aparece na lista), quando o título do
 * card já diz o tipo e o ícone repetido não ajuda a diferenciar os itens.
 * O item só informa (não se toca): ícone informativo, colorido na base cinza.
 */
function ItemDeAtividade({ icone, iniciaisDe, titulo, detalhe, quando, className }: { icone?: React.ReactNode; iniciaisDe?: string; titulo: string; detalhe?: string; quando: string; className?: string }) {
  return (
    <li data-slot="item-de-atividade" className={cn("flex items-start gap-3 py-3", className)}>
      <IconeComBase tom="informativo" redonda className="[&>svg]:h-4 [&>svg]:w-4">
        {iniciaisDe !== undefined ? <span className={`${display} text-label font-bold leading-none tracking-[0.02em]`}>{iniciais(iniciaisDe)}</span> : icone}
      </IconeComBase>
      <div className="min-w-0 flex-1">
        <p className="text-body-sm font-semibold text-foreground">{titulo}</p>
        {detalhe && <p className="truncate text-label text-muted-foreground">{detalhe}</p>}
      </div>
      <span className="shrink-0 text-label text-muted-foreground">{quando}</span>
    </li>
  );
}

/* ── Item de ação (insight / próxima ação) ───────────────────── */
/** Ícone pela regra dos três estados: o item com link ou clique é clicável (ícone colorido na base colorida);
 *  sem `href` e sem `onClick`, o item é só informativo (ícone colorido na base cinza, sem seta e sem estado de clique;
 *  ex.: "Por que é avaliado?"). tom="desabilitado" para um item indisponível (ícone cinza na base cinza). Os nomes
 *  antigos ("marca", "neutro") e "informativo" continuam aceitos e seguem o que o item faz.
 *  variante "card": atalho em card (ícone no alto, sem base; título; descrição com a seta ao lado), para levar às
 *  próximas telas de uma área, em grade.
 *  Hover cinza claro, nunca rosa (regra dos rosas claros): fundo --muted, com a borda cinza forte (--border-strong). */
function ItemDeAcao({ midia, titulo, descricao, href, onClick, tom, variante = "linha", className }: { midia: React.ReactNode; titulo: string; descricao?: React.ReactNode; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement>; tom?: TomDoIcone; variante?: "linha" | "card"; className?: string }) {
  const desabilitado = tom !== undefined && resolverTomDoIcone(tom) === "desabilitado";
  if (href === undefined && !onClick) {
    return (
      <div data-slot="item-de-acao" data-variante="informativo" className={cn("flex items-center gap-4 rounded-md border border-border bg-card p-3", className)}>
        <IconeComBase tom={desabilitado ? "desabilitado" : "informativo"} tamanho="lg">{midia}</IconeComBase>
        <span className="min-w-0 flex-1">
          <span className="block text-body-sm font-semibold text-foreground">{titulo}</span>
          {descricao && <span className="mt-0.5 block text-body-sm leading-snug text-muted-foreground">{descricao}</span>}
        </span>
      </div>
    );
  }
  const destino = href ?? "#";
  if (variante === "card") {
    return (
      <a
        data-slot="item-de-acao"
        data-variante="card"
        href={destino}
        onClick={onClick}
        className={cn("group flex h-full flex-col gap-3 rounded-lg border border-border bg-card p-5 transition-[background-color,border-color,box-shadow,transform] duration-150 hover:border-[var(--border-strong)] hover:bg-muted hover:shadow-[var(--shadow-xs)] motion-safe:hover:-translate-y-0.5 active:scale-[0.995]", foco, className)}
      >
        <span aria-hidden className={cn("[&>svg]:h-7 [&>svg]:w-7", desabilitado ? "text-muted-foreground" : "text-[var(--primary-text,var(--primary))]")}>{midia}</span>
        <span className="flex items-center gap-3">
          <span className="min-w-0 flex-1">
            <span className="block text-body font-bold leading-snug text-foreground">{titulo}</span>
            {descricao && <span className="mt-1 block text-body-sm leading-snug text-muted-foreground">{descricao}</span>}
          </span>
          <Seta aria-hidden className="mt-6 h-4 w-4 shrink-0 text-foreground transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
    );
  }
  return (
    <a
      data-slot="item-de-acao"
      href={destino}
      onClick={onClick}
      className={cn("group flex items-center gap-3 rounded-md border border-border bg-card p-3 transition-[background-color,border-color,box-shadow] duration-150 hover:border-[var(--border-strong)] hover:bg-muted hover:shadow-[var(--shadow-xs)] active:scale-[0.995]", foco, className)}
    >
      <IconeComBase tom={desabilitado ? "desabilitado" : "clicavel"} tamanho="lg">{midia}</IconeComBase>
      <span className="min-w-0 flex-1">
        <span className="block text-body-sm font-semibold text-foreground">{titulo}</span>
        {descricao && <span className="block text-body-sm text-muted-foreground">{descricao}</span>}
      </span>
      <Seta aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

/* ── Lista de tendências ─────────────────────────────────────── */
function ListaDeTendencias({ itens, className }: { itens: { termo: string; variacao: number }[]; className?: string }) {
  return (
    <ol data-slot="lista-de-tendencias" className={cn("divide-y divide-border rounded-md border border-border", className)}>
      {itens.map((it, i) => (
        <li key={it.termo} className="flex items-center gap-3 px-3 py-2">
          <span aria-hidden className="w-5 shrink-0 text-label font-bold text-muted-foreground">{i + 1}</span>
          <span className="min-w-0 flex-1 truncate text-body-sm text-foreground">{it.termo}</span>
          <Variacao valor={it.variacao} pilula />
        </li>
      ))}
    </ol>
  );
}

/* ── Item de checklist ───────────────────────────────────────── */
/** estado: "ok" (em dia, check verde) e "atencao" (triângulo) para pendências do painel; "feito" (check cheio na cor da
 *  marca) e "pendente" (círculo vazio) para listas do que fazer, como "Como evoluir". Com onClick, vira botão. */
function ItemDeChecklist({ estado, texto, href = "#", onClick, className }: { estado: "ok" | "atencao" | "feito" | "pendente"; texto: React.ReactNode; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement>; className?: string }) {
  const icone = {
    ok: <CheckCircle2 aria-hidden className="h-4 w-4 shrink-0 text-success" />,
    atencao: <TriangleAlert aria-hidden className="h-4 w-4 shrink-0 text-warning-text" />,
    feito: <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-3 w-3" strokeWidth={3} /></span>,
    pendente: <span aria-hidden className="h-5 w-5 shrink-0 rounded-full border-2 border-[var(--border-strong,var(--border))]" />,
  }[estado];
  const leitura = { ok: "Em dia:", atencao: "Precisa de atenção:", feito: "Feito:", pendente: "A fazer:" }[estado];
  const grande = estado === "feito" || estado === "pendente";
  return (
    <li>
      <a data-slot="item-de-checklist" data-estado={estado} href={href} onClick={onClick} className={cn("flex items-center rounded-none transition-colors toque:min-h-11 hover:bg-row-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", grande ? "gap-3 px-3 py-3" : "gap-2 px-3 py-2", className)}>
        {icone}
        <span className="sr-only">{leitura}</span>
        <span className={cn("min-w-0 flex-1 text-body-sm text-foreground")}>{texto}</span>
        <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground" />
      </a>
    </li>
  );
}

/* ── Anel de pontuação ───────────────────────────────────────── */
function faixaDaPontuacao(v: number) {
  if (v >= 80) return { rotulo: "Bom", cor: "var(--success)" };
  if (v >= 50) return { rotulo: "Regular", cor: "var(--warning)" };
  return { rotulo: "Precisa melhorar", cor: "var(--error)" };
}

function AnelDePontuacao({ valor, tamanho = 112, rotulo, className }: { valor: number; tamanho?: number; rotulo?: string; className?: string }) {
  const faixa = faixaDaPontuacao(valor);
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div
      data-slot="anel-de-pontuacao"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={valor}
      aria-valuetext={`${valor}%, ${rotulo ?? faixa.rotulo}`}
      aria-label="Pontuação"
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: tamanho, height: tamanho }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--muted)" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={faixa.cor} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - valor / 100)} />
      </svg>
      <span aria-hidden className="absolute flex max-w-[64%] flex-col items-center text-center">
        <span className={`${display} block font-extrabold leading-none text-foreground`} style={{ fontSize: Math.round(tamanho * 0.2) }}>{valor}%</span>
        <span className="mt-1 block text-caption font-semibold leading-tight text-muted-foreground">{rotulo ?? faixa.rotulo}</span>
      </span>
    </div>
  );
}

/* ── Carrossel de dicas ──────────────────────────────────────── */
type Dica = { titulo: string; texto: string; acao: string; midia?: React.ReactNode; href?: string; onAcao?: React.MouseEventHandler<HTMLAnchorElement> };

/**
 * Carrossel de dicas: a dica num card; embaixo dela, alinhados à esquerda com a borda do card da dica, os
 * controles (anterior, "1 de 3", próxima). O botão de fechar fica no canto superior direito da dica, onde se espera um
 * "fechar". Botões de 32 px no computador e 44 px no toque.
 */
function CarrosselDeDicas({ dicas, onFechar, className }: { dicas: Dica[]; onFechar?: () => void; className?: string }) {
  const [i, setI] = React.useState(0);
  const dica = dicas[i]!;
  const btn = cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-card text-foreground transition-colors hover:bg-muted aria-disabled:cursor-not-allowed aria-disabled:opacity-40 toque:size-11", foco);
  return (
    <div data-slot="carrossel-de-dicas" role="region" aria-roledescription="carrossel" aria-label="Dicas para vender mais" className={cn("@container/dicas min-w-0", className)}>
      <div role="group" aria-roledescription="dica" aria-label={`${i + 1} de ${dicas.length}`} className={cn("relative flex gap-4 rounded-lg border border-border bg-card p-3", onFechar && "pr-12")}>
        {/* Em espaço estreito (menos de 320 px), a imagem decorativa sai para o texto ter largura */}
        {dica.midia && <div aria-hidden className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-md bg-base-do-icone text-[var(--primary-text,var(--primary))] @xs/dicas:flex @md/dicas:h-24 @md/dicas:w-24">{dica.midia}</div>}
        <div className="min-w-0 flex-1">
          <p className="text-body font-bold text-foreground">{dica.titulo}</p>
          <p className="mt-1 text-body-sm leading-snug text-muted-foreground">{dica.texto}</p>
          {/* ação da dica à direita (regra da ação nos cards) */}
          <a href={dica.href ?? "#"} onClick={dica.onAcao} className={cn("ml-auto mt-2 flex w-fit h-8 items-center rounded-sm border border-primary px-3 text-body-sm font-semibold text-[var(--primary-text,var(--primary))] transition-colors hover:bg-accent toque:h-11", foco)}>{dica.acao}</a>
        </div>
        {onFechar && <button type="button" className={cn(btn, "absolute right-2 top-2 border-transparent bg-transparent")} onClick={onFechar} aria-label="Fechar dicas"><X aria-hidden className="h-4 w-4" /></button>}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" className={btn} onClick={() => setI(v => Math.max(0, v - 1))} aria-disabled={i === 0} aria-label="Dica anterior"><ChevronLeft aria-hidden className="h-4 w-4" /></button>
        <span className="min-w-12 text-center text-label font-medium text-muted-foreground" aria-live="polite">{i + 1} de {dicas.length}</span>
        <button type="button" className={btn} onClick={() => setI(v => Math.min(dicas.length - 1, v + 1))} aria-disabled={i === dicas.length - 1} aria-label="Próxima dica"><ChevronRight aria-hidden className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

/* ── Faixa de benefícios ─────────────────────────────────────── */
/** tom "marca" (padrão): fundo rosa claro. tom "neutro": card branco com borda, para fechar uma página com um convite.
 *  variante "linha" (com tom neutro): tudo numa linha só, separado por divisores, sem caixas nos itens, com o título
 *  grande ao lado do ícone (ex.: nome de um reconhecimento). Em telas estreitas, empilha.
 *  acao: botão ou link à direita (ex.: "Ver critérios"). O título pode ser um nome da marca (MarcaFind); nesse caso,
 *  informe `rotulo` em texto para leitores de tela. */
function FaixaDeBeneficios({ icone, titulo, rotulo, texto, beneficios, acao, tom = "marca", variante = "caixas", tituloGrande = true, className }: { icone?: React.ReactNode; titulo: React.ReactNode; rotulo?: string; texto: React.ReactNode; beneficios: { icone: React.ReactNode; rotulo: React.ReactNode }[]; acao?: React.ReactNode; tom?: "marca" | "neutro"; /** "soltos": só os benefícios, em cartões brancos lado a lado, sem moldura nem título (o título fica para leitores de tela). */ variante?: "caixas" | "linha" | "soltos"; /** Na variante linha: título grande (nome de marca) ou médio (frase), com o texto embaixo dele. */ tituloGrande?: boolean; className?: string }) {
  const nome = rotulo ?? (typeof titulo === "string" ? titulo : undefined);
  if (variante === "soltos") {
    return (
      <div className={cn("@container", className)}>
        <ul data-slot="faixa-de-beneficios" data-variante="soltos" aria-label={nome} className="m-0 grid list-none grid-cols-1 gap-3 p-0 @md:grid-cols-2 @3xl:grid-cols-4">
          {beneficios.map((b, i) => (
            <li key={i} className="flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-[0.875rem] font-semibold leading-tight text-foreground">
              <span aria-hidden className="shrink-0 text-[var(--primary-text,var(--primary))] [&>svg]:h-6 [&>svg]:w-6">{b.icone}</span>
              <span className="min-w-0">{b.rotulo}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (variante === "linha") {
    return (
      <div className={cn("@container", className)}>
        <section data-slot="faixa-de-beneficios" data-tom={tom} data-variante="linha" aria-label={nome} className={cn("flex flex-col gap-4 rounded-lg px-5 py-5 @5xl:flex-row @5xl:items-center @5xl:gap-0", tom === "marca" ? "border border-primary/15 bg-[var(--primary-muted)]" : superficieDoCard)}>
          {tituloGrande ? (
            <>
              <div className="flex shrink-0 items-center gap-2.5 @5xl:pr-5">
                {icone && <span aria-hidden className="text-[var(--primary-text,var(--primary))] [&>svg]:h-8 [&>svg]:w-8">{icone}</span>}
                <p className={`${display} text-[1.75rem] font-extrabold leading-none text-foreground`}>{titulo}</p>
              </div>
              <p className="text-[0.875rem] leading-snug text-muted-foreground @5xl:min-w-0 @5xl:max-w-[17rem] @5xl:flex-1 @5xl:border-l @5xl:border-border @5xl:px-5">{texto}</p>
            </>
          ) : (
            <div className="flex min-w-0 items-center gap-3 @5xl:flex-1 @5xl:pr-5">
              {icone && <span aria-hidden className="shrink-0 text-[var(--primary-text,var(--primary))] [&>svg]:h-8 [&>svg]:w-8">{icone}</span>}
              <div className="min-w-0">
                <p className={`${display} text-[1.125rem] font-bold leading-snug text-foreground`}>{titulo}</p>
                <p className="mt-0.5 text-[0.875rem] leading-snug text-muted-foreground">{texto}</p>
              </div>
            </div>
          )}
          <ul className="grid min-w-0 grid-cols-1 gap-3 @md:grid-cols-3 @5xl:flex @5xl:gap-0">
            {beneficios.map((b, i) => (
              <li key={i} className="flex items-center gap-2.5 text-[0.875rem] font-semibold leading-tight text-foreground @5xl:shrink-0 @5xl:border-l @5xl:border-border @5xl:px-4 @5xl:whitespace-nowrap">
                <span aria-hidden className="shrink-0 text-[var(--primary-text,var(--primary))] [&>svg]:h-6 [&>svg]:w-6">{b.icone}</span>
                <span className="min-w-0">{b.rotulo}</span>
              </li>
            ))}
          </ul>
          {acao && <div className="shrink-0 @5xl:ml-auto @5xl:pl-3">{acao}</div>}
        </section>
      </div>
    );
  }
  return (
    <div className={cn("@container", className)}>
    <section data-slot="faixa-de-beneficios" data-tom={tom} aria-label={nome} className={cn("flex flex-col gap-4 rounded-lg p-5 @4xl:flex-row @4xl:items-center", tom === "marca" ? "border border-primary/15 bg-[var(--primary-muted)]" : superficieDoCard)}>
      <div className="flex min-w-0 gap-3 @4xl:w-64 @4xl:shrink-0">
        {icone && <span aria-hidden className="mt-0.5 text-[var(--primary-text,var(--primary))] [&>svg]:h-7 [&>svg]:w-7">{icone}</span>}
        <div className="min-w-0">
          <p className={`${display} text-subtitle font-bold text-foreground`}>{titulo}</p>
          <p className="mt-1 text-body-sm leading-snug text-[color:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]">{texto}</p>
        </div>
      </div>
      <ul className={cn("grid min-w-0 flex-1 grid-cols-1 gap-2 @md:grid-cols-2", beneficios.length === 3 ? "@2xl:grid-cols-3" : "@2xl:grid-cols-4")}>
        {beneficios.map((b, i) => (
          <li key={i} className={cn("flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[0.8125rem] font-medium leading-tight text-foreground", tom === "marca" ? "bg-card shadow-[var(--shadow-xs)]" : "bg-muted/60")}>
            <span aria-hidden className="shrink-0 text-[var(--primary-text,var(--primary))] [&>svg]:h-5 [&>svg]:w-5">{b.icone}</span>
            <span className="min-w-0">{b.rotulo}</span>
          </li>
        ))}
      </ul>
      {acao && <div className="shrink-0">{acao}</div>}
    </section>
    </div>
  );
}

/* ── Card de resumo ─────────────────────────────────────────── */
/** Card de resumo: duas ou três partes lado a lado, separadas por divisores (ex.: a classificação atual e o que já foi
 *  conquistado), e um destaque opcional à direita, em base rosa clara (ex.: o próximo objetivo ou uma tendência). Com
 *  `href` no destaque, ele vira um link com seta (card clicável). Em telas estreitas, as partes ficam uma embaixo da outra. */
function CardDeResumo({ partes, destaque, className }: {
  partes: { rotulo: React.ReactNode; conteudo: React.ReactNode }[];
  destaque?: { icone: React.ReactNode; titulo: React.ReactNode; texto?: React.ReactNode; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement> };
  className?: string;
}) {
  const corpo = destaque && (
    <>
      <IconeComBase tom={destaque.href ? "clicavel" : "informativo"} tamanho="lg" className="bg-card">{destaque.icone}</IconeComBase>
      <span className="min-w-0 flex-1">
        <span className={`${display} block text-[1.0625rem] font-bold leading-snug text-foreground`}>{destaque.titulo}</span>
        {/* Sobre o rosa claro, o cinza do texto é um pouco mais escuro para manter o contraste de 4,5:1. */}
        {destaque.texto && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[color:color-mix(in_oklab,var(--muted-foreground)_70%,var(--foreground))]">{destaque.texto}</span>}
      </span>
      {destaque.href && <Seta aria-hidden className="h-5 w-5 shrink-0 text-[var(--primary-text,var(--primary))] transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  return (
    <section data-slot="card-de-resumo" className={cn("@container rounded-lg p-4 @xl:p-5", superficieDoCard, className)}>
      <div className="flex flex-col gap-4 @4xl:flex-row @4xl:items-stretch @4xl:gap-0">
        {partes.map((p, i) => (
          <div key={i} className={cn("min-w-0 @4xl:flex-1 @4xl:px-6 first:@4xl:pl-1", i > 0 && "border-t border-border pt-4 @4xl:border-l @4xl:border-t-0 @4xl:pt-0")}>
            <p className="m-0 text-[0.875rem] font-semibold text-foreground">{p.rotulo}</p>
            <div className="mt-2">{p.conteudo}</div>
          </div>
        ))}
        {destaque && (destaque.href ? (
          <a href={destaque.href} onClick={destaque.onClick} data-slot="destaque-do-resumo" className={cn("group flex items-center gap-4 rounded-lg bg-[var(--primary-muted)] p-4 transition-[box-shadow,transform] hover:shadow-[var(--shadow-xs)] motion-safe:hover:-translate-y-0.5 @4xl:ml-2 @4xl:w-[34%] @4xl:shrink-0", foco)}>{corpo}</a>
        ) : (
          <div data-slot="destaque-do-resumo" className="flex items-center gap-4 rounded-lg bg-[var(--primary-muted)] p-4 @4xl:ml-2 @4xl:w-[34%] @4xl:shrink-0">{corpo}</div>
        ))}
      </div>
    </section>
  );
}

/* ── Card de nível ──────────────────────────────────────────── */
/** Um nível de um programa (ex.: de vantagens): ícone, nome e requisito à esquerda; a lista de itens no meio (com check
 *  quando liberado, círculo vazio quando não); e a situação à direita (ex.: "Conquistadas 3 de 3" ou "A conquistar"). O
 *  nível atual ganha o fundo rosa claro. Com `href`, o card inteiro vira link (com seta). Textos e itens vêm do produto. */
function CardDeNivel({ icone, titulo, subtitulo, itens, situacao, atual = false, href, onClick, rotulos = { liberado: "Liberada: ", bloqueado: "Ainda não liberada: " }, className }: {
  icone: React.ReactNode; titulo: React.ReactNode; subtitulo?: React.ReactNode;
  itens: { texto: React.ReactNode; liberado: boolean }[];
  situacao: { liberado: boolean; titulo: React.ReactNode; texto?: React.ReactNode };
  atual?: boolean; href?: string; onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  rotulos?: { liberado: string; bloqueado: string }; className?: string;
}) {
  const conteudo = (
    <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:gap-6">
      <div className="flex min-w-0 items-center gap-3 @3xl:w-60 @3xl:shrink-0">
        <IconeComBase tom={href ? "clicavel" : "informativo"} tamanho="lg">{icone}</IconeComBase>
        <div className="min-w-0">
          <p className={`${display} m-0 text-[1.25rem] font-extrabold leading-tight text-foreground`}>{titulo}</p>
          {subtitulo && <p className="m-0 mt-0.5 text-[0.8125rem] text-muted-foreground">{subtitulo}</p>}
        </div>
      </div>
      <ul className="m-0 min-w-0 flex-1 list-none space-y-2 p-0 @3xl:border-l @3xl:border-border @3xl:pl-6">
        {itens.map((it, i) => (
          <li key={i} className="flex items-center gap-2.5 text-[0.875rem] text-foreground">
            {it.liberado
              ? <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-3 w-3" strokeWidth={3} /></span>
              : <span aria-hidden className="size-5 shrink-0 rounded-full border-2 border-[var(--border-strong,var(--border))]" />}
            <span className="min-w-0"><span className="sr-only">{it.liberado ? rotulos.liberado : rotulos.bloqueado}</span>{it.texto}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3 @3xl:shrink-0">
        <div className={cn("flex items-center gap-2.5 rounded-lg px-4 py-2.5", situacao.liberado ? "bg-[color:color-mix(in_oklab,var(--success)_12%,var(--card))]" : "bg-muted")}>
          <span aria-hidden className={cn("[&>svg]:size-5", situacao.liberado ? "text-[color:var(--success-text,var(--success))]" : "text-muted-foreground")}>{situacao.liberado ? <CheckCircle2 /> : <Lock />}</span>
          <span>
            <span className="block text-[0.875rem] font-bold text-foreground">{situacao.titulo}</span>
            {situacao.texto && <span className="block text-[0.75rem] text-muted-foreground">{situacao.texto}</span>}
          </span>
        </div>
        {href && <Seta aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
      </div>
    </div>
  );
  const classes = cn("@container block rounded-lg border p-4 @xl:p-5", atual ? "border-primary/25 bg-[linear-gradient(90deg,var(--primary-muted),var(--card))]" : "border-border bg-card", className);
  return href ? (
    <a data-slot="card-de-nivel" data-atual={atual} href={href} onClick={onClick} className={cn("group transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-[var(--shadow-xs)]", classes, foco)}>{conteudo}</a>
  ) : (
    <section data-slot="card-de-nivel" data-atual={atual} className={classes}>{conteudo}</section>
  );
}

/* ── Anel de progresso ──────────────────────────────────────── */
/** Anel de progresso genérico: quantos de um total já foram cumpridos (ex.: "1 de 4 requisitos cumpridos"), na cor da
 *  marca, com o número no centro. Sem as faixas fixas do AnelDePontuacao. O anel cresce ao aparecer (sem animação com
 *  "menos movimento"). */
function AnelDeProgresso({ valor, total, rotulo, tamanho = 136, className }: { valor: number; total: number; /** Texto embaixo do número (ex.: "requisitos cumpridos"). */ rotulo: string; tamanho?: number; className?: string }) {
  const r = 42, c = 2 * Math.PI * r;
  const pct = total > 0 ? Math.max(0, Math.min(1, valor / total)) : 0;
  const [visivel, setVisivel] = React.useState(false);
  React.useEffect(() => { const t = requestAnimationFrame(() => setVisivel(true)); return () => cancelAnimationFrame(t); }, []);
  return (
    <div data-slot="anel-de-progresso" role="img" aria-label={`${valor} de ${total} ${rotulo}`} className={cn("relative inline-flex shrink-0 items-center justify-center", className)} style={{ width: tamanho, height: tamanho }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--muted)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c}
          strokeDashoffset={c * (1 - (visivel ? pct : 0))} className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none" />
      </svg>
      <span aria-hidden className="absolute flex max-w-[70%] flex-col items-center text-center">
        <span className={`${display} block font-extrabold leading-none text-foreground`} style={{ fontSize: Math.round(tamanho * 0.19) }}>{valor} de {total}</span>
        <span className="mt-1 block text-[0.75rem] leading-tight text-muted-foreground">{rotulo}</span>
      </span>
    </div>
  );
}

/* ── Lista de condições ────────────────────────────────────── */
/** Condições lado a lado, em cartões brancos de mesma largura, cada uma marcada como cumprida (check verde) ou não
 *  (relógio cinza). Em telas estreitas, uma embaixo da outra. Os textos e os prefixos lidos pelos leitores de tela vêm do
 *  produto. */
function ListaDeCondicoes({ itens, rotulos = { cumprido: "Cumprido: ", pendente: "Ainda não cumprido: " }, className }: { itens: { texto: React.ReactNode; cumprido: boolean }[]; rotulos?: { cumprido: string; pendente: string }; className?: string }) {
  return (
    <ul data-slot="lista-de-condicoes" className={cn("@container m-0 grid list-none grid-cols-1 gap-3 p-0", itens.length === 2 ? "@xl:grid-cols-2" : itens.length >= 3 ? "@2xl:grid-cols-3" : "", className)}>
      {itens.map((it, i) => (
        <li key={i} data-cumprido={it.cumprido} className="flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-[0.875rem] text-foreground">
          <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-full [&>svg]:size-4", it.cumprido ? "bg-[color:color-mix(in_oklab,var(--success)_16%,var(--card))] text-[color:var(--success-text,var(--success))]" : "bg-muted text-muted-foreground")}>
            {it.cumprido ? <Check strokeWidth={3} /> : <Clock />}
          </span>
          <span className="min-w-0"><span className="sr-only">{it.cumprido ? rotulos.cumprido : rotulos.pendente}</span>{it.texto}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Card de informação (ícone grande + rótulo + valor em destaque) ── */
/** Uma informação só, em destaque, com o ícone à esquerda (ex.: "Próxima avaliação · 1 de dezembro"). O card não se
 *  toca: ícone informativo; tom="desabilitado" para uma informação indisponível. */
function CardDeInformacao({ icone, rotulo, valor, texto, tom = "informativo", className }: { icone: React.ReactNode; rotulo: React.ReactNode; valor: React.ReactNode; texto?: React.ReactNode; tom?: TomDoIcone; className?: string }) {
  return (
    <section data-slot="card-de-informacao" className={cn("flex items-center gap-4 rounded-lg p-5 @xl:px-6", superficieDoCard, className)}>
      <IconeComBase tom={tomSemClique(tom)} tamanho="lg">{icone}</IconeComBase>
      <div className="min-w-0">
        <p className="m-0 text-[1.0625rem] font-semibold text-foreground">{rotulo}</p>
        <p className={`${display} m-0 mt-0.5 text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-foreground`}>{valor}</p>
        {texto && <p className="m-0 mt-2 text-[0.875rem] text-muted-foreground">{texto}</p>}
      </div>
    </section>
  );
}

/* ── Card de seção do painel (título, descrição, ação) ───────── */
function CardDoPainel({ icone, titulo, descricao, acao, children, className, id, nivel = 2 }: { icone?: React.ReactNode; titulo: string; descricao?: string; acao?: React.ReactNode; children: React.ReactNode; className?: string; id?: string; nivel?: 2 | 3 | 4 }) {
  const tid = React.useId();
  const Titulo = `h${nivel}` as "h2" | "h3" | "h4";
  return (
    <section id={id} aria-labelledby={tid} data-slot="card-do-painel" className={cn("@container min-w-0 rounded-lg p-4 @xl:p-5", superficieDoCard, className)}>
      {/* Mesma regra do CardComCabecalho: em card estreito, a ação desce para a coluna do texto. */}
      <div className={cn("mb-4 grid items-start gap-x-3", icone ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-[minmax(0,1fr)]", acao && (icone ? "@md:grid-cols-[auto_minmax(0,1fr)_auto]" : "@md:grid-cols-[minmax(0,1fr)_auto]"))}>
        {icone && <span aria-hidden className="mt-1 text-[var(--primary-text,var(--primary))] [&>svg]:h-5 [&>svg]:w-5">{icone}</span>}
        <div className="min-w-0">
          <Titulo id={tid} className={`${display} text-subtitle font-bold tracking-[-0.01em] text-foreground`}>{titulo}</Titulo>
          {descricao && <p className="mt-1 text-body-sm text-muted-foreground">{descricao}</p>}
        </div>
        {acao && <div className={cn("mt-2 flex min-w-0 flex-wrap items-center gap-2 @md:row-start-1 @md:mt-0", icone ? "col-start-2 @md:col-start-3" : "col-start-1 @md:col-start-2")}>{acao}</div>}
      </div>
      {children}
    </section>
  );
}

/* ── Divisor suave ──────────────────────────────── */
/**
 * Linha de 1 px que some nas laterais: degradê transparente → --border-strong → transparente, com o esmaecimento nos
 * últimos ~18% de cada lado. Separa partes de um card sem fechar uma caixa. `orientacao="vertical"`: a mesma linha
 * de cima para baixo, que some no alto e embaixo (ocupa a altura de quem a contém).
 */
function DivisorSuave({ className, orientacao = "horizontal" }: { className?: string; orientacao?: "horizontal" | "vertical" }) {
  return (
    <div
      aria-hidden
      data-slot="divisor-suave"
      data-orientacao={orientacao}
      className={cn(
        orientacao === "vertical"
          ? "h-full w-px shrink-0 bg-[linear-gradient(to_bottom,transparent,var(--ds-divisor-cor,var(--border-strong))_18%,var(--ds-divisor-cor,var(--border-strong))_82%,transparent)]"
          : "h-px w-full bg-[linear-gradient(to_right,transparent,var(--ds-divisor-cor,var(--border-strong))_18%,var(--ds-divisor-cor,var(--border-strong))_82%,transparent)]",
        className,
      )}
    />
  );
}

/* ── Recorte do canto do card ──────── */
/* A marcação fica num recorte vazado do canto superior direito: o contorno do card (fundo e borda de 1 px) desce em
   curva antes da marcação e volta a descer pela direita depois dela, com o raio do card. O recorte não tem fundo: mostra
   o que estiver atrás do card. O contorno é desenhado num SVG do tamanho do card, medido a cada mudança de tamanho. A
   largura da marcação vai para --largura-do-recorte, para o título do card não passar por baixo dela. */
function RecorteDoCard({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [forma, setForma] = React.useState<string | null>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    const card = el?.parentElement;
    if (!el || !card) return;
    const medir = () => {
      const W = card.offsetWidth, H = card.offsetHeight, n = el.offsetWidth, h = el.offsetHeight;
      const r = Math.min(parseFloat(getComputedStyle(card).borderTopLeftRadius) || 16, h / 2);
      const m = 0.5, x = W - n;
      card.style.setProperty("--largura-do-recorte", `${Math.max(0, n - 8)}px`);
      setForma(
        `M${m},${r} A${r - m},${r - m} 0 0 1 ${r},${m} L${x - r},${m} A${r - m},${r - m} 0 0 1 ${x - m},${r} ` +
        `L${x - m},${h - r} A${r + m},${r + m} 0 0 0 ${x + r},${h + m} L${W - r},${h + m} A${r - m},${r - m} 0 0 1 ${W - m},${h + r} ` +
        `L${W - m},${H - r} A${r - m},${r - m} 0 0 1 ${W - r},${H - m} L${r},${H - m} A${r - m},${r - m} 0 0 1 ${m},${H - r} Z`,
      );
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    ro.observe(card);
    return () => ro.disconnect();
  }, []);
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible">
        {forma && <path d={forma} className="fill-card stroke-border" strokeWidth={1} />}
      </svg>
      <div
        ref={ref}
        data-slot="recorte-do-card"
        className="absolute top-0 right-0 flex h-8 items-center gap-1.5 px-4 text-body-sm font-bold whitespace-nowrap text-muted-foreground tabular-nums [&_svg]:size-4 [&_svg]:shrink-0"
      >
        {children}
      </div>
    </>
  );
}

/* ── Card com cabeçalho de ícone ──────── */
/**
 * Card branco das páginas do painel (padrão "Só borda": 1 px, sem sombra): ícone na base rosa clara (a mesma do
 * CardIndicador), título e uma linha opcional de descrição; ação opcional à direita, no alto; depois, o conteúdo.
 * Fica embaixo do cabeçalho da página (título, descrição e abas, fora de qualquer card). Um card por assunto.
 * O card não é clicável, então o ícone fica informativo (colorido na base cinza); tom="desabilitado"
 * para um card indisponível. Os nomes antigos ("marca", "neutro") continuam aceitos e ficam informativos.
 *
 * cabecalho: "divisor" (padrão): o cabeçalho é separado do conteúdo por um
 * DivisorSuave, que desaparece nas laterais. "simples": sem divisor, só o espaçamento. "destaque": um traço vertical na
 * cor da marca entre o ícone e o título, com o título maior, para o card que fecha ou resume uma seção. (As faixas de cor
 * saíram.)
 * fundo "marca": card com degradê rosa claro e o conteúdo num painel branco (para a lista de ações em destaque da página).
 * iconeGrande: base do ícone de 44 px (itens de destaque), para cards de abertura de página.
 * rodape: a ação do card embaixo do conteúdo (ex.: "Ver detalhes"), na linha da ação (AcoesDoCard: divisor e o botão à
 * direita; no celular, na largura toda).
 * recorte: uma marcação curta (ícone e poucas palavras) num recorte vazado do canto superior direito: a borda do card
 * desce em curva e a marcação fica fora do card, sobre o que estiver atrás dele (o recorte não tem fundo). Serve para um
 * estado que resume o card inteiro (ex.: "2 de 3 cumpridos"). Em card estreito, o cabeçalho desce para baixo do recorte.
 * Não use junto com acao nem com fundo "marca".
 */
type EstiloDoCabecalhoDoCard = "divisor" | "simples" | "destaque";
function CardComCabecalho({ icone, titulo, descricao, acao, tom = "informativo", cabecalho = "divisor", fundo = "card", iconeGrande = false, rodape, recorte, children, className, id, nivel = 2, sangria = false, idDoTitulo }: { icone: React.ReactNode; titulo: React.ReactNode; descricao?: React.ReactNode; acao?: React.ReactNode; /** Marcação curta num recorte do canto superior direito do card (ex.: a contagem de uma lista de requisitos). */ recorte?: React.ReactNode; tom?: TomDoIcone; cabecalho?: EstiloDoCabecalhoDoCard; fundo?: "card" | "marca"; iconeGrande?: boolean; /** A ação do card, embaixo do conteúdo (ex.: "Ver detalhes"). */ rodape?: React.ReactNode; children?: React.ReactNode; className?: string; id?: string; nivel?: 2 | 3 | 4; /** O conteúdo vai de ponta a ponta do card (listas com hover de linha inteira). */ sangria?: boolean; /** Id do título (aria-labelledby da seção). */ idDoTitulo?: string }) {
  const gerado = React.useId();
  const tid = idDoTitulo ?? gerado;
  const Titulo = `h${nivel}` as "h2" | "h3" | "h4";
  const temConteudo = children !== undefined && children !== null && children !== false;
  const destaque = cabecalho === "destaque";
  return (
    <section id={id} aria-labelledby={tid} data-slot="card-com-cabecalho" data-cabecalho={cabecalho} className={cn("@container min-w-0 rounded-lg p-4 @xl:p-5", recorte ? "relative isolate" : fundo === "marca" ? "border border-primary/10 bg-[linear-gradient(160deg,var(--primary-muted),var(--card)_75%)]" : superficieDoCard, className)}>
      {/* Cabeçalho: ícone, título e descrição; a ação fica à direita quando o card tem espaço (448 px ou
          mais) e, em card estreito, desce para baixo da descrição, na coluna do texto (mesma borda do título). */}
      {recorte && <RecorteDoCard>{recorte}</RecorteDoCard>}
      <div data-slot="cabecalho-do-card" className={cn("grid items-start gap-x-3", recorte && "mt-7 @md:mt-0 @md:pr-[var(--largura-do-recorte)]", destaque ? "grid-cols-[auto_auto_minmax(0,1fr)]" : "grid-cols-[auto_minmax(0,1fr)]", acao && (destaque ? "@md:grid-cols-[auto_auto_minmax(0,1fr)_auto]" : "@md:grid-cols-[auto_minmax(0,1fr)_auto]"), temConteudo && (cabecalho === "simples" || destaque) && "mb-5")}>
        {/* Mesma base de ícone do CardIndicador ("Produtos publicados"): IconeComBase no tamanho padrão (44 px com
            iconeGrande ou no cabeçalho destaque). O card não se toca: ícone informativo (ou desabilitado). */}
        <IconeComBase tom={tomSemClique(tom)} tamanho={iconeGrande || destaque ? "lg" : "md"}>{icone}</IconeComBase>
        {destaque && <span aria-hidden className="w-0.5 self-stretch rounded-full bg-primary" />}
        <div className="min-w-0 self-center">
          <Titulo id={tid} className={cn(display, "font-bold leading-snug tracking-[-0.01em] text-foreground", destaque ? "text-h4" : "text-subtitle")}>{titulo}</Titulo>
          {descricao && <p className="mt-1 text-body-sm leading-snug text-muted-foreground">{descricao}</p>}
        </div>
        {acao && <div className={cn("mt-2 flex min-w-0 flex-wrap items-center gap-2 @md:row-start-1 @md:mt-0 @md:self-center", destaque ? "col-start-3 @md:col-start-4" : "col-start-2 @md:col-start-3")}>{acao}</div>}
      </div>
      {temConteudo && cabecalho === "divisor" && <DivisorSuave className="my-4 @xl:my-5" />}
      {fundo === "marca" && temConteudo ? <div className="rounded-md bg-card px-2 py-1 shadow-[var(--shadow-xs)]">{children}</div> : sangria ? <div data-slot="conteudo-do-card" className="-mx-4 min-w-0 @xl:-mx-5">{children}</div> : children}
      {rodape && <AcoesDoCard data-slot="rodape-do-card" className="mt-4">{rodape}</AcoesDoCard>}
    </section>
  );
}

/* ── Conteúdo com limite de altura ("Mostrar mais") ──────────── */
/**
 * Conteúdo de card sem rolagem própria (cards com rolagem por dentro prendem a roda do mouse e dificultam rolar a
 * página). O que não cabe fica escondido sob um degradê. "Mostrar mais" não estica o
 * card: abre uma janela (modal) com tudo, rolando dentro dela; ou, com
 * onMostrarMais, leva para outra tela quando o conteúdo é muito grande. O botão só aparece quando sobra conteúdo.
 * Se o conteúdo cresce enquanto a pessoa age dentro do card (um formulário que mostra o resultado), o card cresce junto
 * (aberto), para o que ela acabou de pedir não ficar escondido.
 * altura: altura máxima (classe). preencher: dentro de um card de altura fixa (flex coluna), ocupa o espaço que sobra.
 * titulo: título da janela. aberto/onAbertoChange: o card cresce junto (perde a altura fixa).
 */
function ConteudoRecolhivel({
  children, titulo = "Detalhes", descricao, altura = "max-h-[20rem]", preencher = false, aberto: abertoControlado, onAbertoChange,
  onMostrarMais, rotuloMais = "Mostrar mais", className,
}: {
  children: React.ReactNode; titulo?: string; descricao?: string; altura?: string; preencher?: boolean; aberto?: boolean;
  onAbertoChange?: (aberto: boolean) => void; onMostrarMais?: () => void; rotuloMais?: string; className?: string;
}) {
  const [abertoInterno, setAbertoInterno] = React.useState(false);
  const aberto = abertoControlado ?? abertoInterno;
  const mudar = (v: boolean) => {
    onAbertoChange?.(v);
    if (abertoControlado === undefined) setAbertoInterno(v);
  };
  const mudarRef = React.useRef(mudar);
  mudarRef.current = mudar;
  const area = React.useRef<HTMLDivElement>(null);
  const conteudo = React.useRef<HTMLDivElement>(null);
  const [sobra, setSobra] = React.useState(false);
  const [janela, setJanela] = React.useState(false);
  const ultimaAcao = React.useRef(0);

  // Mede se o conteúdo passa da área visível.
  React.useEffect(() => {
    const el = area.current, dentro = conteudo.current;
    if (!el || !dentro || aberto) return;
    const medir = () => {
      const passa = el.scrollHeight > el.clientHeight + 1;
      setSobra(passa);
      // Cresceu logo depois de um toque ou tecla dentro do card (até 15 s, o tempo de uma consulta): o card cresce junto.
      if (passa && Date.now() - ultimaAcao.current < 15_000) mudarRef.current(true);
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    ro.observe(dentro);
    // Uma entrada animada (deslizar) passa da área só durante a animação: mede de novo quando ela termina, para o
    // "Mostrar mais" não ficar à vista sem nada escondido.
    dentro.addEventListener("animationend", medir);
    dentro.addEventListener("transitionend", medir);
    return () => {
      ro.disconnect();
      dentro.removeEventListener("animationend", medir);
      dentro.removeEventListener("transitionend", medir);
    };
  }, [aberto]);

  return (
    <div data-slot="conteudo-recolhivel" className={cn("flex min-h-0 flex-col", preencher && !aberto && "flex-1", className)}>
      <div
        ref={area}
        onPointerDownCapture={() => { ultimaAcao.current = Date.now(); }}
        onKeyDownCapture={() => { ultimaAcao.current = Date.now(); }}
        className={cn("relative min-h-0", !aberto && "overflow-hidden", !aberto && (preencher ? "flex-1" : altura))}>
        {/* Altura mínima total: um filho com h-full (por exemplo, um gráfico centralizado com justify-center) ocupa o card. */}
        <div ref={conteudo} className="flex min-h-full flex-col [&>.h-full]:h-auto [&>.h-full]:flex-1">{children}</div>
        {!aberto && sobra && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-card via-card/80 to-transparent" />}
      </div>
      {!aberto && sobra && (
        <button
          type="button"
          aria-haspopup={onMostrarMais ? undefined : "dialog"}
          onClick={() => (onMostrarMais ? onMostrarMais() : setJanela(true))}
          className="mt-2 inline-flex min-h-9 toque:min-h-11 items-center gap-1 self-start rounded-sm text-body-sm font-semibold text-[var(--primary-text,var(--primary))] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {rotuloMais}
          {onMostrarMais ? <ArrowRight aria-hidden className="h-4 w-4" /> : <ChevronRight aria-hidden className="h-4 w-4" />}
        </button>
      )}
      {!onMostrarMais && (
        <Dialog open={janela} onOpenChange={setJanela}>
          <DialogContent className="flex max-h-[85dvh] flex-col gap-0 p-0 sm:max-w-2xl">
            <DialogHeader className="border-b border-border px-5 py-4 pr-12 text-left">
              <DialogTitle className={`${display} text-subtitle font-bold tracking-[-0.01em]`}>{titulo}</DialogTitle>
              {descricao ? <DialogDescription>{descricao}</DialogDescription> : <DialogDescription className="sr-only">Tudo o que não coube no card.</DialogDescription>}
            </DialogHeader>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 [scrollbar-width:thin]">{janela && children}</div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

/**
 * Link "ver tudo" com seta. tom="marca" ou "clicavel" (padrão) para o principal; tom="neutro" ou "informativo" (cinza) para o secundário, quando há dois
 * lado a lado e um não pode competir com o outro. Sem href, vira botão (abre painel lateral, por exemplo). icone: ícone
 * pequeno antes do texto (inline, sem base).
 */
function LinkVerTudo({ children = "Ver tudo", href, rotulo, onClick, tom = "marca", icone, as: Comp = "a" }: { /** O Link do roteador do produto no lugar do <a>. */ as?: React.ElementType;  children?: React.ReactNode; href?: string; rotulo?: string; onClick?: React.MouseEventHandler<HTMLElement>; tom?: TomDoIcone; icone?: React.ReactNode }) {
  const classe = cn(
    "group inline-flex shrink-0 items-center gap-1 rounded-sm text-body-sm font-semibold hover:underline [&>svg]:h-3.5 [&>svg]:w-3.5 toque:min-h-11",
    tom === "marca" || tom === "clicavel" ? "text-[var(--primary-text,var(--primary))]" : "text-muted-foreground hover:text-foreground",
    foco,
  );
  const conteudo = (
    <>
      {icone && <span aria-hidden className="mr-1 inline-flex [&>svg]:h-3.5 [&>svg]:w-3.5">{icone}</span>}
      {children} <ArrowRight aria-hidden className="transition-transform motion-safe:group-hover:translate-x-0.5" />
    </>
  );
  if (href === undefined && onClick) {
    return <button type="button" aria-label={rotulo} onClick={onClick} className={classe}>{conteudo}</button>;
  }
  return <Comp href={href ?? "#"} aria-label={rotulo} onClick={onClick} className={classe}>{conteudo}</Comp>;
}

/* ── Andamento de uma tarefa: estado → progresso → números → ações ── */

/**
 * Faixa de estado: o chip do estado (ícone + texto, nunca só cor), uma divisória e, ao lado, o que está acontecendo e o
 * que vem depois. tom="marca" (padrão, o rosa mais claro do DS, --surface-tint: o estado é o foco do card) ou
 * tom="neutro" (cinza, quando o estado é só registro). No celular, o texto desce para baixo do chip.
 * O chip do estado é o ChipDeEstado no tom do sentido (aviso para pausa ou espera, sucesso para concluído), nunca o
 * chip cinza sobre o rosa. No rosa claro, o texto de apoio usa --muted-foreground com 15% de --foreground.
 */
function FaixaDeEstado({ estado, titulo, texto, complemento, tom = "marca", className, ...props }: { estado: React.ReactNode; titulo: string; texto?: React.ReactNode; /** À direita (embaixo, em telas estreitas): progresso, botão ou link. Uso: cabeçalho de uma tarefa longa. */ complemento?: React.ReactNode; tom?: "marca" | "neutro"; className?: string } & Omit<React.HTMLAttributes<HTMLDivElement>, "title">) {
  return (
    <div data-slot="faixa-de-estado" data-tom={tom} className={cn("@container rounded-lg border p-4", tom === "marca" ? "border-primary/15 bg-[var(--surface-tint,var(--primary-suave))]" : "border-border bg-muted/40", className)} {...props}>
      <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-3 @md:flex-row @md:items-center @md:gap-4">
          <div className="shrink-0">{estado}</div>
          <span aria-hidden className={cn("hidden h-10 w-px shrink-0 @md:block", tom === "marca" ? "bg-primary/15" : "bg-border")} />
          <div className="min-w-0">
            <p className={`${display} text-body font-bold leading-snug text-foreground`}>{titulo}</p>
            {texto && <p className={cn("mt-1 text-body-sm leading-relaxed", tom === "marca" ? "text-[color:color-mix(in_oklab,var(--muted-foreground)_85%,var(--foreground))]" : "text-muted-foreground")}>{texto}</p>}
          </div>
        </div>
        {complemento && <div className="flex shrink-0 flex-wrap items-center gap-3 @3xl:max-w-[50%]">{complemento}</div>}
      </div>
    </div>
  );
}

/** Progresso com rótulo: o nome à esquerda, a porcentagem à direita e a barra fina (trilho cinza, preenchimento na primária). */
function ProgressoRotulado({ rotulo, pct, texto, className }: { rotulo: string; pct: number | null; texto?: string; className?: string }) {
  const valor = pct === null ? "—" : texto ?? `${String(Math.round(pct * 10) / 10).replace(".", ",")}%`;
  return (
    <div data-slot="progresso-rotulado" className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-body-sm font-semibold text-foreground">{rotulo}</span>
        <span className={`${display} text-subtitle font-bold tabular-nums text-foreground`}>{valor}</span>
      </div>
      <BarraDeUso pct={pct ?? 0} rotulo={pct === null ? `${rotulo}: calculando` : `${rotulo}: ${valor}`} className="h-2" />
    </div>
  );
}

type ItemDoResumo = { icone: React.ReactNode; valor: React.ReactNode; rotulo: string };

/**
 * Resumo em linha: poucos números (2 a 4) lado a lado, cada um com o ícone informativo (colorido na base cinza), o valor e o
 * rótulo embaixo, separados por divisórias. Em telas estreitas, um embaixo do outro. Para números soltos dentro de um card;
 * números que são o foco da página usam CardIndicador.
 */
function ResumoEmLinha({ itens, className }: { itens: ItemDoResumo[]; className?: string }) {
  const colunas = { 2: "@lg:grid-cols-2", 3: "@lg:grid-cols-3", 4: "@lg:grid-cols-2 @3xl:grid-cols-4" }[Math.min(4, Math.max(2, itens.length)) as 2 | 3 | 4];
  return (
    <div className={cn("@container", className)}>
      <ul data-slot="resumo-em-linha" className={cn("m-0 grid list-none grid-cols-1 divide-y divide-border p-0 @lg:divide-x @lg:divide-y-0", colunas)}>
        {itens.map((i) => (
          <li key={i.rotulo} className="flex min-w-0 items-center gap-3 py-3 @lg:gap-2 @lg:px-3 @lg:py-1 @lg:first:pl-0">
            <IconeComBase tom="informativo">{i.icone}</IconeComBase>
            <p className="m-0 min-w-0">
              <span className={`${display} block text-h4 font-bold leading-tight tabular-nums tracking-[-0.02em] text-foreground`}>{i.valor}</span>
              <span className="block text-body-sm text-muted-foreground">{i.rotulo}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Uso com limite ──────────────────────────────────────────── */
/** Porcentagem inteira do uso (0 a 100), ou null sem limite. */
const pctDoUso = (usado: number, limite?: number | null) => (limite ? Math.min(100, Math.round((usado / limite) * 100)) : null);
const pctTexto = (pct: number) => `${pct}%`;

type SeloDoUso = { titulo: string; texto?: string; icone?: React.ReactNode; tom?: "neutro" | "alerta" };

type PainelDeUsoProps = {
  icone: React.ReactNode;
  /** Linha pequena em caixa alta acima do título (ex.: o serviço medido). */
  sobretitulo?: string;
  titulo: string;
  descricao?: string;
  usado: number;
  limite: number;
  /** Unidade no plural, para "7.153 de 10.000 consultas". */
  unidade: string;
  /** Caixa à direita com o estado do limite (ex.: dentro do limite gratuito ou passou dele). */
  selo?: SeloDoUso;
  className?: string;
};

/** Barra do uso: trilho cinza e preenchimento na cor primária. */
function BarraDeUso({ pct, rotulo, className }: { pct: number; rotulo: string; className?: string }) {
  return <Progress value={pct} aria-label={rotulo} className={cn("h-1.5 bg-muted", className)} />;
}

/** Destaque do uso do mês, no padrão clean dos templates: card branco, ícone informativo (colorido na base cinza: o card não se toca), a porcentagem grande com a
 *  barra e o estado do limite numa linha discreta (neutra) ou em alerta. */
function PainelDeUso({ icone, sobretitulo, titulo, descricao, usado, limite, unidade, selo, className }: PainelDeUsoProps) {
  const pct = pctDoUso(usado, limite) ?? 0;
  const alerta = selo?.tom === "alerta";
  return (
    <section
      data-slot="painel-de-uso"
      aria-label={`${titulo}: ${pctTexto(pct)} do limite`}
      className={cn("grid gap-5 rounded-lg p-5", superficieDoCard, "@3xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] @3xl:items-center @3xl:gap-8", className)}
    >
      <div className="flex min-w-0 items-start gap-3">
        <IconeComBase tom="informativo" tamanho="lg">{icone}</IconeComBase>
        <div className="min-w-0">
          {sobretitulo && <p className="text-label font-medium text-muted-foreground">{sobretitulo}</p>}
          <p className={`${display} text-subtitle font-bold leading-snug tracking-[-0.01em] text-foreground`}>{titulo}</p>
          {descricao && <p className="mt-1 text-body-sm text-muted-foreground">{descricao}</p>}
        </div>
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <p className="tabular-nums">
            <span className="text-h3 font-bold leading-none tracking-[-0.025em] text-foreground">{pctTexto(pct)}</span>
            <span className="ml-2 text-body-sm text-muted-foreground">{formatarNumero(usado)} de {formatarNumero(limite)} {unidade}</span>
          </p>
          {selo && (
            <p data-tom={alerta ? "alerta" : "neutro"} className={cn("inline-flex items-center gap-1 text-body-sm", alerta ? "font-semibold text-destructive" : "text-muted-foreground")}>
              <span aria-hidden className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{selo.icone ?? (alerta ? <AlertCircle /> : <CheckCircle2 className="text-success" />)}</span>
              <span><span className={alerta ? "" : "font-medium text-foreground"}>{selo.titulo}</span>{selo.texto ? ` · ${selo.texto}` : ""}</span>
            </p>
          )}
        </div>
        <BarraDeUso pct={pct} rotulo={`${titulo}: ${formatarNumero(usado)} de ${formatarNumero(limite)} ${unidade}`} className="mt-3 h-2" />
      </div>
    </section>
  );
}

type CardDeUsoProps = {
  icone: React.ReactNode;
  rotulo: string;
  usado: number;
  /** Sem limite (null), o card mostra só o número e o texto de semLimite. */
  limite?: number | null;
  semLimite?: string;
  className?: string;
};

/** Um tipo de uso do mês, no formato do CardIndicador: rótulo, número e ícone informativo (colorido na base cinza); embaixo, a barra e a
 *  porcentagem do limite. */
function CardDeUso({ icone, rotulo, usado, limite, semLimite = "Sem limite", className }: CardDeUsoProps) {
  const pct = pctDoUso(usado, limite);
  return (
    <div data-slot="card-de-uso" className={cn("flex h-full min-w-0 flex-col gap-4 rounded-lg p-5", superficieDoCard, className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-body-sm font-medium leading-snug text-muted-foreground">{rotulo}</p>
          <p className="tabular-nums">
            <span className="text-h3 font-bold leading-none tracking-[-0.025em] text-foreground">{formatarNumero(usado)}</span>
            {limite ? <span className="ml-1 text-body font-semibold text-muted-foreground">de {formatarNumero(limite)}</span> : null}
          </p>
        </div>
        <IconeComBase tom="informativo">{icone}</IconeComBase>
      </div>
      {pct !== null ? (
        <div className="mt-auto">
          <BarraDeUso pct={pct} rotulo={`${rotulo}: ${formatarNumero(usado)} de ${formatarNumero(limite!)}`} />
          <p className="mt-1 text-label tabular-nums text-muted-foreground">{pctTexto(pct)} do limite</p>
        </div>
      ) : (
        <p className="mt-auto text-label text-muted-foreground">{semLimite}</p>
      )}
    </div>
  );
}

export {
  formatarNumero, formatarPreco, formatarVariacao, Variacao, Explicacao, CardIndicador, GraficoDeDesempenho,
  ItemDeAtividade, ItemDeAcao, ListaDeTendencias, ItemDeChecklist, AnelDePontuacao, faixaDaPontuacao,
  CarrosselDeDicas, FaixaDeBeneficios, CardDeInformacao, ListaDeCondicoes, AnelDeProgresso, CardDeResumo, CardDeNivel, CardDoPainel, CardComCabecalho, DivisorSuave, ConteudoRecolhivel, LinkVerTudo, PainelDeUso, CardDeUso, IconeComBase, resolverTomDoIcone, tomSemClique,
  FaixaDeEstado, ProgressoRotulado, ResumoEmLinha, iniciais,
};
export type { TomDoIcone, TomDaBase, EstiloDoCabecalhoDoCard };
export { superficieDoCard };
export type { Serie, Dica };
