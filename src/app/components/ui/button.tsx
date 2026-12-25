import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";

import { cn } from "./utils";
import { ligarEntradaDoFoco } from "./entrada-do-foco";

// Foco: o contorno grafite (--ring) aparece só para quem navega pelo teclado. Quem toca ou clica não vê contorno em
// nenhum botão, nem quando uma janela abre e o foco vai sozinho para um botão (ui/entrada-do-foco.ts e a regra "Foco
// só no teclado" do theme.css). Ligado uma vez por página, assim que algum botão do DS é carregado.
ligarEntradaDoFoco();

// Padrão único: botão de 40 px, mesma altura do campo de texto. Forma: pílula.
// Texto no token do botão (14 px, seminegrito; escala tipográfica). No toque (celular ou tela de dedo),
// todo botão tem 44 px de altura; no computador com mouse, 40 px (sm: 32 px).

// Secundário (contorno), o mesmo desenho para variant="secondary" e o apelido variant="outline".
const varianteSecundaria =
  "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input-fundo/30 dark:border-input dark:hover:bg-input-fundo/50";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-button font-semibold transition-all disabled:cursor-not-allowed disabled:shadow-none disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground disabled:hover:bg-disabled disabled:hover:text-disabled-foreground dark:disabled:bg-disabled dark:disabled:hover:bg-disabled dark:disabled:border-transparent [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 aria-invalid:border-error",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-[var(--primary-hover)]",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 dark:bg-destructive/60",
        // Secundário (contorno): o botão secundário do DS é um só (o de contorno).
        // Use variant="secondary". variant="outline" é apelido do mesmo botão, mantido para nada quebrar nos produtos.
        secondary: varianteSecundaria,
        outline: varianteSecundaria,
        // Suave: rosa clarinho com o texto num vermelho mais escuro.
        // Para uma ação de importância secundária que ainda pede cor, como a inscrição "Notificar lançamento" do
        // CampoComBotao; nunca para a ação principal da página (essa é o default, cheio). Fundo --primary-muted, texto
        // --primary-text, sem borda. Hover um passo mais forte (8% da primária no fundo). Medido: claro 5,1:1 (#BC0A41
        // sobre #FEDFE6), hover 4,6:1; escuro 7,3:1 (#F78BA7 sobre o rosa a 16% no card), hover 6,8:1. Desabilitado e
        // carregando seguem as regras de todos os botões (cinza; a própria cor a 80%).
        suave:
          "bg-primary-muted text-primary-text hover:bg-[color-mix(in_srgb,var(--primary)_8%,var(--primary-muted))]",
        // Contorno rosa (contorno da marca): borda de 1 px e texto em --primary-text, fundo transparente. Para a ação de um
        // card de destaque da marca (o card de convite) quando já existe outro botão cheio na mesma área: mantém a cor da
        // marca sem competir com o botão cheio. Hover: a primária a 6% no fundo; toque (active): a 12%. Foco, desabilitado
        // e carregando seguem as regras de todos os botões. Contraste do texto e da borda: AA no claro e no escuro
        // (--primary-text sobre o card). Para uma ação secundária neutra, ao lado da principal, use o contorno cinza
        // (variant="secondary"); nunca o contorno rosa ao lado de um botão rosa cheio no mesmo card.
        "contorno-marca":
          "border border-[var(--primary-text)] bg-transparent text-primary-text hover:bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] active:bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] dark:hover:bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] dark:active:bg-[color-mix(in_srgb,var(--primary)_22%,transparent)]",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 disabled:bg-transparent disabled:hover:bg-transparent dark:disabled:bg-transparent",
        link: "text-primary-text underline-offset-4 hover:underline disabled:bg-transparent disabled:hover:bg-transparent disabled:no-underline",
      },
      // 44 px no toque com as variantes do próprio Tailwind (max-sm e pointer-coarse), além da variante toque do DS:
      // assim o botão tem 44 px no celular mesmo num produto que copiou ui/ e theme.css mas não carrega o theme.css no
      // mesmo CSS do @import "tailwindcss". Medido: 44 px a 390 px de tela (com e sem dedo) e 40 px no
      // computador com mouse.
      size: {
        default: "h-10 px-4 has-[>svg]:px-3 toque:h-11 max-sm:h-11 pointer-coarse:h-11",
        sm: "h-8 rounded-sm gap-1 px-3 text-button has-[>svg]:px-2 toque:h-11 max-sm:h-11 pointer-coarse:h-11",
        lg: "h-11 rounded-md px-5 text-body has-[>svg]:px-4",
        // Ícone: 40 px no computador, 44 px no toque. icon-lg: 44 px sempre (botões de ícone soltos, como o menu).
        icon: "size-10 rounded-md toque:size-11 max-sm:size-11 pointer-coarse:size-11",
        "icon-lg": "size-11 rounded-md",
      },
      // Forma, igual nos dois DS: a pílula é o padrão. Todo
      // botão é pílula (rounded-full) em qualquer variante e tamanho; o botão só de ícone vira círculo. "quadrado" (cantos
      // de 12 px; 8 px no sm) é exceção rara: botão colado a um campo ou dentro de uma barra de ferramentas de cantos
      // retos, onde a pílula destoa do que está em volta. "padrao" é o nome antigo de "quadrado" (de quando o
      // padrão eram os cantos de 12 px) e continua aceito.
      forma: {
        pilula: "rounded-full",
        quadrado: "",
        padrao: "",
      },
      // Texto do botão: sempre uma linha só, em qualquer tela. O rótulo é curto (um verbo e, se preciso, o objeto)
      // para caber, inclusive no celular; o que precisar de explicação vai no texto em volta, não no botão.
      // A prop quebra continua aceita por compatibilidade: "celular", "sempre" e "nunca" dão o mesmo resultado.
      quebra: {
        celular: "whitespace-nowrap",
        nunca: "whitespace-nowrap",
        sempre: "whitespace-nowrap",
      },
      // Camadas: quando o botão pode carregar (prop carregando passada, true ou false), o rótulo e o
      // "carregando" ficam empilhados na mesma célula; a largura é a da maior das duas e nada pula ao trocar.
      camadas: {
        sim: "inline-grid place-items-center [grid-template-areas:'x'] *:[grid-area:x]",
        nao: "",
      },
    },
    compoundVariants: [
      // Na pílula, 4 px a mais de cada lado: o texto não encosta na curva.
      { forma: "pilula", size: "default", class: "px-5 has-[>svg]:px-4" },
      { forma: "pilula", size: "sm", class: "px-4 has-[>svg]:px-3" },
      { forma: "pilula", size: "lg", class: "px-6 has-[>svg]:px-5" },
      // Com camadas, o ícone fica dentro da camada do rótulo: o respiro menor do botão com ícone vale do mesmo jeito.
      { camadas: "sim", forma: "pilula", size: "default", class: "has-[>[data-camada=parado]>svg]:px-4" },
      { camadas: "sim", forma: "pilula", size: "sm", class: "has-[>[data-camada=parado]>svg]:px-3" },
      { camadas: "sim", forma: "pilula", size: "lg", class: "has-[>[data-camada=parado]>svg]:px-5" },
      { camadas: "sim", forma: ["quadrado", "padrao"], size: "default", class: "has-[>[data-camada=parado]>svg]:px-3" },
      { camadas: "sim", forma: ["quadrado", "padrao"], size: "sm", class: "has-[>[data-camada=parado]>svg]:px-2" },
      { camadas: "sim", forma: ["quadrado", "padrao"], size: "lg", class: "has-[>[data-camada=parado]>svg]:px-4" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      forma: "pilula",
      quebra: "nunca",
      camadas: "nao",
    },
  },
);

// Carregando: o botão que carrega continua colorido, levemente esmaecido. O botão
// que está trabalhando fica na cor da própria variante (o vermelho do principal, o contorno do secundário), a 80% de
// opacidade, sem receber clique nem passar o mouse. Desabilitado (cinza, --disabled) é outra coisa: a ação não está
// disponível. Medido a 80%: texto branco sobre o principal 3,4:1 (Dani Moscatelli) e 4,0:1 (FindLook); texto escuro do
// contorno, 9:1 ou mais. Exportado para o BotaoDeEnvio e quem desenha o próprio conteúdo usarem o mesmo estado.
const classeDoCarregando = "pointer-events-none opacity-80";

type ButtonProps = React.ComponentProps<"button"> &
  Omit<VariantProps<typeof buttonVariants>, "camadas"> & {
    asChild?: boolean;
    /**
     * Ocupado, trabalhando: mostra o giro antes do rótulo (ou do textoCarregando), mantém a cor da
     * variante um pouco esmaecida (80%), bloqueia o clique (aria-disabled, sem o cinza do desabilitado) e marca
     * aria-busy. Passe sempre (true ou false) num botão que pode carregar: a largura já reserva o giro e não pula.
     */
    carregando?: boolean;
    /** Texto no lugar do rótulo enquanto carrega ("Salvando…"). Sem ele, fica o próprio rótulo, com o giro. */
    textoCarregando?: React.ReactNode;
  };

// forwardRef: com React 18, sem ele a ref do Radix (asChild em PopoverTrigger, TooltipTrigger,
// DropdownMenuTrigger…) se perdia no Button e o Popover ficava fora da tela (translate(0, -200%)), por exemplo o
// seletor de data dentro de uma janela.
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, forma, quebra, asChild = false, carregando, textoCarregando, children, onClick, ...props },
  ref,
) {
  const Comp = asChild ? Slot : "button";
  // Uma linha só sempre; quebra fica aceita só por compatibilidade.
  const quebraEfetiva = quebra ?? "nunca";
  // Carregando: camadas só quando o botão pode carregar (prop passada) e desenha o próprio conteúdo (asChild não).
  const ocupado = !!carregando;
  const comCamadas = carregando !== undefined && !asChild;
  // Texto lido pelo leitor de tela enquanto carrega: o textoCarregando, ou "Carregando" junto do rótulo.
  const anuncio = typeof textoCarregando === "string" ? textoCarregando : textoCarregando == null ? "Carregando" : "";

  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      {...props}
      data-carregando={ocupado || undefined}
      aria-busy={ocupado ? true : props["aria-busy"]}
      aria-disabled={ocupado ? true : props["aria-disabled"]}
      className={cn(
        buttonVariants({ variant, size, forma, quebra: quebraEfetiva, camadas: comCamadas ? "sim" : "nao" }),
        ocupado && !props.disabled && classeDoCarregando,
        className,
      )}
      // Ocupado não recebe clique: nem do mouse (pointer-events), nem do teclado ou do Enter num formulário.
      onClick={ocupado ? (e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault() : onClick}
    >
      {comCamadas ? (
        <>
          <span data-camada="parado" className={cn("inline-flex items-center justify-center gap-2", ocupado && "invisible")}>
            {children}
          </span>
          <span
            data-camada="carregando"
            aria-hidden={typeof textoCarregando === "string" || undefined}
            className={cn("inline-flex items-center justify-center gap-2 [&>svg:not([data-giro])]:hidden", !ocupado && "invisible")}
          >
            {/* O giro do DS; com "menos movimento", fica parado e o texto continua dizendo que está carregando. */}
            <LoaderCircle data-giro aria-hidden className="motion-safe:animate-spin" />
            {textoCarregando ?? children}
          </span>
          <span className="sr-only" aria-live="polite">{ocupado ? anuncio : ""}</span>
        </>
      ) : (
        children
      )}
    </Comp>
  );
});

export { Button, buttonVariants, classeDoCarregando };
