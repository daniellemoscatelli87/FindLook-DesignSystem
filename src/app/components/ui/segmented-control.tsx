"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "./utils";

/**
 * SegmentedControl (controle segmentado)
 *
 * Opções acopladas, uma selecionada por vez, que se tocam como botões.
 * Use para escolhas curtas e exclusivas (2 a 5 opções, rótulos de uma ou duas palavras):
 * filtro, condição, período, modo de exibição. Sempre há uma opção selecionada.
 * Teclado: setas movem a seleção; Tab entra e sai do grupo.
 * Como campo de formulário (com rótulo, dentro de um formulário), no celular ocupa sempre a largura da área:
 * fullWidth="celular".
 * O rótulo de cada opção nunca quebra de linha: com fullWidth, as opções dividem a largura igualmente e
 * o respiro lateral diminui no celular; no toque, cada opção tem 44 px de altura.
 * soIcone: só os ícones à vista, opções quadradas (o nome continua para leitores de tela), para telas estreitas ao
 * lado de um campo de busca.
 */
export type SegmentedOption<T extends string = string> = {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type SegmentedControlProps<T extends string = string> = Omit<
  React.ComponentProps<typeof ToggleGroupPrimitive.Root>,
  "type" | "value" | "defaultValue" | "onValueChange" | "dir"
> & {
  options: SegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  /** suave: opção ativa com fundo claro da primária (padrão). solida: fundo na primária. */
  variant?: "suave" | "solida";
  size?: "sm" | "md" | "lg";
  /** Ocupa toda a largura, dividindo o espaço igualmente. "celular": só abaixo de 640 px; do 640 px em diante, do
   *  tamanho das opções. Use "celular" quando o controle é um campo de formulário (com rótulo, dentro do formulário). */
  fullWidth?: boolean | "celular";
  /** Só os ícones à vista (o nome de cada opção continua para leitores de tela). Para telas estreitas, ao lado de um
   *  campo que precisa do espaço; toda opção precisa de ícone. */
  soIcone?: boolean;
};

const sizes = {
  // Trilho em pílula (a pílula é o padrão): a primeira e a última opção ganham 4 px a mais por fora.
  sm: { root: "rounded-full", item: "first:pl-4 last:pr-4 h-8 px-3 text-button gap-1 [&_svg]:size-3.5 toque:h-11 toque:min-w-11" },
  md: { root: "rounded-full", item: "first:pl-5 last:pr-5 h-10 px-4 text-button gap-2 [&_svg]:size-4 toque:h-11 toque:min-w-11 max-sm:px-3" },
  lg: { root: "rounded-full", item: "first:pl-6 last:pr-6 h-11 px-5 text-body gap-2 [&_svg]:size-5 max-sm:px-3" },
} as const;

/**
 * Lógica de seleção em comum entre o SegmentedControl e o AlternadorCompacto: valor controlado ou não,
 * sempre uma opção selecionada, e as setas selecionando a próxima opção habilitada (como em um grupo de rádio), com
 * volta ao início e o foco acompanhando a seleção.
 */
export function useEscolhaSegmentada<T extends string>({
  options,
  value,
  defaultValue,
  onValueChange,
  seletorDoItem = "[data-slot=segmented-item]",
}: {
  options: SegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  seletorDoItem?: string;
}) {
  const [inner, setInner] = React.useState<T>(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const select = (v: T) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const enabled = options.filter((o) => !o.disabled);
    if (enabled.length < 2) return;
    const i = enabled.findIndex((o) => o.value === current);
    const next = enabled[(i + dir + enabled.length) % enabled.length];
    select(next.value);
    const idx = options.findIndex((o) => o.value === next.value);
    rootRef.current?.querySelectorAll<HTMLButtonElement>(seletorDoItem)[idx]?.focus();
  };
  return { current, select, rootRef, onKeyDown };
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  variant = "suave",
  size = "md",
  fullWidth = false,
  soIcone = false,
  className,
  ...props
}: SegmentedControlProps<T>) {
  const { current, select, rootRef, onKeyDown } = useEscolhaSegmentada({ options, value, defaultValue, onValueChange });
  const s = sizes[size];
  return (
    <ToggleGroupPrimitive.Root
      ref={rootRef}
      type="single"
      rovingFocus={false}
      onKeyDown={onKeyDown}
      value={current}
      onValueChange={(v) => {
        if (!v) return; // sempre há uma opção selecionada
        select(v as T);
      }}
      data-slot="segmented-control"
      data-variant={variant}
      data-so-icone={soIcone || undefined}
      className={cn(
        "inline-grid max-w-full grid-flow-col auto-cols-[minmax(max-content,1fr)] items-stretch overflow-hidden border border-border bg-card p-0 shadow-[var(--shadow-xs)]",
        fullWidth === true && "grid w-full",
        fullWidth === "celular" && "max-sm:grid max-sm:w-full sm:self-start sm:justify-self-start",
        s.root,
        className,
      )}
      {...props}
    >
      {options.map((opt) => (
        <ToggleGroupPrimitive.Item
          key={opt.value}
          value={opt.value}
          disabled={opt.disabled}
          tabIndex={opt.value === current ? 0 : -1}
          data-slot="segmented-item"
          className={cn(
            "relative inline-flex min-w-0 items-center justify-center whitespace-nowrap font-semibold text-muted-foreground",
            "border-l border-border first:border-l-0 outline-none transition-colors duration-150",
            "hover:bg-accent hover:text-foreground",
            "focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
            "disabled:pointer-events-none disabled:opacity-50",
            variant === "suave" && "data-[state=on]:bg-[var(--primary-suave)] data-[state=on]:text-[var(--primary-text,var(--primary))] data-[state=on]:hover:bg-[var(--primary-suave)] data-[state=on]:hover:text-[var(--primary-text,var(--primary))]",
            variant === "solida" && "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-[var(--primary-hover)]",
            s.item,
            // Só ícone: opção quadrada (a altura do tamanho), com o mesmo respiro dos dois lados.
            soIcone && "aspect-square px-0 first:pl-0 last:pr-0 max-sm:px-0 toque:min-w-11",
          )}
        >
          {opt.icon && <span aria-hidden className="shrink-0">{opt.icon}</span>}
          <span className={soIcone ? "sr-only" : undefined}>{opt.label}</span>
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}
