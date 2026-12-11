import * as React from "react";
import { Check, Flag, Gift } from "lucide-react";
import { CardComCabecalho, ProgressoRotulado } from "./painel-dados";
import { cn } from "./utils";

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
 * Lista de requisitos: o caminho até liberar algo. Uma linha por requisito, mostrando o que já foi cumprido, o que
 * falta e o que fazer para avançar. Só informa: nada nela se clica nem se marca.
 *  - Sinal de cada linha: cumprido é um check na base redonda verde clara (o mesmo sinal de sucesso do DS); o que falta
 *    é um círculo tracejado vazio ("a fazer"). Não usa caixa de seleção, que convidaria a marcar.
 *  - Peso: o que falta fica em destaque (nome em negrito, contagem forte e, se houver, a dica de como avançar); o que
 *    já foi cumprido fica mais discreto (nome e contagem em cinza).
 *  - Barra: verde suave quando o requisito está cumprido (para não disputar atenção com o que falta); âmbar enquanto está em andamento (a mesma cor do "em andamento"
 *    das etiquetas de estado). Não usa a cor da marca, para não ser lida como alerta.
 *  - Ao cumprir tudo: `aoCumprir` diz o que a pessoa ganha, numa linha no pé da lista, com o ícone de presente. Quando
 *    todos os requisitos estão cumpridos, a linha muda para o tom de sucesso.
 *  - Até o tablet, a barra fica embaixo do nome; do tablet em diante, na mesma linha, entre o nome e a contagem
 *    (coluna fixa, para as barras terem o mesmo comprimento).
 *  - O estado escrito ("Cumprido", "Em andamento") é lido pelos leitores de tela. Metas e textos vêm do produto.
 */
export type RequisitoDaLista = {
  rotulo: React.ReactNode;
  detalhe?: React.ReactNode;
  atual: number;
  meta: number;
  unidade?: string;
  /** O que fazer para avançar; aparece só enquanto o requisito não foi cumprido. */
  comoAvancar?: React.ReactNode;
};

export function ListaDeRequisitos({
  itens,
  aoCumprir,
  rotulos = { cumprido: "Cumprido", andamento: "Em andamento", aoCumprir: "Ao cumprir todos", tudoCumprido: "Tudo cumprido" },
  className,
}: {
  itens: RequisitoDaLista[];
  /** O que a pessoa ganha quando cumprir todos os requisitos. */
  aoCumprir?: React.ReactNode;
  rotulos?: { cumprido: string; andamento: string; aoCumprir?: string; tudoCumprido?: string };
  className?: string;
}) {
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  const todos = itens.length > 0 && itens.every((r) => r.atual >= r.meta);
  return (
    <div data-slot="lista-de-requisitos" className={cn("@container", className)}>
      <ul className="m-0 list-none divide-y divide-border p-0">
        {itens.map((r, i) => {
          const ok = r.atual >= r.meta;
          const pct = r.meta > 0 ? Math.min(100, (r.atual / r.meta) * 100) : 0;
          return (
            <li
              key={i}
              data-cumprido={ok}
              className="grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-4 @2xl:grid-cols-[1.5rem_minmax(0,16rem)_minmax(0,1fr)_7.5rem] @2xl:gap-x-4"
            >
              {ok ? (
                <span aria-hidden className="flex size-6 items-center justify-center rounded-full bg-success-muted text-success-text [&>svg]:size-3.5">
                  <Check strokeWidth={3} />
                </span>
              ) : (
                <span aria-hidden className="size-6 rounded-full border-2 border-dashed border-[color:var(--border-strong,var(--border))]" />
              )}
              <span className="min-w-0">
                <span className={cn("block text-body-sm leading-6", ok ? "font-medium text-muted-foreground" : "font-bold text-foreground")}>{r.rotulo}</span>
                {r.detalhe && <span className="block text-label leading-4 text-muted-foreground">{r.detalhe}</span>}
                <span className="sr-only"> ({ok ? rotulos.cumprido : rotulos.andamento})</span>
              </span>
              <span className={cn("col-start-3 row-start-1 text-body-sm leading-6 tabular-nums @2xl:col-start-4 @2xl:text-right", ok ? "text-muted-foreground" : "font-semibold text-foreground")}>
                {fmt(r.atual)} de {fmt(r.meta)}{r.unidade ? ` ${r.unidade}` : ""}
              </span>
              <span aria-hidden className="col-span-2 col-start-2 block h-2 overflow-hidden rounded-full bg-secondary @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1 @2xl:mt-2">
                <span className={cn("block h-full rounded-full", ok ? "bg-[color:color-mix(in_oklab,var(--success)_45%,var(--secondary))]" : "bg-warning")} style={{ width: `${pct}%` }} />
              </span>
              {!ok && r.comoAvancar && (
                <span className="col-[2/-1] text-body-sm leading-5 text-muted-foreground">{r.comoAvancar}</span>
              )}
            </li>
          );
        })}
      </ul>
      {aoCumprir && (
        <div
          data-slot="lista-de-requisitos-ao-cumprir"
          data-tudo-cumprido={todos}
          className={cn(
            "mt-2 flex items-start gap-3 rounded-md px-4 py-3 text-body-sm leading-5",
            todos ? "bg-success-muted" : "bg-muted",
          )}
        >
          <span aria-hidden className={cn("mt-0.5 shrink-0 [&>svg]:size-4", todos ? "text-success-text" : "text-[var(--primary-text,var(--primary))]")}>
            <Gift />
          </span>
          <p className="m-0 min-w-0">
            <strong className={cn("font-bold", todos ? "text-success-text" : "text-foreground")}>{todos ? rotulos.tudoCumprido : rotulos.aoCumprir}: </strong>
            <span className="text-muted-foreground">{aoCumprir}</span>
          </p>
        </div>
      )}
    </div>
  );
}
