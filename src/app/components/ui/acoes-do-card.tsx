import * as React from "react";
import { cn } from "./utils";

/**
 * AcoesDoCard (a linha da ação do card)
 *
 * Em todo tipo de card, a ação (botão) fica do lado direito ou ocupa a largura toda do card. Com 2 botões num card
 * pequeno ou no celular, os dois dividem a largura toda, lado a lado, nunca um embaixo do outro. No computador, se
 * houver espaço, um ao lado do outro, à direita. O texto do botão tem no máximo duas palavras.
 *
 * - Divisor em cima e a ação no lado DIREITO; a informação (tempo de leitura, data, preço) fica à esquerda (prop info).
 * - Celular (tela abaixo de 640 px): os botões ocupam a largura toda; 2 botões dividem a linha, metade cada. Se não
 *   couberem, a secundária vai para o BotaoDeAcoes ou vira botão ícone. A informação fica numa linha só dela, em cima.
 *   Um link de texto continua à direita.
 * - Do tablet em diante: lado a lado, à direita; se não couberem, quebram para a linha de baixo, ainda à direita.
 * - Escreva a secundária ANTES da principal: a principal fica na ponta direita.
 * - Par padrão: principal = Button (pílula preenchida); secundária = Button variant="link". Quando as duas ações
 *   importam de verdade: secundária = Button variant="outline" (contorno). Mais de 2 ações: a principal e o
 *   BotaoDeAcoes (as outras num menu); sem uma principal clara, só o BotaoDeAcoes.
 *
 * Uma fonte só do desenho: as classes .ds-acoes-do-card (+ --sem-divisor, __info, __botao) do theme.css (bloco
 * "@ds-css-puro:cards-acao"). O CardFooter do Card segue as mesmas regras. Páginas em HTML puro usam as mesmas classes.
 */
export type AcoesDoCardProps = React.ComponentProps<"div"> & {
  /** Informação à esquerda (tempo de leitura, data, preço). */
  info?: React.ReactNode;
  /** Divisor em cima (padrão: sim). Sem divisor quando o card já separa o rodapé de outro jeito. */
  divisor?: boolean;
};

function AcoesDoCard({ info, divisor = true, className, children, ...props }: AcoesDoCardProps) {
  return (
    <div data-slot="acoes-do-card" className={cn("ds-acoes-do-card", !divisor && "ds-acoes-do-card--sem-divisor", className)} {...props}>
      {info != null && info !== false && <span className="ds-acoes-do-card__info">{info}</span>}
      {children}
    </div>
  );
}

export { AcoesDoCard };
