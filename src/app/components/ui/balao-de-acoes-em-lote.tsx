"use client";

import * as React from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Separator } from "./separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./dropdown-menu";
import { Dica, SetaDoBalao } from "./tooltip";

/**
 * BalaoDeAcoesEmLote (as ações para os itens selecionados, num balão): igual nos dois DS (Dani Moscatelli e FindLook).
 *
 * Aparece logo acima da tabela quando há itens selecionados: um balão branco que flutua, com sombra difusa e sem borda
 * (a sombra --shadow-lg; o Tooltip do DS tem borda fina e sombra curta, feito para textos curtos, por isso este balão
 * tem desenho próprio). A seta embaixo aponta para a caixa "selecionar todas" do cabeçalho da tabela (ou da lista, no
 * celular).
 *
 * - À esquerda, quantos itens estão selecionados, com o número e o nome na cor da marca ("2 registros selecionados").
 * - À direita, as ações como links de texto sublinhados com ícone, separados por divisórias verticais finas, e o X que
 *   limpa a seleção. As ações ficam na cor do texto; só a de excluir (`destrutiva`) fica na cor da marca, para se
 *   destacar das outras.
 * - `seta`: distância, em px, do começo do balão até o centro da seta (padrão 26: a caixa do cabeçalho da tabela).
 * - Tablet e computador: tudo numa linha. Celular: a contagem e o X em cima; as ações numa linha própria embaixo,
 *   alinhadas à esquerda, sem as divisórias.
 * - A contagem é anunciada aos leitores de tela (aria-live) e o balão é uma região com nome. Entra com um esmaecimento
 *   curto (tokens de movimento); com "menos movimento", aparece sem animação.
 * - `children`: um link a mais depois da contagem (por exemplo, "Selecionar os 48 registros").
 * - Ação com opções (`opcoes`): quando a ação precisa de uma escolha (por exemplo, "Mudar etapa" para A contatar,
 *   Contato ou Visita), o link ganha a seta para baixo e abre o menu do DS com as opções; escolher uma aplica a ação a
 *   todos os itens selecionados (`onEscolher`). A opção que todos já têm pode vir marcada como `atual`.
 */

export type OpcaoDaAcaoDoBalao = { valor: string; rotulo: string; icone?: React.ReactNode; atual?: boolean };
export type AcaoDoBalao = {
  rotulo: string;
  icone?: React.ReactNode;
  onClick?: () => void;
  destrutiva?: boolean;
  desabilitada?: boolean;
  /** Opções da ação (abre um menu): por exemplo, as etapas de "Mudar etapa". */
  opcoes?: OpcaoDaAcaoDoBalao[];
  /** Com `opcoes`: o título do menu (padrão: o rótulo da ação). */
  tituloDasOpcoes?: string;
  onEscolher?: (valor: string) => void;
};

export type BalaoDeAcoesEmLoteProps = {
  selecionados: number;
  onLimpar: () => void;
  acoes: AcaoDoBalao[];
  seta?: number;
  itemNoSingular?: string;
  itemNoPlural?: string;
  selecionadaNoFeminino?: boolean;
  /** A frase inteira; o trecho entre *asteriscos* fica em destaque (cor da marca). */
  textoDaContagem?: (n: number) => string;
  rotuloDaRegiao?: string;
  rotuloLimpar?: string;
  children?: React.ReactNode;
  className?: string;
};

function BalaoDeAcoesEmLote({
  selecionados,
  onLimpar,
  acoes,
  seta = 26,
  itemNoSingular = "item",
  itemNoPlural = "itens",
  selecionadaNoFeminino = false,
  textoDaContagem,
  rotuloDaRegiao,
  rotuloLimpar = "Limpar seleção",
  children,
  className,
}: BalaoDeAcoesEmLoteProps) {
  if (!selecionados) return null;
  const sel = selecionadaNoFeminino ? "selecionada" : "selecionado";
  const frase = textoDaContagem
    ? textoDaContagem(selecionados)
    : `*${selecionados.toLocaleString("pt-BR")} ${selecionados === 1 ? itemNoSingular : itemNoPlural}* ${selecionados === 1 ? sel : `${sel}s`}`;
  const partes = frase.split("*");
  return (
    <div
      data-slot="balao-de-acoes-em-lote"
      role="region"
      aria-label={rotuloDaRegiao ?? `Ações para os ${itemNoPlural} ${sel}s`}
      className={cn(
        "relative flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md bg-card px-4 py-3 shadow-[var(--shadow-lg)]",
        "animate-in fade-in-0 slide-in-from-top-1 duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:animate-none",
        className,
      )}
    >
      <p className="m-0 mr-auto flex flex-wrap items-center gap-x-3 text-body-sm text-foreground" aria-live="polite">
        <span>{partes.map((p, i) => (i % 2 === 1 ? <strong key={i} className="font-semibold text-primary-text">{p}</strong> : <React.Fragment key={i}>{p}</React.Fragment>))}</span>
        {children}
      </p>
      <div className="order-3 flex w-full flex-wrap items-center gap-x-2 gap-y-1 sm:order-2 sm:w-auto">
        {acoes.map((a, i) => (
          <React.Fragment key={a.rotulo}>
            {i > 0 && <Separator orientation="vertical" className="hidden h-6 sm:block data-[orientation=vertical]:h-6" />}
            {a.opcoes?.length ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    disabled={a.desabilitada}
                    className="px-2 font-semibold text-foreground underline decoration-1 underline-offset-[3px] hover:text-foreground hover:decoration-2 [&[data-state=open]>svg:last-child]:rotate-180"
                  >
                    {a.icone}
                    {a.rotulo}
                    <ChevronDown aria-hidden className="transition-transform duration-[var(--duration-fast)] motion-reduce:transition-none" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-52">
                  <DropdownMenuLabel className="text-label text-muted-foreground">{a.tituloDasOpcoes ?? a.rotulo}</DropdownMenuLabel>
                  {a.opcoes.map((o) => (
                    <DropdownMenuItem key={o.valor} onSelect={() => a.onEscolher?.(o.valor)} aria-current={o.atual ? "true" : undefined} className="toque:min-h-11">
                      {o.icone}
                      {o.rotulo}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
            <Button
              type="button"
              variant="link"
              size="sm"
              disabled={a.desabilitada}
              onClick={a.onClick}
              className={cn("px-2 font-semibold underline decoration-1 underline-offset-[3px] hover:decoration-2", !a.destrutiva && "text-foreground hover:text-foreground")}
            >
              {a.icone}
              {a.rotulo}
            </Button>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="order-2 flex items-center gap-2 sm:order-3">
        <Separator orientation="vertical" className="hidden h-6 sm:block data-[orientation=vertical]:h-6" />
        <Dica texto={rotuloLimpar} abrirNoToque={false}>
          <Button type="button" variant="ghost" size="icon" onClick={onLimpar} aria-label={rotuloLimpar} className="size-8 text-muted-foreground hover:text-foreground">
            <X aria-hidden />
          </Button>
        </Dica>
      </div>
      <SetaDoBalao className="absolute top-[calc(100%-1px)] [&>span]:border-transparent [&>span]:bg-card [&>span]:shadow-[var(--shadow-md)]" style={{ left: seta - 8 }} />
    </div>
  );
}

export { BalaoDeAcoesEmLote };
