"use client";

import * as React from "react";

import { cn } from "./utils";
import { estadosDoCampo } from "./input";

/**
 * Textarea (área de texto).
 *
 * Altura: começa com 2 linhas (64 px) e cresce linha a linha enquanto a pessoa escreve, até 5 linhas (136 px); dali em
 * diante para de crescer e o texto rola por dentro. O crescimento é suave (--duration-fast); com "menos movimento", a
 * altura muda sem animação. `rows` maior que 2 começa mais alto; um max-h no className muda o limite; `crescer={false}`
 * (ou um className com resize-y, quando a pessoa ajusta a altura) desliga o crescimento.
 *
 * `contador` (com maxLength) mostra "120 de 500" embaixo, alinhado à borda esquerda do campo: cinza enquanto há folga,
 * no tom de aviso quando faltam 10% ou menos e no tom de erro no limite. Para leitores de tela, o aviso só fala quando
 * faltam 20 caracteres ou menos ("Restam 12 caracteres"), para não anunciar cada letra.
 */
type TextareaProps = React.ComponentProps<"textarea"> & {
  contador?: boolean;
  /** Cresce com o texto até 5 linhas e depois rola por dentro (padrão: sim). */
  crescer?: boolean;
};

/**
 * Ajusta a altura ao texto, entre o min-height e o max-height do campo. Para a transição de altura funcionar, mede com a
 * altura automática sem transição, volta à altura de antes e só então aplica a nova.
 */
function ajustarAltura(el: HTMLTextAreaElement, animar: boolean) {
  const estilo = getComputedStyle(el);
  const antes = el.getBoundingClientRect().height;
  const borda = parseFloat(estilo.borderTopWidth) + parseFloat(estilo.borderBottomWidth);
  const minimo = parseFloat(estilo.minHeight) || 0;
  const maximo = parseFloat(estilo.maxHeight) || Infinity;
  el.style.transition = "none";
  el.style.height = "auto";
  const conteudo = el.scrollHeight + borda;
  const alvo = Math.min(Math.max(conteudo, minimo), maximo);
  el.style.overflowY = conteudo > maximo + 1 ? "auto" : "hidden";
  if (animar) {
    el.style.height = `${antes}px`;
    void el.offsetHeight;
  }
  el.style.transition = "";
  el.style.height = `${alvo}px`;
}

// forwardRef: a ref chega ao <textarea> (Radix asChild, react-hook-form), como no Button e no Input.
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ className, contador = false, crescer: crescerPedido = true, maxLength, onChange, rows = 2, "aria-describedby": descritos, ...props }, ref) {
  // Quando a pessoa ajusta a altura arrastando (resize-y no className), o campo não cresce sozinho.
  const crescer = crescerPedido && !/(^|\s)resize(-x|-y)?(\s|$)/.test(className ?? "");
  const inicial = String(props.value ?? props.defaultValue ?? "").length;
  const [quantos, setQuantos] = React.useState(inicial);
  const idContador = React.useId();
  const interno = React.useRef<HTMLTextAreaElement | null>(null);
  const juntarRef = React.useCallback((el: HTMLTextAreaElement | null) => {
    interno.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  }, [ref]);
  React.useEffect(() => {
    if (props.value !== undefined) setQuantos(String(props.value).length);
  }, [props.value]);

  // Altura certa na primeira pintura (sem animar), a cada mudança do valor controlado e quando a largura muda.
  React.useLayoutEffect(() => {
    if (crescer && interno.current) ajustarAltura(interno.current, false);
  }, [crescer]);
  React.useLayoutEffect(() => {
    if (crescer && interno.current && props.value !== undefined) ajustarAltura(interno.current, true);
  }, [crescer, props.value]);
  React.useEffect(() => {
    const el = interno.current;
    if (!crescer || !el || typeof ResizeObserver === "undefined") return;
    let largura = el.clientWidth;
    const observador = new ResizeObserver(() => {
      if (el.clientWidth === largura) return;
      largura = el.clientWidth;
      ajustarAltura(el, false);
    });
    observador.observe(el);
    return () => observador.disconnect();
  }, [crescer]);

  const campo = (
    <textarea
      ref={juntarRef}
      data-slot="textarea"
      rows={rows}
      maxLength={maxLength}
      onChange={(e) => {
        setQuantos(e.target.value.length);
        if (crescer && props.value === undefined) ajustarAltura(e.currentTarget, true);
        onChange?.(e);
      }}
      aria-describedby={contador && maxLength ? [descritos, idContador].filter(Boolean).join(" ") : descritos}
      className={cn(
        "resize-none border-input-borda placeholder:text-muted-foreground dark:bg-input-fundo/30 flex min-h-16 w-full rounded-md border-(length:--input-borda-largura) bg-input-background px-3 py-1.5 text-body leading-6 outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:border-[var(--border-strong)]",
        // Linhas de 24 px + 16 px (6 px de respiro e 2 px de borda, em cima e embaixo): 2 linhas = 64 px, 5 linhas =
        // 136 px. Sem crescer, a altura segue as linhas (rows) e o texto rola.
        crescer ? "max-h-34 overflow-y-hidden" : "field-sizing-fixed",
        estadosDoCampo,
        // A altura também entra na transição dos estados (mesma duração; nenhuma com "menos movimento").
        "transition-[color,background-color,border-color,box-shadow,height]",
        className,
      )}
      {...props}
    />
  );
  if (!contador || !maxLength) return campo;

  const restam = maxLength - quantos;
  const tom = restam <= 0 ? "text-error-text" : restam <= maxLength * 0.1 ? "text-warning-text" : "text-muted-foreground";
  return (
    <div data-slot="textarea-com-contador" className="grid gap-1">
      {campo}
      <p className={cn("m-0 text-label tabular-nums transition-colors", tom)}>
        <span aria-hidden>{quantos} de {maxLength}</span>
        <span id={idContador} className="sr-only">Até {maxLength} caracteres.</span>
        <span className="sr-only" aria-live="polite">{restam <= 20 ? (restam <= 0 ? "Limite de caracteres atingido." : `Restam ${restam} caracteres.`) : ""}</span>
      </p>
    </div>
  );
});

export { Textarea };
