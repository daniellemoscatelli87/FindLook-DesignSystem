"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { cn } from "./utils";
import { Button } from "./button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "./drawer";

/**
 * FolhaDeOpcoes (a folha que sobe da base com uma lista de opções): igual nos dois DS (Dani Moscatelli e FindLook).
 *
 * Uma escolha única no celular: o título no alto, as opções em linhas de 56 px e, quando houver, a opção atual marcada
 * com o visto. Tocar numa opção escolhe e fecha. O fundo escurecido, o X e a tecla Esc fecham sem escolher.
 *
 * - moldura "tela": a folha da tela inteira (a gaveta do DS, Drawer): sobe da base da tela, fecha também arrastando
 *   para baixo, prende o foco enquanto está aberta e o devolve a quem abriu. É a do botão Ordenar da tabela no celular.
 * - moldura "contida" (padrão, como já era no DS FindLook): a folha ocupa a moldura em volta (por exemplo, a
 *   MolduraDeCelular da conversa), sem arrastar; foco no primeiro item e Tab circulando dentro.
 * - `selecionada`: o id da opção atual (marcada com o visto e lida como "atual" pelos leitores de tela).
 * - Movimento: sobe da base com a duração lenta do DS; com "menos movimento", aparece sem deslizar.
 */

export type OpcaoDaFolha = { id: string; titulo: string; descricao?: string };

export type FolhaDeOpcoesProps = {
  titulo: string;
  opcoes: OpcaoDaFolha[];
  aberta: boolean;
  onFechar: () => void;
  onEscolher: (o: OpcaoDaFolha) => void;
  /** O id da opção atual, marcada com o visto. */
  selecionada?: string;
  /** "contida" (padrão): dentro da moldura em volta; "tela": a folha da tela inteira, que também fecha arrastando. */
  moldura?: "contida" | "tela";
  /** Texto curto embaixo do título (opcional). */
  descricao?: string;
  textos?: { fechar?: string; atual?: string };
};

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";

function ListaDaFolha({ opcoes, selecionada, onEscolher, atual }: { opcoes: OpcaoDaFolha[]; selecionada?: string; onEscolher: (o: OpcaoDaFolha) => void; atual: string }) {
  return (
    <ul className="m-0 list-none p-0">
      {opcoes.map((o) => {
        const marcada = o.id === selecionada;
        return (
          <li key={o.id}>
            <button
              type="button"
              data-opcao
              data-selecionada={marcada || undefined}
              aria-current={marcada ? "true" : undefined}
              onClick={() => onEscolher(o)}
              className={cn("flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-muted", foco)}
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={cn("text-body text-foreground", marcada ? "font-bold" : "font-semibold")}>{o.titulo}</span>
                {o.descricao && <span className="text-body-sm text-muted-foreground">{o.descricao}</span>}
              </span>
              {marcada && (
                <>
                  <Check aria-hidden className="size-5 shrink-0 text-primary-text" />
                  <span className="sr-only">({atual})</span>
                </>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function FolhaDeOpcoes({ titulo, opcoes, aberta, onFechar, onEscolher, selecionada, moldura = "contida", descricao, textos }: FolhaDeOpcoesProps) {
  const tx = { fechar: "Fechar", atual: "atual", ...textos };
  const ref = React.useRef<HTMLDivElement>(null);
  const tid = React.useId();

  React.useEffect(() => {
    if (!aberta || moldura === "tela") return;
    const alvo = ref.current?.querySelector<HTMLButtonElement>("[data-selecionada]") ?? ref.current?.querySelector<HTMLButtonElement>("[data-opcao]");
    alvo?.focus({ preventScroll: true });
  }, [aberta, moldura]);

  if (moldura === "tela") {
    return (
      <Drawer open={aberta} onOpenChange={(v) => { if (!v) onFechar(); }}>
        <DrawerContent data-slot="folha-de-opcoes" data-moldura="tela" className="bg-card pb-[max(0.75rem,env(safe-area-inset-bottom))] motion-reduce:transition-none">
          <DrawerHeader className="flex-row items-center justify-between gap-2 border-b border-border py-1 pl-4 pr-1 text-left">
            <div className="min-w-0">
              <DrawerTitle className="m-0 text-body font-bold text-foreground">{titulo}</DrawerTitle>
              {descricao ? <DrawerDescription>{descricao}</DrawerDescription> : <DrawerDescription className="sr-only">{titulo}</DrawerDescription>}
            </div>
            <DrawerClose asChild>
              <Button type="button" variant="ghost" size="icon" className="size-11 rounded-full" aria-label={tx.fechar}>
                <X aria-hidden />
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <div className="max-h-[60vh] overflow-y-auto">
            <ListaDaFolha opcoes={opcoes} selecionada={selecionada} onEscolher={onEscolher} atual={tx.atual} />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  if (!aberta) return null;
  return (
    <div data-slot="folha-de-opcoes" className="absolute inset-0 z-10 flex items-end bg-sobreposicao motion-safe:animate-in motion-safe:fade-in" onClick={onFechar}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tid}
        className="max-h-[75%] w-full overflow-y-auto rounded-t-xl bg-card pb-3 shadow-[var(--shadow-lg)] motion-safe:animate-in motion-safe:slide-in-from-bottom motion-safe:duration-[var(--duration-slow)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onFechar();
          if (e.key === "Tab") {
            const focaveis = [...(ref.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
            const primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
            if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo?.focus(); }
            else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro?.focus(); }
          }
        }}
      >
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-border bg-card py-1 pl-4 pr-1">
          <div className="min-w-0">
            <h3 id={tid} className="m-0 text-body font-bold text-foreground">{titulo}</h3>
            {descricao && <p className="m-0 text-body-sm text-muted-foreground">{descricao}</p>}
          </div>
          <Button type="button" variant="ghost" size="icon" className="size-11 rounded-full" aria-label={tx.fechar} onClick={onFechar}>
            <X aria-hidden />
          </Button>
        </div>
        <ListaDaFolha opcoes={opcoes} selecionada={selecionada} onEscolher={onEscolher} atual={tx.atual} />
      </div>
    </div>
  );
}
