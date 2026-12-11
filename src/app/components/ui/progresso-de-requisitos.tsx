import * as React from "react";
import { Check, Flag, Gift, Trophy } from "lucide-react";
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
 *  - Sinal de cada linha: cumprido é um check na base quadrada verde clara (o sinal de sucesso do DS); o que falta é um
 *    círculo tracejado vazio ("a fazer"). Não usa caixa de seleção, que convidaria a marcar.
 *  - Peso: o que falta fica em destaque (nome em negrito, contagem forte e, se houver, a dica de como avançar); o que
 *    já foi cumprido fica mais discreto (nome e contagem em cinza).
 *  - Barra: verde suave quando o requisito está cumprido (para não disputar atenção com o que falta); âmbar enquanto
 *    está em andamento (a mesma cor do "em andamento" das etiquetas de estado). Não usa a cor da marca, para não ser
 *    lida como alerta.
 *  - Pé da lista: numa caixa cinza, com o ícone de presente e um traço, `aoCumprir` diz o que a pessoa ganha ao cumprir
 *    tudo; quando todos estão cumpridos, aparece `aoConcluir` (se não vier, continua `aoCumprir`). O trecho principal
 *    vai em <strong> e fica em negrito na cor da marca.
 *  - Contagem: ContagemDeRequisitos ("2 de 3 cumpridos", com check; troféu quando tudo está cumprido) vai no recorte
 *    do canto do card (CardComCabecalho com recorte).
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

const cumprido = (r: { atual: number; meta: number }) => r.atual >= r.meta;

/** Contagem de requisitos cumpridos, para o recorte do card: check verde enquanto falta algum, troféu quando todos estão cumpridos. */
export function ContagemDeRequisitos({ itens, rotulo = "cumpridos" }: { itens: { atual: number; meta: number }[]; rotulo?: string }) {
  const feitos = itens.filter(cumprido).length;
  const todos = itens.length > 0 && feitos === itens.length;
  return (
    <span data-slot="contagem-de-requisitos" data-tudo-cumprido={todos} className="inline-flex items-center gap-1.5">
      {todos ? <Trophy aria-hidden className="text-warning" /> : <Check aria-hidden strokeWidth={3} className="text-success" />}
      {feitos} de {itens.length} {rotulo}
    </span>
  );
}

export function ListaDeRequisitos({
  itens,
  aoCumprir,
  aoConcluir,
  rotulos = { cumprido: "Cumprido", andamento: "Em andamento" },
  className,
}: {
  itens: RequisitoDaLista[];
  /** O que a pessoa ganha quando cumprir todos os requisitos (o trecho principal em <strong>). */
  aoCumprir?: React.ReactNode;
  /** A mensagem quando todos os requisitos estão cumpridos (o trecho principal em <strong>). */
  aoConcluir?: React.ReactNode;
  rotulos?: { cumprido: string; andamento: string };
  className?: string;
}) {
  const fmt = (n: number) => n.toLocaleString("pt-BR");
  const todos = itens.length > 0 && itens.every(cumprido);
  const pe = todos ? (aoConcluir ?? aoCumprir) : aoCumprir;
  return (
    <div data-slot="lista-de-requisitos" className={cn("@container", className)}>
      <ul className="m-0 list-none divide-y divide-border p-0">
        {itens.map((r, i) => {
          const ok = cumprido(r);
          const pct = r.meta > 0 ? Math.min(100, (r.atual / r.meta) * 100) : 0;
          return (
            <li
              key={i}
              data-cumprido={ok}
              className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-4 @2xl:grid-cols-[2rem_minmax(0,16rem)_minmax(0,1fr)_7.5rem] @2xl:gap-x-4"
            >
              {ok ? (
                <span aria-hidden className="flex size-8 items-center justify-center rounded-md bg-success-muted text-success-text [&>svg]:size-4">
                  <Check strokeWidth={3} />
                </span>
              ) : (
                <span aria-hidden className="m-1 size-6 rounded-full border-2 border-dashed border-[color:var(--border-strong,var(--border))]" />
              )}
              <span className="min-w-0 self-center">
                <span className={cn("block text-body-sm leading-6", ok ? "font-medium text-muted-foreground" : "font-bold text-foreground")}>{r.rotulo}</span>
                {r.detalhe && <span className="block text-label leading-4 text-muted-foreground">{r.detalhe}</span>}
                <span className="sr-only"> ({ok ? rotulos.cumprido : rotulos.andamento})</span>
              </span>
              <span className={cn("col-start-3 row-start-1 self-center text-body-sm leading-6 tabular-nums @2xl:col-start-4 @2xl:text-right", ok ? "text-muted-foreground" : "font-semibold text-foreground")}>
                {fmt(r.atual)} de {fmt(r.meta)}{r.unidade ? ` ${r.unidade}` : ""}
              </span>
              <span aria-hidden className="col-span-2 col-start-2 block h-2 overflow-hidden rounded-full bg-secondary @2xl:col-span-1 @2xl:col-start-3 @2xl:row-start-1 @2xl:self-center">
                <span className={cn("block h-full rounded-full", ok ? "bg-[color:color-mix(in_oklab,var(--success)_45%,var(--secondary))]" : "bg-warning")} style={{ width: `${pct}%` }} />
              </span>
              {!ok && r.comoAvancar && (
                <span className="col-[2/-1] text-body-sm leading-5 text-muted-foreground">{r.comoAvancar}</span>
              )}
            </li>
          );
        })}
      </ul>
      {pe && (
        <div
          data-slot="lista-de-requisitos-ao-cumprir"
          data-tudo-cumprido={todos}
          className="mt-2 flex items-center gap-3 rounded-md bg-muted px-4 py-3 text-body-sm leading-5"
        >
          <Gift aria-hidden className="size-5 shrink-0 text-[var(--primary-text,var(--primary))]" />
          <span aria-hidden className="w-px self-stretch bg-[color:var(--border-strong,var(--border))]" />
          <p className="m-0 min-w-0 text-muted-foreground [&_strong]:font-bold [&_strong]:text-[var(--primary-text,var(--primary))]">{pe}</p>
        </div>
      )}
    </div>
  );
}
