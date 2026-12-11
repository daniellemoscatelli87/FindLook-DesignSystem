import * as React from "react";
import { Flag } from "lucide-react";
import { CardComCabecalho, ProgressoRotulado } from "./painel-dados";
import { cn } from "./utils";
import { Checkbox } from "./checkbox";

/**
 * Progresso de requisitos: quanto falta para cumprir uma lista de metas (por exemplo, para liberar um recurso).
 * CardComCabecalho com um ProgressoRotulado por requisito e a contagem de requisitos cumpridos no canto.
 * As metas e os textos vêm do produto.
 */
export type Requisito = { rotulo: string; atual: number; meta: number; unidade?: string };

export function ProgressoDeRequisitos({ titulo, descricao, itens, icone = <Flag />, rotuloCumprido = "cumprido", className }: {
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  itens: Requisito[];
  icone?: React.ReactNode;
  rotuloCumprido?: string;
  className?: string;
}) {
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  const cumpridos = itens.filter((r) => r.atual >= r.meta).length;
  return (
    <CardComCabecalho
      icone={icone}
      titulo={titulo}
      descricao={descricao}
      acao={<span className="text-[0.75rem] font-semibold tabular-nums text-muted-foreground">{cumpridos} de {itens.length}</span>}
      nivel={3}
      className={className}
    >
      <div className="space-y-4">
        {itens.map((r) => (
          <ProgressoRotulado
            key={r.rotulo}
            rotulo={r.atual >= r.meta ? `${r.rotulo} · ${rotuloCumprido}` : r.rotulo}
            pct={Math.min(100, (r.atual / r.meta) * 100)}
            texto={`${fmt(r.atual)} de ${fmt(r.meta)}${r.unidade ? ` ${r.unidade}` : ""}`}
          />
        ))}
      </div>
    </CardComCabecalho>
  );
}

/**
 * Lista de requisitos: um checklist, um requisito por linha. Cada linha tem a caixa de seleção do DS (marcada quando o
 * requisito foi cumprido, vazia quando ainda não; só mostra o estado, não se clica), o nome (e o detalhe, se houver),
 * a contagem à direita e, embaixo do nome, a barra de progresso na cor da marca, que começa na mesma linha do nome.
 * Do tablet em diante, a barra fica na mesma linha, entre o nome e a contagem (coluna fixa, para as barras terem o
 * mesmo comprimento). O estado escrito ("Cumprido",
 * "Em andamento") é lido pelos leitores de tela. Metas e textos vêm do produto.
 */
export type RequisitoDaLista = { rotulo: React.ReactNode; detalhe?: React.ReactNode; atual: number; meta: number; unidade?: string };

export function ListaDeRequisitos({ itens, rotulos = { cumprido: "Cumprido", andamento: "Em andamento" }, className }: {
  itens: RequisitoDaLista[];
  rotulos?: { cumprido: string; andamento: string };
  className?: string;
}) {
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  return (
    <ul data-slot="lista-de-requisitos" className={cn("@container m-0 list-none divide-y divide-border p-0", className)}>
      {itens.map((r, i) => {
        const ok = r.atual >= r.meta;
        const pct = r.meta > 0 ? Math.min(100, (r.atual / r.meta) * 100) : 0;
        return (
          <li
            key={i}
            data-cumprido={ok}
            className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-4 @2xl:grid-cols-[1.25rem_minmax(0,16rem)_minmax(0,1fr)_7.5rem] @2xl:items-center @2xl:gap-x-4"
          >
            {/* Até o tablet, o topo da caixa fica na altura do topo das letras do nome (a linha do nome tem 24 px). */}
            <Checkbox checked={ok} tabIndex={-1} aria-hidden className="pointer-events-none mt-1.5 toque:-mt-1.5 @2xl:mt-0 toque:@2xl:-mt-3" />
            <span className="min-w-0">
              <span className="block text-body-sm font-bold leading-6 text-foreground">{r.rotulo}</span>
              {r.detalhe && <span className="block text-label leading-4 text-muted-foreground">{r.detalhe}</span>}
              <span className="sr-only"> ({ok ? rotulos.cumprido : rotulos.andamento})</span>
            </span>
            <span className="col-start-3 row-start-1 text-body-sm leading-6 tabular-nums text-muted-foreground @2xl:col-start-4 @2xl:text-right">
              {fmt(r.atual)} de {fmt(r.meta)}{r.unidade ? ` ${r.unidade}` : ""}
            </span>
            <span aria-hidden className="col-span-2 col-start-2 block h-2 overflow-hidden rounded-full bg-secondary @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1">
              <span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
