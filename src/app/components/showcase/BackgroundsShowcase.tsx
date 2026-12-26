import React, {
  useState, useEffect, useRef, useCallback,
} from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Dica } from "../ui/tooltip";
import { SegmentedControl } from "../ui/segmented-control";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { DoodleTexture, doodleTextureFiles } from "@/app/components/ui/doodle-texture";
import { Download } from "lucide-react";
import { useI18n } from "../../i18n";
import { MolduraDeConta } from "../ui/moldura-de-conta";
import { Campo } from "../ui/campo";
import { LogIn, X } from "lucide-react";
import { VejaEm } from "./shared/VejaEm";
import {
  Zap, Shield, BarChart2, TrendingUp, Package,
  Check, ArrowRight,
} from "lucide-react";

function useDarkMode() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setIsDark(document.documentElement.classList.contains("dark"))
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return isDark;
}

/* ══════════════════════════════════════════════════════════
   1. GRADIENT ANIMATION BACKGROUND
   Inspiration: Aceternity Background Gradient Animation
   Animated color blobs that create an organic atmosphere
══════════════════════════════════════════════════════════ */

/* 10 trajectory slots — each selected color takes one slot */
const BLOB_SLOTS = [
  { w: 620, h: 620, top: "0%",   left: "0%",   x: ["0%","28%","-18%","0%"],   y: ["0%","22%","42%","0%"],    dur: 18 },
  { w: 520, h: 520, top: "-10%", left: "55%",  x: ["55%","30%","68%","55%"],   y: ["-10%","38%","6%","-10%"], dur: 23 },
  { w: 560, h: 560, top: "50%",  left: "-12%", x: ["-12%","42%","14%","-12%"], y: ["50%","8%","68%","50%"],   dur: 16 },
  { w: 360, h: 360, top: "55%",  left: "65%",  x: ["65%","18%","78%","65%"],   y: ["55%","78%","18%","55%"],  dur: 21 },
  { w: 460, h: 460, top: "25%",  left: "25%",  x: ["25%","-22%","48%","25%"],  y: ["25%","58%","-12%","25%"], dur: 19 },
  { w: 420, h: 420, top: "5%",   left: "-28%", x: ["-28%","58%","8%","-28%"],  y: ["5%","48%","78%","5%"],    dur: 25 },
  { w: 500, h: 500, top: "45%",  left: "48%",  x: ["48%","8%","68%","48%"],    y: ["45%","18%","68%","45%"],  dur: 14 },
  { w: 320, h: 320, top: "75%",  left: "18%",  x: ["18%","68%","-12%","18%"],  y: ["75%","8%","38%","75%"],   dur: 22 },
  { w: 480, h: 480, top: "8%",   left: "75%",  x: ["75%","48%","88%","75%"],   y: ["8%","38%","28%","8%"],    dur: 17 },
  { w: 380, h: 380, top: "-18%", left: "38%",  x: ["38%","78%","18%","38%"],   y: ["-18%","28%","58%","-18%"],dur: 20 },
];

/* Dark palette — visible swatches + matching blob color */
type PaletteEntry = { id: string; group: "Graphite" | "Pink"; label: string; display: string; blob: string };

const DARK_PALETTE: PaletteEntry[] = [
  { id: "g900", group: "Graphite", label: "G-900", display: "#19191C", blob: "rgba(25,25,28,0.90)"   },
  { id: "g800", group: "Graphite", label: "G-800", display: "#2C2C33", blob: "rgba(44,44,51,0.85)"   },
  { id: "g700", group: "Graphite", label: "G-700", display: "#3E3E46", blob: "rgba(44,44,51,0.80)"   },
  { id: "g600", group: "Graphite", label: "G-600", display: "#51515C", blob: "rgba(81,81,92,0.68)"   },
  { id: "g500", group: "Graphite", label: "G-500", display: "#696977", blob: "rgba(105,105,119,0.58)"  },
  { id: "c950", group: "Pink",  label: "P-950", display: "#2B0813", blob: "rgba(43,8,19,0.82)"     },
  { id: "c900", group: "Pink",  label: "P-900", display: "#2B0813", blob: "rgba(73,14,25,0.72)"     },
  { id: "c700", group: "Pink",  label: "P-700", display: "#950333", blob: "rgba(149,3,51,0.52)"  },
  { id: "c500", group: "Pink",  label: "P-500", display: "#BC0A41", blob: "rgba(188,10,65,0.38)"  },
  { id: "c400", group: "Pink",  label: "P-400", display: "#FC0256", blob: "rgba(252,2,86,0.26)"  },
];

/* Paleta light */
const LIGHT_PALETTE: PaletteEntry[] = [
  { id: "white", group: "Graphite", label: "White",  display: "#FFFFFF", blob: "rgba(255,255,255,1.00)" },
  { id: "g50",   group: "Graphite", label: "G-50",   display: "#F6F6F7", blob: "rgba(246,246,247,0.95)" },
  { id: "g100",  group: "Graphite", label: "G-100",  display: "#E9E9EC", blob: "rgba(233,233,236,0.90)" },
  { id: "g200",  group: "Graphite", label: "G-200",  display: "#D4D4D9", blob: "rgba(212,212,217,0.82)" },
  { id: "g300",  group: "Graphite", label: "G-300",  display: "#B3B3BC", blob: "rgba(179,179,188,0.62)" },
  { id: "g400",  group: "Graphite", label: "G-400",  display: "#888896", blob: "rgba(136,136,150,0.48)"  },
  { id: "c50",   group: "Pink",  label: "P-50",   display: "#FFF2F5", blob: "rgba(255,242,245,1.00)" },
  { id: "c100",  group: "Pink",  label: "P-100",  display: "#FEDFE6", blob: "rgba(254,223,230,0.78)" },
  { id: "c200",  group: "Pink",  label: "P-200",  display: "#F78BA7", blob: "rgba(247,139,167,0.38)" },
  { id: "c400l", group: "Pink",  label: "Primary", display: "#FC0256", blob: "rgba(252,2,86,0.22)"  },
];

const DEFAULT_DARK  = ["g700", "c900", "g800", "c700"];
const DEFAULT_LIGHT = ["g50", "c50", "g100", "c200"];
const MAX_BLOBS = 8;

/* Core blob renderer — accepts a dynamic array of colors */
function GradientAnimBg({
  dark, blobColors, children,
}: { dark: boolean; blobColors: string[]; children: React.ReactNode }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: dark ? "#000000" : "#FFFFFF" }}>
      {BLOB_SLOTS.slice(0, blobColors.length).map((slot, i) => (
        <motion.div key={i}
          style={{
            position: "absolute",
            width: slot.w, height: slot.h,
            borderRadius: "50%",
            background: blobColors[i],
            filter: "blur(90px)",
            top: slot.top, left: slot.left,
          }}
          animate={{ x: slot.x, y: slot.y }}
          transition={{ duration: slot.dur, repeat: Infinity, ease: "easeInOut", repeatType: "mirror" }}
        />
      ))}
      <div style={{ position: "relative", zIndex: 10, width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

/* Color swatch button */
function Swatch({
  entry, active, disabled, onToggle,
}: { entry: PaletteEntry; active: boolean; disabled: boolean; onToggle: () => void }) {
  const { t } = useI18n();
  const isWhite = entry.display === "#FFFFFF";
  // Nome e ação na Dica do DS (mouse, foco e toque) e no aria-label; nunca no title do navegador.
  const nome = `${entry.label}${active ? t(" — click to remove", " — clique para remover") : disabled ? t(" — maximum reached", " — máximo atingido") : t(" — click to add", " — clique para adicionar")}`;
  return (
    <Dica texto={nome}>
    <button
      type="button"
      onClick={onToggle}
      aria-label={nome}
      aria-pressed={active}
      style={{
        width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
        background: entry.display,
        border: active
          ? "2.5px solid #FC0256"
          : isWhite
            ? "2px solid rgba(0,0,0,0.18)"
            : "2px solid rgba(255,255,255,0.10)",
        boxShadow: active ? "0 0 0 1px rgba(252,2,86,0.40)" : "none",
        cursor: disabled && !active ? "not-allowed" : "pointer",
        opacity: disabled && !active ? 0.35 : 1,
        transform: active ? "scale(1.20)" : "scale(1)",
        transition: "transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",
        position: "relative",
      }}
    >
      {active && (
        <span style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "var(--text-caption)", color: isWhite ? "#FC0256" : "#fff",
          fontWeight: 900, userSelect: "none",
        }}>✓</span>
      )}
    </button>
    </Dica>
  );
}

/* Inline control panel — lives inside the card, outside the preview */
function GradientControls({
  dark, activeIds, onToggle,
}: { dark: boolean; activeIds: string[]; onToggle: (id: string) => void }) {
  const { t } = useI18n();
  const palette    = dark ? DARK_PALETTE : LIGHT_PALETTE;
  const graphite   = palette.filter(e => e.group === "Graphite");
  const pink    = palette.filter(e => e.group === "Pink");
  const maxReached = activeIds.length >= MAX_BLOBS;

  return (
    <div className="px-5 py-4 border-b border-border flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-caption font-semibold uppercase tracking-[0.07em] text-muted-foreground">
          {t("Blob colors", "Cores dos blobs")}
        </span>
        <Badge variant={maxReached ? "erro" : "neutro"}>
          {activeIds.length}/{MAX_BLOBS} {t("active", "ativas")}
        </Badge>
      </div>

      {/* Groups */}
      {[
        { label: "Graphite", entries: graphite },
        { label: "Pink",  entries: pink  },
      ].map(({ label, entries }) => (
        <div key={label} className="flex items-center gap-3">
          <span className="text-caption font-bold uppercase tracking-[0.06em] text-muted-foreground/60 w-12 shrink-0">
            {label}
          </span>
          <div className="flex gap-2 flex-wrap">
            {entries.map(e => (
              <Swatch key={e.id} entry={e}
                active={activeIds.includes(e.id)}
                disabled={maxReached && !activeIds.includes(e.id)}
                onToggle={() => onToggle(e.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* Dedicated card for Gradient Animation — combines preview + controls + docs */
function GradientAnimCard() {
  const { t, bi } = useI18n();
  const dark = useDarkMode();

  const [activeIds, setActiveIds] = useState<string[]>(() =>
    dark ? DEFAULT_DARK : DEFAULT_LIGHT
  );
  const [tab, setTab] = useState<"spec" | "usage">("spec");

  useEffect(() => {
    setActiveIds(dark ? DEFAULT_DARK : DEFAULT_LIGHT);
  }, [dark]);

  const palette = dark ? DARK_PALETTE : LIGHT_PALETTE;
  const blobColors = activeIds
    .map(id => palette.find(e => e.id === id)?.blob)
    .filter(Boolean) as string[];

  const toggle = useCallback((id: string) => {
    setActiveIds(prev => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter(x => x !== id) : prev;
      if (prev.length >= MAX_BLOBS) return prev;
      return [...prev, id];
    });
  }, []);

  const name        = "Gradient Animation";
  const description = t("Color blobs that move to create an organic atmosphere. Select up to 8 colors from the graphite + pink palette directly below.", "Blobs de cor que se movem para criar uma atmosfera orgânica. Selecione até 8 cores da paleta graphite + pink logo abaixo.");
  const technique   = t("motion/react blobs (circular divs with filter: blur) animated in a loop with repeatType 'mirror'. 10 predefined trajectory slots. Select and combine palette colors freely — each active color takes one slot.", "Blobs com motion/react (divs circulares com filter: blur) animados em loop com repeatType 'mirror'. 10 slots de trajetória predefinidos. Selecione e combine as cores da paleta livremente — cada cor ativa ocupa um slot.");
  const tags: EffectTag[] = ["Animado"];
  const components  = [
    t("Hero section", "Seção hero"), t("Login page", "Página de login"),
    t("Splash screen", "Tela de splash"), t("Product landing", "Landing de produto"),
  ];
  const useWhen     = [
    t("Product hero with a premium tone and immersive visuals.", "Hero de produto com tom premium e visual imersivo."),
    t("When you want to create energy without decorative elements.", "Quando você quer criar energia sem elementos decorativos."),
    t("High-value conversion pages (Enterprise, Custom pricing).", "Páginas de conversão de alto valor (por exemplo, o convite para cadastrar a loja)."),
  ];
  const avoidWhen   = [
    t("Very dense content — the motion competes with reading.", "Conteúdo muito denso — o movimento compete com a leitura."),
    t("Use across multiple sections — reserve for the hero only.", "Uso em várias seções — reserve apenas para o hero."),
    t("Brands that prioritize absolute austerity.", "Marcas que priorizam austeridade absoluta."),
  ];

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-md)" }}>
      {/* Preview — clean, no overlay */}
      <div className="h-80 relative overflow-hidden">
        <GradientAnimPreview dark={dark} blobColors={blobColors} />
      </div>

      {/* Color controls — between preview and docs */}
      <GradientControls dark={dark} activeIds={activeIds} onToggle={toggle} />

      {/* Info — same as the default EffectCard */}
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-3 justify-between">
          <div>
            <h3 className="text-body font-black text-foreground tracking-[-0.025em]">{name}</h3>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed">{description}</p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {tags.map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>
                {bi(TAG_LABEL[tg])}
              </span>
            ))}
          </div>
        </div>

        <div className="w-fit">
          <SegmentedControl size="sm" aria-label={t("Show", "Mostrar")} value={tab} onValueChange={v => setTab(v as typeof tab)} options={(["spec", "usage"] as const).map(k => ({ value: k, label: <>{k === "spec" ? t("Technique", "Técnica") : t("When to use", "Quando usar")}</> }))} />
        </div>

        {tab === "spec" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Implementation", "Implementação")}</p>
              <p className="text-body-sm text-foreground/80 mt-1 leading-relaxed">{technique}</p>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Compatible components", "Componentes compatíveis")}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {components.map(c => (
                  <span key={c} className="px-2 py-1 rounded-sm bg-muted text-label text-foreground/80">{c}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "usage" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em]" style={{ color: "var(--success)" }}>✓ {t("Use when", "Usar quando")}</p>
              <ul className="mt-1 space-y-1">
                {useWhen.map((w, i) => (
                  <li key={i} className="text-body-sm text-muted-foreground flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 mt-1" style={{ color: "var(--success)" }} />{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Pure preview — no controls, just the effect */
function GradientAnimPreview({ dark, blobColors }: { dark: boolean; blobColors: string[] }) {
  return (
    <GradientAnimBg dark={dark} blobColors={blobColors}>
      <HeroContent dark={dark} />
    </GradientAnimBg>
  );
}

/* ══════════════════════════════════════════════════════════
   2. CANVAS REVEAL EFFECT
   Inspiration: Aceternity Canvas Reveal Effect
   Cards: hover reveals an animated canvas of colored dots
══════════════════════════════════════════════════════════ */

type RGB = [number, number, number];

type CanvasPreset = { id: string; label: string; swatches: string[]; colors: RGB[] };

const CANVAS_PRESETS: CanvasPreset[] = [
  { id: "pink",  label: "Pink",  swatches: ["#FC0256","#BC0A41","#F78BA7"], colors: [[252,2,86],[188,10,65],[247,139,167]] },
  { id: "graphite", label: "Graphite", swatches: ["#51515C","#888896","#D4D4D9"], colors: [[81,81,92],[105,105,119],[179,179,188]] },
  { id: "ember",    label: "Ember",    swatches: ["#FF6B35","#F59E0B","#FC0256"], colors: [[255,107,53],[245,158,11],[252,2,86]] },
  { id: "aurora",   label: "Aurora",   swatches: ["#0EA5E9","#10B981","#A855F7"], colors: [[14,165,233],[16,185,129],[168,85,247]] },
  { id: "rose",     label: "Rose",     swatches: ["#F43F5E","#FB7185","#E11D48"], colors: [[244,63,94],[251,113,133],[225,29,72]] },
];

const DOT_SIZES = [
  { id: "xs", label: { en: "XS", pt: "XP" }, px: 2 },
  { id: "sm", label: { en: "S",  pt: "P" },  px: 4 },
  { id: "md", label: { en: "M",  pt: "M" },  px: 6 },
  { id: "lg", label: { en: "L",  pt: "G" },  px: 10 },
];

const ANIM_SPEEDS = [
  { id: "slow",   label: { en: "Slow",   pt: "Lenta" },  val: 2 },
  { id: "normal", label: { en: "Normal", pt: "Normal" }, val: 4 },
  { id: "fast",   label: { en: "Fast",   pt: "Rápida" }, val: 8 },
];

/* Animated dot canvas — mounted via AnimatePresence on card hover */
function CanvasRevealEffect({
  colors = [[252, 2, 86]] as RGB[],
  dotSize = 4,
  animationSpeed = 4,
}: {
  colors?: RGB[];
  dotSize?: number;
  animationSpeed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    if (!W || !H) return;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const CELL  = dotSize * 5;
    const cols  = Math.ceil(W / CELL);
    const rows  = Math.ceil(H / CELL);
    const n     = cols * rows;
    const phases = new Float32Array(n).map(() => Math.random() * Math.PI * 2);
    const cIdx   = new Uint8Array(n).map(() => Math.floor(Math.random() * colors.length));
    const speed  = animationSpeed * 0.018;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += speed;
      const gap = Math.max(1, Math.round(CELL * 0.12));
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, Math.sin(t + phases[i]));
        if (a < 0.02) continue;
        const r_ = Math.floor(i / cols);
        const c_ = i % cols;
        const [rr, gg, bb] = colors[cIdx[i]];
        ctx.globalAlpha = a * 0.92;
        ctx.fillStyle   = `rgb(${rr},${gg},${bb})`;
        ctx.fillRect(c_ * CELL + gap, r_ * CELL + gap, dotSize, dotSize);
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [colors, dotSize, animationSpeed]);

  return (
    <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
  );
}

/* Corner "+" icon */
function CornerIcon({ pos }: { pos: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth="1.5" stroke="currentColor"
      style={{ position: "absolute", width: 20, height: 20, color: "rgba(255,255,255,0.25)", ...Object.fromEntries(pos.split(" ").map(p => [p === "top" ? "top" : p === "bottom" ? "bottom" : p === "left" ? "left" : "right", -10])) }}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
}

/* Single reveal card */
type RevealCardDef = { icon: React.ReactNode; title: string; bg: string };

function RevealCardItem({
  card, colors, dotSize, animationSpeed,
}: {
  card: RevealCardDef;
  colors: RGB[];
  dotSize: number;
  animationSpeed: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", height: 300,
        background: card.bg,
        borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", cursor: "pointer",
      }}
    >
      {/* Corner icons */}
      {[{top:-10,left:-10},{bottom:-10,left:-10},{top:-10,right:-10},{bottom:-10,right:-10}].map((s,i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          strokeWidth="1.5" stroke="currentColor"
          style={{ position:"absolute", width:20, height:20, color:"rgba(255,255,255,0.22)", ...s }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      ))}

      {/* Canvas reveal — aparece no hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <CanvasRevealEffect colors={colors} dotSize={dotSize} animationSpeed={animationSpeed} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 24px" }}>
        <motion.div
          animate={{ y: hovered ? -16 : 0, opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}
        >
          {card.icon}
        </motion.div>
        <motion.h3
          animate={{ y: hovered ? -6 : 8, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ fontSize: "var(--text-body)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.25 }}
        >
          {card.title}
        </motion.h3>
      </div>
    </div>
  );
}

/* Dedicated card with color, size and speed controls */
/** Cards com revelação em canvas (usado na página Cards › Animação). */
export function CanvasRevealCard() {
  const { t, bi, lang } = useI18n();
  const dark = useDarkMode();
  const [presetId,  setPresetId]  = useState("pink");
  const [dotSizeId, setDotSizeId] = useState("sm");
  const [speedId,   setSpeedId]   = useState("normal");
  const [tab,       setTab]       = useState<"spec" | "usage">("spec");

  const preset   = CANVAS_PRESETS.find(p => p.id === presetId)!;
  const dotOpt   = DOT_SIZES.find(s => s.id === dotSizeId)!;
  const speedOpt = ANIM_SPEEDS.find(s => s.id === speedId)!;

  const ctrl = dark ? "rgba(255,255,255,0.07)" : "rgba(25,25,28,0.08)";
  const idle = dark ? "#B3B3BC" : "#888896";
  const tags: EffectTag[] = ["Interativo", "Canvas"];

  const demoCards: RevealCardDef[] = [
    { title: t("Security", "Segurança"),      icon: <Shield     style={{ width:38, height:38, color:"rgba(255,255,255,0.45)" }} />, bg: "#000000" },
    { title: t("Performance", "Performance"),    icon: <Zap        style={{ width:38, height:38, color:"rgba(255,255,255,0.45)" }} />, bg: "#19191C" },
    { title: t("Scalability", "Escalabilidade"), icon: <TrendingUp style={{ width:38, height:38, color:"rgba(255,255,255,0.45)" }} />, bg: "#2C2C33" },
  ];

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-md)" }}>

      {/* Preview — 3 cards lado a lado */}
      <div className="grid grid-cols-3">
        {demoCards.map(card => (
          <RevealCardItem
            key={card.bg}
            card={card}
            colors={preset.colors}
            dotSize={dotOpt.px}
            animationSpeed={speedOpt.val}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="border-t border-border bg-card px-5 py-3 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Colors", "Cores")}</span>
          <div className="flex flex-wrap gap-1">
            <SegmentedControl size="sm" aria-label={t("Colors", "Cores")} value={presetId} onValueChange={v => setPresetId(v as typeof presetId)} options={CANVAS_PRESETS.map(p => ({ value: p.id, label: <><span className="flex gap-1"> {p.swatches.map(hex => ( <span key={hex} style={{ width:7, height:7, borderRadius:2, background:hex, display:"inline-block" }} /> ))} </span> {p.label}</> }))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Size", "Tamanho")}</span>
          <div className="flex gap-1">
            <SegmentedControl size="sm" aria-label={t("Size", "Tamanho")} value={dotSizeId} onValueChange={v => setDotSizeId(v as typeof dotSizeId)} options={DOT_SIZES.map(s => ({ value: s.id, label: <>{bi(s.label)}</> }))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Speed", "Velocidade")}</span>
          <div className="flex gap-1">
            <SegmentedControl size="sm" aria-label={t("Speed", "Velocidade")} value={speedId} onValueChange={v => setSpeedId(v as typeof speedId)} options={ANIM_SPEEDS.map(s => ({ value: s.id, label: <>{bi(s.label)}</> }))} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-3 justify-between">
          <div>
            <h3 className="text-body font-black text-foreground tracking-[-0.025em]">Canvas Reveal</h3>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed">
              {t("Hover over the cards. Animated colored dots fill the card on hover — the icon rises and the title appears.", "Passe o mouse sobre os cards. Pontos coloridos animados preenchem o card no hover — o ícone sobe e o título aparece.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {tags.map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>{bi(TAG_LABEL[tg])}</span>
            ))}
          </div>
        </div>

        <div className="w-fit">
          <SegmentedControl size="sm" aria-label={t("Show", "Mostrar")} value={tab} onValueChange={v => setTab(v as typeof tab)} options={(["spec", "usage"] as const).map(k => ({ value: k, label: <>{k === "spec" ? t("Technique", "Técnica") : t("When to use", "Quando usar")}</> }))} />
        </div>

        {tab === "spec" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Implementation", "Implementação")}</p>
              <p className="text-body-sm text-foreground/80 mt-1 leading-relaxed">
                {lang === "pt" ? <>Canvas 2D com uma grade de pontos — cada ponto tem uma <code className="text-primary text-caption">phase</code> aleatória em uma onda senoidal, criando pulsos independentes. <code className="text-primary text-caption">AnimatePresence</code> monta/desmonta o canvas no hover com um fade. O conteúdo usa <code className="text-primary text-caption">motion.div</code> para o deslize do título.</> : <>2D canvas with a dot grid — each dot has a random <code className="text-primary text-caption">phase</code> on a sine wave, creating independent pulsing. <code className="text-primary text-caption">AnimatePresence</code> mounts/unmounts the canvas on hover with a fade. Content uses <code className="text-primary text-caption">motion.div</code> for the title slide.</>}
              </p>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Compatible components", "Componentes compatíveis")}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {[t("Feature cards", "Cards de funcionalidades"), t("Pricing cards", "Cards de preços"), t("Testimonials", "Depoimentos"), t("Product showcase", "Vitrine de produto")].map(c => (
                  <span key={c} className="px-2 py-1 rounded-sm bg-muted text-label text-foreground/80">{c}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "usage" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em]" style={{ color: "var(--success)" }}>✓ {t("Use when", "Usar quando")}</p>
              <ul className="mt-1 space-y-1">
                {[t("Feature cards or product differentiators.", "Cards de funcionalidades ou diferenciais do produto."), t("Exploration sections where the user has time.", "Seções de exploração em que o usuário tem tempo."), t("When you want to create a wow moment without distraction.", "Quando você quer criar um momento uau sem distração.")].map((w, i) => (
                  <li key={i} className="text-body-sm text-muted-foreground flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 mt-1" style={{ color: "var(--success)" }} />{w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-destructive">✕ {t("Avoid when", "Evitar quando")}</p>
              <ul className="mt-1 space-y-1">
                {[t("Mobile — hover doesn't exist on touch.", "Mobile — hover não existe em telas touch."), t("Cards with a lot of internal information.", "Cards com muita informação interna."), t("Contexts with a reduced-motion preference.", "Contextos com preferência por movimento reduzido.")].map((w, i) => (
                  <li key={i} className="text-body-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-destructive shrink-0 mt-1 text-label">✕</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   3. VORTEX
   Big Bang — cosmic explosion from the center, with shockwaves and particles
══════════════════════════════════════════════════════════ */

/* ── Big Bang config ── */
type BBPalette = {
  id: string; label: string; swatches: string[];
  fast: RGB[]; mid: RGB[]; slow: RGB[];
};
const BB_PALETTES: BBPalette[] = [
  { id: "pink", label: "Pink", swatches: ["#FC0256","#F78BA7","#ffffff"],
    fast: [[255,255,255],[255,220,220],[255,200,200]],
    mid:  [[252,2,86],[247,139,167],[255,107,107],[188,10,65]],
    slow: [[81,81,92],[105,105,119],[43,43,49],[136,136,150]] },
  { id: "cosmos",  label: "Cosmos",  swatches: ["#7C3AED","#A78BFA","#C4B5FD"],
    fast: [[255,255,255],[230,220,255],[210,200,255]],
    mid:  [[124,58,237],[167,139,250],[139,92,246],[109,40,217]],
    slow: [[49,46,82],[67,56,120],[39,36,72],[80,60,140]] },
  { id: "ocean",   label: "Ocean",  swatches: ["#0EA5E9","#38BDF8","#7DD3FC"],
    fast: [[255,255,255],[220,245,255],[180,235,255]],
    mid:  [[14,165,233],[56,189,248],[6,182,212],[2,132,199]],
    slow: [[12,74,110],[7,89,133],[15,118,170],[10,65,100]] },
  { id: "neon",    label: "Neon",    swatches: ["#22D3EE","#4ADE80","#F0ABFC"],
    fast: [[255,255,255],[200,255,220],[255,200,255]],
    mid:  [[34,211,238],[74,222,128],[240,171,252],[16,185,129]],
    slow: [[20,60,70],[30,70,40],[60,20,70],[20,50,60]] },
];
const BB_SPEEDS = [
  { id: "slow",   label: { en: "Slow",   pt: "Lenta" },  mul: 0.45, interval: 6000 },
  { id: "normal", label: { en: "Normal", pt: "Normal" }, mul: 1.0,  interval: 3800 },
  { id: "fast",   label: { en: "Fast",   pt: "Rápida" }, mul: 2.2,  interval: 1900 },
] as const;
type BBSpeedId = typeof BB_SPEEDS[number]["id"];
type BBCfg = { speedMul: number; bangInterval: number; palette: BBPalette };

/* ── Background Lines config ── */
type BglPalette = {
  id: string; label: string; swatches: string[];
  hRgb: RGB[]; vRgb: RGB[];
};
const BGL_PALETTES: BglPalette[] = [
  { id: "pink",  label: "Pink",  swatches: ["#FC0256","#F78BA7"],
    hRgb: [[252,2,86],[247,139,167],[255,107,107],[255,255,255]],
    vRgb: [[81,81,92],[105,105,119],[136,136,150],[43,43,49]] },
  { id: "cyan",     label: "Cyan",    swatches: ["#06B6D4","#67E8F9"],
    hRgb: [[6,182,212],[103,232,249],[34,211,238],[255,255,255]],
    vRgb: [[15,60,80],[20,70,90],[30,80,100],[10,50,70]] },
  { id: "aurora",   label: "Aurora",   swatches: ["#8B5CF6","#34D399"],
    hRgb: [[139,92,246],[167,139,250],[52,211,153],[255,255,255]],
    vRgb: [[50,30,80],[60,40,90],[30,60,50],[40,20,60]] },
  { id: "graphite", label: "Graphite",  swatches: ["#B3B3BC","#888896"],
    hRgb: [[179,179,188],[136,136,150],[212,212,217],[200,215,230]],
    vRgb: [[43,43,49],[81,81,92],[105,105,119],[30,38,57]] },
];
const BGL_SPEEDS = [
  { id: "slow",   label: { en: "Slow",   pt: "Lenta" },  mul: 0.4 },
  { id: "normal", label: { en: "Normal", pt: "Normal" }, mul: 1.0 },
  { id: "fast",   label: { en: "Fast",   pt: "Rápida" }, mul: 2.5 },
] as const;
const BGL_DENSITIES = [
  { id: "low",    label: { en: "Low",    pt: "Baixa" },  val: 0.4 },
  { id: "normal", label: { en: "Normal", pt: "Normal" }, val: 1.0 },
  { id: "high",   label: { en: "High",   pt: "Alta" },   val: 2.2 },
] as const;
type BglSpeedId   = typeof BGL_SPEEDS[number]["id"];
type BglDensityId = typeof BGL_DENSITIES[number]["id"];
type BglCfg = { speedMul: number; palette: BglPalette; densityMul: number };

type BBParticle = {
  angle: number;
  speed: number;
  r: number;          // current distance from center
  size: number;
  color: string;
  alpha: number;
  life: number;       // 0 → 1
  decay: number;      // how fast it fades
  px: number; py: number; // previous position for trail
};

type Shockwave = {
  r: number;
  maxR: number;
  alpha: number;
  width: number;
  color: string;
};

function VortexBg({ dark, cfg, children }: { dark: boolean; cfg: BBCfg; children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const cfgRef    = useRef<BBCfg>(cfg);
  useEffect(() => { cfgRef.current = cfg; }, [cfg]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    if (!W || !H) return;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const cx = W / 2, cy = H / 2;
    const MAX_R = Math.hypot(W, H) * 0.6;

    const BG      = dark ? "#000000" : "#F0F2F7";
    const FADE_BG = dark ? "rgba(0,0,0,0.22)" : "rgba(240,242,247,0.22)";

    let particles:  BBParticle[] = [];
    let shockwaves: Shockwave[]  = [];
    let bangTimer  = 0;

    const triggerBang = (t: number) => {
      bangTimer  = t;
      particles  = [];
      shockwaves = [];

      const { palette, speedMul } = cfgRef.current;
      const fastThresh = 5 * speedMul;
      const midThresh  = 2.8 * speedMul;

      for (let i = 0; i < 280; i++) {
        const spd = (1.2 + Math.random() * 5.5) * speedMul;
        let cArr: RGB;
        if (spd > fastThresh)      cArr = palette.fast[Math.floor(Math.random() * palette.fast.length)];
        else if (spd > midThresh)  cArr = palette.mid [Math.floor(Math.random() * palette.mid.length)];
        else                       cArr = palette.slow[Math.floor(Math.random() * palette.slow.length)];
        const [r, g, b] = cArr;
        const color = `rgb(${r},${g},${b})`;

        particles.push({
          angle: Math.random() * Math.PI * 2,
          speed: spd,
          r:     2 + Math.random() * 6,
          size:  0.6 + Math.random() * (spd > fastThresh * 0.8 ? 1.2 : 2.4),
          color,
          alpha: 0.8 + Math.random() * 0.2,
          life:  0,
          decay: 0.003 + Math.random() * 0.006 * (spd > fastThresh * 0.8 ? 1.8 : 1),
          px: cx, py: cy,
        });
      }

      const [pr, pg, pb] = palette.mid[0];
      const swColors = dark
        ? [`rgba(${pr},${pg},${pb},0.7)`, "rgba(255,255,255,0.35)", `rgba(${pr},${pg},${pb},0.4)`]
        : [`rgba(${pr},${pg},${pb},0.6)`, `rgba(${Math.floor(pr*0.8)},${Math.floor(pg*0.3)},${Math.floor(pb*0.3)},0.30)`, "rgba(100,130,180,0.35)"];
      [0, 18, 40].forEach((offset, idx) => {
        shockwaves.push({ r: offset, maxR: MAX_R * (0.55 + idx * 0.15), alpha: 1, width: 2.5 - idx * 0.5, color: swColors[idx] });
      });
    };

    const t0 = performance.now();
    triggerBang(t0);
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);
    let last = t0;

    const draw = (now: number) => {
      const dt = Math.min(now - last, 32);
      last = now;

      if (now - bangTimer > cfgRef.current.bangInterval) triggerBang(now);

      ctx.fillStyle = FADE_BG;
      ctx.fillRect(0, 0, W, H);

      // Core glow
      const age   = (now - bangTimer) / cfgRef.current.bangInterval;
      const coreA = Math.max(0, 0.9 - age * 1.6);
      const coreR = Math.max(1, 8 + age * 25);
      if (coreA > 0) {
        const [fr, fg, fb] = cfgRef.current.palette.fast[0];
        const [mr, mg, mb] = cfgRef.current.palette.mid[0];
        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
        grd.addColorStop(0,   `rgba(${fr},${fg},${fb},${coreA.toFixed(2)})`);
        grd.addColorStop(0.3, `rgba(${mr},${mg},${mb},${(coreA * 0.7).toFixed(2)})`);
        grd.addColorStop(1,   "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nebula
      const nebulaA = 0.08 + Math.sin(now * 0.0006) * 0.04;
      const [nr, ng, nb] = cfgRef.current.palette.mid[0];
      const ngrd = ctx.createRadialGradient(cx, cy, 0, cx, cy, MAX_R * 0.45);
      ngrd.addColorStop(0,   `rgba(${nr},${ng},${nb},${nebulaA.toFixed(3)})`);
      ngrd.addColorStop(0.5, `rgba(${Math.floor(nr*0.4)},${Math.floor(ng*0.25)},${Math.floor(nb*0.3)},${(nebulaA * 0.4).toFixed(3)})`);
      ngrd.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = ngrd;
      ctx.fillRect(0, 0, W, H);

      // Shockwaves
      for (const sw of shockwaves) {
        sw.r    += (3.2 + sw.r * 0.012) * (dt / 16);
        sw.alpha = Math.max(0, sw.alpha - 0.008 * (dt / 16));
        if (sw.r >= sw.maxR) { sw.alpha = 0; continue; }
        ctx.globalAlpha = sw.alpha;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth   = sw.width * Math.max(0.2, 1 - sw.r / sw.maxR);
        ctx.shadowBlur  = 8;
        ctx.shadowColor = sw.color;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0.1, sw.r), 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur  = 0;
        ctx.globalAlpha = 1;
      }

      // Particles
      for (const p of particles) {
        p.px = cx + Math.cos(p.angle) * p.r;
        p.py = cy + Math.sin(p.angle) * p.r;
        p.r    += p.speed * (dt / 16);
        p.life += p.decay * (dt / 16);
        const x = cx + Math.cos(p.angle) * p.r;
        const y = cy + Math.sin(p.angle) * p.r;
        const alpha = p.alpha * Math.max(0, 1 - p.life);
        if (alpha < 0.01) continue;

        ctx.globalAlpha = alpha * 0.45;
        ctx.strokeStyle = p.color;
        ctx.lineWidth   = p.size * 0.7;
        ctx.shadowBlur  = p.size * 2;
        ctx.shadowColor = p.color;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(x, y); ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.fillStyle   = p.color;
        ctx.shadowBlur  = p.size * 4;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.1, p.size), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur  = 0;
        ctx.globalAlpha = 1;
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dark]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>{children}</div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   4. BACKGROUND LINES — Canvas
   Grid with horizontal streams, vertical drops,
   scanner beam and sparkles at intersections
══════════════════════════════════════════════════════════ */

function BackgroundLinesBg({ dark, cfg, children }: { dark: boolean; cfg: BglCfg; children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const cfgRef    = useRef<BglCfg>(cfg);
  useEffect(() => { cfgRef.current = cfg; }, [cfg]);

  // density in deps so stream count rebuilds when it changes
  const densityMul = cfg.densityMul;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const W   = canvas.offsetWidth;
    const H   = canvas.offsetHeight;
    if (!W || !H) return;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);

    const COLS = 20;
    const ROWS = 28;
    const cw = W / COLS;
    const ch = H / ROWS;

    const BG      = dark ? "#000000" : "#F0F2F7";
    const FADE_BG = dark ? "rgba(0,0,0,0.28)" : "rgba(240,242,247,0.28)";
    const GRID_C  = dark ? "rgba(81,81,92,0.13)"  : "rgba(139,155,180,0.16)";

    // Streams store colorIdx — actual RGB looked up from cfgRef at draw time
    type HStream = { row:number; x:number; baseSpd:number; len:number; colorIdx:number; alpha:number; dir:1|-1 };
    type VDrop   = { col:number; y:number; baseSpd:number; len:number; colorIdx:number; alpha:number };
    type Spark   = { col:number; row:number; life:number };

    const hLen = cfgRef.current.palette.hRgb.length;
    const vLen = cfgRef.current.palette.vRgb.length;

    // Build streams — density controls average count per row
    const streams: HStream[] = [];
    for (let r = 0; r < ROWS; r++) {
      const n = Math.max(1, Math.round((0.8 + Math.random() * 1.4) * densityMul));
      for (let i = 0; i < n; i++) {
        const dir = Math.random() > 0.22 ? 1 : -1 as 1|-1;
        streams.push({
          row: r,
          x: Math.random() * W,
          baseSpd: (0.7 + Math.random() * 2.8) * dir,
          len: 55 + Math.random() * 180,
          colorIdx: Math.floor(Math.random() * hLen),
          alpha: 0.55 + Math.random() * 0.45,
          dir,
        });
      }
    }

    // Build drops — density also affects column density
    const drops: VDrop[] = [];
    for (let c = 0; c < COLS; c++) {
      if (Math.random() < (0.38 + densityMul * 0.25)) {
        drops.push({
          col: c,
          y: Math.random() * H,
          baseSpd: 0.35 + Math.random() * 1.1,
          len: 28 + Math.random() * 65,
          colorIdx: Math.floor(Math.random() * vLen),
          alpha: 0.25 + Math.random() * 0.35,
        });
      }
    }

    const sparks: Spark[] = [];
    let lastSparkT = 0;

    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);

    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(now - last, 32);
      last = now;
      const { speedMul, palette } = cfgRef.current;

      ctx.fillStyle = FADE_BG;
      ctx.fillRect(0, 0, W, H);

      // Base grid
      ctx.strokeStyle = GRID_C;
      ctx.lineWidth   = 0.5;
      ctx.globalAlpha = 1;
      for (let r = 0; r <= ROWS; r++) {
        const y = r * ch;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      for (let c = 0; c <= COLS; c++) {
        const x = c * cw;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }

      // Scanner beam
      const scanX = ((now * 0.000028) % 1.5 - 0.25) * W;
      const [sr0, sg0, sb0] = palette.hRgb[0];
      const sg = ctx.createLinearGradient(scanX - 220, 0, scanX + 220, 0);
      sg.addColorStop(0,    "rgba(0,0,0,0)");
      sg.addColorStop(0.35, `rgba(${sr0},${sg0},${sb0},0.045)`);
      sg.addColorStop(0.5,  dark ? "rgba(255,255,255,0.06)" : `rgba(${sr0},${sg0},${sb0},0.05)`);
      sg.addColorStop(0.65, `rgba(${sr0},${sg0},${sb0},0.045)`);
      sg.addColorStop(1,    "rgba(0,0,0,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, W, H);

      // H-Streams
      for (const s of streams) {
        s.x += s.baseSpd * speedMul * (dt / 16);
        if (s.dir === 1  && s.x > W + s.len) s.x = -s.len;
        if (s.dir === -1 && s.x < -s.len)    s.x =  W + s.len;

        const y    = s.row * ch;
        const head = s.x;
        const tail = head - s.len * s.dir;
        const [r, g, b] = palette.hRgb[s.colorIdx % palette.hRgb.length];

        const g2 = ctx.createLinearGradient(tail, 0, head, 0);
        g2.addColorStop(0,    "rgba(0,0,0,0)");
        g2.addColorStop(0.65, `rgba(${r},${g},${b},${(s.alpha * 0.75).toFixed(2)})`);
        g2.addColorStop(0.88, `rgba(${r},${g},${b},${s.alpha.toFixed(2)})`);
        g2.addColorStop(1,    dark ? "rgba(255,255,255,0.95)" : `rgba(${r},${g},${b},1)`);

        ctx.globalAlpha = 1;
        ctx.strokeStyle = g2;
        ctx.lineWidth   = 1.1 + (s.len > 160 ? 0.4 : 0);
        ctx.shadowBlur  = 5;
        ctx.shadowColor = `rgba(${r},${g},${b},0.8)`;
        ctx.beginPath(); ctx.moveTo(tail, y); ctx.lineTo(head, y); ctx.stroke();
        ctx.shadowBlur  = 0;

        if (now - lastSparkT > 60 && Math.random() < 0.012) {
          const nc = Math.round(head / cw);
          if (nc >= 0 && nc <= COLS) { sparks.push({ col: nc, row: s.row, life: 1 }); lastSparkT = now; }
        }
      }

      // V-Drops
      for (const d of drops) {
        d.y += d.baseSpd * speedMul * (dt / 16);
        if (d.y > H + d.len) d.y = -d.len;

        const x    = d.col * cw;
        const head = d.y;
        const tail = head - d.len;
        const [r, g, b] = palette.vRgb[d.colorIdx % palette.vRgb.length];

        const g3 = ctx.createLinearGradient(0, tail, 0, head);
        g3.addColorStop(0,   "rgba(0,0,0,0)");
        g3.addColorStop(0.6, `rgba(${r},${g},${b},${(d.alpha * 0.7).toFixed(2)})`);
        g3.addColorStop(0.9, `rgba(${r},${g},${b},${d.alpha.toFixed(2)})`);
        g3.addColorStop(1,   dark ? "rgba(200,220,255,0.75)" : "rgba(100,130,180,0.65)");

        ctx.strokeStyle = g3;
        ctx.lineWidth   = 0.75;
        ctx.shadowBlur  = 3;
        ctx.shadowColor = `rgba(${r},${g},${b},0.6)`;
        ctx.beginPath(); ctx.moveTo(x, tail); ctx.lineTo(x, head); ctx.stroke();
        ctx.shadowBlur  = 0;
      }

      // Intersection sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life -= 0.045 * (dt / 16);
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        const sx = sp.col * cw;
        const sy = sp.row * ch;
        const spr = Math.max(0.1, sp.life * 4.5);
        const [sparkR, sparkG, sparkB] = dark ? [255,255,255] : palette.hRgb[0];
        ctx.globalAlpha = sp.life;
        ctx.fillStyle   = `rgb(${sparkR},${sparkG},${sparkB})`;
        ctx.shadowBlur  = 10;
        ctx.shadowColor = `rgba(${sparkR},${sparkG},${sparkB},0.9)`;
        ctx.beginPath(); ctx.arc(sx, sy, spr, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur  = 0;
        ctx.globalAlpha = 1;
      }

      // Vignette
      const vg = ctx.createRadialGradient(W/2, H/2, H * 0.15, W/2, H/2, H * 0.9);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, dark ? "rgba(0,0,0,0.60)" : "rgba(215,220,235,0.50)");
      ctx.globalAlpha = 1;
      ctx.fillStyle   = vg;
      ctx.fillRect(0, 0, W, H);

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dark, densityMul]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   BIG BANG CARD — previews with controls
══════════════════════════════════════════════════════════ */

function BigBangCard() {
  const { t, bi } = useI18n();
  const dark = useDarkMode();
  const [speedId,   setSpeedId]   = useState<BBSpeedId>("normal");
  const [paletteId, setPaletteId] = useState("pink");

  const speedOpt = BB_SPEEDS.find(s => s.id === speedId)!;
  const palette  = BB_PALETTES.find(p => p.id === paletteId)!;

  const cfg: BBCfg = { speedMul: speedOpt.mul, bangInterval: speedOpt.interval, palette };

  const ctrl    = dark ? "rgba(255,255,255,0.07)" : "rgba(25,25,28,0.08)";
  const idle    = dark ? "#B3B3BC" : "#888896";
  const ef      = { name: "Big Bang", tags: ["Animado", "Canvas"] as EffectTag[] };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-md)" }}>
      {/* Preview */}
      <div className="h-80 relative overflow-hidden">
        <VortexBg dark={dark} cfg={cfg}><VortexContent dark={dark} /></VortexBg>
      </div>

      {/* Controls */}
      <div className="border-t border-border bg-card px-5 py-3 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Speed", "Velocidade")}</span>
          <div className="flex gap-1">
            <SegmentedControl size="sm" aria-label={t("Speed", "Velocidade")} value={speedId} onValueChange={v => setSpeedId(v as typeof speedId)} options={BB_SPEEDS.map(s => ({ value: s.id, label: <>{bi(s.label)}</> }))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Colors", "Cores")}</span>
          <div className="flex flex-wrap gap-1">
            <SegmentedControl size="sm" aria-label={t("Colors", "Cores")} value={paletteId} onValueChange={v => setPaletteId(v as typeof paletteId)} options={BB_PALETTES.map(p => ({ value: p.id, label: <><span className="flex gap-1"> {p.swatches.slice(0, 2).map((hex, i) => ( <span key={i} style={{ width: 7, height: 7, borderRadius: 2, background: hex, display: "inline-block" }} /> ))} </span> {p.label}</> }))} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 space-y-3">
        <div className="flex items-start gap-3 justify-between">
          <div>
            <h3 className="text-body font-black text-foreground tracking-[-0.025em]">{ef.name}</h3>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed">
              {t("Cyclic cosmic explosion: particles burst from the center with concentric shockwaves, light trails and a nebular glow. Conveys scale, power and impact.", "Explosão cósmica cíclica: partículas saem do centro com ondas de choque concêntricas, rastros de luz e um brilho nebular. Transmite escala, poder e impacto.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {ef.tags.map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>{bi(TAG_LABEL[tg])}</span>
            ))}
          </div>
        </div>
        <p className="text-label text-muted-foreground/70 leading-relaxed">
          {t("2D canvas with a radially fired particle system. Shockwaves with growing radius and decreasing opacity. Core glow via radialGradient + persistent nebula. Line trail between previous and current position.", "Canvas 2D com um sistema de partículas disparadas radialmente. Ondas de choque com raio crescente e opacidade decrescente. Brilho do núcleo via radialGradient + nebulosa persistente. Rastro em linha entre a posição anterior e a atual.")}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   BG LINES CARD — previews with controls
══════════════════════════════════════════════════════════ */

function BgLinesCard() {
  const { t, bi } = useI18n();
  const dark = useDarkMode();
  const [speedId,   setSpeedId]   = useState<BglSpeedId>("normal");
  const [paletteId, setPaletteId] = useState("pink");
  const [densityId, setDensityId] = useState<BglDensityId>("normal");

  const speedOpt   = BGL_SPEEDS.find(s => s.id === speedId)!;
  const palette    = BGL_PALETTES.find(p => p.id === paletteId)!;
  const densityOpt = BGL_DENSITIES.find(d => d.id === densityId)!;

  const cfg: BglCfg = { speedMul: speedOpt.mul, palette, densityMul: densityOpt.val };

  const ctrl = dark ? "rgba(255,255,255,0.07)" : "rgba(25,25,28,0.08)";
  const idle = dark ? "#B3B3BC" : "#888896";
  const ef   = { name: "Background Lines", tags: ["Animado", "Canvas"] as EffectTag[] };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-md)" }}>
      {/* Preview */}
      <div className="h-80 relative overflow-hidden">
        <BackgroundLinesBg dark={dark} cfg={cfg}><LinesContent dark={dark} /></BackgroundLinesBg>
      </div>

      {/* Controls */}
      <div className="border-t border-border bg-card px-5 py-3 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Speed", "Velocidade")}</span>
          <div className="flex gap-1">
            <SegmentedControl size="sm" aria-label={t("Speed", "Velocidade")} value={speedId} onValueChange={v => setSpeedId(v as typeof speedId)} options={BGL_SPEEDS.map(s => ({ value: s.id, label: <>{bi(s.label)}</> }))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Density", "Densidade")}</span>
          <div className="flex gap-1">
            <SegmentedControl size="sm" aria-label={t("Density", "Densidade")} value={densityId} onValueChange={v => setDensityId(v as typeof densityId)} options={BGL_DENSITIES.map(d => ({ value: d.id, label: <>{bi(d.label)}</> }))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Colors", "Cores")}</span>
          <div className="flex flex-wrap gap-1">
            <SegmentedControl size="sm" aria-label={t("Colors", "Cores")} value={paletteId} onValueChange={v => setPaletteId(v as typeof paletteId)} options={BGL_PALETTES.map(p => ({ value: p.id, label: <><span className="flex gap-1"> {p.swatches.map((hex, i) => ( <span key={i} style={{ width: 7, height: 7, borderRadius: 2, background: hex, display: "inline-block" }} /> ))} </span> {p.label}</> }))} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 space-y-3">
        <div className="flex items-start gap-3 justify-between">
          <div>
            <h3 className="text-body font-black text-foreground tracking-[-0.025em]">{ef.name}</h3>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed">
              {t("Horizontal streams and vertical drops with lit gradients, scanner beam and sparkles at intersections. Evokes data flow, pipelines and infrastructure.", "Fluxos horizontais e gotas verticais com gradientes luminosos, feixe de scanner e faíscas nas interseções. Evoca fluxo de dados, pipelines e infraestrutura.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {ef.tags.map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>{bi(TAG_LABEL[tg])}</span>
            ))}
          </div>
        </div>
        <p className="text-label text-muted-foreground/70 leading-relaxed">
          {t("2D canvas with a cell grid. H-streams with a tail gradient; V-drops with a bright tip. Sinusoidal scanner beam. Sparks at intersections. Perimeter radial vignette.", "Canvas 2D com grade de células. H-streams com gradiente na cauda; V-drops com ponta brilhante. Feixe de scanner senoidal. Faíscas nas interseções. Vinheta radial no perímetro.")}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   5. WOBBLE CARD
   Inspiration: Aceternity Wobble Card
   Card with 3D perspective that tilts on hover + pink spotlight
══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   CONTEÚDO DOS PREVIEWS
══════════════════════════════════════════════════════════ */

function HeroContent({ dark }: { dark: boolean }) {
  const { t, lang } = useI18n();
  const c = dark ? "#F6F6F7" : "#19191C";
  const m = dark ? "#888896" : "#B3B3BC";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", padding: 24 }}>
      <div style={{ maxWidth: 280 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 99, border: `1px solid ${dark ? "rgba(255,255,255,0.15)" : "rgba(25,25,28,0.15)"}`, marginBottom: 14 }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: "#FC0256", display: "inline-block" }} />
          <span style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: dark ? "rgba(255,255,255,0.6)" : "#888896", textTransform: "uppercase", letterSpacing: "0.06em" }}>{t("v2.0 available", "v2.0 disponível")}</span>
        </div>
        <h1 style={{ fontSize: "var(--text-h3)", fontWeight: 900, color: c, lineHeight: 1.15, letterSpacing: "-0.03em", marginBottom: 10 }}>
          {lang === "pt" ? <>A plataforma para<br />times que entregam.</> : <>The platform for<br />teams that ship.</>}
        </h1>
        <p style={{ fontSize: "var(--text-body-sm)", color: m, lineHeight: 1.6, marginBottom: 18 }}>
          {t("Deploy, observability and monitoring in one place.", "Deploy, observabilidade e monitoramento em um só lugar.")}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button type="button" size="sm">
            {t("Get started", "Começar")} <ArrowRight aria-hidden />
          </Button>
          <Button type="button" size="sm" variant="outline">
            {t("View demo", "Ver demo")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function StatsContent({ dark }: { dark: boolean }) {
  const { t, lang } = useI18n();
  const m = dark ? "#888896" : "#B3B3BC";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", padding: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, maxWidth: 300, width: "100%" }}>
        <h2 style={{ fontSize: "var(--text-subtitle-lg)", fontWeight: 900, color: dark ? "#F6F6F7" : "#19191C", letterSpacing: "-0.025em", textAlign: "center", lineHeight: 1.2 }}>
          {lang === "pt" ? <>Passe o mouse para revelar<br />o que está embaixo.</> : <>Hover to reveal<br />what's below.</>}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, width: "100%" }}>
          {[{ v: "99.9%", l: "Uptime" }, { v: "50ms", l: t("Latency", "Latência") }, { v: "10k+", l: t("Customers", "Clientes") }].map(s => (
            <div key={s.l} style={{ textAlign: "center", padding: "10px 6px", borderRadius: 10, background: dark ? "rgba(25,25,28,0.60)" : "rgba(255,255,255,0.70)", backdropFilter: "blur(8px)", border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(25,25,28,0.08)"}` }}>
              <div style={{ fontSize: "var(--text-body)", fontWeight: 900, color: "#FC0256" }}>{s.v}</div>
              <div style={{ fontSize: "var(--text-caption)", color: m }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VortexContent({ dark }: { dark: boolean }) {
  const { t, lang } = useI18n();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", padding: 24 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 99, background: dark ? "rgba(252,2,86,0.15)" : "rgba(252,2,86,0.10)", border: `1px solid rgba(252,2,86,0.25)`, marginBottom: 14 }}>
          <Zap style={{ width: 12, height: 12, color: "#FC0256" }} />
          <span style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: "#FC0256", textTransform: "uppercase", letterSpacing: "0.07em" }}>{t("Processing", "Processamento")}</span>
        </div>
        <h2 style={{ fontSize: "var(--text-subtitle-lg)", fontWeight: 900, color: dark ? "#F6F6F7" : "#19191C", letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: 8 }}>
          {lang === "pt" ? <>1M+ eventos<br />por segundo.</> : <>1M+ events<br />per second.</>}
        </h2>
        <p style={{ fontSize: "var(--text-label)", color: dark ? "#888896" : "#B3B3BC" }}>
          {t("Distributed infrastructure with zero downtime.", "Infraestrutura distribuída com zero downtime.")}
        </p>
      </div>
    </div>
  );
}

function LinesContent({ dark }: { dark: boolean }) {
  const { t } = useI18n();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", padding: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 300 }}>
        <p style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: dark ? "#696977" : "#B3B3BC", textTransform: "uppercase", letterSpacing: "0.07em" }}>{t("Integrations", "Integrações")}</p>
        {[
          { icon: Shield, label: "GitHub Actions", status: "active" },
          { icon: BarChart2, label: "Datadog", status: "active" },
          { icon: Package, label: "Docker Hub", status: "setup" },
        ].map(item => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: dark ? "rgba(25,25,28,0.70)" : "rgba(255,255,255,0.80)", backdropFilter: "blur(8px)", border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(25,25,28,0.08)"}` }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: dark ? "rgba(252,2,86,0.15)" : "rgba(252,2,86,0.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <item.icon style={{ width: 14, height: 14, color: "#FC0256" }} />
            </div>
            <span style={{ flex: 1, fontSize: "var(--text-label)", fontWeight: 600, color: dark ? "#F6F6F7" : "#19191C" }}>{item.label}</span>
            <span style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: item.status === "active" ? "var(--success)" : dark ? "#888896" : "#B3B3BC" }}>● {item.status === "active" ? t("Active", "Ativo") : t("Setting up", "Configurando")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   EFFECT CARD — documentation wrapper for each effect
══════════════════════════════════════════════════════════ */

type EffectTag = "Animado" | "Interativo" | "Canvas" | "SVG" | "3D";

type EffectDef = {
  id: string;
  name: string;
  tags: EffectTag[];
  description: string;
  technique: string;
  components: string[];
  useWhen: string[];
  avoidWhen: string[];
  previewDark: React.ReactNode;
  previewLight: React.ReactNode;
};

const TAG_LABEL: Record<EffectTag, { en: string; pt: string }> = {
  "Animado":    { en: "Animated",    pt: "Animado" },
  "Interativo": { en: "Interactive", pt: "Interativo" },
  "Canvas":     { en: "Canvas",      pt: "Canvas" },
  "SVG":        { en: "SVG",         pt: "SVG" },
  "3D":         { en: "3D",          pt: "3D" },
};

const tagColors: Record<EffectTag, { bg: string; color: string }> = {
  "Animado":    { bg: "rgba(96,165,250,0.12)",   color: "#60a5fa" },
  "Interativo": { bg: "rgba(167,139,250,0.12)",   color: "#a78bfa" },
  "Canvas":     { bg: "rgba(251,191,36,0.12)",    color: "#f59e0b" },
  "SVG":        { bg: "rgba(34,197,94,0.12)",     color: "#22c55e" },
  "3D":         { bg: "rgba(251,113,133,0.12)",   color: "#fb7185" },
};

function EffectCard({ ef }: { ef: EffectDef }) {
  const { t, bi } = useI18n();
  const dark = useDarkMode();
  const [tab, setTab] = useState<"spec" | "usage">("spec");
  const preview = dark ? ef.previewDark : ef.previewLight;

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden"
      style={{ boxShadow: "var(--shadow-md)" }}>
      {/* Interactive preview */}
      <div className="h-80 relative overflow-hidden">
        {preview}
      </div>

      {/* Info */}
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-3 justify-between">
          <div>
            <h3 className="text-body font-black text-foreground tracking-[-0.025em]">{ef.name}</h3>
            <p className="text-body-sm text-muted-foreground mt-1 leading-relaxed">{ef.description}</p>
          </div>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {ef.tags.map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>
                {bi(TAG_LABEL[tg])}
              </span>
            ))}
          </div>
        </div>

        <div className="w-fit">
          <SegmentedControl size="sm" aria-label={t("Show", "Mostrar")} value={tab} onValueChange={v => setTab(v as typeof tab)} options={(["spec", "usage"] as const).map(k => ({ value: k, label: <>{k === "spec" ? t("Technique", "Técnica") : t("When to use", "Quando usar")}</> }))} />
        </div>

        {tab === "spec" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Implementation", "Implementação")}</p>
              <p className="text-body-sm text-foreground/80 mt-1 leading-relaxed">{ef.technique}</p>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-muted-foreground">{t("Compatible components", "Componentes compatíveis")}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {ef.components.map(c => (
                  <span key={c} className="px-2 py-1 rounded-sm bg-muted text-label text-foreground/80">{c}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "usage" && (
          <div className="space-y-3">
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em]" style={{ color: "var(--success)" }}>✓ {t("Use when", "Usar quando")}</p>
              <ul className="mt-1 space-y-1">
                {ef.useWhen.map((w, i) => (
                  <li key={i} className="text-body-sm text-muted-foreground flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 mt-1" style={{ color: "var(--success)" }} />{w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-caption font-semibold uppercase tracking-[0.06em] text-destructive">✕ {t("Avoid when", "Evitar quando")}</p>
              <ul className="mt-1 space-y-1">
                {ef.avoidWhen.map((w, i) => (
                  <li key={i} className="text-body-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-destructive shrink-0 mt-1 text-label">✕</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   EFFECT DEFINITIONS
══════════════════════════════════════════════════════════ */

/* Gradient Animation and Canvas Reveal are rendered via dedicated cards — not included in this array */
const effects: EffectDef[] = [
];

/* ══════════════════════════════════════════════════════════
   TOKENS
══════════════════════════════════════════════════════════ */

const getBgTokenGroups = (t: (en: string, pt: string) => string): TokenGroup[] => [
  {
    group: t("Gradient Animation — blobs", "Gradient Animation — blobs"),
    tokens: [
      { name: "--graphite-700", description: t("Blob base dark", "Base do blob (dark)"),    light: "#3E3E46", dark: "#3E3E46", isColor: true },
      { name: "--pink-900",  description: t("Blob accent dark", "Destaque do blob (dark)"),  light: "#2B0813", dark: "#2B0813", isColor: true },
      { name: "--graphite-100", description: t("Blob base light", "Base do blob (light)"),   light: "#E9E9EC", isColor: true },
      { name: "--pink-50",   description: t("Blob accent light", "Destaque do blob (light)"), light: "#FFF2F5", isColor: true },
    ],
  },
  {
    group: t("Canvas Reveal — hover cells", "Canvas Reveal — células no hover"),
    tokens: [
      { name: "--graphite-900", description: t("Dark cell (tone 1)", "Célula escura (tom 1)"),  light: "#19191C", dark: "#19191C", isColor: true },
      { name: "--graphite-800", description: t("Dark cell (tone 2)", "Célula escura (tom 2)"),  light: "#2C2C33", dark: "#2C2C33", isColor: true },
      { name: "--graphite-700", description: t("Dark cell (tone 3)", "Célula escura (tom 3)"),  light: "#3E3E46", dark: "#3E3E46", isColor: true },
      { name: "--graphite-200", description: t("Light cell", "Célula clara"),         light: "#D4D4D9", isColor: true },
    ],
  },
  {
    group: t("Big Bang — Pink palette (default)", "Big Bang — paleta Pink (padrão)"),
    tokens: [
      { name: "fast[0]",  description: t("Fast particle — white tip", "Partícula rápida — ponta branca"),           light: "#ffffff", dark: "#ffffff", isColor: true },
      { name: "mid[0]",   description: t("Medium particle — primary accent", "Partícula média — destaque primário"),          light: "#FC0256", dark: "#FC0256", isColor: true },
      { name: "mid[1]",   description: t("Medium particle — pinkish variation", "Partícula média — variação rosada"),          light: "#F78BA7", dark: "#F78BA7", isColor: true },
      { name: "slow[0]",  description: t("Slow particle — dark graphite", "Partícula lenta — graphite escuro"),          light: "#51515C", dark: "#51515C", isColor: true },
      { name: "slow[2]",  description: t("Slow particle — medium graphite", "Partícula lenta — graphite médio"),           light: "#888896", dark: "#888896", isColor: true },
    ],
  },
  {
    group: t("Background Lines — H-streams Pink palette (default)", "Background Lines — H-streams, paleta Pink (padrão)"),
    tokens: [
      { name: "hRgb[0]",  description: t("Horizontal stream — pure pink", "Stream horizontal — pink puro"),           light: "#FC0256", dark: "#FC0256", isColor: true },
      { name: "hRgb[1]",  description: t("Horizontal stream — soft pink", "Stream horizontal — pink suave"),          light: "#F78BA7", dark: "#F78BA7", isColor: true },
      { name: "hRgb[3]",  description: t("Stream tip — warm white", "Ponta do stream — branco quente"),              light: "#ffffff", dark: "#ffffff", isColor: true },
    ],
  },
  {
    group: t("Background Lines — V-drops (graphite, all modes)", "Background Lines — V-drops (graphite, todos os modos)"),
    tokens: [
      { name: "vRgb[0]",  description: t("Vertical drop — dark graphite", "Drop vertical — graphite escuro"),            light: "#51515C", dark: "#51515C", isColor: true },
      { name: "vRgb[1]",  description: t("Vertical drop — medium graphite", "Drop vertical — graphite médio"),             light: "#696977", dark: "#696977", isColor: true },
      { name: "vRgb[2]",  description: t("Vertical drop — light graphite", "Drop vertical — graphite claro"),             light: "#888896", dark: "#888896", isColor: true },
    ],
  },
];

/* ══════════════════════════════════════
   DOODLE TEXTURE — textura de ícones de traço
══════════════════════════════════════ */
function DoodleTextureCard() {
  const { t, bi } = useI18n();
  const dark = useDarkMode();
  const [scale, setScale] = useState<"p" | "m" | "g">("m");
  const [colorId, setColorId] = useState("neutra");
  const colors: { id: string; label: string; value?: string }[] = [
    { id: "neutra", label: t("Neutral", "Neutra") },
    { id: "forte", label: t("Strong", "Forte"), value: dark ? "var(--graphite-700)" : "var(--graphite-300)" },
    { id: "primaria", label: t("Primary", "Primária"), value: dark ? "var(--primary)" : "var(--primary-muted-foreground)" },
  ];
  const color = colors.find(c => c.id === colorId)?.value;
  const ctrl = dark ? "rgba(255,255,255,0.07)" : "rgba(19,26,39,0.08)";
  const idle = dark ? "#8898B0" : "#627288";
  const base = import.meta.env.BASE_URL;
  const downloads: [string, string][] = [
    [t("SVG light", "SVG claro"), doodleTextureFiles.claro], [t("SVG dark", "SVG escuro"), doodleTextureFiles.escuro],
    [t("SVG primary", "SVG primária"), doodleTextureFiles.primaria], [t("SVG stroke (currentColor)", "SVG traço (currentColor)"), doodleTextureFiles.traco],
    [t("PNG light 1600 px", "PNG claro 1600 px"), doodleTextureFiles.pngClaro], [t("PNG dark 1600 px", "PNG escuro 1600 px"), doodleTextureFiles.pngEscuro],
  ];
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden" style={{ boxShadow: "var(--shadow-md)" }}>
      <div className="relative isolate h-80 overflow-hidden bg-background">
        <DoodleTexture scale={scale} color={color} />
        {/* conteúdo em card sólido: a textura fica atrás, nunca sob o texto */}
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="rounded-lg border border-border bg-card px-2 py-1" style={{ boxShadow: "var(--shadow-lg)" }}>
            <HeroContent dark={dark} />
          </div>
        </div>
      </div>
      <div className="border-t border-border bg-card px-5 py-3 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Scale", "Escala")}</span>
          <SegmentedControl size="sm" aria-label={t("Scale", "Escala")} value={scale} onValueChange={v => setScale(v as typeof scale)} options={(["p", "m", "g"] as const).map(s => ({ value: s, label: s.toUpperCase() }))} />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-caption font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{t("Stroke", "Traço")}</span>
          <SegmentedControl size="sm" aria-label={t("Stroke", "Traço")} value={colorId} onValueChange={v => setColorId(v as typeof colorId)} options={colors.map(c => ({ value: c.id, label: c.label }))} />
        </div>
      </div>
      <div className="border-t border-border px-5 py-4 space-y-4">
        <div className="flex items-start gap-3 justify-between">
          <h3 className="text-body font-black text-foreground tracking-[-0.025em]">{t("Doodle Texture", "Textura doodle")}</h3>
          <div className="flex flex-wrap gap-1 justify-end shrink-0">
            {(["SVG"] as EffectTag[]).map(tg => (
              <span key={tg} className="px-2 py-1 rounded-sm text-caption font-bold uppercase tracking-wide whitespace-nowrap"
                style={{ background: tagColors[tg].bg, color: tagColors[tg].color }}>{bi(TAG_LABEL[tg])}</span>
            ))}
          </div>
        </div>
        <p className="text-body-sm leading-relaxed text-muted-foreground max-w-3xl">{t('A seamless pattern of line icons with fashion pieces only, so it reads as fashion at a glance: dress, pants, skirt, cap, sunglasses, sandal, sneaker and t-shirt. Eight drawings, no loose ornaments, on an 800 px tile.', 'Padrão sem emenda de ícones de traço só com peças de moda, para ler como moda à primeira vista: vestido, calça, saia, boné, óculos de sol, sandália, tênis e camiseta. Oito desenhos, sem enfeites soltos, em um ladrilho de 800 px.')} {t("Strokes are solid colors, never transparent: graphite-200 on the light theme and graphite-800 on the dark theme by default, as in the reference wallpaper. In React the drawing is applied as a mask, so the stroke can take any token.", "Os traços são cores sólidas, nunca transparentes: grafite-200 no tema claro e grafite-800 no escuro por padrão, como no papel de parede de referência. No React o desenho é aplicado como máscara, então o traço aceita qualquer token.")}</p>
        {/* Celular: um arquivo por linha, todos com a mesma largura e 44 px de toque */}
        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
          {downloads.map(([label, file]) => (
            <a key={file} href={base + file} download className="inline-flex items-center justify-center gap-1 rounded-full toque:min-h-11 border border-border bg-card px-3 py-1 text-label font-semibold text-foreground transition-colors hover:border-[var(--border-strong)] hover:bg-accent hover:text-foreground">
              <Download className="h-3.5 w-3.5" aria-hidden /> {label}
            </a>
          ))}
        </div>
        <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { DoodleTexture } from "@/app/components/ui/doodle-texture";

<section className="relative isolate">
  <DoodleTexture scale="m" />              {/* grafite-200 / grafite-800 */}
  <DoodleTexture color="var(--primary)" />  {/* qualquer token */}
  …
</section>

/* fora do React (CSS) */
background: var(--background) url("/texturas/doodle-moda-claro.svg") 0 0 / 640px repeat;`}</code></pre>
        <ul className="grid gap-1 text-body-sm text-muted-foreground sm:grid-cols-2">
          <li>• {t("Use behind heroes, empty states, onboarding and waiting screens; never behind long text.", "Use atrás de heros, estados vazios, onboarding e telas de espera; nunca atrás de texto longo.")}</li>
          <li>• {t("Keep the default grays for a quiet background; the primary stroke is for small areas or brand moments.", "Mantenha os cinzas padrão para um fundo discreto; o traço primário é para áreas pequenas ou momentos de marca.")}</li>
          <li>• {t("The tile is seamless in both directions; keep the scale between 480 and 800 px so the icons read.", "O ladrilho não tem emenda nas duas direções; mantenha a escala entre 480 e 800 px para os ícones lerem.")}</li>
          <li>• {t("Static and decorative: no motion, aria-hidden, no pointer events.", "Estática e decorativa: sem movimento, aria-hidden, sem eventos de ponteiro.")}</li>
        </ul>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN EXPORT
══════════════════════════════════════════════════════════ */

export function BackgroundsShowcase() {
  const { t, bi } = useI18n();
  const bgTokenGroups = getBgTokenGroups(t);
  return (
    <div className="space-y-14">

      {/* Intro */}
      <div className="space-y-4">
        <p className="text-body text-muted-foreground leading-relaxed max-w-2xl">
          {t("Four animated, interactive background patterns — each with a distinct visual personality, adapted to the Design System's graphite + pink palette. The previews respond to the site's dark/light mode — use the toggle at the top of the page to switch. All previews are interactive: hover to feel the effects in real time.",
            "Quatro padrões de fundo animados e interativos — cada um com uma personalidade visual distinta, adaptados à paleta graphite + pink do Design System. Os previews respondem ao modo dark/light do site — use o botão no topo da página para alternar. Todos os previews são interativos: passe o mouse para sentir os efeitos em tempo real.")}
        </p>

        {/* Legend */}
        <div className="flex flex-wrap gap-2">
          {(Object.entries(tagColors) as [EffectTag, { bg: string; color: string }][]).map(([tag, style]) => (
            <span key={tag} className="px-2 py-1 rounded-sm text-caption font-semibold"
              style={{ background: style.bg, color: style.color }}>
              {bi(TAG_LABEL[tag])}
            </span>
          ))}
        </div>
      </div>

      {/* Degradê animado — componente (ui/degrade-animado.tsx) */}
      <section id="degrade-animado" className="scroll-mt-32">
        <SecaoDegradeAnimado />
      </section>

      {/* Gradient Animation — dedicated card with controls */}
      <section id="gradient-anim-bg">
        <GradientAnimCard />
      </section>

      {/* Canvas Reveal — dedicated card with color and size controls */}
      <section id="canvas-reveal-bg">
        <VejaEm secao="cards" ancora="card-animacao" titulo={t("Canvas Reveal moved to Cards", "O Canvas Reveal agora fica em Cards")} texto={t("It is an effect applied to cards: the demo, the controls and when to use it are in Cards › Animation.", "É um efeito aplicado a cards: a demonstração, os controles e quando usar estão em Cards › Animação.")} />
      </section>

      {/* Big Bang — dedicated card with speed and palette controls */}
      <section id="vortex-bg">
        <BigBangCard />
      </section>

      {/* Background Lines — dedicated card with speed, density and palette controls */}
      <section id="bg-lines-bg">
        <BgLinesCard />
      </section>

      {/* Doodle Texture — textura de ícones de traço */}
      <section id="doodle-bg">
        <DoodleTextureCard />
      </section>

      {/* Remaining effects */}
      {effects.length > 0 && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {effects.map(ef => (
            <section key={ef.id} id={`${ef.id}-bg`}>
              <EffectCard ef={ef} />
            </section>
          ))}
        </div>
      )}

      {/* Usage guide */}
      <section id="section-backgrounds" className="space-y-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Composition guide", "Guia de composição")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("How to combine the four effects on a landing page — with a palette suggestion for each section.", "Como combinar os quatro efeitos em uma landing page — com sugestão de paleta para cada seção.")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: t("Technical SaaS", "SaaS técnico"),
              mode: "dark-first" as const,
              accent: "var(--primary-text)",
              sections: [
                { label: "Hero",     effect: "Gradient Animation", note: t("Soft blobs, high legibility", "Blobs suaves, alta legibilidade"),   band: "#1e2a3d", accent: "#3b6fd4" },
                { label: "Features", effect: "Bg Lines Graphite",   note: t("Data grid, dense", "Grade de dados, densa"),             band: "#19191C", accent: "#B3B3BC" },
                { label: t("Pricing", "Preços"),  effect: "Canvas Reveal",      note: t("Hover reveals plan card", "Hover revela o card do plano"),       band: "#000000", accent: "var(--success)" },
                { label: "CTA",      effect: "Big Bang Pink",   note: t("Impact explosion at the close", "Explosão de impacto no fechamento"),band: "#1a0e0e", accent: "#FC0256" },
              ],
            },
            {
              title: t("Data product", "Produto de dados"),
              mode: "dark" as const,
              accent: "#7C3AED",
              sections: [
                { label: "Hero",        effect: "Big Bang Cosmos",    note: t("Conveys scale and power", "Transmite escala e poder"),          band: "#000000", accent: "#7C3AED" },
                { label: "Dashboard",   effect: "Canvas Reveal",      note: t("Product screenshot with hover", "Screenshot do produto com hover"),  band: "#2C2C33", accent: "#06b6d4" },
                { label: t("Integrations", "Integrações"), effect: "Bg Lines Cyan",     note: t("Evokes pipelines and flow", "Evoca pipelines e fluxo"),          band: "#0f1e2e", accent: "#0ea5e9" },
                { label: t("Conversion", "Conversão"),   effect: "Big Bang + Wobble",  note: t("Highlighted pink CTA", "CTA pink em destaque"),          band: "#000000", accent: "#FC0256" },
              ],
            },
            {
              title: t("Consumer product", "Produto consumer"),
              mode: "light-first" as const,
              accent: "#8B5CF6",
              sections: [
                { label: "Hero",        effect: "Gradient Animation", note: t("Light — soft, welcoming", "Light — suave, acolhedor"),        band: "#F6F6F7", accent: "#8B5CF6" },
                { label: "Features",    effect: "Bg Lines Graphite",   note: t("Neutral and elegant", "Neutro e elegante"),               band: "#ffffff",  accent: "#B3B3BC" },
                { label: t("Testimonials", "Depoimentos"), effect: "Canvas Reveal",      note: t("Light on social proof cards", "Light em cards de prova social"),  band: "#F6F6F7",  accent: "#3b82f6" },
                { label: "CTA",         effect: "Big Bang Aurora",    note: t("Dark inversion + final energy", "Inversão dark + energia final"),   band: "#19191C",  accent: "#8B5CF6" },
              ],
            },
          ].map(guide => (
            <div key={guide.title} className="rounded-lg border border-border bg-card overflow-hidden">
              {/* Card header */}
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <div>
                  <p className="text-body-sm font-bold text-foreground">{guide.title}</p>
                  <p className="text-caption font-semibold uppercase tracking-[0.07em] mt-1"
                    style={{ color: guide.accent }}>{guide.mode}</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full" style={{ background: guide.accent }} />
              </div>

              {/* Page section strips */}
              <div className="divide-y divide-border/60">
                {guide.sections.map((s, i) => (
                  <div key={i} className="flex items-stretch">
                    {/* Color swatch strip — full height, labeled */}
                    <div className="w-1.5 shrink-0" style={{ background: s.accent, opacity: 0.7 }} />
                    <div className="flex-1 px-3 py-2 flex items-start gap-3"
                      style={{ background: `${s.band}12` }}>
                      {/* Section label badge */}
                      <div className="pt-1 shrink-0">
                        <span className="inline-block text-caption font-bold uppercase tracking-[0.08em] px-1 py-1 rounded-sm text-foreground/60 border border-border bg-muted/40"
                          style={{ minWidth: 52, textAlign: "center" }}>{s.label}</span>
                      </div>
                      {/* Effect name + description */}
                      <div className="min-w-0">
                        <p className="text-caption font-semibold text-foreground leading-tight truncate">{s.effect}</p>
                        <p className="text-caption text-muted-foreground leading-snug mt-1">{s.note}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Palette × Effect — compatibility table. Sem rolagem horizontal (regra do DS): no espaço estreito vira lista. */}
        <div className="@container rounded-lg border border-border bg-card overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-body-sm font-bold text-foreground">{t("Palettes × Usage context", "Paletas × Contexto de uso")}</p>
            <p className="text-caption text-muted-foreground mt-1">{t("Quick guide to which palette to use for each section type.", "Guia rápido de qual paleta usar em cada tipo de seção.")}</p>
          </div>
          {(() => {
            const linhas = [
                  { palette: "Pink", dot: "#FC0256", personality: t("Energy, urgency, primary brand", "Energia, urgência, marca principal"), bb: t("Launch hero, CTA", "Hero de lançamento, CTA"), bgl: t("Technical features, B2B product", "Funcionalidades técnicas, produto B2B") },
                  { palette: "Cosmos",  dot: "#7C3AED", personality: t("Mystery, scale, ambition", "Mistério, escala, ambição"),         bb: t("Impact hero, splash screens", "Hero de impacto, telas de splash"),  bgl: t("AI product, data, ML", "Produto de IA, dados, ML") },
                  { palette: "Ocean",  dot: "#0EA5E9", personality: t("Trust, flow, technology", "Confiança, fluxo, tecnologia"),      bb: t("Infrastructure product, cloud", "Produto de infraestrutura, cloud"),  bgl: t("Pipelines, ETL, integrations", "Pipelines, ETL, integrações") },
                  { palette: "Neon",    dot: "#22D3EE", personality: t("Innovation, future, creative energy", "Inovação, futuro, energia criativa"),bb: t("Gaming, creativity, agencies", "Games, criatividade, agências"),    bgl: t("Dev product, realtime, live", "Produto para devs, realtime, ao vivo") },
                  { palette: "Cyan",   dot: "#06B6D4", personality: t("Precision, data, clean technical", "Precisão, dados, técnico e limpo"),   bb: "—",                                bgl: t("Dashboard, analytics, CI/CD", "Dashboard, analytics, CI/CD") },
                  { palette: "Aurora",  dot: "#8B5CF6", personality: t("Premium, creative, distinctive", "Premium, criativo, diferenciado"),  bb: t("Consumer CTA, consumer product", "CTA consumer, produto consumer"),   bgl: t("Design tools, creative platforms", "Ferramentas de design, plataformas criativas") },
                  { palette: "Graphite", dot: "#B3B3BC", personality: t("Neutral, elegant, subtle background", "Neutro, elegante, fundo sutil"),  bb: "—",                                bgl: t("Features background, light mode", "Fundo de features, light mode") },
                ];
            const ponto = (cor: string) => <span aria-hidden className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cor }} />;
            return (
              <>
                <table className="hidden w-full text-label @xl:table">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left px-4 py-2 text-muted-foreground font-semibold w-28">{t("Palette", "Paleta")}</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-semibold">{t("Personality", "Personalidade")}</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-semibold">Big Bang</th>
                      <th className="text-left px-3 py-2 text-muted-foreground font-semibold">Bg Lines</th>
                    </tr>
                  </thead>
                  <tbody>
                    {linhas.map(row => (
                      <tr key={row.palette} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2"><div className="flex items-center gap-2">{ponto(row.dot)}<span className="font-semibold text-foreground">{row.palette}</span></div></td>
                        <td className="px-3 py-2 text-muted-foreground">{row.personality}</td>
                        <td className="px-3 py-2 text-muted-foreground">{row.bb}</td>
                        <td className="px-3 py-2 text-muted-foreground">{row.bgl}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <ul className="m-0 list-none p-0 text-label @xl:hidden">
                  {linhas.map(row => (
                    <li key={row.palette} className="border-b border-border/50 px-4 py-3 last:border-0">
                      <p className="flex items-center gap-2 font-semibold text-foreground">{ponto(row.dot)}{row.palette}</p>
                      <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">{t("Personality", "Personalidade")}:</span> {row.personality}</p>
                      <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Big Bang:</span> {row.bb}</p>
                      <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Bg Lines:</span> {row.bgl}</p>
                    </li>
                  ))}
                </ul>
              </>
            );
          })()}
        </div>
      </section>

      {/* Tokens */}
      <section id="backgrounds-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Color tokens", "Tokens de cor")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">
            {t("Reference values for the system's four Canvas patterns. Big Bang and Background Lines use interchangeable palettes — the tokens below document the default palette (Pink).", "Valores de referência para os quatro padrões Canvas do sistema. Big Bang e Background Lines usam paletas intercambiáveis — os tokens abaixo documentam a paleta padrão (Pink).")}
          </p>
        </div>
        <TokenTable groups={bgTokenGroups} />
      </section>

    </div>
  );
}

/* Degradê animado: o componente DegradeAnimado (ui/degrade-animado.tsx) e o uso nas telas de conta. */
function SecaoDegradeAnimado() {
  const { t } = useI18n();
  const regras = [
    t("Duas duplas de focos difusos: em cada dupla, um rosa e um amarelo pastel, lado a lado, próximos e sem um ficar por cima do outro.", "Duas duplas de focos difusos: em cada dupla, um rosa e um amarelo pastel, lado a lado, próximos e sem um ficar por cima do outro."),
    t("Equilíbrio: a segunda dupla é sempre o espelho da primeira em relação ao centro. Quando uma está em cima à esquerda, a outra está embaixo à direita, e as cores nunca se acumulam de um lado só.", "Equilíbrio: a segunda dupla é sempre o espelho da primeira em relação ao centro. Quando uma está em cima à esquerda, a outra está embaixo à direita, e as cores nunca se acumulam de um lado só."),
    t("As duplas atravessam a área e se cruzam no meio; uma volta completa leva 20 segundos. Com “menos movimento”, os focos ficam parados.", "As duplas atravessam a área e se cruzam no meio; uma volta completa leva 20 segundos. Com “menos movimento”, os focos ficam parados."),
    t("Sempre atrás de um card (por exemplo, as telas de conta ou um hero curto). Sobre o degradê, o card fica sem borda.", "Sempre atrás de um card (por exemplo, as telas de conta ou um hero curto). Sobre o degradê, o card fica sem borda."),
  ];
  const evitar = [
    t("Atrás de texto corrido sem card: as cores competem com a leitura.", "Atrás de texto corrido sem card: as cores competem com a leitura."),
    t("Em várias seções da mesma página, ou em fundo escuro (use as luzes difusas).", "Em várias seções da mesma página, ou em fundo escuro (use as luzes difusas)."),
    t("Usar o amarelo pastel em outra coisa: ele é decorativo e nunca significa aviso.", "Usar o amarelo pastel em outra coisa: ele é decorativo e nunca significa aviso."),
  ];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Degradê animado", "Degradê animado")}</h2>
        <p className="mt-1 max-w-2xl text-body-sm leading-relaxed text-muted-foreground">{t("Um fundo rosa bem claro, em tons pastel, com focos de cor que se movem devagar atrás de um card. É um componente pronto: coloque dentro de uma área com relative isolate overflow-hidden, ou use fundo=\"degrade\" na moldura de conta.", "Um fundo rosa bem claro, em tons pastel, com focos de cor que se movem devagar atrás de um card. É um componente pronto: coloque dentro de uma área com relative isolate overflow-hidden, ou use fundo=\"degrade\" na moldura de conta.")}</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <MolduraDeConta
          telaCheia={false}
          fundo="degrade"
          inicioHref="#degrade-animado"
          titulo={t("Que bom ter você aqui!", "Que bom ter você aqui!")}
          descricao={t("Tela de exemplo, com dados fictícios.", "Tela de exemplo, com dados fictícios.")}
          className="py-16"
        >
          <form className="grid gap-y-6" onSubmit={(e) => e.preventDefault()}>
            <Campo rotulo={t("E-mail", "E-mail")} type="email" autoComplete="off" placeholder="nome@exemplo.com" />
            <Button type="submit" size="lg" className="w-full"><LogIn aria-hidden />{t("Entrar", "Entrar")}</Button>
          </form>
        </MolduraDeConta>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.06em] text-foreground">{t("Como funciona", "Como funciona")}</p>
          <ul className="mt-2 space-y-2">
            {regras.map((r) => (
              <li key={r} className="flex items-start gap-2 text-body-sm leading-relaxed text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0" style={{ color: "var(--success)" }} aria-hidden />{r}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-caption font-semibold uppercase tracking-[0.06em] text-foreground">{t("Evite", "Evite")}</p>
          <ul className="mt-2 space-y-2">
            {evitar.map((r) => (
              <li key={r} className="flex items-start gap-2 text-body-sm leading-relaxed text-muted-foreground"><X className="mt-1 h-4 w-4 shrink-0 text-destructive" aria-hidden />{r}</li>
            ))}
          </ul>
        </div>
      </div>
      <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { DegradeAnimado } from "@/app/components/ui/degrade-animado";

<section className="relative isolate overflow-hidden">
  <DegradeAnimado />
  <div className="rounded-xl bg-card">…</div>   {/* card sem borda */}
</section>

{/* Nas telas de conta */}
<MolduraDeConta fundo="degrade" titulo="Entrar">…</MolduraDeConta>`}</code></pre>
      <TokenTable groups={[{
        group: t("Degradê animado", "Degradê animado"),
        tokens: [
          { name: "--degrade-rosa", description: t("Foco rosa da primeira dupla", "Foco rosa da primeira dupla"), light: "pink-200 · 80%" },
          { name: "--degrade-rosa-claro", description: t("Foco rosa da segunda dupla", "Foco rosa da segunda dupla"), light: "pink-100 · 100%" },
          { name: "--degrade-amarelo", description: t("Foco amarelo pastel das duas duplas (só decorativo)", "Foco amarelo pastel das duas duplas (só decorativo)"), light: "#FCE6C6 · 90%" },
          { name: "--degrade-base", description: t("Fundo da página atrás dos focos", "Fundo da página atrás dos focos"), light: "brand-rose (#FFF2F5)" },
        ],
      }]} />
    </div>
  );
}

/* Gradiente da marca pronto para reuso (ex.: fundo por trás do header em Navegação › Header global) */
export function FundoGradienteDaMarca({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  const palette = dark ? DARK_PALETTE : LIGHT_PALETTE;
  const blobColors = (dark ? DEFAULT_DARK : DEFAULT_LIGHT)
    .map(id => palette.find(e => e.id === id)?.blob)
    .filter(Boolean) as string[];
  return <GradientAnimBg dark={dark} blobColors={blobColors}>{children}</GradientAnimBg>;
}

/** O que evitar no Canvas Reveal (mostrado em Cards › O que evitar). */
export function evitarCanvasReveal(t: (en: string, pt: string) => string) {
  return [t("Mobile — hover doesn't exist on touch.", "Mobile — hover não existe em telas touch."), t("Cards with a lot of internal information.", "Cards com muita informação interna."), t("Contexts with a reduced-motion preference.", "Contextos com preferência por movimento reduzido.")];
}
