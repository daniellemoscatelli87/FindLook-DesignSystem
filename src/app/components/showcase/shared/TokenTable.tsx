import React, { useState, useEffect } from "react";
import { useI18n } from "../../../i18n";
import { valorDoToken } from "./temaTokens";
import { Dica } from "../../ui/tooltip";

export type TokenRow = {
  name: string;
  description: string;
  light: string;
  dark?: string;
  isColor?: boolean;
};

export type TokenGroup = {
  group: string;
  tokens: TokenRow[];
};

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

function Swatch({ value }: { value: string }) {
  if (value.toLowerCase() === "transparent") {
    return (
      <div
        className="h-4 w-4 rounded-sm border border-border shrink-0"
        style={{ background: "repeating-linear-gradient(45deg,#ccc 0,#ccc 2px,#fff 2px,#fff 6px)" }}
      />
    );
  }
  return (
    <div
      className="h-4 w-4 rounded-sm border border-black/10 shrink-0"
      style={{ background: value }}
    />
  );
}

function TokenRowItem({ token: digitado, isDark }: { token: TokenRow; isDark: boolean }) {
  const { t } = useI18n();
  // O valor vem do theme.css quando o token existe lá; o digitado só vale para o que não é token global
  const real = valorDoToken(digitado.name);
  const token = real ? { ...digitado, light: real.claro, dark: real.escuro } : digitado;
  const value = isDark ? (token.dark ?? token.light) : token.light;
  const hasDarkVariant = !!token.dark && token.dark !== token.light;

  return (
    <div className="grid grid-cols-[1fr_1.5fr_1fr] items-center gap-4 px-3 py-2 border-b border-border last:border-0">
      <code className="text-label font-mono text-primary truncate">{token.name}</code>
      <span className="text-label text-muted-foreground leading-tight">{token.description}</span>

      <div className="flex items-center gap-1 justify-end">
        {token.isColor && <Swatch value={value} />}
        {/* Valor inteiro, quebrando a linha (30/11/2026): nada de reticências com o title do navegador. Com variante do
            outro tema, ela aparece na Dica do DS (mouse, foco e toque). */}
        {hasDarkVariant ? (
          <Dica texto={isDark ? `${t("Light", "Claro")}: ${token.light}` : `${t("Dark", "Escuro")}: ${token.dark}`}>
            <code tabIndex={0} className="max-w-[16rem] rounded-sm text-caption font-mono text-foreground/70 [overflow-wrap:anywhere] underline decoration-dotted decoration-muted-foreground/50 underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{value}</code>
          </Dica>
        ) : (
          <code className="max-w-[16rem] text-caption font-mono text-foreground/70 [overflow-wrap:anywhere]">{value}</code>
        )}
      </div>
    </div>
  );
}

export function TokenTable({ groups }: { groups: TokenGroup[] }) {
  const isDark = useDarkMode();
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="grid grid-cols-[1fr_1.5fr_1fr] items-center gap-4 px-3 pb-2 border-b border-border">
        <span className="text-caption font-semibold uppercase tracking-[0.07em] text-muted-foreground">{t("Token", "Token")}</span>
        <span className="text-caption font-semibold uppercase tracking-[0.07em] text-muted-foreground">{t("Usage", "Uso")}</span>
        <div className="flex items-center gap-2 justify-end">
          <span className="text-caption font-semibold uppercase tracking-[0.07em] text-muted-foreground">
            {t("Value", "Valor")}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-sm text-caption font-semibold uppercase tracking-wide bg-[var(--primary-muted)] text-primary-text">
            {isDark ? t("Dark", "Escuro") : t("Light", "Claro")}
          </span>
        </div>
      </div>

      {groups.map(g => (
        <div key={g.group}>
          <p className="text-caption font-semibold uppercase tracking-[0.07em] text-muted-foreground/60 mb-2 px-1">
            {g.group}
          </p>
          <div className="rounded-md border border-border bg-card overflow-hidden">
            {g.tokens.map(tk => (
              <TokenRowItem key={tk.name} token={tk} isDark={isDark} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
