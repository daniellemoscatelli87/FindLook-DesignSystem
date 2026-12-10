"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { AlertCircle, Check, CheckCircle2, Clock, Info, XCircle } from "lucide-react";

import { cn } from "./utils";
import { BotaoFecharDoAlerta, CorpoRecolhivel, TituloRecolhivel, baseDoIconeDoAlerta, useDescricaoRecolhivel } from "./alert";

/**
 * Alerta com ação
 *
 * O mesmo desenho do Alert (ui/alert), com ações embaixo do texto: uma ação principal cheia no tom (BotaoDoAlerta) e,
 * se precisar, uma secundária em forma de link (LinkDoAlerta), na cor de texto do tom.
 * Regras:
 *  - compacto no computador e no celular: respiro de 12 × 16 px, ícone com base de 40 px à esquerda, título em 14 px
 *    negrito na cor de texto do tom e descrição em 14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo do
 *    título; descrição maior: o título fica alinhado com o topo do ícone;
 *  - o texto ocupa toda a largura que sobra ao lado do ícone, e cada linha vai até o fim antes de quebrar; as ações
 *    ficam na coluna do texto, alinhadas com o título (nunca com o ícone), em computador e celular; no celular, o
 *    ícone pode sair (`ocultarIconeNoCelular`);
 *  - as ações ficam sempre embaixo do texto, nunca ao lado; uma só ação principal, cheia no tom (32 px de altura no
 *    computador; 44 px no toque, a regra de toque do DS): o fundo é o mesmo da base do ícone; o link fica na cor de
 *    texto do tom (alerta azul, link azul; alerta vermelho, link vermelho); rótulos de no máximo 2 palavras;
 *  - Fechar ("x") opcional, na cor de texto do tom;
 *  - acordeão: só sem ações (alerta com ação nunca vira acordeão). Sem ações, no celular, uma descrição com mais de
 *    duas linhas fica recolhida e abre pelo título; com o "x", ele fica numa linha própria, acima de tudo.
 *    `recolhivel` força (true) ou desliga (false);
 *  - uma lista de requisitos (o que já foi cumprido e o que falta) é um status, não um alerta: mostre-a fora do alerta;
 *  - role="alert" para aviso e erro; role="status" para info e sucesso.
 * Tudo vem dos tokens: cor do estado (--info, --success, --warning, --error), cor de texto do estado
 * (--info-text, --success-text, --warning-text, --error-text), --card, --muted-foreground, --ring, --disabled e os
 * tokens de movimento. O arquivo é o mesmo nos dois design systems; só os tokens mudam.
 */

type TomDoAlerta = "info" | "sucesso" | "aviso" | "erro";

/* Cada tom define as variáveis que o alerta e os botões usam:
   --alerta-cor (borda e fundo), --alerta-texto (texto do alerta e do botão), --alerta-icone (ícone),
   --alerta-fundo (tinta do fundo sobre o card) e --alerta-base (tinta da base do ícone e do fundo do botão). */
const variaveisDoTom = cva("", {
  variants: {
    tom: {
      info: "[--alerta-cor:var(--info)] [--alerta-texto:var(--info-text)] [--alerta-icone:var(--info)] [--alerta-fundo:7%] [--alerta-base:18%]",
      sucesso: "[--alerta-cor:var(--success)] [--alerta-texto:var(--success-text)] [--alerta-icone:var(--success)] [--alerta-fundo:7%] [--alerta-base:18%]",
      aviso: "[--alerta-cor:var(--warning)] [--alerta-texto:var(--warning-text)] [--alerta-icone:var(--warning-text)] [--alerta-fundo:9%] [--alerta-base:14%]",
      erro: "[--alerta-cor:var(--error)] [--alerta-texto:var(--error-text)] [--alerta-icone:var(--error-text)] [--alerta-fundo:7%] [--alerta-base:18%]",
    },
  },
  defaultVariants: { tom: "info" },
});

const ICONE_DO_TOM: Record<TomDoAlerta, React.ElementType> = {
  info: Info,
  sucesso: CheckCircle2,
  aviso: AlertCircle,
  erro: XCircle,
};

const transicao =
  "transition-[background-color,color,border-color,text-decoration-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none";
const foco =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const ContextoDoAlerta = React.createContext<TomDoAlerta | null>(null);

type AlertaComAcaoProps = Omit<React.ComponentProps<"div">, "title"> & {
  tom?: TomDoAlerta;
  titulo: React.ReactNode;
  /** Troca o ícone padrão do tom (ícone lucide de 20 px). */
  icone?: React.ReactNode;
  /** Ações embaixo do texto: um BotaoDoAlerta e, se precisar, um LinkDoAlerta. */
  acoes?: React.ReactNode;
  /** Mostra o botão Fechar no canto (32 px). */
  onFechar?: () => void;
  rotuloFechar?: string;
  /** Mantido por compatibilidade: o alerta tem um tamanho só (compacto). */
  destaque?: boolean;
  /** No celular (abaixo de 640 px), tira o ícone para o alerta ficar menor. */
  ocultarIconeNoCelular?: boolean;
  /** Acordeão: true em qualquer tela, false nunca; sem a prop, só no celular com descrição de mais de duas linhas. */
  recolhivel?: boolean;
  /** Lista de condições embaixo do texto, cada uma marcada como cumprida ou não. Prefira mostrar requisitos fora do alerta. */
  itens?: { texto: React.ReactNode; cumprido: boolean }[];
  /** Prefixos lidos pelos leitores de tela antes de cada condição. */
  rotulosDosItens?: { cumprido: string; pendente: string };
};

function AlertaComAcao({
  tom = "info",
  titulo,
  icone,
  acoes,
  onFechar,
  rotuloFechar = "Fechar",
  destaque: _destaque,
  ocultarIconeNoCelular = false,
  recolhivel,
  itens,
  rotulosDosItens = { cumprido: "Cumprido: ", pendente: "Ainda não cumprido: " },
  className,
  children,
  ...props
}: AlertaComAcaoProps) {
  const Icone = ICONE_DO_TOM[tom];
  const estado = useDescricaoRecolhivel(acoes != null ? false : recolhivel, children != null);
  return (
    <ContextoDoAlerta.Provider value={tom}>
      <div
        data-slot="alerta-com-acao"
        data-tom={tom}
        role={tom === "aviso" || tom === "erro" ? "alert" : "status"}
        className={cn(
          variaveisDoTom({ tom }),
          "[--alerta-tinta:color-mix(in_oklab,var(--alerta-cor)_var(--alerta-fundo),transparent)]",
          "@container/alerta relative grid grid-cols-[2.5rem_minmax(0,1fr)] content-center items-start gap-x-3 text-wrap rounded-lg border border-[color:color-mix(in_oklab,var(--alerta-cor)_22%,transparent)] bg-card bg-[image:linear-gradient(var(--alerta-tinta),var(--alerta-tinta))] px-4 py-3 text-left text-body-sm leading-5",
          ocultarIconeNoCelular && "max-sm:grid-cols-[minmax(0,1fr)]",
          onFechar && (estado.ativo ? "pt-11" : "pr-12"),
          className,
        )}
        {...props}
      >
        <span aria-hidden data-slot="alerta-com-acao-icone" className={cn(baseDoIconeDoAlerta, ocultarIconeNoCelular && "max-sm:hidden")}>
          {icone ?? <Icone />}
        </span>
        <div data-slot="alerta-com-acao-conteudo" className={cn("flex min-h-10 min-w-0 flex-col justify-center", ocultarIconeNoCelular && "max-sm:min-h-0")}>
          <div data-slot="alerta-com-acao-titulo" className="min-w-0 font-bold text-[color:var(--alerta-texto)]">
            {estado.ativo ? <TituloRecolhivel estado={estado}>{titulo}</TituloRecolhivel> : titulo}
          </div>
          {children != null && (
            <CorpoRecolhivel data-slot="alerta-com-acao-descricao" estado={estado}>
              <div className="text-muted-foreground [&_strong]:font-bold [&_strong]:text-current [&>p+p]:mt-1">{children}</div>
            </CorpoRecolhivel>
          )}
          {/* Condições embaixo do texto, em cartões brancos (cumprida: check verde; pendente: relógio). */}
          {itens && itens.length > 0 && (
            <ul data-slot="alerta-com-acao-itens" className="m-0 mt-3 flex min-w-0 list-none flex-wrap gap-2 p-0">
              {itens.map((it, i) => (
                <li
                  key={i}
                  data-cumprido={it.cumprido}
                  className="flex min-w-0 items-center gap-2 rounded-md border border-[color:color-mix(in_oklab,var(--alerta-cor)_12%,transparent)] bg-card px-3 py-1.5 text-body-sm text-foreground shadow-[var(--shadow-xs)] @max-[30rem]/alerta:w-full"
                >
                  <span
                    aria-hidden
                    className={cn("flex size-6 shrink-0 items-center justify-center rounded-full [&>svg]:size-3.5", it.cumprido ? "bg-[color:color-mix(in_oklab,var(--success)_16%,var(--card))] text-[color:var(--success-text,var(--success))]" : "bg-muted text-muted-foreground")}
                  >
                    {it.cumprido ? <Check strokeWidth={3} /> : <Clock />}
                  </span>
                  <span className="min-w-0">
                    <span className="sr-only">{it.cumprido ? rotulosDosItens.cumprido : rotulosDosItens.pendente}</span>
                    {it.texto}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Ações sempre embaixo do texto, na coluna do texto (alinhadas com o título, nunca com o ícone), lado a lado e
            centralizadas na altura uma da outra; quebram só se não couberem. */}
        {acoes != null && (
          <div data-slot="alerta-com-acao-acoes" className={cn("col-start-2 mt-3 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 [&>[data-slot=link-do-alerta]]:px-0", ocultarIconeNoCelular && "max-sm:col-start-1")}>
            {acoes}
          </div>
        )}
        {onFechar && <BotaoFecharDoAlerta onClick={onFechar} rotulo={rotuloFechar} className={cn(estado.ativo ? "top-2 toque:top-0" : "top-4 toque:top-2.5", !estado.ativo && ocultarIconeNoCelular && "max-sm:!top-0")} />}
      </div>
    </ContextoDoAlerta.Provider>
  );
}

type BotaoDoAlertaProps = React.ComponentProps<"button"> & {
  /** Por padrão usa o tom do AlertaComAcao em volta. */
  tom?: TomDoAlerta;
  asChild?: boolean;
};

/** Ação principal do alerta: cheia no tom, com o mesmo fundo da base do ícone (a cor do estado a 18% sobre o card, 14%
 *  no aviso). 32 px de altura no computador e 44 px no toque. Texto e ícone na cor de texto do estado com 30% de --foreground (um tom mais fundo da mesma cor): só a
 *  cor de texto do estado ficava abaixo de 4,5:1 nesse fundo; assim passa de 4,5:1 nos temas claro e escuro, também
 *  com o mouse em cima, quando o fundo fica um pouco mais forte. */
function BotaoDoAlerta({ tom, asChild = false, className, ...props }: BotaoDoAlertaProps) {
  const tomDoContexto = React.useContext(ContextoDoAlerta);
  const tomFinal = tom ?? tomDoContexto ?? "info";
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="botao-do-alerta"
      data-tom={tomFinal}
      className={cn(
        variaveisDoTom({ tom: tomFinal }),
        "[--alerta-botao:color-mix(in_srgb,var(--alerta-cor)_var(--alerta-base),var(--card))] [--alerta-texto-botao:color-mix(in_srgb,var(--alerta-texto)_70%,var(--foreground))]",
        "inline-flex min-h-8 max-w-full items-center justify-center gap-1.5 rounded-full toque:min-h-11 border-[length:1.5px] border-transparent bg-[color:var(--alerta-botao)] px-3 py-1 text-left text-body-sm font-semibold leading-snug text-[color:var(--alerta-texto-botao)]",
        "hover:bg-[color:color-mix(in_srgb,var(--alerta-cor)_6%,var(--alerta-botao))] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground aria-disabled:pointer-events-none aria-disabled:border-transparent aria-disabled:bg-disabled aria-disabled:text-disabled-foreground",
        // Ocupado (aria-busy): como o Button carregando, fica na cor do tom, um pouco esmaecido e sem clique.
        "aria-busy:pointer-events-none aria-busy:opacity-80",
        transicao,
        foco,
        className,
      )}
      {...props}
    />
  );
}

type LinkDoAlertaProps = React.ComponentProps<"button"> & { asChild?: boolean };

/** Ação secundária do alerta: botão com cara de link, sublinhado, na cor de texto do tom do alerta em volta. */
function LinkDoAlerta({ asChild = false, className, ...props }: LinkDoAlertaProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="link-do-alerta"
      className={cn(
        "inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full bg-transparent toque:min-h-11 px-2 text-left text-body-sm font-semibold leading-snug text-[color:var(--alerta-texto,var(--alerta-texto-principal,var(--foreground)))] underline decoration-[color:color-mix(in_oklab,currentColor_35%,transparent)] underline-offset-4 hover:decoration-current [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "disabled:cursor-not-allowed disabled:text-disabled-foreground disabled:no-underline aria-disabled:pointer-events-none aria-disabled:text-disabled-foreground aria-disabled:no-underline",
        transicao,
        foco,
        className,
      )}
      {...props}
    />
  );
}

export { AlertaComAcao, BotaoDoAlerta, LinkDoAlerta, variaveisDoTom as variaveisDoAlerta };
export type { TomDoAlerta, AlertaComAcaoProps, BotaoDoAlertaProps, LinkDoAlertaProps };
