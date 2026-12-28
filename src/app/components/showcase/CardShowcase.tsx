import React, { useState } from "react";
import { SectionHeader } from "./shared/SectionHeader";
import { SecaoAcaoNoCard, SecaoCardDePublicacao } from "./shared/AcaoNoCardDocs";
import { SecaoMapaDosCards, SecaoDivisorDoCard, SecaoTituloDoCard, SecaoIconesNoCard, SecaoCardDePromocao, SecaoCardsComGrafico, SecaoCarregandoNoCard, SecaoResponsividadeDosCards, ContornoRosaNoConvite } from "./shared/RevisaoDosCardsDocs";
import { SecaoCardDePerfilDaLoja } from "./shared/CardDePerfilDaLojaDocs";
import { Check, ChevronRight, Image, LayoutPanelTop, MousePointer2, ShieldCheck, Sparkles, AlertCircle } from "lucide-react";
import { useI18n } from "../../i18n";
import { ResumoDaRegraDasLinhas } from "./shared/RegraDasLinhas";
import {
  Card,
  CardMidia,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { GradeDeCards, ItemDaGrade, LIMITE_DE_DIFERENCA, type LayoutDaGrade } from "../ui/grade-de-cards";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Columns2, Rows2 } from "lucide-react";
import { ShineBorder, BrilhoDeSelecionado, molduraDoSelecionavel } from "../ui/shine-border";
import { PartnerCard } from "../ui/partner-card";
import { ProductCard } from "../ui/product-card";
import { GlassCard, GlassScene, glassTextContrast, glassSceneTexture, type GlassFinish, type GlassCardProps } from "../ui/glass-card";
import { DoodleTexture } from "../ui/doodle-texture";
import { LuzesDifusas } from "../ui/luzes-difusas";
import { resolveCssColor, formatRatio, AA } from "../ui/contrast";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { SegmentedControl } from "../ui/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Slider } from "../ui/slider";
import { AvatarCircles } from "../ui/avatar-circles";
import { ArrowUpRight, MapPin, Heart } from "lucide-react";
import { Handshake, Store } from "lucide-react";
import { Lightbulb, MessageCircle, Ruler, Search, TrendingUp, Zap } from "lucide-react";
import { CardDePlano } from "../ui/painel-shell";
import { CarrosselDeDicas, CardDoPainel, ConteudoRecolhivel, FaixaDeBeneficios, DivisorSuave } from "../ui/painel-dados";
import { IconeModa } from "../ui/fashion-icons";
import { Callout, DataTable, DoDont, Mono, Panel, PrincipleGrid, SubTitle, display } from "./shared/Guidance";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { cn } from "../ui/utils";
import { EsqueletoDoCard } from "../ui/esqueleto-do-card";
import { X } from "lucide-react";
import { AndamentoDeTarefa, CardsDeKpi, IndicadoresDoPainel, UsoComLimite } from "./DataShowcase";
import { WobbleCardConteudo, ShineBorderConteudo, evitarWobble } from "./MotionShowcase";
import { CanvasRevealCard, evitarCanvasReveal } from "./BackgroundsShowcase";


/** Escolha com mais de 3 opções nas demonstrações: rótulo em cima e a lista de seleção do DS (Select). */
function EscolhaEmLista({ rotulo, value, onValueChange, options }: { rotulo: string; value: string; onValueChange: (v: string) => void; options: { value: string; label: React.ReactNode }[] }) {
  const id = React.useId();
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span id={id} className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{rotulo}</span>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger aria-labelledby={id} className="w-56 max-w-full bg-card">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

function SpecCard({
  title,
  description,
  action,
  children,
  footer,
  className = "",
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`gap-5 border-border ${className}`}>
      <CardHeader className="gap-1">
        <CardTitle className={`${display} text-body font-semibold tracking-[-0.01em]`}>{title}</CardTitle>
        <CardDescription className="text-body-sm leading-relaxed">{description}</CardDescription>
        {action && <CardAction>{action}</CardAction>}
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer && <CardFooter className="border-t border-border">{footer}</CardFooter>}
    </Card>
  );
}


/** Observa o tema (classe .dark no html). */
function useIsDark() {
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.classList.contains("dark"));
  React.useEffect(() => {
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

/* ── Fundo de teste dos cards de vidro ──
   O seletor de acabamentos deixa trocar o que fica atrás dos cards, para testar o vidro
   (e o contraste do texto) sobre texturas mais fechadas, mais abertas, mais escuras ou mais claras e sobre cores sólidas. */
type FundoDeTeste = "padrao" | "fechada" | "aberta" | "escura" | "clara" | "solida" | "foto";
type CorSolida = "cinza-claro" | "cinza-medio" | "grafite" | "primaria";
const coresSolidas: Record<CorSolida, string> = {
  "cinza-claro": "var(--graphite-100)",
  "cinza-medio": "var(--graphite-500)",
  grafite: "var(--graphite-950)",
  primaria: "var(--primary)",
};
type CenaDeTeste = { fundo: FundoDeTeste; cor: CorSolida };
const CenaDeTesteCtx = React.createContext<CenaDeTeste | null>(null);

/** Fundo e traço da textura (null = sem textura) e tamanho do ladrilho da cena, em px. */
function coresDaCena(c: CenaDeTeste | null, dark: boolean): { bg: string; traco: string | null; ladrilho: number } {
  const tracoDoTema = dark ? glassSceneTexture.dark : glassSceneTexture.light;
  switch (c?.fundo ?? "padrao") {
    // foto: qualquer ponto pode ser escuro ou claro; o pior caso é preto ou branco
    case "foto": return { bg: "#000000", traco: "#FFFFFF", ladrilho: 0 };
    case "fechada": return { bg: "var(--background)", traco: tracoDoTema, ladrilho: 200 };
    case "aberta": return { bg: "var(--background)", traco: tracoDoTema, ladrilho: 640 };
    case "escura": return { bg: "var(--graphite-950)", traco: "var(--graphite-700)", ladrilho: 320 };
    case "clara": return { bg: "var(--graphite-50)", traco: "var(--graphite-100)", ladrilho: 320 };
    case "solida": return { bg: coresSolidas[c!.cor], traco: null, ladrilho: 0 };
    default: return { bg: "var(--background)", traco: tracoDoTema, ladrilho: 320 };
  }
}

/** Cena do seletor: usa o fundo escolhido; fora do seletor, é a cena padrão (GlassScene). */
function CenaDoVidro({ className, children }: { className?: string; children: React.ReactNode }) {
  const cena = React.useContext(CenaDeTesteCtx);
  const dark = useIsDark();
  if (!cena) return <GlassScene className={className}>{children}</GlassScene>;
  const c = coresDaCena(cena, dark);
  if (cena.fundo === "foto") {
    return (
      <div data-testid="cena-vidro" data-fundo="foto" className={cn("relative isolate overflow-hidden rounded-xl border border-border bg-[var(--graphite-950)] p-6 sm:p-8", className)}>
        <img src={FOTO.src} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        {children}
      </div>
    );
  }
  return (
    <div data-testid="cena-vidro" data-fundo={cena.fundo} className={cn("relative isolate overflow-hidden rounded-xl border border-border p-6 sm:p-8 transition-colors", className)} style={{ backgroundColor: c.bg }}>
      {c.traco && <DoodleTexture color={c.traco} className="-z-10" style={{ WebkitMaskSize: `${c.ladrilho}px`, maskSize: `${c.ladrilho}px` }} />}
      {children}
    </div>
  );
}

/** Contraste do título e do subtítulo sobre o vidro, no pior caso entre o fundo e o traço da textura (ou entre preto e branco, sobre foto). */
type ConfigVidro = Pick<GlassCardProps, "finish" | "tone" | "intensity" | "opacity" | "tint">;
function contrasteDoVidro({ finish, tone = "clara", intensity = "media", opacity, tint }: ConfigVidro, cena: CenaDeTeste | null, dark: boolean) {
  const escura = tone === "escura";
  const c = coresDaCena(cena, dark);
  const fundos = [c.bg, c.traco].filter((x): x is string => !!x).map(x => resolveCssColor(x));
  const titleColor = resolveCssColor(escura ? "#FFFFFF" : dark ? "#FFFFFF" : "var(--foreground)");
  const subColor = escura || dark ? resolveCssColor("rgba(255,255,255,0.7)") : resolveCssColor("var(--muted-foreground)");
  if (fundos.some(x => !x) || !titleColor || !subColor) return null;
  const calc = (sceneBg: NonNullable<ReturnType<typeof resolveCssColor>>) => {
    const base = glassTextContrast({ finish, tone, intensity, opacity, tint, darkTheme: dark, sceneBg, title: titleColor, subtitle: subColor });
    if (!(escura || dark)) return base;
    // subtítulo a 70% de branco: compõe sobre a superfície dentro do cálculo
    const sub70 = { r: 255 * 0.7 + base.surface.r * 0.3, g: 255 * 0.7 + base.surface.g * 0.3, b: 255 * 0.7 + base.surface.b * 0.3, a: 1 };
    return glassTextContrast({ finish, tone, intensity, opacity, tint, darkTheme: dark, sceneBg, title: titleColor, subtitle: sub70 });
  };
  const rs = fundos.map(x => calc(x!));
  const title = Math.min(...rs.map(r => r.title)), subtitle = Math.min(...rs.map(r => r.subtitle));
  return { ...rs[0], title, subtitle, titleOk: title >= AA.large, subtitleOk: subtitle >= AA.normal };
}

/** Primeira configuração da lista que passa no contraste (AA) na cena e no tema atuais. */
function primeiraAprovada(candidatas: ConfigVidro[], cena: CenaDeTeste | null, dark: boolean): ConfigVidro | null {
  for (const c of candidatas) { const r = contrasteDoVidro(c, cena, dark); if (r && r.titleOk && r.subtitleOk) return c; }
  return null;
}
const tons: ("clara" | "escura")[] = ["clara", "escura"];
const intensidades: ("media" | "forte" | "leve")[] = ["media", "forte", "leve"];
/** Candidatas de um acabamento: tom claro antes do escuro, média antes de forte e de leve. */
function candidatasDe(finish: GlassFinish): ConfigVidro[] {
  return tons.flatMap(tone => intensidades.map(intensity => ({ finish, tone, intensity })));
}
/** Texto da configuração, como as props do componente. */
function propsDoVidro(c: ConfigVidro) {
  return `finish="${c.finish ?? "padrao"}" tone="${c.tone ?? "clara"}" intensity="${c.intensity ?? "media"}"${c.tint ? " tint" : ""}`;
}

/**
 * Card de teste: título e subtítulo reais sobre o vidro, com avaliação de contraste (WCAG AA)
 * e alerta dentro do card quando a configuração compromete a acessibilidade.
 */
function GlassTestCard({ finish, tone = "clara", intensity = "media", opacity, blur, tint, interactive, compact = false, eyebrow, title, subtitle, cta, className }: Pick<GlassCardProps, "finish" | "tone" | "intensity" | "opacity" | "blur" | "tint" | "interactive" | "className"> & { compact?: boolean; eyebrow?: string; title: string; subtitle: string; cta?: string }) {
  const { t } = useI18n();
  const dark = useIsDark();
  const escura = tone === "escura";
  const cena = React.useContext(CenaDeTesteCtx);
  void escura;
  const comTextura = coresDaCena(cena, dark).traco !== null;
  const naFoto = cena?.fundo === "foto";
  const result = React.useMemo(() => contrasteDoVidro({ finish, tone, intensity, opacity, tint }, cena, dark), [finish, tone, intensity, opacity, tint, dark, cena]);
  const ok = result ? result.titleOk && result.subtitleOk : true;
  const subCls = escura ? "text-white/70" : "text-muted-foreground dark:text-white/70";
  const monoCls = escura ? "text-white/60" : "text-muted-foreground dark:text-white/60";
  return (
    <GlassCard finish={finish} tone={tone} intensity={intensity} opacity={opacity} blur={blur} tint={tint} interactive={interactive} tabIndex={interactive ? 0 : undefined} className={cn(compact && "p-4", className)} aria-describedby={undefined}>
      {eyebrow && <p className={`inline-flex items-center gap-1 text-caption font-semibold uppercase tracking-[0.08em] ${subCls}`}><MapPin className="h-3 w-3" aria-hidden /> {eyebrow}</p>}
      <p className={`${display} ${compact ? "mt-1 text-subtitle" : "mt-2 text-h4"} font-semibold tracking-[-0.01em]`}>{title}</p>
      <p className={`${compact ? "mt-1 text-label" : "mt-2 text-body-sm"} leading-relaxed ${subCls}`}>{subtitle}</p>
      {cta && !compact && (
        <div className="mt-4 flex items-center justify-between">
          <span className="text-body-sm font-semibold text-[var(--primary-text,var(--primary))]">{cta}</span>
          <ArrowUpRight className="h-5 w-5 text-primary" aria-hidden />
        </div>
      )}
      {/* avaliação de contraste: sempre visível; vira alerta quando abaixo do mínimo AA */}
      {result && (
        <div role={ok ? undefined : "alert"} className={cn("mt-3 flex items-start gap-2 rounded-md border px-2 py-1 text-caption leading-snug", ok ? "border-border/60 bg-card/80 text-muted-foreground" : "border-[var(--warning)] bg-card text-foreground shadow-[var(--shadow-sm)]")}>
          {ok ? <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-[var(--success)]" aria-hidden /> : <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0 text-[var(--warning)]" aria-hidden />}
          <span>
            {ok ? t("Contrast OK", "Contraste OK") : t("Accessibility compromised", "Acessibilidade comprometida")}{" "}<span className="opacity-70">({naFoto ? t("worst case: any area of the photo, from black to white", "pior caso: qualquer área da foto, do preto ao branco") : comTextura ? t("worst case: text over the background or a texture stroke", "pior caso: texto sobre o fundo ou um traço da textura") : t("solid background", "fundo sólido")})</span>
            {" · "}{t("title", "título")} <strong className={result.titleOk ? "" : "text-[var(--error-text,var(--destructive))]"}>{formatRatio(result.title)}</strong> ({t("min.", "mín.")} {AA.large}:1)
            {" · "}{t("subtitle", "subtítulo")} <strong className={result.subtitleOk ? "" : "text-[var(--error-text,var(--destructive))]"}>{formatRatio(result.subtitle)}</strong> ({t("min.", "mín.")} {String(AA.normal).replace(".", ",")}:1)
          </span>
        </div>
      )}
      {!compact && <p className={`mt-3 text-caption font-mono ${monoCls}`}>finish="{finish ?? "padrao"}" tone="{tone}" intensity="{intensity}"{opacity !== undefined ? ` opacity={${opacity}}` : ""}{blur !== undefined ? ` blur={${blur}}` : ""}{tint ? " tint" : ""}</p>}
    </GlassCard>
  );
}
function GlassFinishPicker() {
  const { t } = useI18n();
  const [finish, setFinish] = useState<GlassFinish>("translucido");
  const [tone, setTone] = useState<"clara" | "escura">("clara");
  const [intensity, setIntensity] = useState<"leve" | "media" | "forte">("media");
  // controle livre: null = segue o acabamento
  const [opacidade, setOpacidade] = useState<number | null>(null);
  const [desfoque, setDesfoque] = useState<number | null>(null);
  const livre = opacidade !== null || desfoque !== null;
  const [cena, setCena] = useState<CenaDeTeste>({ fundo: "padrao", cor: "grafite" });
  const fundos: { value: FundoDeTeste; label: string }[] = [
    { value: "padrao", label: t("Default", "Padrão") },
    { value: "fechada", label: t("Dense texture", "Textura fechada") },
    { value: "aberta", label: t("Open texture", "Textura aberta") },
    { value: "escura", label: t("Dark texture", "Textura escura") },
    { value: "clara", label: t("Light and subtle", "Clara e discreta") },
    { value: "solida", label: t("Solid colour", "Cor sólida") },
  ];
  const cores: { value: CorSolida; label: string }[] = [
    { value: "cinza-claro", label: t("Light grey", "Cinza claro") },
    { value: "cinza-medio", label: t("Mid grey", "Cinza médio") },
    { value: "grafite", label: t("Graphite", "Grafite") },
    { value: "primaria", label: t("Primary", "Primária") },
  ];
  const finishes: { value: GlassFinish; label: string; desc: string }[] = [
    { value: "translucido", label: t("Translucent", "Translúcido"), desc: t("Very transparent, almost no blur: the background shows through whole. For short labels over calm images.", "Bem transparente, quase sem desfoque: o fundo aparece inteiro. Para rótulos curtos sobre imagens calmas.") },
    { value: "fosco", label: t("Frosted", "Fosco"), desc: t("Sandblasted glass: heavy blur, more opaque, no reflection. The most legible; works over busy photos.", "Vidro jateado: muito desfoque, mais opaco, sem reflexo. O mais legível; funciona sobre fotos movimentadas.") },
    { value: "luz", label: t("Light focus", "Foco de luz"), desc: t("Medium glass with a light spot in the top-left corner and an inner glow. For hero and highlight cards.", "Vidro médio com um foco de luz no canto superior esquerdo e brilho interno. Para cards de hero e destaque.") },
    { value: "cristal", label: t("Crystal", "Cristal"), desc: t("Sharp glass: bright edge and a diagonal reflection. For premium moments, one per screen.", "Vidro nítido: borda brilhante e um reflexo diagonal. Para momentos premium, um por tela.") },
    { value: "painel", label: t("Panel", "Painel"), desc: t("Vidro escuro do painel conceitual de um hero escuro (grafite-950 a 55%, desfoque de 8 px, borda clara, sombra grande). O card padrão do tema escuro, sobre as Luzes difusas. Use com o tom escuro.", "Vidro escuro do painel conceitual de um hero escuro (grafite-950 a 55%, desfoque de 8 px, borda clara, sombra grande). O card padrão do tema escuro, sobre as Luzes difusas. Use com o tom escuro.") },
    { value: "padrao", label: t("Glass", "Vidro"), desc: t("Balanced glass: medium blur and medium opacity. The main finish.", "Vidro equilibrado: desfoque médio e opacidade média. O acabamento principal.") },
  ];
  const current = finishes.find(x => x.value === finish)!;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {/* Mais de 3 opções: lista de seleção, que cabe em qualquer largura (card nunca rola na horizontal) */}
        <EscolhaEmLista rotulo={t("Finish", "Acabamento")} value={finish} onValueChange={v => setFinish(v as typeof finish)} options={finishes.map(x => ({ value: x.value, label: x.label }))} />
        <div className="flex flex-col gap-1">
          <span className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Tone", "Tom")}</span>
          <SegmentedControl size="sm" aria-label={t("Tone", "Tom")} value={tone} onValueChange={setTone} options={[{ value: "clara", label: t("Light", "Claro") }, { value: "escura", label: t("Dark", "Escuro") }]} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Opacity", "Opacidade")}</span>
          <SegmentedControl size="sm" aria-label={t("Opacity", "Opacidade")} value={intensity} onValueChange={setIntensity} options={[{ value: "leve", label: t("Light", "Leve") }, { value: "media", label: t("Medium", "Média") }, { value: "forte", label: t("Strong", "Forte") }]} />
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <EscolhaEmLista rotulo={t("Test background", "Fundo de teste")} value={cena.fundo} onValueChange={v => setCena(c => ({ ...c, fundo: v as FundoDeTeste }))} options={fundos} />
        {cena.fundo === "solida" && (
          <EscolhaEmLista rotulo={t("Colour", "Cor")} value={cena.cor} onValueChange={v => setCena(c => ({ ...c, cor: v as CorSolida }))}
            options={cores.map(x => ({ value: x.value, label: <span className="inline-flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: coresSolidas[x.value] }} />{x.label}</span> }))} />
        )}
      </div>
      <div className="grid gap-x-8 gap-y-4 rounded-lg border border-border bg-card p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-label">
            <span className="font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Background opacity", "Opacidade do fundo")}</span>
            <span className="font-mono text-foreground">{opacidade === null ? t("by finish", "do acabamento") : `${opacidade}%`}</span>
          </div>
          <Slider aria-label={t("Background opacity", "Opacidade do fundo")} min={0} max={100} step={1} value={[opacidade ?? 55]} onValueChange={([v]) => setOpacidade(v)} />
          <p className="text-caption text-muted-foreground">{t("0% = fully transparent · 100% = solid", "0% = totalmente transparente · 100% = sólido")}</p>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-label">
            <span className="font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Blur", "Desfoque")}</span>
            <span className="font-mono text-foreground">{desfoque === null ? t("by finish", "do acabamento") : `${desfoque} px`}</span>
          </div>
          <Slider aria-label={t("Blur", "Desfoque")} min={0} max={80} step={1} value={[desfoque ?? 24]} onValueChange={([v]) => setDesfoque(v)} />
          <p className="text-caption text-muted-foreground">{t("0 px = sees through sharp · 80 px = fully frosted", "0 px = vê através nítido · 80 px = totalmente jateado")}</p>
        </div>
        <Button type="button" variant="outline" size="sm" forma="pilula" onClick={() => { setOpacidade(null); setDesfoque(null); }} disabled={!livre}>
          {t("Back to finish", "Voltar ao acabamento")}
        </Button>
      </div>
      <CenaDeTesteCtx.Provider value={cena}>
      <CenaDoVidro>
        <GradeDeCards className="gap-5 md:grid-cols-2">
          <GlassTestCard finish={finish} tone={tone} intensity={intensity} opacity={opacidade ?? undefined} blur={desfoque ?? undefined} interactive eyebrow={"Brechó · 1,2 km"} title={"Garimpo da Lu"} subtitle={"Vintage, jeans e acessórios. Aberto até as 19h."} cta={"Ver loja"} />
          <GlassTestCard finish={finish} tone={tone} intensity={intensity} opacity={opacidade ?? undefined} blur={desfoque ?? undefined} tint title={current.label} subtitle={current.desc} />
        </GradeDeCards>
      </CenaDoVidro>
      <CenaDoVidro className="p-4 sm:p-5">
        <GradeDeCards className="gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map(x => (
            <GlassTestCard key={x.value} compact finish={x.value} intensity="media" title={x.label} subtitle={`finish="${x.value}"`} />
          ))}
        </GradeDeCards>
      </CenaDoVidro>
      </CenaDeTesteCtx.Provider>
    </div>
  );
}

/** Rótulo de variante: nome em caixa alta + prop em mono. */
function RotuloVariante({ nome, prop }: { nome: string; prop: string }) {
  return (
    <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">
      {nome} <span className="font-mono normal-case tracking-normal">· {prop}</span>
    </p>
  );
}

const dicasDemo = [
  { titulo: "Melhore suas fotos", texto: "Fotos com boa luz e fundo neutro mostram melhor a cor e o tecido da peça.", acao: "Ver dicas de foto", midia: <IconeModa nome="cabide" size={40} /> },
  { titulo: "Informe todos os tamanhos", texto: "Com os tamanhos cadastrados, a peça aparece para quem filtra pelo próprio tamanho.", acao: "Revisar tamanhos", midia: <Ruler className="h-9 w-9" /> },
  { titulo: "Responda no mesmo dia", texto: "Responda os contatos enquanto a pessoa ainda está decidindo a compra.", acao: "Ver contatos", midia: <MessageCircle className="h-9 w-9" /> },
];

function DemoCarrosselDeDicas() {
  const [aberto, setAberto] = useState(true);
  const area = React.useRef<HTMLDivElement>(null);
  const primeiraVez = React.useRef(true);
  // O botão clicado some ao fechar e ao reabrir: o foco vai para o próximo controle visível
  React.useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    area.current?.querySelector<HTMLElement>(aberto ? 'button[aria-label="Próxima dica"]' : "button")?.focus();
  }, [aberto]);
  return (
    <div ref={area} className="@container" onClickCapture={e => { if ((e.target as HTMLElement).closest('a[href="#"]')) e.preventDefault(); }}>
      <CardDoPainel icone={<Lightbulb />} titulo="Dicas para vender mais" descricao="Ações simples para melhorar a sua vitrine.">
        {aberto ? (
          <CarrosselDeDicas dicas={dicasDemo} onFechar={() => setAberto(false)} />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border px-4 py-3">
            <p className="text-body-sm text-muted-foreground">Você fechou as dicas.</p>
            <Button variant="outline" size="sm" onClick={() => setAberto(true)}>Mostrar de novo</Button>
          </div>
        )}
      </CardDoPainel>
    </div>
  );
}

/* ── Partes da página: Card sólido, Card de vidro, Testar o vidro e O que evitar ── */
function Parte({ id, numero, titulo, texto }: { id: string; numero: string; titulo: string; texto: string }) {
  return (
    <div id={id} className="scroll-mt-32 border-t border-border pt-8">
      <p className="text-label font-semibold uppercase tracking-[0.12em] text-[var(--primary-text,var(--primary))]">{numero}</p>
      <h2 className={`${display} mt-1 text-h2 font-bold tracking-[-0.025em] text-foreground`}>{titulo}</h2>
      <p className="mt-2 max-w-3xl text-body leading-relaxed text-muted-foreground">{texto}</p>
    </div>
  );
}

/** Rótulo curto acima de cada exemplo. */
function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/* Exemplos "por fundo" mostram o modo claro mesmo com o DS no escuro: cores fixas da escala grafite. */
type FundoSolido = "branco" | "cinza" | "escuro";
function CardPorFundo({ fundo }: { fundo: FundoSolido }) {
  const { t } = useI18n();
  const regras: Record<FundoSolido, { painel: string; card: string; sombra?: string; regra: string }> = {
    branco: { painel: "bg-white", card: "border border-[var(--graphite-100)]", regra: t("Border, no shadow", "Borda, sem sombra") },
    // Card direto sobre o fundo da página é sempre "Só borda", no branco ou no cinza.
    cinza: { painel: "bg-[var(--graphite-50)]", card: "border border-[var(--graphite-100)]", regra: t("Border, no shadow", "Borda, sem sombra") },
    escuro: { painel: "bg-[var(--graphite-950)]", card: "", sombra: "var(--shadow-lg)", regra: t("No border, strong shadow", "Sem borda, sombra forte") },
  };
  const r = regras[fundo];
  return (
    <div data-fundo-solido={fundo} className={cn("rounded-lg border border-border p-6", r.painel)}>
      <Card className={cn("gap-0 rounded-xl bg-white p-5 text-[var(--graphite-900)]", r.card || "border-0")} style={{ boxShadow: r.sombra }}>
        <p className={`${display} text-body font-semibold`}>{t("Card title", "Título do card")}</p>
        <p className="mt-1 text-body-sm leading-relaxed text-[var(--graphite-500)]">{t("Short description of the content.", "Descrição curta do conteúdo.")}</p>
        <Button size="sm" variant="secondary" className="mt-4">{t("Action", "Ação")}</Button>
      </Card>
      <p className={cn("mt-3 text-label font-semibold", fundo === "escuro" ? "text-white/80" : "text-[var(--graphite-700)]")}>{r.regra}</p>
    </div>
  );
}

/** Foto de exemplo para os cards com imagem (a mesma do cabeçalho do site, em Navegação › Header global). */
const FOTO = { src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=70&auto=format&fit=crop", alt: { en: "Clothing store with racks and shelves", pt: "Loja de roupas com araras e prateleiras" } };
/* ── Mesma altura, ou um por linha ── */
/** Dois cards lado a lado; o interruptor põe muito conteúdo no segundo e a GradeDeCards troca para um por linha. */
function DemoMesmaAltura() {
  const { t } = useI18n();
  const [mais, setMais] = useState(false);
  const [layout, setLayout] = useState<LayoutDaGrade>("grade");
  const id = React.useId();
  const itens = [
    t("Oversized denim jacket", "Jaqueta jeans oversized"),
    t("Floral midi dress", "Vestido midi floral"),
    t("Leather ankle boots", "Bota de couro cano curto"),
    t("Linen shirt", "Camisa de linho"),
    t("Knit cardigan", "Cardigã de tricô"),
  ];
  return (
    <Panel className="p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Switch id={id} checked={mais} onCheckedChange={setMais} />
          <Label htmlFor={id} className="text-body-sm">{t("Much more content in the second card", "Muito mais conteúdo no segundo card")}</Label>
        </div>
        <Badge variant="outline" role="status" className="gap-1 px-2 py-1 text-label">
          {layout === "grade" ? <Columns2 aria-hidden /> : <Rows2 aria-hidden />}
          {layout === "grade" ? t("Side by side · same height", "Lado a lado · mesma altura") : t("One per row · horizontal cards", "Um por linha · cards horizontais")}
        </Badge>
      </div>
      <GradeDeCards data-demo="mesma-altura" colunas={{ base: 1, md: 2 }} onLayoutChange={setLayout}>
        <Card className="border-border">
          <CardMidia tipo="icone"><Search /></CardMidia>
          <CardHeader>
            <CardTitle className={`${display} text-body font-semibold`}>{t("Matching searches", "Buscas compatíveis")}</CardTitle>
            <CardDescription className="text-body-sm leading-relaxed">{t("People who looked for pieces like yours this week.", "Pessoas que procuraram peças parecidas com as suas nesta semana.")}</CardDescription>
          </CardHeader>
          <CardFooter><Button variant="outline" size="sm">{t("See searches", "Ver buscas")}</Button></CardFooter>
        </Card>
        <Card className="border-border">
          <CardMidia tipo="icone"><TrendingUp /></CardMidia>
          <CardHeader>
            <CardTitle className={`${display} text-body font-semibold`}>{t("Trending pieces", "Peças em alta")}</CardTitle>
            <CardDescription className="text-body-sm leading-relaxed">{t("The pieces with the most visits and favourites.", "As peças com mais visitas e favoritos.")}</CardDescription>
          </CardHeader>
          {mais && (
            <CardContent>
              <ol className="space-y-2 text-body-sm text-foreground">
                {itens.map((x, i) => (
                  <li key={x} className="flex items-center gap-3"><span className="w-4 text-right font-semibold text-muted-foreground">{i + 1}</span>{x}</li>
                ))}
              </ol>
            </CardContent>
          )}
          <CardFooter><Button size="sm">{t("See pieces", "Ver peças")}<ChevronRight /></Button></CardFooter>
        </Card>
      </GradeDeCards>
    </Panel>
  );
}

/** Exemplo certo ou errado: selo com ícone e texto, a frase e o exemplo. */
function ExemploDeAltura({ certo, titulo, children }: { certo: boolean; titulo: string; children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="outline" className={cn("gap-1 px-2 py-1", certo ? "text-[var(--success-text,var(--success))]" : "text-[var(--error-text,var(--destructive))]")}>
          {certo ? <Check aria-hidden /> : <X aria-hidden />}{certo ? t("Correct", "Certo") : t("Incorrect", "Errado")}
        </Badge>
        <p className="text-body-sm text-muted-foreground">{titulo}</p>
      </div>
      {children}
    </div>
  );
}

/** Card pequeno dos exemplos certo e errado. */
function CardDeExemplo({ titulo, texto, acao }: { titulo: string; texto: string; acao: string }) {
  return (
    <Card className="gap-3 border-border">
      <CardHeader className="px-4 pt-4">
        <CardTitle className={`${display} text-body-sm font-semibold`}>{titulo}</CardTitle>
        <CardDescription className="text-label leading-relaxed">{texto}</CardDescription>
      </CardHeader>
      <CardFooter className="px-4 pb-4"><Button variant="outline" size="sm">{acao}</Button></CardFooter>
    </Card>
  );
}


export function CardShowcase() {
  const { t, bi } = useI18n();
  const dark = useIsDark();
  const [selected, setSelected] = useState(1);

  const cardTokens: TokenGroup[] = [
    {
      group: t("Surface", "Superfície"),
      tokens: [
        { name: "--card", description: t("Card background", "Fundo do card"), light: "#FFFFFF", dark: "rgba(25,25,28,0.75)", isColor: true },
        { name: "--card-foreground", description: t("Primary content", "Conteúdo principal"), light: "#19191C", dark: "#F6F6F7", isColor: true },
        { name: "--muted-foreground", description: t("Descriptions and metadata", "Descrições e metadados"), light: "#888896", dark: "#B3B3BC", isColor: true },
        { name: "--border", description: t("Default outline", "Contorno padrão"), light: "#E9E9EC", dark: "#3E3E46", isColor: true },
      ],
    },
    {
      group: t("Shape and elevation", "Forma e elevação"),
      tokens: [
        { name: "--radius", description: t("Base radius. The card uses rounded-xl = --radius + 12 px = 24 px", "Raio base. O card usa rounded-xl = --radius + 12 px = 24 px"), light: "0.75rem (12 px)" },
        { name: t("Highlight radius", "Raio de destaque"), description: t("Media, highlight and partner cards", "Cards com mídia, destaque e convite"), light: "16 px" },
        { name: t("Glass radius", "Raio do vidro"), description: t("Glass cards", "Cards de vidro"), light: "16 px" },
        { name: "--shadow-sm", description: t("Soft shadow: small floating elements (not resting cards)", "Sombra suave: elementos pequenos que flutuam (não cards parados)"), light: "0 1px 3px …", dark: "0 1px 3px …" },
        { name: "--shadow-md", description: t("Hover elevation", "Elevação no hover"), light: "0 4px 12px …", dark: "0 4px 12px …" },
        { name: "--shadow-lg", description: t("Strong shadow: light card on a dark background", "Sombra forte: card claro sobre fundo escuro"), light: "0 8px 24px …", dark: "0 8px 32px …" },
      ],
    },
  ];

  const glassTokens: TokenGroup = {
    group: t("Glass tokens", "Tokens do vidro"),
    tokens: [
      { name: "finish padrao (Vidro)", description: t("Balanced glass", "Vidro equilibrado"), light: "blur 12/24/40 px · white 40/55/70%", dark: "white 8/12/16%" },
      { name: "finish translucido", description: t("Very transparent", "Bem transparente"), light: "blur 2 px · white 10/18/28%", dark: "white 4/6/9%" },
      { name: "finish fosco", description: t("Frosted, matte", "Jateado, sem reflexo"), light: "blur 64 px · white 60/72/84%", dark: "white 14/18/22%" },
      { name: "finish luz", description: t("Light spot top-left", "Foco de luz no canto"), light: "blur 24 px · white 35/48/62% + radial 55%", dark: "radial 28%" },
      { name: "finish cristal", description: t("Bright edge, diagonal sheen", "Borda brilhante, reflexo diagonal"), light: "blur 12 px · white 22/32/44% · border 90%", dark: "border 30%" },
      { name: "finish painel", description: t("Dark glass of the dark-theme pages", "Vidro escuro das páginas do tema escuro"), light: "graphite-950 45/55/65% · blur 8 px · border white 12% · shadow-xl" },
      { name: "opacity / blur", description: t("Free control, overrides the finish", "Controle livre, sobrepõe o acabamento"), light: "opacity 0–100 % · blur 0–80 px" },
      { name: "escura — bg", description: t("Dark glass background", "Fundo do vidro escuro"), light: "graphite-950 35% · 50% · 65%" },
      { name: "border", description: t("Glass edge", "Borda do vidro"), light: "white 60% (clara) · white 15% (escura)", dark: "white 15%" },
      { name: "highlight", description: t("1 px top highlight", "Fio de luz no topo, 1 px"), light: "gradient white 80%", dark: "gradient white 40%" },
      { name: "radius / padding", description: t("Same anatomy as Card", "Mesma anatomia do Card"), light: "20 px / 24 px" },
      { name: "shadow", description: t("Soft elevation", "Elevação suave"), light: "0 8px 32px graphite-950 8% (clara) · 25% (escura)" },
    ],
  };

  // Vidro: só combinações aprovadas no contraste (AA), calculadas no tema atual
  const acabamentos: { value: GlassFinish; label: string; desc: string }[] = [
    { value: "padrao", label: t("Glass", "Vidro"), desc: t("Balanced glass: medium blur and medium opacity. The main finish.", "Vidro equilibrado: desfoque médio e opacidade média. O acabamento principal.") },
    { value: "translucido", label: t("Translucent", "Translúcido"), desc: t("Very transparent, almost no blur. For short labels over calm images.", "Bem transparente, quase sem desfoque. Para rótulos curtos sobre imagens calmas.") },
    { value: "fosco", label: t("Frosted", "Fosco"), desc: t("Heavy blur, more opaque, no reflection. The most legible.", "Muito desfoque, mais opaco, sem reflexo. O mais legível.") },
    { value: "luz", label: t("Light focus", "Foco de luz"), desc: t("Light spot in the top-left corner. For hero and highlight cards.", "Foco de luz no canto superior esquerdo. Para hero e destaque.") },
    { value: "cristal", label: t("Crystal", "Cristal"), desc: t("Bright edge and diagonal reflection. One per screen.", "Borda brilhante e reflexo diagonal. Um por tela.") },
    { value: "painel", label: t("Panel", "Painel"), desc: t("Vidro escuro do painel conceitual de um hero escuro, sobre as Luzes difusas.", "Vidro escuro do painel conceitual de um hero escuro, sobre as Luzes difusas.") },
  ];
  const cenaPadrao: CenaDeTeste = { fundo: "padrao", cor: "grafite" };
  const cenaEscura: CenaDeTeste = { fundo: "escura", cor: "grafite" };
  const cenaFoto: CenaDeTeste = { fundo: "foto", cor: "grafite" };
  const aprovados = React.useMemo(() => acabamentos.map(a => ({ ...a, cfg: primeiraAprovada(candidatasDe(a.value), cenaPadrao, dark) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dark, t]);
  const semAprovacao = aprovados.filter(a => !a.cfg).map(a => a.label);
  const vidroConteudo = React.useMemo(() => primeiraAprovada([
    { finish: "padrao", tone: "clara", intensity: "forte" }, { finish: "fosco", tone: "clara", intensity: "media" }, { finish: "fosco", tone: "clara", intensity: "forte" },
    { finish: "padrao", tone: "escura", intensity: "forte" }, { finish: "fosco", tone: "escura", intensity: "forte" },
  ], cenaPadrao, dark), [dark]);
  const vidroPorFundo = React.useMemo(() => ({
    padrao: primeiraAprovada([...candidatasDe("padrao"), ...candidatasDe("fosco")], cenaPadrao, dark),
    escura: primeiraAprovada([...candidatasDe("padrao").filter(c => c.tone === "escura"), ...candidatasDe("fosco").filter(c => c.tone === "escura"), ...candidatasDe("padrao"), ...candidatasDe("fosco")], cenaEscura, dark),
    foto: primeiraAprovada([...candidatasDe("fosco").filter(c => c.tone === "escura"), ...candidatasDe("padrao").filter(c => c.tone === "escura"), ...candidatasDe("fosco")], cenaFoto, dark),
  }), [dark]);
  const corSub = (c: ConfigVidro | null) => (c?.tone === "escura" ? "text-white/70" : "text-muted-foreground dark:text-white/70");
  const corMono = (c: ConfigVidro | null) => (c?.tone === "escura" ? "text-white/60" : "text-muted-foreground dark:text-white/60");

  const exemploParceiroDm = {
    eyebrow: t("For stores and brands", "Para lojas e marcas"),
    title: t("Sua loja pode ser **encontrada**.", "Sua loja pode ser **encontrada**."),
    description: t("A plataforma conecta suas peças a pessoas que procuram moda na sua região.", "A plataforma conecta suas peças a pessoas que procuram moda na sua região."),
    cta: { label: t("Cadastrar loja", "Cadastrar loja"), href: "#" },
    secondary: { label: t("How it works", "Como funciona"), href: "#" },
    visual: <Handshake />,
  };

  return (
    <div className="space-y-16">
      <SecaoMapaDosCards marca="fl" />

      <Parte id="card-parte-fundamentos" numero={t("Part 1", "Parte 1")} titulo={t("Foundations", "Fundamentos")} texto={t("What every card has, whatever its type or model: anatomy, divider, title, icons, actions and the order of the information.", "O que todo card tem, seja qual for o tipo ou o modelo: anatomia, divisor, título, ícones, ações e a ordem da informação.")} />

      <section id="card-escolher" className="scroll-mt-32">
        <SectionHeader
          title={t("How to choose a card", "Como escolher o card")}
          description={t(
            "Start from what is behind the card. The background defines the type of card, the border, the shadow and the radius. Solid cards are the default; glass cards are only for photos, colour or gradients.",
            "Comece pelo que está atrás do card. O fundo define o tipo de card, a borda, a sombra e o raio. O card sólido é o padrão; o card de vidro é só para foto, cor ou gradiente.",
          )}
        />
        <DataTable
          head={[t("Background behind the card", "Fundo atrás do card"), t("Card", "Card"), t("Border", "Borda"), t("Shadow", "Sombra"), t("Radius", "Raio")]}
          rows={[
            [t("White (like this page)", "Branco (como esta página)"), t("Solid", "Sólido"), "--border", t("None", "Nenhuma"), "12 px"],
            [t("Light grey (like the panel)", "Cinza claro (como o painel)"), t("Solid", "Sólido"), "--border", t("None", "Nenhuma"), "12 px"],
            [t("Dark, in light mode", "Escuro, no modo claro"), t("Solid white", "Sólido branco"), t("None", "Nenhuma"), "--shadow-lg", "12 px"],
            [t("Photo, colour or gradient", "Foto, cor ou gradiente"), t("Glass", "Vidro"), t("Light glass edge", "Borda clara do vidro"), t("Glass shadow", "Sombra do vidro"), "16 px"],
          ]}
        />
        <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">{t("In the dark theme the card tokens change on their own; the same rules apply. Media, highlight and partner cards use 16 px.", "No tema escuro os tokens do card mudam sozinhos; as mesmas regras valem. Cards com mídia, de destaque e de convite usam 16 px.")}</p>
      </section>

      <section id="card-anatomy" className="scroll-mt-32">
        <SectionHeader
          title={t("Anatomy", "Anatomia")}
          description={t(
            "Cards group related information and actions into a scannable surface. Use a clear hierarchy and include only elements that belong to the same task or subject.",
            "Cards agrupam informações e ações relacionadas em uma superfície fácil de escanear. Use uma hierarquia clara e inclua apenas elementos da mesma tarefa ou assunto.",
          )}
        />
        <GradeDeCards className="gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <SpecCard
            title={t("Workspace activity", "Atividade do workspace")}
            description={t("A concise description establishes context before the main content.", "Uma descrição concisa estabelece o contexto antes do conteúdo principal.")}
            action={<Button variant="ghost" size="icon" aria-label={t("Open options", "Abrir opções")}><Sparkles /></Button>}
            footer={
              <>
                <span className="ds-acoes-do-card__info">{t("Updated 5 minutes ago", "Atualizado há 5 minutos")}</span>
                <Button size="sm">{t("View report", "Ver relatório")}<ChevronRight /></Button>
              </>
            }
          >
            <div className="grid grid-cols-3 gap-3">
              {[
                [t("Views", "Visualizações"), "24.8K"],
                [t("Actions", "Ações"), "1,284"],
                [t("Rate", "Taxa"), "5.2%"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[var(--radius)] bg-muted p-3">
                  <p className="text-caption text-muted-foreground mb-1">{label}</p>
                  <p className={`${display} text-body font-semibold text-foreground`}>{value}</p>
                </div>
              ))}
            </div>
          </SpecCard>
          <DataTable
            head={[t("Part", "Parte"), t("Purpose", "Finalidade")]}
            rows={[
              [t("Container", "Container"), t("Groups the content and defines surface, border, radius and elevation.", "Agrupa o conteúdo e define superfície, borda, raio e elevação.")],
              [t("Header", "Cabeçalho"), t("Holds title, description and an optional contextual action.", "Contém título, descrição e uma ação contextual opcional.")],
              [t("Content", "Conteúdo"), t("Carries the primary information. Its structure changes by use case.", "Carrega a informação principal. Sua estrutura muda conforme o caso de uso.")],
              [t("Footer", "Rodapé"), t("Contains metadata or actions related to the whole card.", "Contém metadados ou ações relacionadas ao card inteiro.")],
            ]}
          />
        </GradeDeCards>
      </section>

      <SecaoDivisorDoCard />

      <SecaoTituloDoCard marca="fl" />

      <SecaoIconesNoCard marca="fl" />

      <section id="card-actions" className="scroll-mt-32">
        <SectionHeader
          title={t("Buttons in cards", "Botões em cards")}
          description={t(
            "Button placement and emphasis reflect the card's task. Keep one primary action and reduce the emphasis of supporting actions.",
            "O posicionamento e a ênfase dos botões refletem a tarefa do card. Mantenha uma ação principal e reduza a ênfase das ações de apoio.",
          )}
        />
        <GradeDeCards className="md:grid-cols-2 gap-4">
          <SpecCard
            title={t("Primary and secondary actions", "Ações primária e secundária")}
            description={t("Both actions matter: outline and filled pill, on the right, the main one last.", "As duas ações importam: contorno e pílula preenchida, à direita, a principal por último.")}
            footer={
              <>
                <Button variant="outline" size="sm">{t("Cancel", "Cancelar")}</Button>
                <Button size="sm">{t("Save changes", "Salvar alterações")}</Button>
              </>
            }
          >
            <p className="text-body-sm leading-relaxed text-muted-foreground">
              {t("Use this pattern when the card represents a form, configuration or focused task.", "Use este padrão quando o card representa um formulário, configuração ou tarefa focada.")}
            </p>
          </SpecCard>
          <SpecCard
            title={t("Contextual ghost action", "Ação ghost contextual")}
            description={t("Header actions should be compact and visually quiet.", "Ações no cabeçalho devem ser compactas e visualmente discretas.")}
            action={<Button variant="ghost" size="icon" aria-label={t("More options", "Mais opções")}><Sparkles /></Button>}
          >
            <div className="rounded-[var(--radius)] bg-muted p-4">
              <p className="text-body-sm text-foreground">{t("Ghost works for menus, dismiss, edit or other tertiary actions.", "Ghost funciona para menus, dispensar, editar ou outras ações terciárias.")}</p>
            </div>
          </SpecCard>
          <SpecCard
            title={t("Navigation with a link button", "Navegação com botão link")}
            description={t("Use a link button when the action only navigates to related detail.", "Use um botão link quando a ação apenas navega para um detalhe relacionado.")}
            footer={<Button variant="link" size="sm" className="px-0">{t("View full report", "Ver relatório completo")}<ChevronRight /></Button>}
          >
            <p className="text-body-sm leading-relaxed text-muted-foreground">{t("For opening a report, a profile or a related page.", "Para abrir um relatório, um perfil ou uma página relacionada.")}</p>
          </SpecCard>
          <SpecCard
            title={t("Destructive action", "Ação destrutiva")}
            description={t("Name the consequence; the destructive button stays at the far right and opens a confirmation.", "Nomeie a consequência; o botão destrutivo fica na ponta direita e abre uma confirmação.")}
            footer={
              <>
                <Button variant="outline" size="sm">{t("Keep project", "Manter projeto")}</Button>
                <Button variant="destructive" size="sm">{t("Delete project", "Excluir projeto")}</Button>
              </>
            }
          >
            <Callout title={t("Confirmation required", "Confirmação necessária")}>
              <p>{t("Irreversible actions open a confirmation dialog.", "Ações irreversíveis abrem um diálogo de confirmação.")}</p>
            </Callout>
          </SpecCard>
        </GradeDeCards>
        <div className="mt-5">
          <DataTable
            head={[t("Position", "Posição"), t("Recommended use", "Uso recomendado"), t("Variant", "Variante")]}
            rows={[
              [t("Header", "Cabeçalho"), t("Contextual actions and overflow menus", "Ações contextuais e menus de opções"), "Ghost / icon"],
              [t("Content", "Conteúdo"), t("Inline navigation related to the content", "Navegação inline relacionada ao conteúdo"), "Link"],
              [t("Footer, on the right", "Rodapé, à direita"), t("Main action and a minor second action", "Ação principal e uma segunda ação menor"), "Primary + Link"],
              [t("Footer, on the right", "Rodapé, à direita"), t("Two actions that both really matter", "Duas ações que importam de verdade"), "Primary + Outline"],
              [t("Footer, on the right", "Rodapé, à direita"), t("More than two actions", "Mais de duas ações"), "Primary + BotaoDeAcoes"],
              [t("Footer, on the right", "Rodapé, à direita"), t("Destructive action with explicit consequence", "Ação destrutiva com consequência explícita"), "Outline + Destructive"],
            ]}
          />
        </div>
      </section>

      <SecaoAcaoNoCard marca="fl" />

      <section id="card-ia" className="scroll-mt-32">
        <SectionHeader
          title={t("Information architecture", "Arquitetura de informação")}
          description={t("The order of the content changes with what the card is for. These are the card patterns available in the system.", "A ordem do conteúdo muda com o que o card faz. Estes são os padrões de card disponíveis no sistema.")}
        />
        <div className="space-y-8">
          <div>
            <Rotulo>{t("Metric with chart (KPI): label → value → chart → trend", "Métrica com gráfico (KPI): rótulo → valor → gráfico → tendência")}</Rotulo>
            <CardsDeKpi />
          </div>
          <div>
            <Rotulo>{t("Panel indicator: icon → value → label → change or explanation", "Indicador do painel: ícone → valor → rótulo → variação ou explicação")}</Rotulo>
            <IndicadoresDoPainel />
          </div>
          <div id="card-uso">
            <Rotulo>{t("Usage with a limit: highlight (what is measured → percentage → bar → limit state) and one card per type (icon → label → used / limit → bar)", "Uso com limite: destaque (o que é medido → porcentagem → barra → estado do limite) e um card por tipo (ícone → rótulo → usado / limite → barra)")}</Rotulo>
            <UsoComLimite />
          </div>
          <div id="card-andamento">
            <Rotulo>{t("Progress of a long task (example: monthly update of the store base): state (side-bar card: bar colour and large icon → what is happening and what comes next) → progress → numbers with an informative icon → actions (one link + one outline pill)", "Andamento de uma tarefa longa (exemplo: atualização mensal da base de lojas): estado (card com barra lateral: cor da barra e ícone grande → o que acontece e o que vem depois) → progresso → números com ícone informativo → ações (um link + uma pílula de contorno)")}</Rotulo>
            <AndamentoDeTarefa />
          </div>
          <GradeDeCards className="gap-5 lg:grid-cols-2">
            <ItemDaGrade>
              <Rotulo>{t("Summary: title → description → indicators → action", "Resumo: título → descrição → indicadores → ação")}</Rotulo>
              <SpecCard
                title={t("Workspace activity", "Atividade do workspace")}
                description={t("Context first, then the numbers, then what to do.", "Primeiro o contexto, depois os números, depois o que fazer.")}
                footer={<Button size="sm">{t("View report", "Ver relatório")}<ChevronRight /></Button>}
              >
                <div className="grid grid-cols-3 gap-3">
                  {[[t("Views", "Visualizações"), "24.8K"], [t("Actions", "Ações"), "1,284"], [t("Rate", "Taxa"), "5.2%"]].map(([label, value]) => (
                    <div key={label} className="rounded-[var(--radius)] bg-muted p-3">
                      <p className="mb-1 text-caption text-muted-foreground">{label}</p>
                      <p className={`${display} text-body font-semibold text-foreground`}>{value}</p>
                    </div>
                  ))}
                </div>
              </SpecCard>
            </ItemDaGrade>
            <ItemDaGrade>
              <Rotulo>{t("Invitation: tag → headline → benefit → action", "Convite: selo → título → benefício → ação")}</Rotulo>
              <PartnerCard size="p" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
            </ItemDaGrade>
          </GradeDeCards>
          <div>
            <Rotulo>{t("Choice (plan): name → who it is for → select", "Escolha (plano): nome → para quem → selecionar")}</Rotulo>
            <p className="mb-3 text-body-sm text-muted-foreground">{t("Veja os planos selecionáveis em Estados, logo abaixo. Os cards prontos deste DS (peça, plano, dica e faixa de benefícios) ficam no fim da Parte 1.", "Veja os planos selecionáveis em Estados, logo abaixo. Os cards prontos deste DS (peça, plano, dica e faixa de benefícios) ficam no fim da Parte 1.")}</p>
          </div>
        </div>
      </section>

      <section id="card-nested" className="scroll-mt-32">
        <SectionHeader
          title={t("Nested cards", "Cards aninhados")}
          description={t("When a card contains another card, only the outer card defines elevation; the inner card uses a border or a tonal background.", "Quando um card contém outro, só o card externo define a elevação; o card interno usa borda ou fundo tonal.")}
        />
        <GradeDeCards className="gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <Card className="gap-5 border-border p-6">
            <div>
              <CardTitle className={`${display} text-body font-semibold`}>{t("Project overview", "Visão geral do projeto")}</CardTitle>
              <CardDescription className="mt-1">{t("The parent card owns the visual elevation.", "O card pai é responsável pela elevação visual.")}</CardDescription>
            </div>
            <Card className="gap-4 border-border bg-muted/40 p-4 shadow-none">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className={`${display} text-body-sm font-semibold`}>{t("Delivery status", "Status da entrega")}</CardTitle>
                  <CardDescription className="mt-1 text-label">{t("This inner card uses a border and no shadow.", "Este card interno usa borda e nenhuma sombra.")}</CardDescription>
                </div>
                <span className="inline-flex shrink-0 items-center rounded-full border border-success/20 bg-success/10 px-2 py-1 text-caption font-semibold text-success">{t("On track", "Em dia")}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full w-3/4 rounded-full bg-primary" /></div>
            </Card>
            <p className="text-label text-muted-foreground"><Mono>border-border</Mono> {t("on the parent and on the child", "no card pai e no filho")} · <Mono>{t("no shadow", "sem sombra")}</Mono></p>
          </Card>
          <DataTable
            head={[t("Layer", "Camada"), t("Surface treatment", "Tratamento da superfície")]}
            rows={[
              [t("Parent card", "Card pai"), t("Border plus the elevation defined for its background.", "Borda mais a elevação definida pelo fundo.")],
              [t("Inner card", "Card interno"), t("Border or tonal background with shadow-none.", "Borda ou fundo tonal com shadow-none.")],
              [t("Inner interactive card", "Card interno interativo"), t("Border and focus ring communicate the state.", "Borda e anel de foco comunicam o estado.")],
            ]}
          />
        </GradeDeCards>
      </section>

      <Parte id="card-solido" numero={t("Part 2 · Visual models", "Parte 2 · Modelos visuais")} titulo={t("Solid card", "Card sólido")} texto={t("The default card: an opaque surface for grouping one subject or task. Everything here is recommended.", "O card padrão: superfície opaca para agrupar um assunto ou tarefa. Tudo aqui é recomendado.")} />

      <section id="card-fundos" className="scroll-mt-32">
        <SectionHeader
          title={t("By background", "Por fundo")}
          description={t(
            "The same light-mode card on the three backgrounds where solid cards are used. A card sitting directly on the page background is always border only, on white or on grey. On a dark background (not the dark theme), the white card drops the border and gains a strong shadow.",
            "O mesmo card do modo claro nos três fundos em que o card sólido é usado. Card direto sobre o fundo da página é sempre Só borda, no branco ou no cinza. Sobre fundo escuro (não é o tema escuro), o card branco fica sem borda e ganha sombra forte.",
          )}
        />
        <GradeDeCards className="gap-4 md:grid-cols-3">
          <ItemDaGrade><Rotulo>{t("White background", "Fundo branco")}</Rotulo><CardPorFundo fundo="branco" /></ItemDaGrade>
          <ItemDaGrade><Rotulo>{t("Light grey background", "Fundo cinza claro")}</Rotulo><CardPorFundo fundo="cinza" /></ItemDaGrade>
          <ItemDaGrade><Rotulo>{t("Dark background (light mode)", "Fundo escuro (modo claro)")}</Rotulo><CardPorFundo fundo="escuro" /></ItemDaGrade>
        </GradeDeCards>
      </section>

      <section id="card-layout" className="scroll-mt-32">
        <SectionHeader
          title={t("Border, shadow and radius", "Borda, sombra e raio")}
          description={t("When each card gets a border or a shadow, and which radius to use. Card dimensions respond to the parent grid; prefer consistent internal spacing over fixed heights.", "Quando o card tem borda ou sombra e qual raio usar. As dimensões respondem ao grid pai; prefira espaçamento interno consistente a alturas fixas.")}
        />
        <div className="space-y-6">
          <GradeDeCards className="gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { nome: t("Border only", "Só borda"), quando: t("Resting card directly on the page background, white or light grey (always).", "Card parado direto sobre o fundo da página, branco ou cinza claro (sempre)."), cls: "border border-border", sombra: undefined },
              { nome: t("Fading divider", "Divisor suave"), quando: t("Separates the card header from the content; fades out at the sides (DivisorSuave).", "Separa o cabeçalho do card do conteúdo; some nas laterais (DivisorSuave)."), cls: "border border-border", sombra: undefined, divisor: true },
              { nome: t("Medium shadow", "Sombra média"), quando: t("Hover on a clickable card.", "Hover de card clicável."), cls: "border border-[var(--border-strong)]", sombra: "var(--shadow-md)" },
              { nome: t("Strong shadow, no border", "Sombra forte, sem borda"), quando: t("Light card on a dark background.", "Card claro sobre fundo escuro."), cls: "", sombra: "var(--shadow-lg)" },
            ].map(x => (
              <div key={x.nome} className={cn("rounded-xl bg-card p-5", x.cls)} style={{ boxShadow: x.sombra }}>
                <p className="text-body-sm font-semibold text-foreground">{x.nome}</p>
                {"divisor" in x && x.divisor && <DivisorSuave className="my-3" />}
                <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{x.quando}</p>
              </div>
            ))}
          </GradeDeCards>
          <GradeDeCards className="gap-4 sm:grid-cols-3">
            {[
              { raio: "rounded-xl", valor: "24 px · rounded-xl", uso: t("Default card, lists, forms and data.", "Card padrão, listas, formulários e dados.") },
              { raio: "rounded-lg", valor: "16 px · rounded-lg", uso: t("Media, highlight and partner cards.", "Cards com mídia, de destaque e de convite.") },
              { raio: "rounded-lg", valor: "16 px · rounded-lg", uso: t("Glass cards (--radius-lg token).", "Cards de vidro (token --radius-lg).") },
            ].map(x => (
              <div key={x.uso} className={cn("border border-border bg-card p-5", x.raio)}>
                <p className="font-mono text-body-sm text-foreground">{x.valor}</p>
                <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{x.uso}</p>
              </div>
            ))}
          </GradeDeCards>
          <GradeDeCards className="gap-5 lg:grid-cols-2">
            <Panel className="p-5">
              <SubTitle>{t("Default specification", "Especificação padrão")}</SubTitle>
              <div className="space-y-3 text-body-sm">
                {[
                  [t("Padding", "Padding"), "24px", t("16px for compact cards", "16px para cards compactos")],
                  [t("Section gap", "Espaço entre seções"), "24px", t("Use 12–16px in dense layouts", "Use 12–16px em layouts densos")],
                  [t("Radius", "Raio"), "24px · rounded-xl", t("Keep consistent within the same grid", "Mantenha consistente no mesmo grid")],
                  [t("Border", "Borda"), "1px", t("Use border-border", "Use border-border")],
                  [t("Elevation", "Elevação"), t("None at rest", "Nenhuma em repouso"), t("On the page background (white or grey) the card is border only; shadow only on hover of a clickable card", "Sobre o fundo da página (branco ou cinza), o card é Só borda; sombra só no hover de card clicável")],
                ].map(([label, value, note]) => (
                  <div key={label} className="grid grid-cols-[1fr_auto] gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                    <div><p className="font-medium text-foreground">{label}</p><p className="text-muted-foreground">{note}</p></div>
                    <Mono>{value}</Mono>
                  </div>
                ))}
              </div>
            </Panel>
            <Callout title={t("Responsive behavior", "Comportamento responsivo")}>
              <p>{t(
                "Let cards fill their grid column. Collapse multi-column content before reducing internal padding.",
                "Deixe os cards preencherem sua coluna no grid. Reduza conteúdos em múltiplas colunas antes de diminuir o padding interno.",
              )}</p>
              <p className="mt-2 font-semibold text-foreground">{t("Rule: a card never scrolls horizontally.", "Regra: um card nunca tem rolagem horizontal.")}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{t("Tables: hide the less important columns when space runs out, shorten long text with an ellipsis or turn rows into a list of cards.", "Tabelas: escondem as colunas menos importantes quando falta espaço, encurtam textos longos com reticências ou viram uma lista de cartões.")}</li>
                <li>{t("Tabs: wrap to the next line when they do not fit.", "Abas: quebram para a linha de baixo quando não cabem.")}</li>
                <li>{t("Boards (kanban): columns side by side when they fit; on phones, one below the other.", "Quadros (kanban): colunas lado a lado quando cabem; no celular, uma embaixo da outra.")}</li>
                <li>{t("Galleries and chips: a grid that wraps, never a row that scrolls.", "Galerias e chips: grade que quebra de linha, nunca uma fila que rola.")}</li>
              </ul>
              <ResumoDaRegraDasLinhas />
            </Callout>
          </GradeDeCards>
        </div>
      </section>

      <Parte id="card-vidro" numero={t("Part 2 · Visual models", "Parte 2 · Modelos visuais")} titulo={t("Glass card", "Card de vidro")} texto={t("Translucent surface that blurs what is behind it, for photos, colour or gradients. Only combinations that pass the contrast check (WCAG AA) appear here; to test others, use Test the glass.", "Superfície translúcida que desfoca o que está atrás, para foto, cor ou gradiente. Aqui só aparecem combinações que passam na conferência de contraste (WCAG AA); para testar outras, use Testar o vidro.")} />

      <section id="card-glass" className="scroll-mt-32">
        <SectionHeader
          title={t("Finishes: transparency and blur", "Acabamentos: transparência e desfoque")}
          description={t("Each finish with the tone and opacity that pass the contrast check on the system texture, in the current theme. The props are shown in each card.", "Cada acabamento com o tom e a opacidade que passam na conferência de contraste sobre a textura do sistema, no tema atual. As props aparecem em cada card.")}
        />
        <div className="space-y-5">
          <CenaDeTesteCtx.Provider value={cenaPadrao}>
            <CenaDoVidro className="p-4 sm:p-5">
              <GradeDeCards className="gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {aprovados.filter(a => a.cfg).map(a => (
                  <ItemDaGrade key={a.value} data-acabamento-aprovado={a.value} data-props={propsDoVidro(a.cfg!)}>
                    <GlassTestCard {...a.cfg!} title={a.label} subtitle={a.desc} />
                  </ItemDaGrade>
                ))}
              </GradeDeCards>
            </CenaDoVidro>
          </CenaDeTesteCtx.Provider>
          {semAprovacao.length > 0 && (
            <p className="text-body-sm text-muted-foreground">{t("No approved combination on this background in the current theme: ", "Sem combinação aprovada sobre este fundo no tema atual: ")}{semAprovacao.join(", ")}. {t("Test them in Test the glass.", "Teste em Testar o vidro.")}</p>
          )}
          <DataTable
            head={[t("Rule", "Regra"), t("Guidance", "Orientação")]}
            rows={[
              [t("Background", "Fundo"), t("Only over colour, image or texture. Check the contrast against the busiest area of the real background.", "Só sobre cor, imagem ou textura. Confira o contraste contra a área mais movimentada do fundo real.")],
              [t("Quantity", "Quantidade"), t("One to three per view. Glass loses meaning when everything is glass.", "De um a três por tela. O vidro perde sentido quando tudo é vidro.")],
              [t("Contrast", "Contraste"), t("Light glass at 55% or more for body text; dark glass at 50% or more.", "Vidro claro com 55% ou mais para texto corrido; vidro escuro com 50% ou mais.")],
              [t("Content", "Conteúdo"), t("Short content: a number, a title, one sentence, one action. Long reading goes on a solid card.", "Conteúdo curto: um número, um título, uma frase, uma ação. Leitura longa vai em card sólido.")],
              [t("Shape", "Forma"), t("Radius 20 px, light glass edge and the glass shadow; same anatomy and spacing as the solid card.", "Raio de 20 px, borda clara do vidro e a sombra do vidro; mesma anatomia e espaçamentos do card sólido.")],
              [t("Reduced transparency", "Transparência reduzida"), t("With prefers-reduced-transparency the card becomes solid (card or graphite).", "Com prefers-reduced-transparency o card vira sólido (card ou grafite).")],
            ]}
          />
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { GlassCard } from "@/app/components/ui/glass-card";

<GlassCard finish="padrao" intensity="forte">…</GlassCard>   {/* Vidro */}
<GlassCard finish="fosco" tone="clara" interactive>…</GlassCard>`}</code></pre>
        </div>
      </section>

      <section id="card-glass-fundos" className="scroll-mt-32">
        <SectionHeader
          title={t("Glass by background", "Vidro por fundo")}
          description={t("Light background, dark background and photo, each with an approved glass. Over a photo the check considers any area of the image, from black to white.", "Fundo claro, fundo escuro e foto, cada um com um vidro aprovado. Sobre foto, a conferência considera qualquer área da imagem, do preto ao branco.")}
        />
        <GradeDeCards className="gap-4 lg:grid-cols-3">
          {([
            [t("Light background", "Fundo claro"), cenaPadrao, vidroPorFundo.padrao],
            [t("Dark background", "Fundo escuro"), cenaEscura, vidroPorFundo.escura],
            [t("Photo", "Foto"), cenaFoto, vidroPorFundo.foto],
          ] as [string, CenaDeTeste, ConfigVidro | null][]).map(([nome, cena, cfg]) => (
            <ItemDaGrade key={nome}>
              <Rotulo>{nome}</Rotulo>
              <CenaDeTesteCtx.Provider value={cena}>
                <CenaDoVidro className="h-full p-4 sm:p-5">
                  {cfg
                    ? <GlassTestCard compact {...cfg} className="h-full" title={nome} subtitle={propsDoVidro(cfg)} />
                    : <p className="rounded-md bg-card p-4 text-body-sm text-foreground">{t("No approved glass on this background in the current theme: use a solid card.", "Sem vidro aprovado neste fundo no tema atual: use card sólido.")}</p>}
                </CenaDoVidro>
              </CenaDeTesteCtx.Provider>
            </ItemDaGrade>
          ))}
        </GradeDeCards>
      </section>

      <section id="card-glass-conteudo" className="scroll-mt-32">
        <SectionHeader
          title={t("Glass with content", "Vidro com conteúdo")}
          description={t("Number in focus, whole clickable card with lift on hover, and call to action with a button, all with an approved glass. Same anatomy, border and radius rules as the solid card.", "Número em destaque, card inteiro clicável com elevação no hover e chamada com botão, todos com um vidro aprovado. Mesmas regras de anatomia, borda e raio do card sólido.")}
        />
        {vidroConteudo ? (
          <>
          <Rotulo><span className="font-mono normal-case tracking-normal">{propsDoVidro(vidroConteudo)}</span></Rotulo>
          <CenaDeTesteCtx.Provider value={cenaPadrao}>
            <CenaDoVidro>
              <GradeDeCards className="gap-5 md:grid-cols-3">
                <GlassCard {...vidroConteudo}>
                  <p className={`text-caption font-semibold uppercase tracking-[0.08em] ${corSub(vidroConteudo)}`}>{"Peças salvas esta semana"}</p>
                  <p className={`${display} mt-2 text-display-md font-bold leading-none tracking-[-0.03em]`}>128</p>
                  <p className={`mt-2 text-body-sm ${corSub(vidroConteudo)}`}>{"+24% em relação à semana passada"}</p>
                </GlassCard>
                <GlassCard {...vidroConteudo} interactive tabIndex={0} role="link">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={`inline-flex items-center gap-1 text-caption font-semibold uppercase tracking-[0.08em] ${corSub(vidroConteudo)}`}><MapPin className="h-3 w-3" aria-hidden /> {"Brechó · 1,2 km"}</p>
                      <p className={`${display} mt-2 text-subtitle font-semibold tracking-[-0.01em]`}>Garimpo da Lu</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                  </div>
                  <p className={`mt-2 text-body-sm leading-relaxed ${corSub(vidroConteudo)}`}>{"Vintage, jeans e acessórios. Aberto até as 19h."}</p>
                  <div className="mt-4"><AvatarCircles size="sm" numPeople={12} avatarUrls={[1, 2, 3].map(i => ({ imageUrl: `${import.meta.env.BASE_URL}avatares/avatar-${i}.svg`, profileUrl: "#card-glass-conteudo", name: `Pessoa ${i}` }))} /></div>
                </GlassCard>
                <GlassCard {...vidroConteudo}>
                  <p className="text-caption font-semibold uppercase tracking-[0.08em] text-[var(--primary-text,var(--primary))]">{"Para quem procura"}</p>
                  <p className={`${display} mt-2 text-subtitle font-semibold tracking-[-0.01em]`}>{"Encontre por foto"}</p>
                  <p className={`mt-2 text-body-sm leading-relaxed ${corSub(vidroConteudo)}`}>{"Tire uma foto da peça e veja quem vende perto de você."}</p>
                  <Button className="mt-4 w-full rounded-full">{"Buscar por foto"}</Button>
                </GlassCard>
              </GradeDeCards>
            </CenaDoVidro>
          </CenaDeTesteCtx.Provider>
          </>
        ) : (
          <p className="text-body-sm text-muted-foreground">{t("No approved glass for content in the current theme.", "Sem vidro aprovado para conteúdo no tema atual.")}</p>
        )}
      </section>

      <section id="card-glass-escuro" className="scroll-mt-32">
        <SectionHeader
          title={t("Glass in the dark theme (panel)", "Vidro no tema escuro (painel)")}
          description={t(
            "O padrão de card das páginas escuras (como uma página para parceiros): o mesmo vidro as the concept panel of the hero, over diffuse brand lights. Boxes inside the glass are outlined: no gray fill, only a light border.",
            "O padrão de card das páginas escuras (como uma página para parceiros): o mesmo vidro do painel conceitual do hero, sobre luzes difusas nas cores da marca. As caixas dentro do vidro são vazadas: sem preenchimento cinza, só borda clara.",
          )}
        />
        <div className="space-y-6">
          <div className="dark relative isolate overflow-x-clip rounded-xl bg-[var(--graphite-950)] p-6 text-foreground sm:p-10">
            <LuzesDifusas variante="esquerda" />
            <GradeDeCards className="gap-5 lg:grid-cols-[1.2fr_1fr]">
              <GlassCard finish="painel" tone="escura" className="rounded-xl">
                <p className="m-0 text-label font-semibold uppercase tracking-[0.08em] text-primary-text">{"Procura"}</p>
                <p className={`${display} m-0 mt-2 text-h3 font-bold leading-tight tracking-[-0.02em] text-white`}>{"Seu próximo cliente já sabe o que procura."}</p>
                <p className="m-0 mt-3 text-body leading-relaxed text-white/70">{"Caixas internas vazadas: só a borda clara, sem fundo cinza."}</p>
                <div className="mt-5 flex h-12 items-center gap-2 rounded-md border border-white/15 px-3 text-body-sm text-white">
                  <Search className="h-4 w-4 text-primary-text" aria-hidden /> {"Vestido midi floral rosa"}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-md border border-white/12 p-3 text-body-sm">
                  <span className="text-white">{"Vestido Ana Rosa"}<span className="block text-label text-white/70">{"For Ladies · R$ 329,90"}</span></span>
                  <ChevronRight className="h-4 w-4 text-white/70" aria-hidden />
                </div>
                <p className="m-0 mt-4 text-caption font-mono text-white/60">{'finish="painel" tone="escura"'}</p>
              </GlassCard>
              <GlassCard finish="painel" tone="escura" className="flex items-center gap-5 rounded-xl">
                <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--primary-muted)] text-primary-text"><Store className="h-6 w-6" /></span>
                <div>
                  <p className={`${display} m-0 text-h4 font-bold leading-snug tracking-[-0.015em] text-white`}>{"Uma identidade que representa sua loja."}</p>
                  <p className="m-0 mt-2 text-body-sm leading-relaxed text-white/70">{"Card de benefício no mesmo vidro, com ícone em base rosa clara."}</p>
                </div>
              </GlassCard>
            </GradeDeCards>
          </div>
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { GlassCard } from "@/app/components/ui/glass-card";
import { LuzesDifusas } from "@/app/components/ui/luzes-difusas";

<section className="relative isolate overflow-x-clip">
  <LuzesDifusas variante="esquerda" />          {/* "hero" com dissolver no hero; alterne "direita" */}
  <GlassCard finish="painel" tone="escura">
    <div className="rounded-md border border-white/15">…</div>   {/* caixa vazada */}
  </GlassCard>
</section>`}</code></pre>
          <TokenTable groups={[{
            group: t("Dark theme glass", "Vidro do tema escuro"),
            tokens: [
              { name: "finish painel", description: t("Card of dark pages", "Card das páginas escuras"), light: "graphite-950 55% · blur 8 px · border white 12% · shadow-xl" },
              { name: "luzes-difusas", description: t("Lights behind the section", "Luzes atrás da seção"), light: "primary 25% · violet 18% · pink-700 30% · blur-3xl" },
              { name: "caixa vazada", description: t("Boxes inside the glass", "Caixas dentro do vidro"), light: "transparent · border white 12–15%" },
            ],
          }]} />
        </div>
      </section>

      <Parte id="card-testar" numero={t("Part 2 · Visual models", "Parte 2 · Modelos visuais")} titulo={t("Test the glass", "Testar o vidro")} texto={t("A workbench, not a recommendation: combine finish, tone, opacity, blur and background, and read the contrast check of each card. Combinations that fail show an alert.", "Uma bancada de teste, não uma recomendação: combine acabamento, tom, opacidade, desfoque e fundo, e leia a conferência de contraste de cada card. Combinações que falham mostram um alerta.")} />

      <section id="card-glass-teste" className="scroll-mt-32">
        <GlassFinishPicker />
      </section>

      <Parte id="card-parte-tipos" numero={t("Part 3", "Parte 3")} titulo={t("Card types", "Tipos de card")} texto={t("The application scenarios: each type has its own anatomy and a ready-made component when it exists.", "Os cenários de aplicação: cada tipo tem a sua anatomia e um componente pronto quando existe.")} />

      <section id="card-variants" className="scroll-mt-32">
        <SectionHeader
          title={t("With and without photo, with and without button", "Com e sem foto, com e sem botão")}
          description={t("Choose by content and behaviour, not decoration. A photo only when it adds context; a button only when there is an action.", "Escolha pelo conteúdo e pelo comportamento, não pela decoração. Foto só quando adiciona contexto; botão só quando há uma ação.")}
        />
        <GradeDeCards className="gap-4 md:grid-cols-2">
          <ItemDaGrade>
            <Rotulo>{t("No photo, no button", "Sem foto, sem botão")}</Rotulo>
            <SpecCard title={t("Information", "Informação")} description={t("For grouped information to read, with no action.", "Para informações agrupadas para leitura, sem ação.")}>
              <p className="text-body-sm leading-relaxed text-muted-foreground">{t("Keep the content focused and let the surrounding layout define its width.", "Mantenha o conteúdo focado e deixe o layout ao redor definir sua largura.")}</p>
            </SpecCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("No photo, with button", "Sem foto, com botão")}</Rotulo>
            <SpecCard title={t("Task", "Tarefa")} description={t("For one clear action related to the content.", "Para uma ação clara relacionada ao conteúdo.")} footer={<Button size="sm">{t("Continue", "Continuar")}<ChevronRight /></Button>}>
              <p className="text-body-sm leading-relaxed text-muted-foreground">{t("The button goes in the footer, aligned with the content.", "O botão fica no rodapé, alinhado ao conteúdo.")}</p>
            </SpecCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("With photo, no button (whole card clickable)", "Com foto, sem botão (card inteiro clicável)")}</Rotulo>
            <a href="#card-variants" onClick={e => e.preventDefault()} className="group flex flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0">
              <Card className="flex-1 gap-0 overflow-hidden rounded-lg border-border transition-all group-hover:-translate-y-0.5 group-hover:border-[var(--border-strong)] group-hover:shadow-[var(--shadow-md)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <img src={FOTO.src} alt="" className="h-32 w-full object-cover" />
                <CardHeader className="pb-6 pt-5">
                  <CardTitle className={`${display} flex items-center justify-between gap-2 text-body font-semibold`}>{"Garimpo da Lu"} <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden /></CardTitle>
                  <CardDescription>{t("The whole surface is the link; there is no other control inside.", "A superfície inteira é o link; não há outro controle dentro.")}</CardDescription>
                </CardHeader>
              </Card>
            </a>
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("With photo and button", "Com foto e botão")}</Rotulo>
            <Card className="gap-0 overflow-hidden rounded-lg border-border">
              <img src={FOTO.src} alt={bi(FOTO.alt)} className="h-32 w-full object-cover" />
              <CardHeader className="pt-5">
                <CardTitle className={`${display} text-body font-semibold`}>{t("Media card", "Card com mídia")}</CardTitle>
                <CardDescription>{t("Use meaningful imagery that adds context.", "Use imagens relevantes que adicionem contexto.")}</CardDescription>
              </CardHeader>
              <CardFooter className="pt-5"><Button variant="outline" size="sm">{t("Learn more", "Saiba mais")}</Button></CardFooter>
            </Card>
          </ItemDaGrade>
          <div className="md:col-span-2">
            <Rotulo>{t("Compact", "Compacto")}</Rotulo>
            <Card className="gap-3 border-border px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <CardTitle className={`${display} text-body-sm font-semibold`}>{t("Compact card", "Card compacto")}</CardTitle>
                  <CardDescription className="truncate text-label">{t("Dense lists and secondary information.", "Listas densas e informações secundárias.")}</CardDescription>
                </div>
                <Button variant="ghost" size="sm">{t("Open", "Abrir")}</Button>
              </div>
            </Card>
          </div>
        </GradeDeCards>
      </section>

      <section id="card-partner" className="scroll-mt-32">
        <SectionHeader title={t("Ready-made component: partner invitation card", "Componente pronto: card de convite ao parceiro")} description={t('Convite ao lojista para criar o perfil da loja: selo, título com destaque, benefício em uma frase, ação principal e link secundário. Vertical para colunas e fim de página; horizontal para faixas entre seções.', 'Convite ao lojista para criar o perfil da loja: selo, título com destaque, benefício em uma frase, ação principal e link secundário. Vertical para colunas e fim de página; horizontal para faixas entre seções.')} />
        <div className="space-y-8">
          <div>
            <SubTitle>{t("Vertical — sizes S, M and L", "Vertical — tamanhos P, M e G")}</SubTitle>
            <GradeDeCards className="gap-5 md:grid-cols-[2fr_3fr]">
              <PartnerCard size="p" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
              <PartnerCard size="m" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
            </GradeDeCards>
            <div className="mt-5 max-w-[600px]">
              <PartnerCard size="g" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
            </div>
          </div>
        <div>
          <SubTitle>{t("With numbers and the pink outline action", "Com números e a ação de contorno rosa")}</SubTitle>
          <GradeDeCards className="gap-5 md:grid-cols-3">
            <ItemDaGrade>
              <Rotulo>{t("Pink outline (default of this model)", "Contorno rosa (o padrão deste modelo)")}</Rotulo>
              <PartnerCard size="p" visual={<Store aria-hidden />} title="A **Região 5** é a que tem mais lojas." numeros={[{ valor: "240", rotulo: "lojas" }, { valor: "+12", rotulo: "novas lojas", destaque: true }]} cta={{ label: "Conferir lojas da região", href: "#", variante: "contorno-marca" }} divisorDaAcao={false} />
            </ItemDaGrade>
            <ItemDaGrade>
              <Rotulo>{t("Grey outline (neutral action)", "Contorno cinza (ação neutra)")}</Rotulo>
              <PartnerCard size="p" visual={<Store aria-hidden />} title="A **Região 5** é a que tem mais lojas." numeros={[{ valor: "240", rotulo: "lojas" }, { valor: "+12", rotulo: "novas lojas", destaque: true }]} cta={{ label: "Ver detalhes", href: "#", variante: "secundaria" }} divisorDaAcao={false} />
            </ItemDaGrade>
            <ItemDaGrade>
              <Rotulo>{t("Disabled", "Desabilitado")}</Rotulo>
              <PartnerCard size="p" visual={<Store aria-hidden />} title="A **Região 5** é a que tem mais lojas." numeros={[{ valor: "240", rotulo: "lojas" }, { valor: "+0", rotulo: "novas lojas" }]} cta={{ label: "Conferir lojas da região", variante: "contorno-marca", desabilitado: true }} divisorDaAcao={false} />
            </ItemDaGrade>
          </GradeDeCards>
          <div className="mt-5 max-w-[390px]">
            <Rotulo>{t("Compact format (narrow screens): the whole card is the action", "Formato enxuto (telas estreitas): o card inteiro é a ação")}</Rotulo>
            <PartnerCard formato="enxuto" visual={<Store aria-hidden />} title="A **Região 5** é a que tem mais lojas" cta={{ label: "Ver a região no mapa", onClick: () => {} }} />
          </div>
          <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-body-sm text-muted-foreground">
            <li>{t("formato=\"enxuto\": horizontal and short, for narrow screens: icon on the brand base, the title in up to two lines (the highlight in the brand colour) and the chevron; the whole card is the link (cta.href) or the button (cta.onClick), with hover (border and shadow xs), keyboard focus ring and a light press. No eyebrow, description, numbers or button. The name read is the title plus cta.label.", "formato=\"enxuto\": horizontal e curto, para telas estreitas: ícone na base da marca, o título em até duas linhas (o destaque na cor da marca) e a seta; o card inteiro é o link (cta.href) ou o botão (cta.onClick), com hover (borda e sombra xs), anel de foco do teclado e um leve afundar no toque. Sem selo, descrição, números nem botão. O nome lido é o título mais o cta.label.")}</li>
            <li>{t("numeros: two or three big numbers side by side, with a divider and the label below; destaque paints the number in the brand tone (large text only).", "numeros: dois ou três números grandes lado a lado, com divisória e o rótulo embaixo; destaque pinta o número no tom do lenço (só texto grande).")}</li>
            <li>{t("cta.variante \"contorno-marca\": the action of this card when it highlights a number or a place and another filled action is already in the same area (for example, the selected-region card of a map). Border and text in --primary-text (6.4:1 on white; pink-300 in the dark theme), transparent background; hover with the primary at 6% in the background, touch at 12%; keyboard focus with the DS ring; disabled is the DS disabled button.", "cta.variante \"contorno-marca\": a ação deste card quando ele destaca um número ou um lugar e outra ação cheia já está na mesma área (por exemplo, o cartão da região escolhida de um mapa). Borda e texto em --primary-text (6,4:1 sobre o branco; pink-300 no tema escuro), fundo transparente; hover com a primária a 6% no fundo, toque a 12%; foco do teclado com o anel do DS; desabilitado é o botão desabilitado do DS.")}</li>
            <li>{t("Pink or grey: pink when the action continues the highlight (\"check the stores of this region\"); grey (\"secundaria\") for a neutral action that should not compete with the brand. Filled (\"principal\") only when the card is the only call to action of the area.", "Rosa ou cinza: rosa quando a ação continua o destaque (\"conferir as lojas desta região\"); cinza (\"secundaria\") para uma ação neutra, que não deve competir com a marca. Cheia (\"principal\") só quando o card é a única chamada da área.")}</li>
            <li>{t("divisorDaAcao={false}: no line above the action (short card; the spacing already separates it).", "divisorDaAcao={false}: sem a linha acima da ação (card curto; o respiro já separa a ação).")}</li>
          </ul>
        </div>
          <div>
            <SubTitle>{t("Horizontal — sizes S, M and L", "Horizontal — tamanhos P, M e G")}</SubTitle>
            <div className="space-y-5">
              <PartnerCard orientation="horizontal" size="p" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
              <PartnerCard orientation="horizontal" size="m" surface="tint" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
              <PartnerCard orientation="horizontal" size="g" surface="dark" eyebrow="Para quem vende" title="Seja encontrado por quem já **procura o que você vende**." description="Crie o perfil da sua loja ou brechó, cadastre suas peças e apareça na busca de quem já tem intenção de compra. Nada é publicado sem a sua confirmação." cta={{ label: "Cadastrar loja", href: "#" }} secondary={{ label: "Como funciona", href: "#" }} visual={<Store />} />
            </div>
          </div>
          <GradeDeCards className="gap-4 md:grid-cols-3">
            {[
              [t("Sizes", "Tamanhos"), t("S: sidebars and lists (title 18 px). M: content columns (24–28 px). L: page ends and landing bands (32–40 px).", "P: barras laterais e listas (título 18 px). M: colunas de conteúdo (24–28 px). G: fim de página e faixas de landing (32–40 px).")],
              [t("Surfaces", "Superfícies"), t("card (default), tint (support surface) and dark (graphite, for contrast bands). The primary glow in the corner echoes the hero background.", "card (padrão), tint (superfície de apoio) e dark (grafite, para faixas de contraste). O brilho primário no canto ecoa o fundo do hero.")],
              [t("Content", "Conteúdo"), t("One headline with one highlight, one benefit sentence, one primary action (verb first) and at most one secondary link.", "Um título com um destaque, uma frase de benefício, uma ação principal (verbo primeiro) e no máximo um link secundário.")],
            ].map(([a, b]) => (
              <div key={a} className="rounded-lg border border-border bg-card p-4"><p className="mb-1 text-body-sm font-semibold text-foreground">{a}</p><p className="text-body-sm leading-relaxed text-muted-foreground">{b}</p></div>
            ))}
          </GradeDeCards>
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { PartnerCard } from "@/app/components/ui/partner-card";
<PartnerCard orientation="horizontal" size="m" eyebrow="…" title="… **destaque** …" description="…" cta={{ label: "…", href: "/…" }} />
<PartnerCard size="p" visual={<Store />} title="… **destaque** …" numeros={[{ valor: "240", rotulo: "lojas" }, { valor: "+12", rotulo: "novas", destaque: true }]}
  cta={{ label: "…", href: "/…", variante: "contorno-marca" }} divisorDaAcao={false} />`}</code></pre>
          <ContornoRosaNoConvite marca="fl" />
        </div>
      </section>

      <SecaoCardDePublicacao marca="fl" foto={FOTO.src} alt={bi(FOTO.alt)} />

      <SecaoCardDePromocao marca="fl" foto={FOTO.src} alt={bi(FOTO.alt)} />

      <SecaoCardDePerfilDaLoja foto={FOTO.src} alt={bi(FOTO.alt)} />

      <section id="card-produto" className="scroll-mt-32">
        <SectionHeader
          title={t("Product card", "Card de peça")}
          description={t(
            "The piece card used in search results, favorites and the store's showcase. Built from the system's Card anatomy (surface, border, radius and shadow tokens), the default Button for the main action, the Selo for the \"Novo\" tag and the fashion icons as image placeholder. The favorite is a toggle button with an accessible state; stock, scarcity and last update always combine icon and text.",
            "O card de peça usado nos resultados da busca, nos favoritos e na vitrine da loja. Montado com a anatomia do Card do sistema (tokens de superfície, borda, raio e sombra), o Button padrão na ação principal, o Selo na tag \"Novo\" e os ícones de moda como marcador de imagem. O favorito é um botão de alternância com estado acessível; estoque, escassez e última atualização combinam sempre ícone e texto.",
          )}
        />
        <div className="space-y-8">
          <div>
            <GradeDeCards className="gap-5 sm:grid-cols-2 max-w-[760px]">
              <ProductCard nome="Jaqueta biker em couro" loja="Noir Avenue" estilo="Rock chic" preco={329} novo icone="jaqueta" favorito estoque={{ quantidade: 2, atualizadoHa: "há 2 h" }} cta={{ href: "#card-produto" }} />
              <ProductCard nome="Calça jeans wide leg" loja="Movimento Livre" estilo="Casual" preco={189.9} novo icone="calca" estoque={{ quantidade: 8, atualizadoHa: "há 1 dia" }} cta={{ href: "#card-produto" }} />
            </GradeDeCards>
          </div>
          <div>
            <SubTitle>{t("Variations", "Variações")}</SubTitle>
            <GradeDeCards className="gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-[1000px]">
              <ProductCard nome="Vestido midi floral com mangas bufantes e cinto de amarrar" loja="Casa Flor" estilo="Romântico" preco={259} icone="vestido" estoque={{ quantidade: 1, atualizadoHa: "há 3 h" }} cta={{ href: "#card-produto" }} />
              <ProductCard nome="Tênis branco minimal" loja="Passo Certo" preco={349.9} icone="tenis" estoque={{ quantidade: 0, atualizadoHa: "há 5 dias" }} cta={{ href: "#card-produto" }} />
              <ProductCard nome="Saia plissada" loja="Brechó da Lu" estilo="Vintage" preco={89} precoAntigo={129} novo icone="saia" favorito estoque={{ quantidade: 12, atualizadoHa: "há 20 min" }} cta={{ href: "#card-produto" }} />
            </GradeDeCards>
            <p className="mt-2 text-label text-muted-foreground">{t("Left to right: last piece and a long name clamped to two lines; sold out (black and white, only the favorite and the \"Avise-me\" button in color); favorited with a discount (old price struck through above the current one, -31% beside it).", "Da esquerda para a direita: última peça e nome longo cortado em duas linhas; esgotada (preto e branco, só o favorito e o botão \"Avise-me\" coloridos); favoritada com desconto (preço antigo riscado acima do atual, -31% ao lado).")}</p>
          </div>
          <div>
            <SubTitle>{t("Horizontal", "Horizontal")}</SubTitle>
            <GradeDeCards className="gap-4 lg:grid-cols-2 max-w-[1000px]">
              <ProductCard orientation="horizontal" nome="Jaqueta biker em couro" loja="Noir Avenue" estilo="Rock chic" preco={329} novo icone="jaqueta" favorito estoque={{ quantidade: 2, atualizadoHa: "há 2 h" }} cta={{ href: "#card-produto" }} />
              <ProductCard orientation="horizontal" nome="Tênis branco minimal" loja="Passo Certo" preco={349.9} icone="tenis" estoque={{ quantidade: 0, atualizadoHa: "há 5 dias" }} cta={{ href: "#card-produto" }} />
              <ProductCard orientation="horizontal" compacto nome="Calça jeans wide leg" loja="Movimento Livre" estilo="Casual" preco={189.9} precoAntigo={249.9} novo icone="calca" estoque={{ quantidade: 8, atualizadoHa: "há 1 dia" }} cta={{ href: "#card-produto" }} />
              <ProductCard orientation="horizontal" compacto nome="Vestido midi floral com mangas bufantes e cinto de amarrar" loja="Casa Flor" estilo="Romântico" preco={259} icone="vestido" estoque={{ quantidade: 1, atualizadoHa: "há 3 h" }} cta={{ href: "#card-produto" }} />
            </GradeDeCards>
            <p className="mt-2 text-label text-muted-foreground">{t("Image on the left, 2/5 of the width (1/3 compact), between 112 and 192 px, on the whole height; content on the right with no gaps between price and stock; actions at the bottom. For result lists, favorites in list view and the store's piece list. Second row: compact density.", "Imagem à esquerda, com 2/5 da largura (1/3 no compacto), entre 112 e 192 px, na altura inteira; conteúdo à direita sem sobras entre o preço e o estoque; ações embaixo. Para listas de resultados, favoritos em lista e a lista de peças da loja. Segunda linha: densidade compacta.")}</p>
          </div>
          <div>
            <SubTitle>{t("Peça sugerida", "Peça sugerida")}</SubTitle>
            <GradeDeCards className="gap-4 lg:grid-cols-2 max-w-[1000px]">
              <ProductCard orientation="horizontal" compacto mostrarFavorito={false} destaque="A mais parecida" nome="Vestido midi verde de linho" loja="Casa Flor · Centro" preco={189.9} icone="vestido" descricao="Vestido midi verde, de linho, como você pediu." estoque={{ quantidade: 1, atualizadoHa: "", poucasAte: 0, texto: "Tamanho M", legenda: "Publicada há 2 dias" }} cta={{ href: "#card-produto", label: "Falar com a loja", icone: <MessageCircle aria-hidden /> }} />
              <ProductCard orientation="horizontal" compacto mostrarFavorito={false} nome="Vestido verde longo com fenda lateral" loja="Brechó da Lu · Jardim" preco={199} precoAntigo={250} icone="vestido" estoque={{ quantidade: 1, atualizadoHa: "", poucasAte: 0, texto: "Tamanhos P, M e G", legenda: "Publicada há 5 dias" }} cta={null} />
            </GradeDeCards>
            <p className="mt-2 text-label text-muted-foreground">{t("Numa lista de peças parecidas com um pedido. À esquerda: a etiqueta de destaque (destaque), que na horizontal fica acima do nome, a frase que explica a sugestão (descricao, até 3 linhas) e a ação. À direita: sem ação (cta={null}), quando não há o que fazer com a peça; o card fica sem divisor.", "Numa lista de peças parecidas com um pedido. À esquerda: a etiqueta de destaque (destaque), que na horizontal fica acima do nome, a frase que explica a sugestão (descricao, até 3 linhas) e a ação. À direita: sem ação (cta={null}), quando não há o que fazer com a peça; o card fica sem divisor.")}</p>
          </div>
          <GradeDeCards className="gap-5 lg:grid-cols-2 [&>*]:min-w-0">
            <DataTable
              head={[t("Element", "Elemento"), t("Rule", "Regra")]}
              rows={[
                [t("Orientation", "Orientação"), t("Vertical (default) for grids; horizontal for lists. Same content and rules in both; in the horizontal the scarcity tag moves from the image to the top of the content.", "Vertical (padrão) para grades; horizontal para listas. Mesmo conteúdo e mesmas regras nas duas; na horizontal a tag de escassez sai da imagem e vai para o topo do conteúdo.")],
                [t("Image", "Imagem"), t("Square (1:1) over --surface-tint; object-fit cover. Without a photo, the fashion icon of the category (IconeModa) in the primary text color.", "Quadrada (1:1) sobre --surface-tint; object-fit cover. Sem foto, o ícone de moda da categoria (IconeModa) na cor primária de texto.")],
                [t("Favorite", "Favorito"), t("Round 40 px button over the image, top right; aria-pressed and a label that names the piece; filled heart in primary when saved. It keeps its color on a sold-out card.", "Botão redondo de 40 px sobre a imagem, no canto superior direito; aria-pressed e rótulo que nomeia a peça; coração preenchido na primária quando salva. Mantém a cor no card esgotado.")],
                [t("\"Novo\" tag", "Tag \"Novo\""), t("Selo, size sm, primary tone, no dot, over the image in the bottom-left corner. Only for pieces registered in the last 7 days (product rule).", "Selo, tamanho sm, tom primário, sem ponto, sobre a imagem no canto inferior esquerdo. Só para peças cadastradas nos últimos 7 dias (regra do produto).")],
                [t("Title and store", "Título e loja"), t("Piece name (semibold) in at most two lines, with an ellipsis beyond that (the full name goes in the title attribute); store · style (muted) in one line.", "Nome da peça (semibold) em até duas linhas, com reticências a partir daí (o nome completo vai no atributo title); loja · estilo (muted) em uma linha.")],
                [t("Price", "Preço"), t("Formatted as BRL by the component (pt-BR). Bold, 22 px. With precoAntigo: old price struck through in the primary color above the current one, and a \"-N%\" pill beside the current price with the percentage calculated by the component (\"De … por …\" for screen readers).", "Formatado em reais pelo componente (pt-BR). Bold, 22 px. Com precoAntigo: preço antigo riscado na cor primária acima do atual, e a pílula \"-N%\" ao lado do preço atual com o percentual calculado pelo componente (\"De … por …\" para leitores de tela).")],
                [t("Action", "Ação"), t("Below the divider. Default Button (primary, pill) \"Ver peça\" with a chevron; sold out: outline button in the primary color \"Avise-me\" with a bell. Link when href is given, button otherwise.", "Abaixo do divisor. Button padrão (primária, pílula) \"Ver peça\" com chevron; esgotada: botão de contorno na primária \"Avise-me\" com sino. Link quando há href, botão caso contrário.")],
                [t("Destaque", "Destaque"), t("Etiqueta curta sobre a imagem, no canto inferior esquerdo, no lugar da \"Novo\" (a mesma EtiquetaComMarcador pequena); na horizontal, onde a imagem é estreita, ela fica no alto do conteúdo, acima do nome. Uma só por card, com no máximo três palavras (por exemplo, \"A mais parecida\").", "Etiqueta curta sobre a imagem, no canto inferior esquerdo, no lugar da \"Novo\" (a mesma EtiquetaComMarcador pequena); na horizontal, onde a imagem é estreita, ela fica no alto do conteúdo, acima do nome. Uma só por card, com no máximo três palavras (por exemplo, \"A mais parecida\").")],
                [t("Descrição", "Descrição"), t("Frase curta abaixo da loja, em 14 px na cor do texto, até 3 linhas (o resto termina em reticências). Explica a peça, por exemplo por que ela foi sugerida; não repete o nome nem o preço.", "Frase curta abaixo da loja, em 14 px na cor do texto, até 3 linhas (o resto termina em reticências). Explica a peça, por exemplo por que ela foi sugerida; não repete o nome nem o preço.")],
                [t("Sem ação", "Sem ação"), t("cta={null} tira a linha da ação e o divisor, para quando não há o que fazer com a peça (a loja não recebe mensagens, por exemplo). Nunca deixe um botão que não faz nada.", "cta={null} tira a linha da ação e o divisor, para quando não há o que fazer com a peça (a loja não recebe mensagens, por exemplo). Nunca deixe um botão que não faz nada.")],
                [t("Stock", "Estoque"), t("\"N disponíveis\" with a package icon (green when there are pieces; primary color when scarce); \"Sem peças no momento\" when zero: the image and texts turn black and white and the button reads \"Avise-me\" with a bell icon. \"Atualizado há …\" is always present. Below it, \"Atualizado há …\" with the relative time supplied by the product; both lines sit above the divider, and only the action sits below it. Icon + text, never only color.", "\"N disponíveis\" com ícone de pacote (verde quando há peças; na cor primária quando escasso); \"Sem peças no momento\" quando zero: imagem e textos ficam em preto e branco e o botão vira \"Avise-me\" com ícone de sino. \"Atualizado há …\" aparece sempre. Abaixo, \"Atualizado há …\" com o tempo relativo informado pelo produto; as duas linhas ficam acima do divisor, e só a ação fica abaixo dele. Ícone + texto, nunca só cor.")],
                [t("Scarcity tag", "Tag de escassez"), t("When quantity is 1 to 3 (poucasAte, default 3): primary-color tag with white text over the image, top left, \"Só N restantes\" or \"Última peça\", with a flame icon; the count in the stock row turns primary too. Zero shows \"Esgotada\" in neutral.", "Quando a quantidade é de 1 a 3 (poucasAte, padrão 3): tag na cor primária com texto branco sobre a imagem, no canto superior esquerdo, \"Só N restantes\" ou \"Última peça\", com ícone de chama; a contagem da linha de estoque também fica na primária. Zero mostra \"Esgotada\" em neutro.")],
              ]}
            />
            <div className="space-y-4">
              <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { ProductCard } from "@/app/components/ui/product-card";

<ProductCard
  nome="Jaqueta biker em couro" loja="Noir Avenue" estilo="Rock chic"
  preco={329} precoAntigo={449} novo
  imagem={{ src: "/fotos/jaqueta.jpg", alt: "Jaqueta biker em couro caramelo" }}
  favorito={false} onFavoritar={(v) => salvar(id, v)}
  estoque={{ quantidade: 2, poucasAte: 3, atualizadoHa: "há 2 h" }}
  cta={{ href: "/pecas/123" }}
/>

<ProductCard orientation="horizontal" compacto … />`}</code></pre>
            </div>
          </GradeDeCards>
        </div>
      </section>

      <section id="card-plano" className="scroll-mt-32">
        <SectionHeader
          title="Card de plano"
          description="Mostra o plano atual da loja no menu do painel, com o mesmo nome e preço da página de planos (por exemplo, Inicial, Profissional ou Completo), e leva para a gestão do plano."
        />
        <div className="space-y-5">
          <div>
            <GradeDeCards className="gap-5 sm:grid-cols-2 lg:max-w-3xl data-[layout=lista]:*:max-w-sm">
              <ItemDaGrade>
                <RotuloVariante nome="Completo" prop="padrão" />
                <CardDePlano plano="Plano Profissional" preco="R$ 99" descricao="Os recursos do plano (texto de exemplo)." />
              </ItemDaGrade>
              <ItemDaGrade>
                <RotuloVariante nome="Compacto" prop="compacto" />
                <CardDePlano compacto plano="Plano Profissional" preco="R$ 99" />
              </ItemDaGrade>
            </GradeDeCards>
          </div>
        </div>
      </section>

      <section id="card-dica" className="scroll-mt-32">
        <SectionHeader
          title="Card de dica"
          description="Dicas curtas para a loja vender mais, uma por vez, que a pessoa passa no próprio ritmo e pode fechar."
        />
        <div className="space-y-5">
          <div>
            <div className="min-w-0 max-w-2xl">
              <DemoCarrosselDeDicas />
            </div>
          </div>
        </div>
      </section>

      <section id="card-mostrar-mais" className="scroll-mt-32">
        <SectionHeader
          title="Card com Mostrar mais"
          description="Card com muitos itens não tem rolagem por dentro (prende a roda do mouse e dificulta rolar a página). Mostra o que cabe, com um degradê, e Mostrar mais abre uma janela com tudo; quando o conteúdo é muito grande, leva para outra tela (onMostrarMais). O botão só aparece quando sobra conteúdo."
        />
        <GradeDeCards className="max-w-4xl gap-4 @container md:grid-cols-2">
          <CardDoPainel icone={<Lightbulb />} titulo="Atividade recente" descricao="Exemplo com 12 itens.">
            <ConteudoRecolhivel altura="max-h-[14rem]" titulo="Atividade recente">
              <ul className="divide-y divide-border">
                {Array.from({ length: 12 }, (_, i) => (
                  <li key={i} className="py-2 text-body-sm text-foreground">Peça {i + 1} atualizada <span className="text-muted-foreground">· há {i + 1} h</span></li>
                ))}
              </ul>
            </ConteudoRecolhivel>
          </CardDoPainel>
          <CardDoPainel icone={<Lightbulb />} titulo="Poucos itens" descricao="Tudo cabe: sem botão.">
            <ConteudoRecolhivel altura="max-h-[14rem]">
              <ul className="divide-y divide-border">
                {["Peça 1 atualizada", "Peça 2 atualizada"].map((t) => <li key={t} className="py-2 text-body-sm text-foreground">{t}</li>)}
              </ul>
            </ConteudoRecolhivel>
          </CardDoPainel>
        </GradeDeCards>
      </section>

      <section id="faixa-beneficios" className="scroll-mt-32">
        <SectionHeader
          title="Faixa de benefícios"
          description="Faixa de largura total que resume, em poucas palavras, o que a loja ganha com a plataforma."
        />
        <div className="space-y-5">
          <div className="@container">
            <FaixaDeBeneficios
              icone={<Sparkles />}
              titulo="Mais visibilidade, mais oportunidades."
              texto="Suas peças aparecem para quem procura o seu estilo."
              beneficios={[
                { icone: <Search />, rotulo: "Descoberta de peças" },
                { icone: <MapPin />, rotulo: "Clientes da sua região" },
                { icone: <Zap />, rotulo: "Gestão simples" },
                { icone: <TrendingUp />, rotulo: "Mais oportunidades de venda" },
              ]}
            />
          </div>
        </div>
      </section>

      <SecaoCardsComGrafico marca="fl" />

      <Parte id="card-parte-estados" numero={t("Part 4", "Parte 4")} titulo={t("States", "Estados")} texto={t("What can happen to a card: resting, hover, focus, selected, loading and disabled.", "O que pode acontecer com um card: parado, hover, foco, selecionado, carregando e desabilitado.")} />

      <section id="card-states" className="scroll-mt-32">
        <SectionHeader
          title={t("States", "Estados")}
          description={t("Only cards with a clear action look interactive. Selection stays visible without relying on colour alone; while content loads, the card keeps its shape.", "Só cards com uma ação clara parecem interativos. A seleção continua visível sem depender só de cor; enquanto o conteúdo carrega, o card mantém o formato.")}
        />
        <div className="space-y-6">
          <div>
            <Rotulo>{t("Selected", "Selecionado")}</Rotulo>
            <GradeDeCards className="sm:grid-cols-3 gap-3">
              {[0, 1, 2].map(index => {
                const isSelected = selected === index;
                const labels = [
                  [t("New", "Nova"), t("From stores and brands", "De lojas e marcas")],
                  [t("Second hand", "Segunda mão"), t("From thrift shops", "De brechós")],
                  [t("Either", "Tanto faz"), t("Show both", "Mostrar as duas")],
                ];
                return (
                  <Card key={index} className={`relative gap-4 transition-all ${molduraDoSelecionavel(isSelected)}`}>
                    {isSelected && <BrilhoDeSelecionado />}
                    <CardHeader>
                      <CardTitle className={`${display} text-body font-semibold flex items-center gap-2`}>
                        {labels[index][0]}
                        {isSelected && <Check className="h-4 w-4 text-primary" aria-label={t("Selected", "Selecionado")} />}
                      </CardTitle>
                      <CardDescription>{labels[index][1]}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      {/* Selecionado é contorno de 2 px (a espessura da borda do card) com check, fundo no rosa do selecionado (--primary-suave); só a ação principal da área é preenchida. */}
                      <Button
                        className={`w-full ${isSelected ? "border-2 border-primary bg-[var(--primary-suave)] text-primary-text hover:bg-[var(--primary-suave)] hover:text-primary-text" : ""}`}
                        variant="outline"
                        onClick={() => setSelected(index)}
                        aria-pressed={isSelected}
                      >
                        {isSelected && <Check aria-hidden />}
                        {isSelected ? t("Selected", "Selecionado") : t("Select", "Selecionar")}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </GradeDeCards>
          </div>
          <GradeDeCards className="gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <ItemDaGrade>
              <Rotulo>{t("Loading", "Carregando")}</Rotulo>
              <EsqueletoDoCard modelo="padrao" rotulo={t("Loading card", "Carregando card")} />
            </ItemDaGrade>
            <ItemDaGrade>
              <Rotulo>{t("Treatment by state", "Tratamento por estado")}</Rotulo>
              <DataTable
                head={[t("State", "Estado"), t("Treatment", "Tratamento")]}
                rows={[
                  [t("Resting", "Parado"), t("Rule of the background (see How to choose).", "Regra do fundo (veja Como escolher).")],
                  [t("Hover (clickable card)", "Hover (card clicável)"), t("Stronger border and medium shadow; may rise 2 px.", "Borda mais forte e sombra média; pode subir 2 px.")],
                  [t("Focus", "Foco"), t("Visible focus ring around the whole card.", "Anel de foco visível em volta do card inteiro.")],
                  [t("Selected", "Selecionado"), "Card branco com borda primária de 2 px e o brilho animado por cima (BrilhoDeSelecionado, de ui/shine-border, preset primaria; com menos movimento, só a borda parada); check no título; o botão vira contorno de 2 px na primária, a mesma espessura da borda, com “✓ Selecionado”, texto --primary-text e fundo no rosa do selecionado (--primary-suave; hover dos outros no cinza claro, --accent). Só a ação principal da área é preenchida. aria-pressed, ou role=\"radio\" quando a escolha é de um grupo. A borda é a moldura comum dos cards que se escolhem (molduraDoSelecionavel), a mesma do Cartão de escolha (Botões › Cartões de escolha), que é o componente pronto para escolha única num formulário."],
                  [t("Loading", "Carregando"), t("EsqueletoDoCard with the anatomy of the card that will appear, soft sheen (still with reduced motion) and aria-busy. See Loading, below.", "EsqueletoDoCard com a anatomia do card que vai aparecer, brilho suave (parado com menos movimento) e aria-busy. Veja Carregando, logo abaixo.")],
                ]}
              />
            </ItemDaGrade>
          </GradeDeCards>
        </div>
      </section>

      <SecaoCarregandoNoCard />

      <Parte id="card-parte-comportamentos" numero={t("Part 5", "Parte 5")} titulo={t("Behaviours", "Comportamentos")} texto={t("How cards adapt to the space: orientation, same height in the row and responsiveness.", "Como os cards se adaptam ao espaço: orientação, mesma altura na linha e responsividade.")} />

      <section id="card-orientacao" className="scroll-mt-32">
        <SectionHeader
          title={t("Vertical and horizontal", "Vertical e horizontal")}
          description={t("Vertical for grids of 2 to 4 columns; horizontal for lists and full-width bands. On phones, the horizontal card becomes vertical.", "Vertical para grids de 2 a 4 colunas; horizontal para listas e faixas de largura inteira. No celular, o card horizontal vira vertical.")}
        />
        <GradeDeCards className="gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <ItemDaGrade>
            <Rotulo>{t("Vertical", "Vertical")}</Rotulo>
            <Card orientacao="vertical" className="overflow-hidden rounded-lg border-border">
              <CardMidia><img src={FOTO.src} alt={bi(FOTO.alt)} /></CardMidia>
              <CardHeader>
                <CardTitle className={`${display} text-body font-semibold`}>{"Garimpo da Lu"}</CardTitle>
                <CardDescription>{"Vintage, jeans e acessórios. Aberto até as 19h."}</CardDescription>
              </CardHeader>
              <CardFooter><Button variant="outline" size="sm">{"Ver loja"}</Button></CardFooter>
            </Card>
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("Horizontal", "Horizontal")}</Rotulo>
            <Card orientacao="horizontal" className="overflow-hidden rounded-lg border-border">
              <CardMidia><img src={FOTO.src} alt={bi(FOTO.alt)} /></CardMidia>
              <CardHeader>
                <CardTitle className={`${display} text-body font-semibold`}>{"Garimpo da Lu"}</CardTitle>
                <CardDescription>{"Vintage, jeans e acessórios. Aberto até as 19h."}</CardDescription>
              </CardHeader>
              <CardFooter><Button variant="outline" size="sm">{"Ver loja"}</Button></CardFooter>
            </Card>
          </ItemDaGrade>
        </GradeDeCards>
        <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">{t("Same Card, same parts: orientacao=\"horizontal\" puts the CardMidia on the left and the header and content in the rest of the width; the footer goes below. With a photo, the photo takes the whole height of the card and the footer stays in the text column, so the divider never crosses the photo; with an icon, the footer takes the whole width. Inside a GradeDeCards that became a list, the Card turns horizontal on its own.", "O mesmo Card, as mesmas partes: orientacao=\"horizontal\" põe a CardMidia à esquerda e o cabeçalho e o conteúdo no resto da largura; o rodapé vai para baixo. Com foto, a foto ocupa a altura inteira do card e o rodapé fica na coluna do texto, então o divisor nunca atravessa a foto; com ícone, o rodapé ocupa a largura inteira. Dentro de uma GradeDeCards que virou lista, o Card fica horizontal sozinho.")}</p>
        <div className="mt-4">
          <Callout title={t("Card with an action: divider and the action on the right", "Card com ação: divisor e a ação à direita")}>
            <p>{t("In the horizontal card, the actions never form a column on the right, centred beside the content: the CardFooter becomes a row below the text, with the soft card divider on top and the buttons on the right. In any card, the action sits on the right or takes the whole width; on phones, two buttons share the line, side by side. See The action in the card, below.", "No card horizontal, as ações nunca formam uma coluna à direita, centrada ao lado do conteúdo: o CardFooter vira uma linha embaixo do texto, com o divisor suave do card em cima e os botões à direita. Em qualquer card, a ação fica à direita ou ocupa a largura toda; no celular, dois botões dividem a linha, lado a lado. Veja A ação no card, mais abaixo.")}</p>
          </Callout>
        </div>
      </section>

      <section id="card-mesma-altura" className="scroll-mt-32">
        <SectionHeader
          title={t("Same height, or one per row", "Mesma altura, ou um por linha")}
          description={t(
            "Cards side by side never have different heights. If the content is so different that one card would be left with a large empty vertical area, the cards become horizontal, one per row, and the card that was beside goes below. GradeDeCards does this on its own.",
            "Cards lado a lado nunca têm tamanhos diferentes. Se o conteúdo for tão diferente que um card ficaria com uma área vazia vertical grande, os cards passam a ser horizontais, um por linha, e o card que estava do lado vai para baixo. A GradeDeCards faz isso sozinha.",
          )}
        />
        <div className="space-y-6">
          <DemoMesmaAltura />
          {/* exemplos (não são cards): cada um com o selo Certo ou Errado */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-2">
            <ExemploDeAltura certo titulo={t("Similar content: side by side, same height, actions aligned at the bottom.", "Conteúdo parecido: lado a lado, mesma altura, ações alinhadas na base.")}>
              <GradeDeCards colunas={{ base: 1, sm: 2 }}>
                <CardDeExemplo titulo={t("Store profile", "Perfil da loja")} texto={t("Name, address and opening hours.", "Nome, endereço e horário.")} acao={t("Edit", "Editar")} />
                <CardDeExemplo titulo={t("Pieces", "Peças")} texto={t("Photos, sizes, prices and stock of each piece.", "Fotos, tamanhos, preços e estoque de cada peça.")} acao={t("Open", "Abrir")} />
              </GradeDeCards>
            </ExemploDeAltura>
            <ExemploDeAltura certo titulo={t("Very different content: horizontal cards, one per row, with the divider and the action in the bottom-right corner.", "Conteúdo muito diferente: cards horizontais, um por linha, com divisor e ação no canto inferior direito.")}>
              <GradeDeCards colunas={{ base: 1, sm: 2 }}>
                <CardDeExemplo titulo={t("Store profile", "Perfil da loja")} texto={t("Name, address and opening hours.", "Nome, endereço e horário.")} acao={t("Edit", "Editar")} />
                <CardDeExemplo titulo={t("Pieces", "Peças")} texto={t("Photos, sizes, prices and stock of each piece. Pieces without a photo or price do not appear in the search, so check the list every week: new pieces, sold pieces and pieces that came back to the store. When in doubt, update the stock.", "Fotos, tamanhos, preços e estoque de cada peça. Peças sem foto ou sem preço não aparecem na busca, então confira a lista toda semana: peças novas, vendidas e que voltaram para a loja. Na dúvida, atualize o estoque.")} acao={t("Open", "Abrir")} />
              </GradeDeCards>
            </ExemploDeAltura>
            <ExemploDeAltura certo={false} titulo={t("Different heights side by side.", "Alturas diferentes lado a lado.")}>
              <GradeDeCards data-cards-ignorar layout="grade" colunas={{ base: 1, sm: 2 }} className="items-start">
                <CardDeExemplo titulo={t("Store profile", "Perfil da loja")} texto={t("Name, address and opening hours.", "Nome, endereço e horário.")} acao={t("Edit", "Editar")} />
                <CardDeExemplo titulo={t("Pieces", "Peças")} texto={t("Photos, sizes, prices and stock of each piece, with the date of the last update.", "Fotos, tamanhos, preços e estoque de cada peça, com a data da última atualização.")} acao={t("Open", "Abrir")} />
              </GradeDeCards>
            </ExemploDeAltura>
            <ExemploDeAltura certo={false} titulo={t("Same height, but with a large empty area.", "Mesma altura, mas com uma área vazia grande.")}>
              <GradeDeCards data-cards-ignorar layout="grade" colunas={{ base: 1, sm: 2 }}>
                <CardDeExemplo titulo={t("Store profile", "Perfil da loja")} texto={t("Name, address and opening hours.", "Nome, endereço e horário.")} acao={t("Edit", "Editar")} />
                <CardDeExemplo titulo={t("Pieces", "Peças")} texto={t("Photos, sizes, prices and stock of each piece. Pieces without a photo or price do not appear in the search, so check the list every week: new pieces, sold pieces and pieces that came back to the store. When in doubt, update the stock.", "Fotos, tamanhos, preços e estoque de cada peça. Peças sem foto ou sem preço não aparecem na busca, então confira a lista toda semana: peças novas, vendidas e que voltaram para a loja. Na dúvida, atualize o estoque.")} acao={t("Open", "Abrir")} />
              </GradeDeCards>
            </ExemploDeAltura>
          </div>
          <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-5">
            <DataTable
              head={[t("Situation", "Situação"), t("Layout", "Layout")]}
              rows={[
                [t("Difference up to the limit", "Diferença até o limite"), t("Side by side; the grid stretches the cards to the same height and the footer goes to the bottom.", "Lado a lado; a grade estica os cards até a mesma altura e o rodapé desce para a base.")],
                [t(`Difference above ${LIMITE_DE_DIFERENCA.px} px`, `Diferença acima de ${LIMITE_DE_DIFERENCA.px} px`), t("One per row, horizontal cards.", "Um por linha, cards horizontais.")],
                [t("Difference above 1/3 of the tallest card (and at least 64 px)", "Diferença acima de 1/3 do card mais alto (e de pelo menos 64 px)"), t("One per row, horizontal cards.", "Um por linha, cards horizontais.")],
                [t("Card with an action (one per row)", "Card com ação (um por linha)"), t("Divider and the action on the right (see The action in the card).", "Divisor e a ação à direita (veja A ação no card).")],
                [t("Back to side by side", "Volta para lado a lado"), t("Only when the difference falls below 75% of the limit (90 px, or 1/4 and 48 px), so it does not flicker.", "Só quando a diferença cai abaixo de 75% do limite (90 px, ou 1/4 e 48 px), para não piscar.")],
                [t("One column (phone)", "Uma coluna (celular)"), t("Nothing changes: the cards are already one per row, vertical.", "Nada muda: os cards já ficam um por linha, na vertical.")],
              ]}
            />
            <Callout title={t("Why this limit", "Por que este limite")}>
              <p>{t(
                "120 px is about 5 lines of text: an empty area that shows in any card. One third catches small cards: in a 180 px indicator, 60 px empty already looks half empty. The 64 px floor avoids switching for differences the size of the card's own padding.",
                "120 px são cerca de 5 linhas de texto: uma área vazia que aparece em qualquer card. Um terço pega os cards pequenos: num indicador de 180 px, 60 px vazios já parecem pela metade. O piso de 64 px evita a troca por diferenças do tamanho do próprio respiro do card.",
              )}</p>
              <p className="mt-2">{t(
                "The grid measures again when the width or the content changes (ResizeObserver), before painting, and the switch fades in briefly; with reduced motion, without animation.",
                "A grade mede de novo quando a largura ou o conteúdo mudam (ResizeObserver), antes da pintura, e a troca entra com um esmaecimento curto; com \"menos movimento\", sem animação.",
              )}</p>
            </Callout>
          </GradeDeCards>
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { GradeDeCards, ItemDaGrade } from "@/app/components/ui/grade-de-cards";
import { Card, CardMidia, CardHeader, CardTitle, CardFooter } from "@/app/components/ui/card";

<GradeDeCards colunas={{ base: 1, md: 2, lg: 3 }}>      {/* ou larguraMinima={280} */}
  <Card>
    <CardMidia tipo="icone"><Search /></CardMidia>      {/* ou tipo="imagem" com <img> */}
    <CardHeader><CardTitle>…</CardTitle></CardHeader>
    <CardFooter><Button>…</Button></CardFooter>          {/* na base; no horizontal: divisor e botão no canto inferior direito */}
  </Card>
  <ItemDaGrade><Rotulo>…</Rotulo><Card>…</Card></ItemDaGrade>  {/* rótulo + card */}
</GradeDeCards>
// data-layout="grade" | "lista"; limiteDeDiferenca={{ px, proporcao, minimo }}; onLayoutChange; layout="grade" | "lista" fixa.
// Card, PartnerCard e ProductCard ficam horizontais sozinhos na lista (useOrientacaoDoCard); orientacao fixa a orientação.`}</code></pre>
        </div>
      </section>

      <SecaoResponsividadeDosCards marca="fl" />

      <Parte id="card-parte-animacoes" numero={t("Part 6", "Parte 6")} titulo={t("Animations", "Animações")} texto={t("Movement that helps to understand: entry, hover and highlight, always with the motion tokens and still with reduced motion.", "Movimento que ajuda a entender: entrada, hover e destaque, sempre com os tokens de movimento e parado com menos movimento.")} />

      <section id="card-animacao" className="scroll-mt-32">
        <SectionHeader
          title={t("Animation and where to apply it", "Animação e onde aplicar")}
          description={t("Cards are static by default. Animation goes on the card that needs attention, never on every card in a grid.", "Cards são estáticos por padrão. A animação vai no card que precisa de atenção, nunca em todos os cards de um grid.")}
        />
        <div className="space-y-8">
          <DataTable
            head={[t("Animation", "Animação"), t("Where to apply", "Onde aplicar"), t("How many", "Quantos")]}
            rows={[
              [t("Lift on hover", "Elevação no hover"), t("Whole clickable cards (lists of stores and pieces).", "Cards inteiros clicáveis (listas de lojas e de peças).")],
              [t("Wobble (3D tilt)", "Wobble (inclinação 3D)"), t("Recommended plan, premium feature or testimonial, on desktop.", "Plano recomendado, recurso premium ou depoimento, no desktop.")],
              [t("Shine Border", "Shine Border"), t("Recommended or premium card in a decision group.", "Card recomendado ou premium num grupo de decisão.")],
              [t("Canvas Reveal", "Canvas Reveal"), t("Feature or differentiator cards in exploration sections.", "Cards de funcionalidade ou diferencial em seções de exploração.")],
            ].map(([a, b], i) => [a, b, i === 0 ? t("All clickable cards", "Todos os cards clicáveis") : t("One per group", "Um por grupo")])}
          />
          <div>
            <Rotulo>{t("Lift on hover", "Elevação no hover")}</Rotulo>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {["Loja", "Peça", "Brechó"].map(x => (
                <a key={x} href="#card-animacao" onClick={e => e.preventDefault()} className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0">
                  <Card className="gap-2 border-border p-5 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--border-strong)] group-hover:shadow-[var(--shadow-md)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                    <p className="flex items-center justify-between text-body-sm font-semibold text-foreground">{x} <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden /></p>
                    <p className="text-body-sm text-muted-foreground">{t("Hover: rises 2 px, stronger border, medium shadow.", "Hover: sobe 2 px, borda mais forte, sombra média.")}</p>
                  </Card>
                </a>
              ))}
            </div>
          </div>
          <div>
            <Rotulo>{t("Wobble (3D tilt with spotlight)", "Wobble (inclinação 3D com spotlight)")}</Rotulo>
            <WobbleCardConteudo />
          </div>
          <div>
            <Rotulo>{t("Canvas Reveal", "Canvas Reveal")}</Rotulo>
            <CanvasRevealCard />
          </div>
        </div>
      </section>

      <section id="card-shine" className="scroll-mt-32">
        <SectionHeader
          title="Shine Border"
          description={t(
            "An opt-in animated border for a single high-priority card. The effect decorates the card without changing its anatomy, layout or interaction.",
            "Uma borda animada opcional para um único card de alta prioridade. O efeito decora o card sem alterar sua anatomia, layout ou interação.",
          )}
        />
        <div className="space-y-8">
          <GradeDeCards className="gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <Card className="relative gap-5 overflow-hidden border-border">
              <ShineBorder borderWidth={1} duration={7} shineColor={["var(--primary)", "var(--chart-2)", "var(--primary)"]} />
              <CardHeader>
                <span className="mb-2 inline-flex w-fit items-center rounded-full border border-primary/20 bg-[var(--primary-suave)] px-2 py-1 text-caption font-semibold text-primary-text">{t("Recommended", "Recomendado")}</span>
                <CardTitle className={`${display} text-subtitle font-semibold`}>{t("Plano Essencial", "Plano Essencial")}</CardTitle>
                <CardDescription>{t("Use Shine Border to call attention to one exceptional option.", "Use Shine Border para chamar atenção para uma única opção excepcional.")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-1">
                  <span className={`${display} text-h2 font-semibold text-foreground`}>R$ 19,90</span>
                  <span className="text-label text-muted-foreground">/{t("month", "mês")}</span>
                </div>
              </CardContent>
              <CardFooter><Button className="w-full">{t("Cadastrar loja", "Cadastrar loja")}</Button></CardFooter>
            </Card>
            <div className="space-y-4">
              <Callout title={t("Opt-in, not a Card default", "Opcional, não padrão do Card")}>
                <p>{t("Shine Border is composed inside a relative, overflow-hidden card. It is not built into the base Card because most surfaces should remain quiet and static.", "Shine Border é composto dentro de um card relativo com overflow-hidden. Ele não faz parte do Card base porque a maioria das superfícies deve permanecer discreta e estática.")}</p>
              </Callout>
              <DataTable
                head={[t("Rule", "Regra"), t("Guidance", "Orientação")]}
                rows={[
                  [t("Quantity", "Quantidade"), t("Use on at most one card in the same decision group.", "Use em no máximo um card no mesmo grupo de decisão.")],
                  [t("Hierarchy", "Hierarquia"), t("Reserve for recommended, premium or newly highlighted content.", "Reserve para conteúdo recomendado, premium ou recém-destacado.")],
                  [t("Interaction", "Interação"), t("The border is decorative and never captures pointer events.", "A borda é decorativa e nunca captura eventos de ponteiro.")],
                  [t("Reduced motion", "Movimento reduzido"), t("The border remains visible but stops animating.", "A borda continua visível, mas deixa de animar.")],
                  ["Card selecionado", "Estado selecionado padrão: BrilhoDeSelecionado (preset primaria, 2 px) em cima da borda primária de 2 px do card, que continua branco. Com menos movimento, só a borda parada. Usado no CardDePreco e nos cartões de Cards › Estados."],
                ]}
              />
            </div>
          </GradeDeCards>
          <ShineBorderConteudo />
        </div>
      </section>

      <Parte id="card-evitar" numero={t("Part 7", "Parte 7")} titulo={t("What to avoid", "O que evitar")} texto={t("Practices that are not recommended, gathered in one place.", "Práticas que não são recomendadas, reunidas num só lugar.")} />

      <section id="card-guidelines" className="scroll-mt-32 space-y-6">
        <div>
          <SubTitle>{t("Solid card", "Card sólido")}</SubTitle>
          <DoDont
            dos={[
              t("Group content that shares one subject or task.", "Agrupe conteúdos que compartilham um assunto ou tarefa."),
              t("Keep card structures consistent within the same grid.", "Mantenha estruturas consistentes no mesmo grid."),
              t("Put cards side by side in a GradeDeCards: same height, actions at the bottom and, with very different content, one per row.", "Coloque cards lado a lado numa GradeDeCards: mesma altura, ações na base e, com conteúdo muito diferente, um por linha."),
              t("Choose border and shadow by the background (see How to choose).", "Escolha borda e sombra pelo fundo (veja Como escolher)."),
              t("Use one primary action and move secondary actions to the footer or menu.", "Use uma ação principal e mova ações secundárias para o rodapé ou menu."),
            ]}
            donts={[
              t("Put a resting shadow on a card that sits on the page background, white or grey.", "Não coloque sombra em card parado sobre o fundo da página, branco ou cinza."),
              t("Give an inner card its own elevation or hover shadow: it creates a false layer.", "Não dê ao card interno elevação própria nem sombra no hover: isso cria uma camada falsa."),
              t("Make the whole surface clickable when it contains other interactive controls.", "Não torne toda a superfície clicável quando houver outros controles interativos."),
              t("Use the link style for save, submit, delete or other state-changing actions.", "Não use o estilo link para salvar, enviar, excluir ou outras ações que alteram estado."),
              t("Use elevation only as decoration or mix multiple shadow levels in one grid.", "Não use elevação apenas como decoração nem misture vários níveis de sombra no mesmo grid."),
              t("Add horizontal scrolling inside a card.", "Não coloque rolagem horizontal dentro do card."),
              t("Leave cards side by side with different heights, or stretched with a large empty area.", "Não deixe cards lado a lado com alturas diferentes, nem esticados com uma área vazia grande."),
            ]}
          />
        </div>
        <div>
          <SubTitle>{t("Glass card", "Card de vidro")}</SubTitle>
          <DoDont
            dos={[
              t("Use for a hero summary, a highlighted item or a floating action card.", "Use para um resumo no hero, um item em destaque ou um card de ação flutuante."),
              t("Keep the 20 px radius and the spacing; glass changes the surface, not the anatomy.", "Mantenha o raio de 20 px e os espaçamentos; o vidro muda a superfície, não a anatomia."),
              t("Pair dark glass with photos and light glass with the brand gradient.", "Combine vidro escuro com fotos e vidro claro com o gradiente da marca."),
            ]}
            donts={[
              t("Use glass on a flat background or inside another glass card.", "Não use vidro sobre fundo liso nem dentro de outro card de vidro."),
              t("Place forms, tables or long text on glass.", "Não coloque formulários, tabelas ou textos longos sobre vidro."),
              t("Lower the opacity to make it “more glassy” at the cost of contrast.", "Não baixe a opacidade para ficar “mais vidro” à custa do contraste."),
              t("Use backdrop-filter in long lists or inside scroll areas on mobile: it is costly.", "Não use backdrop-filter em listas longas nem dentro de áreas de rolagem no celular: custa caro."),
            ]}
          />
        </div>
        <div>
          <SubTitle>{t("Piece card", "Card de peça")}</SubTitle>
          <DoDont
            dos={[
              t("Use the same card in search, favorites and store showcase; only the data changes.", "Use o mesmo card na busca, nos favoritos e na vitrine da loja; só os dados mudam."),
              t("Keep a fixed grid: 2 columns on phone (compact), 3 to 4 on desktop.", "Mantenha a grade fixa: 2 colunas no celular (compacto), 3 a 4 no desktop."),
              t("Always pass the stock with its update time: the person decides based on it, and the date says how fresh it is.", "Informe sempre o estoque com o momento da atualização: a pessoa decide com base nele, e a data diz o quanto ele é recente."),
            ]}
            donts={[
              t("Do not add a second action in the card (contact, share): that lives on the piece page.", "Não acrescente uma segunda ação no card (contato, compartilhar): isso fica na página da peça."),
              t("Do not make the whole card clickable with the favorite inside it: the two targets conflict.", "Não torne o card inteiro clicável com o favorito dentro: os dois alvos conflitam."),
              t("Do not fake scarcity: the tag only appears from real stock data, never as a marketing trick.", "Não simule escassez: a tag só aparece a partir do estoque real, nunca como truque de marketing."),
            ]}
          />
        </div>
        <div>
          <SubTitle>{t("Glass in the dark theme (panel)", "Vidro no tema escuro (painel)")}</SubTitle>
          <DoDont
            dos={[
              t("Use GlassCard finish=\"panel\" tone=\"dark\" as the card of dark pages, the same glass as the hero panel.", "Use GlassCard finish=\"painel\" tone=\"escura\" como card das páginas escuras, o mesmo vidro do painel do hero."),
              t("Put Diffuse lights behind the section (relative isolate overflow-x-clip), so the glass has color to show.", "Coloque as Luzes difusas atrás da seção (relative isolate overflow-x-clip), para o vidro ter cor para mostrar."),
              t("Inside the glass, fields, rows, tags and product cards are outlined: transparent with a white 12–15% border.", "Dentro do vidro, campos, linhas, etiquetas e cards de peça são vazados: transparentes, com borda branca de 12 a 15%."),
              t("Alternate the variants between sections (left, right) and dissolve the base of the hero lights.", "Alterne as variantes entre seções (esquerda, direita) e dissolva a base das luzes do hero."),
            ]}
            donts={[
              t("Do not fill inner boxes with gray (white 5–10%): the glass turns gray.", "Não preencha caixas internas de cinza (branco 5 a 10%): o vidro fica cinza."),
              t("Do not use the panel glass on a flat black background without lights.", "Não use o vidro do painel sobre fundo preto liso, sem luzes."),
              t("Do not clip the lights at the section edge (overflow-hidden): it leaves a straight line between sections.", "Não corte as luzes na borda da seção (overflow-hidden): fica uma linha reta entre seções."),
            ]}
          />
        </div>
        <div>
          <SubTitle>{t("Animation", "Animação")}</SubTitle>
          <GradeDeCards className="gap-3 md:grid-cols-3">
            {[
              [t("Wobble", "Wobble"), evitarWobble(t)],
              [t("Canvas Reveal", "Canvas Reveal"), evitarCanvasReveal(t)],
              [t("Shine Border", "Shine Border"), [t("More than one per decision group.", "Mais de um por grupo de decisão."), t("As the only indicator of selection.", "Como único indicador de seleção.")]],
            ].map(([nome, itens]) => (
              <Panel key={nome as string} className="p-5">
                <p className="mb-3 flex items-center gap-2 text-label font-semibold uppercase tracking-[0.08em] text-foreground"><X className="h-3.5 w-3.5 text-primary" aria-hidden /> {nome as string}</p>
                <ul className="space-y-2">
                  {(itens as string[]).map(i => (
                    <li key={i} className="flex gap-2 text-body-sm leading-relaxed text-muted-foreground"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />{i}</li>
                  ))}
                </ul>
              </Panel>
            ))}
          </GradeDeCards>
        </div>
      </section>

      <section id="card-accessibility" className="scroll-mt-32">
        <SectionHeader
          title={t("Accessibility", "Acessibilidade")}
          description={t("Card semantics depend on purpose. A visual card does not automatically need an ARIA role.", "A semântica do card depende da finalidade. Um card visual não precisa automaticamente de um papel ARIA.")}
        />
        <PrincipleGrid
          items={[
            { icon: LayoutPanelTop, title: t("Heading structure", "Estrutura de títulos"), desc: t("Use the card title at the correct heading level within the page hierarchy.", "Use o título do card no nível correto da hierarquia da página.") },
            { icon: MousePointer2, title: t("Keyboard behavior", "Comportamento no teclado"), desc: t("Interactive cards need a visible focus ring and must activate with Enter or Space.", "Cards interativos precisam de foco visível e devem ser ativados com Enter ou Espaço.") },
            { icon: ShieldCheck, title: t("Clear labeling", "Rotulagem clara"), desc: t("Icon-only actions need accessible names, and images need useful alternative text.", "Ações apenas com ícone precisam de nomes acessíveis e imagens precisam de texto alternativo útil.") },
          ]}
        />
      </section>

      <section id="card-tokens" className="scroll-mt-32">
        <SectionHeader
          title={t("Card tokens", "Tokens de card")}
          description={t("Semantic tokens keep every variant consistent across light and dark modes.", "Tokens semânticos mantêm todas as variantes consistentes nos modos claro e escuro.")}
        />
        <TokenTable groups={[...cardTokens, glassTokens]} />
      </section>
    </div>
  );
}
