import * as React from "react";
import { cn } from "./utils";

/**
 * AcoesDoFormulario (os botões de ação de um formulário)
 *
 * A linha dos botões no fim de um formulário, de um card de formulário ou de uma janela que não usa a barra fixa da
 * Sobreposição. A mesma regra em todo o DS:
 * - Computador e tablet (640 px ou mais): os botões ficam juntos, alinhados à DIREITA, com 16 px entre eles. Escreva a
 *   secundária ANTES da principal: a principal fica na ponta direita.
 * - Celular (abaixo de 640 px): um botão sozinho ocupa a largura toda; com uma ação secundária, os dois ficam lado a
 *   lado e dividem a largura em partes iguais.
 * - Informação curta (prop `info`, como "Alterações salvas." ou "Rascunho de 10h20"): no computador, à esquerda, na
 *   mesma linha dos botões; no celular, em cima deles. Para o retorno de um envio, passe um elemento role="status"
 *   sempre presente e preencha-o depois: vazio, ele não ocupa espaço.
 * - `divisor`: uma linha fina em cima, quando os botões precisam se separar dos campos (formulário longo num card).
 * Use no máximo duas ações: a principal (Button cheio) e uma secundária (Button variant="secondary" ou "outline").
 * Mais ações vão para um BotaoDeAcoes. Um botão cheio só por área.
 * Exceções com regra própria: as telas de conta (Entrar, Criar conta), com o botão na largura toda; o campo com botão
 * (ui/campo-com-botao), com o botão dentro da mesma linha do campo; a barra das etapas de um cadastro (BarraDaEtapa);
 * e as ações de um card de conteúdo (AcoesDoCard).
 */
export type AcoesDoFormularioProps = React.ComponentProps<"div"> & {
  /** Informação curta à esquerda (computador) ou em cima (celular). */
  info?: React.ReactNode;
  /** Linha fina em cima dos botões. Padrão: sem linha. */
  divisor?: boolean;
};

function AcoesDoFormulario({ info, divisor = false, className, children, ...props }: AcoesDoFormularioProps) {
  return (
    <div
      data-slot="acoes-do-formulario"
      className={cn(
        "flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-end",
        divisor && "border-t border-border pt-6",
        className,
      )}
      {...props}
    >
      {/* Um aviso que ainda está vazio (a região role="status" que só se preenche depois do envio) não abre espaço em
          cima dos botões no celular: a margem negativa desfaz o espaço da coluna e o aviso continua na página. */}
      {info && <div data-slot="acoes-do-formulario-info" className="min-w-0 text-body-sm leading-5 text-muted-foreground sm:me-auto max-sm:[&:has(>:empty)]:-mb-4">{info}</div>}
      <div data-slot="acoes-do-formulario-botoes" className="grid min-w-0 auto-cols-fr grid-flow-col gap-4 *:min-w-0 sm:flex sm:justify-end">
        {children}
      </div>
    </div>
  );
}

export { AcoesDoFormulario };
