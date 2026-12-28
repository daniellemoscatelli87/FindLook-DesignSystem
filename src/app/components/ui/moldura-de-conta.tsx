import * as React from "react";
import { cn, semViuvasNos } from "./utils";
import { Logo } from "./logo";
import { EtiquetaComMarcador } from "./etiqueta";
import { GradienteAnimado } from "./gradiente-animado";

/**
 * MolduraDeConta (telas de conta): mesma API da MolduraDeConta do design system Dani Moscatelli.
 * A moldura de Entrar, Criar conta, Recuperar acesso, Redefinir senha, Minha conta e Área administrativa: página
 * inteira no cinza da página (--muted), com o logo oficial (link para o início): no celular, dentro do card, centralizado no alto; do 768 px em diante, centralizado no topo, fora do card;
 * e embaixo um card só de borda (sem sombra sobre o cinza) com a etiqueta opcional ("Área administrativa"), o
 * título (h1, 32 px), uma frase de apoio, o formulário (children: Campo, Alert, Button) e um rodapé opcional,
 * separado por um divisor ("Ainda não tem conta? Cadastre-se").
 * fundo="gradiente": o GradienteAnimado (escala de cinza) atrás do card, e o card fica sem borda.
 * Alinhamento: logo, etiqueta, título e frase centralizados; campos, botões e alertas alinhados à esquerda, na
 * largura toda do card; rodapé centralizado. Dentro do formulário: "Esqueci minha senha" logo abaixo do campo de
 * senha (Button variant="link" com ícone) e o botão principal no fim, na largura toda, com ícone; o alerta de erro
 * vem abaixo do botão. No celular o card ocupa a largura toda com 16 px de margem.
 * A mais neste DS: `lateral` (a coluna da marca à esquerda do formulário, do 768 px em diante; no celular ela
 * some; com ela, o logo sai do topo e vai para dentro da coluna, no alto, alinhado à esquerda com o texto, e no
 * celular fica dentro do card, no alto) e `comoLink` (o Link do Next.js no logo). O template Entrar e criar conta usa esta moldura.
 */
export type MolduraDeContaProps = Omit<React.ComponentProps<"main">, "title"> & {
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  /** Etiqueta acima do título, por exemplo "Área administrativa". */
  selo?: React.ReactNode;
  /** Logo próprio (padrão: o Logo horizontal do DS). */
  logo?: React.ReactNode;
  inicioHref?: string;
  rotuloInicio?: string;
  /** Links depois do formulário. */
  rodape?: React.ReactNode;
  /** Ocupa a altura da tela (padrão) ou só o conteúdo (demonstrações). */
  telaCheia?: boolean;
  /** Só neste DS: coluna da marca ao lado do formulário (768 px ou mais). */
  lateral?: React.ReactNode;
  /** Só neste DS: o link do produto no logo. */
  comoLink?: React.ElementType;
  /** Fundo da página: "liso" (padrão) ou "gradiente" (o GradienteAnimado atrás do card; o card fica sem borda). */
  fundo?: "liso" | "gradiente";
};

function MolduraDeConta({
  titulo,
  descricao,
  selo,
  logo,
  inicioHref = "/",
  rotuloInicio = "FindLook, página inicial",
  rodape,
  telaCheia = true,
  lateral,
  comoLink,
  fundo = "liso",
  children,
  className,
  ...props
}: MolduraDeContaProps) {
  const Link = comoLink ?? "a";
  return (
    <main
      data-slot="moldura-de-conta"
      className={cn("flex w-full flex-col items-center justify-center px-4 py-12", fundo === "gradiente" ? "relative isolate overflow-hidden" : "bg-muted", telaCheia && "min-h-svh", className)}
      {...props}
    >
      {fundo === "gradiente" && <GradienteAnimado />}
      {!lateral && (
        <Link href={inicioHref} aria-label={rotuloInicio} className="mb-8 hidden min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 md:inline-flex">
          {logo ?? <Logo variante="horizontal" superficie="auto" className="h-10" />}
        </Link>
      )}
      <div className={cn(
        "w-full overflow-hidden rounded-xl bg-card text-card-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-[var(--duration-slow)]",
        fundo === "gradiente" ? "border-0" : "border border-border",
        lateral ? "max-w-4xl md:grid md:grid-cols-[0.9fr_1.1fr]" : "max-w-md",
      )}>
        {lateral && (
          <div data-slot="moldura-de-conta-lateral" className={cn("hidden bg-[var(--brand-rose)] p-8 md:flex md:flex-col", fundo !== "gradiente" && "border-r border-border")}>
            <Link href={inicioHref} aria-label={rotuloInicio} className="inline-flex min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 self-start">
              {logo ?? <Logo variante="horizontal" superficie="auto" className="h-10" />}
            </Link>
            <div className="flex flex-1 flex-col justify-center py-8">{lateral}</div>
          </div>
        )}
        <div className="p-6 sm:p-8">
          <div data-slot="moldura-de-conta-topo" className="text-center">
            <Link href={inicioHref} aria-label={rotuloInicio} className="mb-6 inline-flex min-h-11 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 md:hidden">
              {logo ?? <Logo variante="horizontal" superficie="auto" className="h-10" />}
            </Link>
            {selo && <div className="mb-6 flex justify-center">{typeof selo === "string" ? <EtiquetaComMarcador>{selo}</EtiquetaComMarcador> : selo}</div>}
            <h1 className="m-0 text-h2 font-extrabold leading-tight tracking-[-0.02em] text-foreground">{semViuvasNos(titulo)}</h1>
            {descricao && <p className="m-0 mt-2 text-body-sm leading-relaxed text-muted-foreground sm:text-body">{semViuvasNos(descricao)}</p>}
          </div>
          <div className="mt-8">{children}</div>
          {rodape && (
            <div data-slot="moldura-de-conta-rodape" className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border pt-4 text-center text-body-sm">
              {rodape}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export { MolduraDeConta };
