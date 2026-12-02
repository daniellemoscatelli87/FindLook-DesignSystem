"use client";

import * as React from "react";
import { Check, CircleAlert } from "lucide-react";
import { cn } from "./utils";

/**
 * Stepper (indicador de etapas) — progresso de um formulário em várias telas.
 *
 * Mostra em que etapa a pessoa está, o que já fez e o que vem depois, com etapas de mesma largura, em quatro desenhos
 * (abas numeradas, trilha com ícones, barra de progresso e lista vertical) e no StepperAcordeao. O mesmo arquivo nos
 * dois design systems (Dani Moscatelli e FindLook), com os tokens de cada marca.
 *
 * Cinco modelos com a mesma API e os mesmos estados (`variante`, e o StepperAcordeao):
 * - "abas" (padrão): abas numeradas ("01", "02"…) lado a lado sobre uma linha, todas com a mesma largura; o sublinhado
 *   da etapa atual desliza de uma aba para a outra.
 * - "icones": trilha com um ícone por etapa, ligados por uma linha. Movimento da Timeline: a linha se preenche até a
 *   próxima etapa e só então o marcador dela acende e cresce.
 * - "barra": barra de progresso compacta, com "Etapa 2 de 5", o nome da etapa e a próxima. Para celular, gaveta,
 *   janela e qualquer espaço estreito. Verde claro (passou), rosa claro (ativa), vermelho com sinal de alerta (erro),
 *   cinza (ainda vem).
 * - "vertical": lista vertical com descrição e resumo do que já foi preenchido, com o mesmo movimento da Timeline. Vai
 *   numa coluna ao lado do formulário (ver MolduraDoCadastro variante="vertical").
 * - StepperAcordeao (neste arquivo): todas as etapas numa página só, a atual aberta.
 *
 * Estados (iguais em todos os modelos, só com tokens do DS; o estado nunca depende só da cor):
 * - Próxima (pendente): contorno cinza (o da Timeline), número ou ícone cinza; bloqueada (não abre antes da hora).
 * - Atual: marcador cheio na primária, nome em negrito; aria-current="step". Na barra: parte rosa claro (--primary-muted).
 * - Feita (já passou): verde claro (--success-muted, check em --success-text) com check no lugar do número ou do ícone.
 *   Linhas e partes da barra em verde claro. Com `onIrPara`, vira botão e reabre a etapa. Hover muda a cor dos
 *   elementos (contorno do marcador na cor do estado e nome sublinhado), nunca um bloco de fundo; anel de foco.
 * - Precisa de atenção (`comAtencao`): fundo rosa claro de erro (--error-muted), contorno tracejado (--error-text) e "!"
 *   no lugar do número ou do ícone, com o pulso das bolinhas da Lista de pilares (parado com "menos movimento"). Texto
 *   "Precisa de atenção" em --error-text onde há espaço. Na barra: parte vermelha (--error) com o sinal de alerta no
 *   meio, que pulsa. Também reabre com `onIrPara`.
 * Nas abas numeradas, a legenda "Etapa N", no menor tamanho de texto, fica embaixo do nome: a posição continua à vista
 * mesmo quando o check ou o "!" ocupa o lugar do número.
 * - Todas feitas: `atual` igual ao número de etapas.
 *
 * Responsivo pela largura do próprio Stepper (não da tela). Abas e ícones mostram os nomes quando todas as etapas
 * cabem com a mesma largura; quando não cabem, mostram "Etapa X de N · nome da etapa atual" e só os marcadores (os
 * nomes continuam para leitores de tela). Nunca cortam o nome com reticências. Antes da primeira medida (HTML gerado no
 * servidor), vale a regra por largura: nomes a partir de 640 px.
 */
export type StepperEtapa = {
  titulo: string;
  /** Uma frase sobre a etapa. Visível no "vertical" e no acordeão; nas abas e nos ícones fica para leitores de tela. */
  descricao?: string;
  /**
   * Segunda linha, embaixo do nome (uma data, "12/12, 14:00"), em cinza e menor. Ponha a data aqui, e
   * não no título: o nome continua curto e o Stepper só fica compacto quando os nomes não cabem de verdade.
   */
  detalhe?: string;
  /** Ícone da etapa (lucide, sem tamanho): usado no "icones"; no "vertical", entra no lugar do número. */
  icone?: React.ReactNode;
  /** O que já foi preenchido ("Ana Souza · ana@exemplo.com"): aparece nas etapas feitas do "vertical" e do acordeão. */
  resumo?: string;
};

export type StepperVariante = "abas" | "icones" | "barra" | "vertical";

export type StepperTextos = {
  etapa?: string;
  de?: string;
  concluida?: string;
  atualTexto?: string;
  pendente?: string;
  atencao?: string;
  voltarPara?: string;
  todasConcluidas?: string;
  proxima?: string;
  editar?: string;
};

export type StepperProps = {
  etapas: StepperEtapa[];
  /** Índice da etapa atual (começa em 0). Igual ao número de etapas: todas feitas. */
  atual: number;
  /** Índices das etapas concluídas. Padrão: todas as anteriores à atual. */
  concluidas?: number[];
  /** Etapas feitas que precisam de atenção (algo a corrigir): tracejado vermelho com "!" e pulso. */
  comAtencao?: number[];
  /** Abre uma etapa feita (voltar sem perder dados). Sem esta função, as etapas não são clicáveis. */
  onIrPara?: (indice: number) => void;
  /** Desenho do Stepper. Padrão: "abas". */
  variante?: StepperVariante;
  /** Nome da navegação para leitores de tela (padrão: "Etapas"). */
  rotulo?: string;
  /** Textos da interface. */
  textos?: StepperTextos;
  className?: string;
};

type Estado = "feita" | "atual" | "atencao" | "pendente";

const TEXTOS_PADRAO: Required<StepperTextos> = {
  etapa: "Etapa",
  de: "de",
  concluida: "concluída",
  atualTexto: "etapa atual",
  pendente: "pendente",
  atencao: "precisa de atenção",
  voltarPara: "Voltar para",
  todasConcluidas: "Todas as etapas concluídas",
  proxima: "Próxima",
  editar: "Editar",
};

const numero = (i: number) => String(i + 1).padStart(2, "0");

const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/** Estado de cada etapa, a regra única dos quatro desenhos e do acordeão. */
function useEstados({ etapas, atual, concluidas, comAtencao, onIrPara, textos }: Pick<StepperProps, "etapas" | "atual" | "concluidas" | "comAtencao" | "onIrPara" | "textos">) {
  const tx = { ...TEXTOS_PADRAO, ...textos };
  const feitas = new Set(concluidas ?? etapas.map((_, i) => i).filter((i) => i < atual));
  const atencao = new Set(comAtencao ?? []);
  const estado = (i: number): Estado => (i === atual ? "atual" : atencao.has(i) ? "atencao" : feitas.has(i) ? "feita" : "pendente");
  const clicavel = (i: number) => Boolean(onIrPara) && (estado(i) === "feita" || estado(i) === "atencao");
  const textoDoEstado = (e: Estado) => ({ atual: tx.atualTexto, feita: tx.concluida, atencao: tx.atencao, pendente: tx.pendente })[e];
  const total = etapas.length;
  /** O que o leitor de tela ouve em cada etapa: "Etapa 2 de 5, Dados da loja, Nome e CNPJ (etapa atual)". */
  const falado = (i: number, semAcao = false) => {
    const e = etapas[i]!;
    const st = estado(i);
    const extra = [e.detalhe, (st === "feita" || st === "atencao") && e.resumo ? e.resumo : e.descricao].filter(Boolean).join(", ");
    return `${clicavel(i) && !semAcao ? `${tx.voltarPara} ${tx.etapa.toLowerCase()}` : tx.etapa} ${i + 1} ${tx.de} ${total}, ${e.titulo}${extra ? `, ${extra}` : ""} (${textoDoEstado(st)})`;
  };
  return { tx, estado, clicavel, falado, total };
}

/* Cores do marcador por estado, as mesmas em todos os modelos com marcador (semiótica: o mesmo sinal, o mesmo
   significado). Só tokens do DS: sucesso claro (passou), erro claro com contorno tracejado (precisa de atenção), a
   primária cheia (atual) e os cinzas do DS (a borda da Timeline, para a próxima). */
const corDoMarcador: Record<Estado, string> = {
  pendente: "border-[var(--graphite-200)] text-muted-foreground dark:border-[var(--graphite-700)]",
  feita: "border-transparent bg-success-muted text-success-text",
  atual: "border-primary bg-primary text-primary-foreground",
  atencao: "border-dashed border-[var(--error-text)] bg-error-muted text-error-text",
};
/* Linha entre etapas: verde claro depois de uma etapa já passada (feita ou com atenção), como a Timeline, mas leve. */
const linhaCheia = (e: Estado) => e === "feita" || e === "atencao";
const corDaLinha = "bg-success/40";

const foco = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
/* Movimento das linhas: o mesmo da Timeline (escala a partir da origem, curva rápida no começo). */
const linhaAnimada = "transition-transform duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none";
/* Nome de uma etapa clicável: no hover ganha sublinhado e a cor do texto, sem bloco de fundo. */
const nomeClicavel = "decoration-current/40 underline-offset-4 transition-colors duration-[var(--duration-fast)] group-hover:text-foreground group-hover:underline motion-reduce:transition-none";
/* Contorno do marcador clicável no hover: a cor de texto do próprio estado (verde na feita; a de atenção já tem). */
const contornoNoHover: Partial<Record<Estado, string>> = { feita: "group-hover:border-[var(--success-text)]" };

/**
 * Pulso da etapa com problema: a mesma animação das bolinhas da Lista de pilares (o pulso `ds-pilares-pulso` do
 * theme.css: um halo que cresce por fora e se apaga, numa volta de 2,8 s), no vermelho de erro. Parado com "menos
 * movimento".
 */
const pulsoDeAtencao = "[--ds-pilares-halo:6px] [--ds-pilares-pulso:color-mix(in_srgb,var(--error)_22%,transparent)] motion-safe:animate-[ds-pilares-pulso_2.8s_ease-in-out_infinite]";

/**
 * Marcador redondo: o ícone ou o número da etapa; na feita, um check no lugar dele; na atenção, "!" no lugar dele, com o
 * pulso. Nos modelos com número, a legenda "Etapa N" embaixo do nome mantém a posição à vista.
 * `timeline`: a etapa atual cresce e ganha sombra com curva de mola, depois que a linha chega até ela (o atraso é a
 * duração da linha), como o Step Indicator da Timeline.
 */
function Marcador({ estado, indice, icone, tamanho, clicavel, timeline }: { estado: Estado; indice: number; icone?: React.ReactNode; comCheck?: boolean; tamanho: string; clicavel?: boolean; timeline?: boolean }) {
  const entrar = "animate-in zoom-in-50 fade-in duration-[var(--duration-slow)] ease-[var(--ease-back)] motion-reduce:animate-none";
  const conteudo =
    estado === "atencao" ? "!" :
    estado === "feita" ? <Check key="check" className={cn("size-[45%]", entrar)} strokeWidth={3} /> :
    icone ? <span className="flex size-[45%] items-center justify-center [&_svg]:size-full">{icone}</span> :
    numero(indice);
  return (
    <span
      aria-hidden
      data-estado={estado}
      className={cn(
        "relative z-10 flex shrink-0 items-center justify-center rounded-full border-2 font-extrabold tabular-nums",
        "transition-[background-color,border-color,color,box-shadow,scale] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
        corDoMarcador[estado],
        tamanho,
        clicavel && contornoNoHover[estado],
        estado === "atencao" && pulsoDeAtencao,
        timeline && estado === "atual" && "scale-110 shadow-[var(--shadow-md)] delay-[var(--duration-slow)] duration-[var(--duration-slow)] ease-[var(--ease-back)] motion-reduce:scale-100",
      )}
    >
      {conteudo}
    </span>
  );
}

/** "auto": antes da medida (regra por largura do Stepper); "completo": todos os nomes cabem; "compacto": só marcadores. */
type Modo = "auto" | "completo" | "compacto";

/* Classes de cada modo. No "auto", a regra é a container query do próprio Stepper (nomes a partir de 40rem). */
const porModo = {
  cabecalho: { auto: "@min-[40rem]/stepper:hidden", completo: "hidden", compacto: "" },
  nome: { auto: "hidden @min-[40rem]/stepper:flex", completo: "flex", compacto: "hidden" },
  marcador: {
    auto: "size-8 text-label @min-[40rem]/stepper:size-10 @min-[40rem]/stepper:text-body-sm",
    completo: "size-10 text-body-sm",
    compacto: "size-8 text-label",
  },
  item: { auto: "pb-4 pt-1 @min-[40rem]/stepper:pb-5 @min-[40rem]/stepper:pt-4", completo: "pb-5 pt-4", compacto: "pb-4 pt-1" },
} as const;

/* Tamanho do nome: maior quando o Stepper tem 60rem ou mais (no lugar do antigo lg: da tela). */
const nomeTexto = "text-body font-bold leading-tight @min-[60rem]/stepper:text-subtitle";

/** Mede se todas as etapas cabem lado a lado com a mesma largura (a da etapa mais larga). */
function useModo(navRef: React.RefObject<HTMLElement | null>, medidaRef: React.RefObject<HTMLOListElement | null>, chave: string, ativo: boolean) {
  const [modo, setModo] = React.useState<Modo>("auto");
  useLayoutSeguro(() => {
    const nav = navRef.current;
    const medida = medidaRef.current;
    if (!ativo || !nav || !medida || typeof ResizeObserver === "undefined") return;
    const checar = () => {
      const itens = Array.from(medida.children) as HTMLElement[];
      const maior = itens.reduce((m, el) => Math.max(m, el.getBoundingClientRect().width), 0);
      const largura = nav.getBoundingClientRect().width;
      if (!largura) return;
      setModo(maior * itens.length <= largura + 0.5 ? "completo" : "compacto");
    };
    checar();
    const ro = new ResizeObserver(checar);
    ro.observe(nav);
    ro.observe(medida);
    document.fonts?.ready.then(checar).catch(() => undefined);
    return () => ro.disconnect();
  }, [chave, ativo]);
  return modo;
}

export function Stepper({ etapas, atual, concluidas, comAtencao, onIrPara, variante = "abas", rotulo = "Etapas", textos, className }: StepperProps) {
  const { tx, estado, clicavel, falado, total } = useEstados({ etapas, atual, concluidas, comAtencao, onIrPara, textos });
  const corrente = etapas[atual];
  const navRef = React.useRef<HTMLElement>(null);
  const medidaRef = React.useRef<HTMLOListElement>(null);
  const horizontal = variante === "abas" || variante === "icones";
  const chaveDosNomes = variante + etapas.map((e) => `${e.titulo}~${e.detalhe ?? ""}`).join("|");
  const modo = useModo(navRef, medidaRef, chaveDosNomes, horizontal);
  const comMaiuscula = (t: string) => t[0]!.toUpperCase() + t.slice(1);

  /* "Etapa X de N · nome da etapa atual": o cabeçalho do modo compacto. */
  const cabecalho = corrente ? (
    <>
      {tx.etapa} {atual + 1} {tx.de} {total} · <span className="font-semibold text-foreground">{corrente.titulo}</span>
    </>
  ) : (
    <span className="font-semibold text-foreground">{tx.todasConcluidas}</span>
  );

  /* Cada etapa: botão quando reabre (hover muda a cor dos elementos, nunca o fundo), texto quando não. */
  const embrulho = (i: number, classe: string, filhos: React.ReactNode) =>
    clicavel(i) ? (
      <button type="button" onClick={() => onIrPara!(i)} className={cn(classe, foco, "group cursor-pointer")}>
        {filhos}
      </button>
    ) : (
      <span className={classe}>{filhos}</span>
    );

  if (variante === "barra") {
    const proxima = etapas[atual + 1];
    return (
      <nav aria-label={rotulo} data-slot="stepper" data-variante="barra" className={cn("@container/stepper w-full", className)}>
        <div aria-hidden className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {corrente ? `${tx.etapa} ${atual + 1} ${tx.de} ${total}` : tx.todasConcluidas}
            </p>
            {corrente && <p key={atual} className="mt-1 text-subtitle font-bold leading-tight text-foreground [text-wrap:pretty] animate-in fade-in slide-in-from-bottom-1 duration-[var(--duration-normal)] motion-reduce:animate-none">{corrente.titulo}</p>}
          </div>
          {proxima && (
            <p className="hidden shrink-0 text-body-sm text-muted-foreground @min-[24rem]/stepper:block">
              {tx.proxima}: <span className="font-semibold text-foreground">{proxima.titulo}</span>
            </p>
          )}
        </div>
        <ol className="mt-3 grid gap-1 py-3" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((_, i) => {
            const e = estado(i);
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} className="relative h-2 rounded-full bg-secondary">
                {/* Cores da barra: verde claro (passou), rosa claro (ativa), vermelho com o sinal de alerta no meio (erro),
                    cinza (ainda vem, o próprio trilho). A ativa se acende depois que a anterior termina, como a Timeline. */}
                <span
                  aria-hidden
                  data-estado={e}
                  className={cn(
                    "absolute inset-0 origin-left rounded-full",
                    linhaAnimada,
                    e === "atual" ? "bg-primary-muted" : e === "atencao" ? "bg-error" : "bg-success/40",
                    e === "pendente" ? "scale-x-0" : e === "atual" ? "scale-x-100 delay-[var(--duration-slow)]" : "scale-x-100",
                  )}
                />
                {e === "atencao" && (
                  <span aria-hidden data-slot="stepper-alerta" className={cn("absolute left-1/2 top-1/2 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-error text-error-foreground", pulsoDeAtencao)}>
                    <CircleAlert className="size-6" strokeWidth={2} />
                  </span>
                )}
                <span className="sr-only">{falado(i)}</span>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  if (variante === "vertical") {
    return (
      <nav aria-label={rotulo} data-slot="stepper" data-variante="vertical" className={cn("w-full", className)}>
        <ol className="flex flex-col">
          {etapas.map((et, i) => {
            const e = estado(i);
            const ultima = i === total - 1;
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} className="relative pb-2 last:pb-0">
                {/* Linha até a próxima etapa: cinza; preenche de cima para baixo na primária quando a etapa está feita. */}
                {!ultima && (
                  <span aria-hidden className="absolute -bottom-2 left-8 top-14 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-border">
                    <span className={cn("absolute inset-0 origin-top", corDaLinha, linhaAnimada, linhaCheia(e) ? "scale-y-100" : "scale-y-0")} />
                  </span>
                )}
                {embrulho(
                  i,
                  "relative flex w-full items-start gap-4 rounded-lg p-3 text-left",
                  <>
                    <Marcador estado={e} indice={i} icone={et.icone} comCheck tamanho="size-10 text-body-sm" clicavel={clicavel(i)} timeline />
                    <span aria-hidden className="flex min-w-0 flex-col pt-2">
                      <span className={cn("text-body leading-tight", e === "atual" ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : "font-semibold text-foreground", clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {(e === "feita" || e === "atencao") && et.resumo ? (
                        <span className="mt-1 text-body-sm leading-snug text-muted-foreground [overflow-wrap:anywhere]">{et.resumo}</span>
                      ) : et.descricao ? (
                        <span className="mt-1 text-body-sm leading-snug text-muted-foreground">{et.descricao}</span>
                      ) : null}
                      {e === "atencao" && <span className="mt-1 text-body-sm font-semibold text-error-text">! {comMaiuscula(tx.atencao)}</span>}
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  const icones = variante === "icones";
  return (
    <nav ref={navRef} aria-label={rotulo} data-slot="stepper" data-variante={variante} data-modo={modo} className={cn("@container/stepper relative w-full", className)}>
      {/* Medida invisível: cada etapa com o nome inteiro, no tamanho do modo completo. */}
      <div aria-hidden className="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden">
        <ol ref={medidaRef} className="flex w-max">
          {etapas.map((e, i) =>
            icones ? (
              <li key={i} className="flex w-max flex-col items-center whitespace-nowrap px-2">
                <span className="text-body-sm font-semibold">{e.titulo}</span>
                {e.detalhe && <span className="text-label">{e.detalhe}</span>}
              </li>
            ) : (
              <li key={i} className="flex w-max items-center gap-3 whitespace-nowrap px-2">
                <span className="size-10 shrink-0" />
                <span className="flex flex-col">
                  <span className={nomeTexto}>{e.titulo}</span>
                  {e.detalhe && <span className="text-label">{e.detalhe}</span>}
                  <span className="text-caption uppercase tracking-[0.06em]">Etapa {i + 1}</span>
                </span>
              </li>
            ),
          )}
        </ol>
      </div>
      {/* Sem espaço para os nomes: "Etapa X de N" e o nome da etapa atual. */}
      <p className={cn("mb-3 text-body-sm text-muted-foreground", porModo.cabecalho[modo])} aria-hidden>
        {cabecalho}
      </p>
      {icones ? (
        <ol className="grid" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((et, i) => {
            const e = estado(i);
            const ultima = i === total - 1;
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} className="relative flex min-w-0 justify-center">
                {/* Linha até a próxima etapa, do centro deste marcador ao centro do próximo, com folga em volta. */}
                {!ultima && (
                  <span aria-hidden className={cn("absolute -right-1/2 left-1/2 h-0.5 overflow-hidden rounded-full bg-border", modo === "compacto" ? "top-4 mx-6" : modo === "completo" ? "top-6 mx-8" : "top-4 mx-6 @min-[40rem]/stepper:top-6 @min-[40rem]/stepper:mx-8")}>
                    <span className={cn("absolute inset-0 origin-left", corDaLinha, linhaAnimada, linhaCheia(e) ? "scale-x-100" : "scale-x-0")} />
                  </span>
                )}
                {embrulho(
                  i,
                  "relative flex min-h-11 w-full min-w-0 flex-col items-center rounded-lg px-1 pb-2 pt-0",
                  <>
                    <Marcador
                      estado={e}
                      indice={i}
                      icone={et.icone}
                      comCheck
                      clicavel={clicavel(i)}
                      timeline
                      tamanho={modo === "compacto" ? "size-8" : modo === "completo" ? "size-12" : "size-8 @min-[40rem]/stepper:size-12"}
                    />
                    <span aria-hidden className={cn("mt-3 min-w-0 flex-col items-center text-center", porModo.nome[modo])}>
                      <span className={cn("text-body-sm leading-tight", e === "atual" ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : "font-semibold text-foreground", clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="mt-1 text-label text-muted-foreground">{et.detalhe}</span>}
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <ol className="relative grid border-b border-border" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((et, i) => {
            const e = estado(i);
            return (
              <li key={i} className="flex min-w-0" aria-current={e === "atual" ? "step" : undefined}>
                {embrulho(
                  i,
                  cn("relative flex min-h-11 w-full min-w-0 items-center justify-center gap-3 rounded-t-md px-2", porModo.item[modo]),
                  <>
                    <Marcador estado={e} indice={i} tamanho={porModo.marcador[modo]} clicavel={clicavel(i)} />
                    <span aria-hidden data-slot="stepper-nome" className={cn("min-w-0 flex-col text-left", porModo.nome[modo])}>
                      <span className={cn("whitespace-nowrap", nomeTexto, e === "atual" ? "text-foreground" : "text-muted-foreground", clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="whitespace-nowrap text-label font-medium text-muted-foreground">{et.detalhe}</span>}
                      <span className="mt-1 whitespace-nowrap text-caption font-medium uppercase tracking-[0.06em] text-muted-foreground">{tx.etapa} {i + 1}</span>
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
          {/* Sublinhado da etapa atual: um só, que desliza de uma aba para a outra (as abas têm a mesma largura). */}
          {atual >= 0 && atual < total && (
            <li aria-hidden className="pointer-events-none absolute -bottom-px h-1 rounded-full bg-primary transition-[left] duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none" style={{ left: `${(atual * 100) / total}%`, width: `${100 / total}%` }} />
          )}
        </ol>
      )}
    </nav>
  );
}

/* ── Acordeão ───────────────────────────────────────────────────────── */
export type StepperAcordeaoProps = Omit<StepperProps, "variante"> & {
  /** Conteúdo da etapa atual (campos e a BarraDaEtapa). Só a atual fica aberta. */
  children: React.ReactNode;
  /** Nível do título de cada etapa (padrão 3). */
  nivel?: 2 | 3 | 4;
};

/**
 * StepperAcordeao: todas as etapas numa página só, uma embaixo da outra, como um checkout. A atual fica aberta com o
 * conteúdo; as feitas mostram o resumo do que foi preenchido e "Editar"; as próximas ficam fechadas e bloqueadas.
 * A cada troca de etapa, o foco vai para o título da etapa aberta.
 */
export function StepperAcordeao({ etapas, atual, concluidas, comAtencao, onIrPara, rotulo = "Etapas", textos, nivel = 3, children, className }: StepperAcordeaoProps) {
  const { tx, estado, clicavel, falado } = useEstados({ etapas, atual, concluidas, comAtencao, onIrPara, textos });
  const tituloRef = React.useRef<HTMLHeadingElement>(null);
  const primeira = React.useRef(true);
  React.useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    tituloRef.current?.focus({ preventScroll: true });
    tituloRef.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [atual]);
  const Titulo = `h${nivel}` as "h3";
  return (
    <nav aria-label={rotulo} data-slot="stepper-acordeao" className={cn("w-full", className)}>
      <ol className="flex flex-col gap-3">
        {etapas.map((et, i) => {
          const e = estado(i);
          const aberta = e === "atual";
          return (
            <li
              key={i}
              aria-current={aberta ? "step" : undefined}
              className={cn(
                "@container/etapa min-w-0 rounded-xl border bg-card transition-[border-color,box-shadow] duration-[var(--duration-normal)] motion-reduce:transition-none",
                aberta ? "border-border-strong shadow-[var(--shadow-sm)]" : "border-border",
              )}
            >
              <div className="flex items-center gap-4 p-4 @min-[40rem]/etapa:px-6">
                <Marcador estado={e} indice={i} icone={et.icone} comCheck tamanho="size-10 text-body-sm" />
                <div className="min-w-0 flex-1">
                  <Titulo ref={aberta ? tituloRef : undefined} tabIndex={aberta ? -1 : undefined} className={cn("text-body leading-tight outline-none", aberta ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : "font-semibold text-foreground")}>
                    <span className="sr-only">{falado(i, true)}</span>
                    <span aria-hidden>{et.titulo}</span>
                  </Titulo>
                  {(e === "feita" || e === "atencao") && et.resumo ? (
                    <p aria-hidden className="mt-1 line-clamp-2 text-body-sm text-muted-foreground [overflow-wrap:anywhere]">{et.resumo}</p>
                  ) : et.descricao && e !== "feita" ? (
                    <p aria-hidden className="mt-1 text-body-sm text-muted-foreground">{et.descricao}</p>
                  ) : null}
                  {e === "atencao" && <p aria-hidden className="mt-1 text-body-sm font-semibold text-error-text">! {tx.atencao[0]!.toUpperCase() + tx.atencao.slice(1)}</p>}
                </div>
                {clicavel(i) && (
                  <button type="button" onClick={() => onIrPara!(i)} className={cn("inline-flex min-h-10 shrink-0 items-center rounded-sm px-2 text-body-sm font-semibold text-primary-text underline decoration-primary/30 underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:decoration-current toque:min-h-11", foco)}>
                    {tx.editar}
                    <span className="sr-only"> {et.titulo.toLowerCase()}</span>
                  </button>
                )}
              </div>
              {aberta && (
                <div key={atual} className="border-t border-border animate-in fade-in slide-in-from-top-2 duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:animate-none">
                  {children}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
