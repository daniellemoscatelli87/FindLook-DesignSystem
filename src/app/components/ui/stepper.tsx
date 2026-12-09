"use client";

import * as React from "react";
import { Check, CircleAlert, Clock, Lock } from "lucide-react";
import { cn } from "./utils";
import { DivisorSuave } from "./painel-dados";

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
 *   âmbar claro com o relógio num círculo (aguardando), cinza (ainda vem) e o cadeado num círculo cinza (desabilitada).
 * - "vertical": lista vertical com descrição e resumo do que já foi preenchido, com o mesmo movimento da Timeline. Vai
 *   numa coluna ao lado do formulário (ver MolduraDoCadastro variante="vertical").
 * - StepperAcordeao (neste arquivo): todas as etapas numa página só, a atual aberta.
 *
 * Estados (iguais em todos os modelos, só com tokens do DS; o estado nunca depende só da cor):
 * - Próxima (pendente): contorno cinza (o da Timeline), número ou ícone cinza; bloqueada (não abre antes da hora).
 * - Atual: marcador cheio na primária, nome em negrito; aria-current="step". Na barra: parte rosa claro (--primary-muted).
 * - Feita (já passou): verde claro (--success-muted, check em --success-text) com check no lugar do número ou do ícone.
 *   Partes da barra em verde claro. Com `onIrPara`, vira botão e reabre a etapa. Hover muda a cor dos elementos
 *   (contorno do marcador na cor do estado e nome sublinhado), nunca um bloco de fundo; anel de foco.
 * - Precisa de atenção (`comAtencao`): fundo rosa claro de erro (--error-muted), contorno contínuo (--error-text) e "!"
 *   no lugar do número ou do ícone, com o pulso das bolinhas da Lista de pilares (parado com "menos movimento"). Texto
 *   "Precisa de atenção" em --error-text onde há espaço. Na barra: parte vermelha (--error) com o sinal de alerta no
 *   meio, que pulsa. Também reabre com `onIrPara`.
 * - Aguardando (`aguardando`): a etapa espera algo que não depende da pessoa (uma análise, uma confirmação). Fundo âmbar
 *   claro (--warning-muted) e relógio (--warning-text) no lugar do número ou do ícone, sem pulso. Na barra: parte no
 *   mesmo âmbar claro, com o relógio num círculo igual ao marcador dos outros modelos. Reabre com `onIrPara`.
 * - Desabilitada (`desabilitadas`): a pessoa não pode abrir nem avançar para ela agora. Base cinza (--disabled) com
 *   cadeado cinza (--disabled-foreground) no lugar do número ou do ícone, nome no mesmo cinza; nunca é botão
 *   (aria-disabled). Na barra: o cadeado num círculo cinza, igual ao marcador dos outros modelos, no meio da parte cinza.
 *   Diga perto do Stepper quando ela vai abrir.
 * Linhas entre as etapas: sempre cinza. A parte que já foi percorrida fica num cinza um tom mais forte e anda até a
 * próxima etapa como a Timeline. `ligacao` troca esse desenho (trilha com ícones, lista vertical e abas):
 * - "linha" (padrão): o desenho acima.
 * - "suave": uma linha só, de um tom, que some nas pontas (o DivisorSuave do DS), passando por trás dos marcadores.
 * - "embaixo": sem linha entre os marcadores; uma linha cinza de base embaixo (ao lado, na lista vertical) e o trecho da
 *   etapa atual marcado na primária, que desliza como o sublinhado das abas.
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

/** Desenho da ligação entre as etapas (ver o comentário do Stepper). */
export type StepperLigacao = "linha" | "suave" | "embaixo";

export type StepperTextos = {
  etapa?: string;
  de?: string;
  concluida?: string;
  atualTexto?: string;
  pendente?: string;
  atencao?: string;
  aguardando?: string;
  desabilitada?: string;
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
  /** Etapas feitas que precisam de atenção (algo a corrigir): contorno vermelho com "!" e pulso. */
  comAtencao?: number[];
  /** Etapas que esperam algo que não depende da pessoa (uma análise, uma confirmação): âmbar com relógio. */
  aguardando?: number[];
  /** Etapas que a pessoa não pode abrir agora: cinza com cadeado, sem clique (aria-disabled). */
  desabilitadas?: number[];
  /** Abre uma etapa feita (voltar sem perder dados). Sem esta função, as etapas não são clicáveis. */
  onIrPara?: (indice: number) => void;
  /** Desenho do Stepper. Padrão: "abas". */
  variante?: StepperVariante;
  /**
   * Ligação entre as etapas na trilha com ícones, na lista vertical e nas abas: "linha" (padrão), "suave" (uma linha de
   * um tom que some nas pontas) ou "embaixo" (linha de base com o trecho da etapa atual). Nunca escurece ao avançar.
   */
  ligacao?: StepperLigacao;
  /** Nome da navegação para leitores de tela (padrão: "Etapas"). */
  rotulo?: string;
  /** Textos da interface. */
  textos?: StepperTextos;
  className?: string;
};

type Estado = "feita" | "atual" | "atencao" | "aguardando" | "desabilitada" | "pendente";

const TEXTOS_PADRAO: Required<StepperTextos> = {
  etapa: "Etapa",
  de: "de",
  concluida: "concluída",
  atualTexto: "etapa atual",
  pendente: "pendente",
  atencao: "precisa de atenção",
  aguardando: "aguardando",
  desabilitada: "indisponível por enquanto",
  voltarPara: "Voltar para",
  todasConcluidas: "Todas as etapas concluídas",
  proxima: "Próxima",
  editar: "Editar",
};

const numero = (i: number) => String(i + 1).padStart(2, "0");

const useLayoutSeguro = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/** Estado de cada etapa, a regra única dos quatro desenhos e do acordeão. */
function useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos }: Pick<StepperProps, "etapas" | "atual" | "concluidas" | "comAtencao" | "aguardando" | "desabilitadas" | "onIrPara" | "textos">) {
  const tx = { ...TEXTOS_PADRAO, ...textos };
  const feitas = new Set(concluidas ?? etapas.map((_, i) => i).filter((i) => i < atual));
  const atencao = new Set(comAtencao ?? []);
  const espera = new Set(aguardando ?? []);
  const travadas = new Set(desabilitadas ?? []);
  /* A atual vence; depois, desabilitada (não abre), atenção, aguardando, feita e, por fim, próxima. */
  const estado = (i: number): Estado =>
    i === atual ? "atual" : travadas.has(i) ? "desabilitada" : atencao.has(i) ? "atencao" : espera.has(i) ? "aguardando" : feitas.has(i) ? "feita" : "pendente";
  const clicavel = (i: number) => Boolean(onIrPara) && passou(estado(i));
  const textoDoEstado = (e: Estado) => ({ atual: tx.atualTexto, feita: tx.concluida, atencao: tx.atencao, aguardando: tx.aguardando, desabilitada: tx.desabilitada, pendente: tx.pendente })[e];
  const total = etapas.length;
  /** O que o leitor de tela ouve em cada etapa: "Etapa 2 de 5, Dados da loja, Nome e CNPJ (etapa atual)". */
  const falado = (i: number, semAcao = false) => {
    const e = etapas[i]!;
    const st = estado(i);
    const extra = [e.detalhe, passou(st) && e.resumo ? e.resumo : e.descricao].filter(Boolean).join(", ");
    return `${clicavel(i) && !semAcao ? `${tx.voltarPara} ${tx.etapa.toLowerCase()}` : tx.etapa} ${i + 1} ${tx.de} ${total}, ${e.titulo}${extra ? `, ${extra}` : ""} (${textoDoEstado(st)})`;
  };
  return { tx, estado, clicavel, falado, total };
}

/** Etapas por onde a pessoa já passou: reabrem com `onIrPara` e mostram o resumo do que foi preenchido. */
const passou = (e: Estado) => e === "feita" || e === "atencao" || e === "aguardando";

/* Cores do marcador por estado, as mesmas em todos os modelos com marcador (semiótica: o mesmo sinal, o mesmo
   significado). Só tokens do DS: sucesso claro (passou), erro claro com contorno contínuo (precisa de atenção), aviso
   claro (aguardando), a primária cheia (atual), os cinzas da Timeline (próxima) e os de desabilitado (desabilitada). */
const corDoMarcador: Record<Estado, string> = {
  pendente: "border-[var(--graphite-200)] text-muted-foreground dark:border-[var(--graphite-700)]",
  feita: "border-transparent bg-success-muted text-success-text",
  atual: "border-primary bg-primary text-primary-foreground",
  atencao: "border-[var(--error-text)] bg-error-muted text-error-text",
  aguardando: "border-transparent bg-warning-muted text-warning-text",
  desabilitada: "border-transparent bg-disabled text-disabled-foreground",
};
/* Linha entre etapas: sempre cinza. O trilho é a borda do DS; a parte percorrida (depois de uma etapa por onde a pessoa
   já passou) fica no cinza de texto de apoio a 50%, um tom mais forte, e anda até a próxima etapa, como a Timeline. */
const linhaCheia = passou;
/* Âmbar claro da etapa aguardando na barra: o --warning-muted dos marcadores, sobre o fundo do card (o token é
   translúcido; assim a parte e o círculo ficam com a mesma cor do marcador, sem o cinza do trilho por baixo). */
const ambarClaro = "bg-card bg-[linear-gradient(var(--warning-muted),var(--warning-muted))]";
const corDaLinha = "bg-muted-foreground/50";

const foco = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
/* Movimento das linhas: o mesmo da Timeline (escala a partir da origem, curva rápida no começo). */
const linhaAnimada = "transition-transform duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none";
/* Nome de uma etapa clicável: no hover ganha sublinhado e a cor do texto, sem bloco de fundo. */
const nomeClicavel = "decoration-current/40 underline-offset-4 transition-colors duration-[var(--duration-fast)] group-hover:text-foreground group-hover:underline motion-reduce:transition-none";
/* Contorno do marcador clicável no hover: a cor de texto do próprio estado (verde na feita; a de atenção já tem). */
const contornoNoHover: Partial<Record<Estado, string>> = { feita: "group-hover:border-[var(--success-text)]", aguardando: "group-hover:border-[var(--warning-text)]" };
/* Nome de cada estado: a atual em negrito escuro, a próxima em cinza, a desabilitada no cinza de desabilitado. */
const corDoNome = (e: Estado) => (e === "atual" ? "font-bold text-foreground" : e === "pendente" ? "font-semibold text-muted-foreground" : e === "desabilitada" ? "font-semibold text-disabled-foreground" : "font-semibold text-foreground");

/**
 * Pulso da etapa com problema: a mesma animação das bolinhas da Lista de pilares (o pulso `ds-pilares-pulso` do
 * theme.css: um halo que cresce por fora e se apaga, numa volta de 2,8 s), no vermelho de erro. Parado com "menos
 * movimento".
 */
const pulsoDeAtencao = "[--ds-pilares-halo:6px] [--ds-pilares-pulso:color-mix(in_srgb,var(--error)_22%,transparent)] motion-safe:animate-[ds-pilares-pulso_2.8s_ease-in-out_infinite]";

/**
 * Marcador redondo: o ícone ou o número da etapa; no lugar dele, um check (feita), "!" com o pulso (atenção), um relógio
 * (aguardando) ou um cadeado (desabilitada). Nos modelos com número, a legenda "Etapa N" embaixo do nome mantém a
 * posição à vista.
 * `timeline`: a etapa atual cresce e ganha sombra com curva de mola, depois que a linha chega até ela (o atraso é a
 * duração da linha), como o Step Indicator da Timeline.
 * `fundo`: põe o marcador sobre o fundo do card, para uma linha que passa por trás dele não aparecer por dentro (as
 * bases claras dos estados são translúcidas).
 */
function Marcador({ estado, indice, icone, tamanho, clicavel, timeline, fundo }: { estado: Estado; indice: number; icone?: React.ReactNode; comCheck?: boolean; tamanho: string; clicavel?: boolean; timeline?: boolean; fundo?: boolean }) {
  const entrar = "animate-in zoom-in-50 fade-in duration-[var(--duration-slow)] ease-[var(--ease-back)] motion-reduce:animate-none";
  const conteudo =
    estado === "atencao" ? "!" :
    estado === "feita" ? <Check key="check" className={cn("size-[45%]", entrar)} strokeWidth={3} /> :
    estado === "aguardando" ? <Clock key="relogio" className={cn("size-[45%]", entrar)} strokeWidth={2.5} /> :
    estado === "desabilitada" ? <Lock key="cadeado" className="size-[42%]" strokeWidth={2.5} /> :
    icone ? <span className="flex size-[45%] items-center justify-center [&_svg]:size-full">{icone}</span> :
    numero(indice);
  const marcador = (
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
  return fundo ? <span aria-hidden className="relative z-10 flex shrink-0 rounded-full bg-card">{marcador}</span> : marcador;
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

export function Stepper({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, variante = "abas", ligacao = "linha", rotulo = "Etapas", textos, className }: StepperProps) {
  const { tx, estado, clicavel, falado, total } = useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos });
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

  /* Cada etapa: botão quando reabre (hover muda a cor dos elementos, nunca o fundo), texto quando não. A desabilitada
     nunca é botão: fica com aria-disabled e o cursor de "não permitido". */
  const embrulho = (i: number, classe: string, filhos: React.ReactNode) =>
    clicavel(i) ? (
      <button type="button" onClick={() => onIrPara!(i)} className={cn(classe, foco, "group cursor-pointer")}>
        {filhos}
      </button>
    ) : (
      <span className={cn(classe, estado(i) === "desabilitada" && "cursor-not-allowed")}>{filhos}</span>
    );
  /* Ligação "suave": uma linha de um tom que some nas pontas, por trás dos marcadores (que ficam sobre o fundo do card).
     Ligação "embaixo": a linha de base com o trecho da etapa atual, o mesmo sublinhado das abas. */
  const suave = ligacao === "suave";
  const embaixo = ligacao === "embaixo";
  /* Sublinhado da etapa atual: um só, que desliza de uma etapa para a outra (as etapas têm a mesma largura). */
  const sublinhado = atual >= 0 && atual < total && (
    <li aria-hidden data-slot="stepper-sublinhado" className="pointer-events-none absolute -bottom-px h-1 rounded-full bg-primary transition-[left] duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:transition-none" style={{ left: `${(atual * 100) / total}%`, width: `${100 / total}%` }} />
  );
  /* aria-disabled vai no item da lista da etapa desabilitada. */
  const desab = (e: Estado) => (e === "desabilitada" ? true : undefined);
  /* Sinal redondo no meio de uma parte da barra (alerta, relógio ou cadeado). No celular (Stepper com menos de 40rem),
     círculo de 24 px; a partir de 40rem, 32 px. O alerta ocupa o círculo (ícone de 16 e 24 px); o relógio e o cadeado
     ficam dentro de um círculo igual ao marcador dos outros modelos: a mesma base clara e o ícone a cerca de 45% do
     círculo (12 e 14 px). */
  const sinal = "absolute left-1/2 top-1/2 z-10 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full @min-[40rem]/stepper:size-8";
  const iconeCheio = "[&>svg]:size-4 @min-[40rem]/stepper:[&>svg]:size-6";
  const iconeNoCirculo = "[&>svg]:size-3 @min-[40rem]/stepper:[&>svg]:size-3.5";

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
        <ol className="mt-3 grid gap-1 py-2 @min-[40rem]/stepper:py-3" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {etapas.map((_, i) => {
            const e = estado(i);
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative h-2 rounded-full bg-secondary">
                {/* Cores da barra: verde claro (passou), rosa claro (ativa), vermelho com o sinal de alerta no meio (erro),
                    âmbar claro com o relógio num círculo (aguardando), cinza (ainda vem, o próprio trilho) e o cadeado
                    num círculo cinza (desabilitada). A ativa se acende depois que a anterior termina, como a Timeline. */}
                <span
                  aria-hidden
                  data-estado={e}
                  className={cn(
                    "absolute inset-0 origin-left rounded-full",
                    linhaAnimada,
                    e === "atual" ? "bg-primary-muted" : e === "atencao" ? "bg-error" : e === "aguardando" ? ambarClaro : "bg-success/40",
                    e === "pendente" || e === "desabilitada" ? "scale-x-0" : e === "atual" ? "scale-x-100 delay-[var(--duration-slow)]" : "scale-x-100",
                  )}
                />
                {e === "atencao" && (
                  <span aria-hidden data-slot="stepper-alerta" className={cn(sinal, iconeCheio, "bg-error text-error-foreground", pulsoDeAtencao)}>
                    <CircleAlert strokeWidth={2} />
                  </span>
                )}
                {e === "aguardando" && (
                  <span aria-hidden data-slot="stepper-aguardando" className={cn(sinal, iconeNoCirculo, ambarClaro, "text-warning-text")}>
                    <Clock strokeWidth={2.5} />
                  </span>
                )}
                {e === "desabilitada" && (
                  <span aria-hidden data-slot="stepper-desabilitada" className={cn(sinal, iconeNoCirculo, "bg-disabled text-disabled-foreground")}>
                    <Lock strokeWidth={2.5} />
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
        <ol className={cn("relative flex flex-col", embaixo && "border-l border-border")}>
          {suave && (
            <li aria-hidden data-slot="stepper-ligacao" className="pointer-events-none absolute inset-y-0 left-8 -translate-x-1/2">
              <DivisorSuave orientacao="vertical" />
            </li>
          )}
          {etapas.map((et, i) => {
            const e = estado(i);
            const ultima = i === total - 1;
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative pb-2 last:pb-0">
                {/* Ligação "embaixo": o trecho da etapa atual, na primária, sobre a linha de base ao lado da lista. */}
                {embaixo && e === "atual" && (
                  <span aria-hidden data-slot="stepper-sublinhado" className="absolute -left-0.5 inset-y-1 w-1 rounded-full bg-primary animate-in fade-in zoom-in-95 duration-[var(--duration-slow)] ease-[var(--ease-snappy)] motion-reduce:animate-none" />
                )}
                {/* Linha até a próxima etapa: cinza; a parte percorrida, num cinza mais forte, desce até a próxima etapa. */}
                {!ultima && ligacao === "linha" && (
                  <span aria-hidden className="absolute -bottom-2 left-8 top-14 w-0.5 -translate-x-1/2 overflow-hidden rounded-full bg-border">
                    <span className={cn("absolute inset-0 origin-top", corDaLinha, linhaAnimada, linhaCheia(e) ? "scale-y-100" : "scale-y-0")} />
                  </span>
                )}
                {embrulho(
                  i,
                  "relative flex w-full items-start gap-4 rounded-lg p-3 text-left",
                  <>
                    <Marcador estado={e} indice={i} icone={et.icone} comCheck tamanho="size-10 text-body-sm" clicavel={clicavel(i)} timeline fundo={suave} />
                    <span aria-hidden className="flex min-w-0 flex-col pt-2">
                      <span className={cn("text-body leading-tight", corDoNome(e), clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {passou(e) && et.resumo ? (
                        <span className="mt-1 text-body-sm leading-snug text-muted-foreground [overflow-wrap:anywhere]">{et.resumo}</span>
                      ) : et.descricao ? (
                        <span className="mt-1 text-body-sm leading-snug text-muted-foreground">{et.descricao}</span>
                      ) : null}
                      {e === "atencao" && <span className="mt-1 text-body-sm font-semibold text-error-text">! {comMaiuscula(tx.atencao)}</span>}
                      {e === "aguardando" && <span className="mt-1 inline-flex items-center gap-1 text-body-sm font-semibold text-warning-text"><Clock aria-hidden className="size-4" strokeWidth={2.5} />{comMaiuscula(tx.aguardando)}</span>}
                      {e === "desabilitada" && <span className="mt-1 inline-flex items-center gap-1 text-body-sm font-semibold text-disabled-foreground"><Lock aria-hidden className="size-4" strokeWidth={2.5} />{comMaiuscula(tx.desabilitada)}</span>}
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
        <ol className={cn("relative grid", embaixo && "border-b border-border")} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {suave && (
            <li aria-hidden data-slot="stepper-ligacao" className={cn("pointer-events-none absolute inset-x-0", modo === "compacto" ? "top-5" : modo === "completo" ? "top-6" : "top-5 @min-[40rem]/stepper:top-6")}>
              <DivisorSuave />
            </li>
          )}
          {etapas.map((et, i) => {
            const e = estado(i);
            const ultima = i === total - 1;
            return (
              <li key={i} aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)} className="relative flex min-w-0 justify-center">
                {/* Linha até a próxima etapa, do centro deste marcador ao centro do próximo, com folga em volta. */}
                {!ultima && ligacao === "linha" && (
                  <span aria-hidden className={cn("absolute -right-1/2 left-1/2 h-0.5 overflow-hidden rounded-full bg-border", modo === "compacto" ? "top-5 mx-6" : modo === "completo" ? "top-6 mx-8" : "top-5 mx-6 @min-[40rem]/stepper:top-6 @min-[40rem]/stepper:mx-8")}>
                    <span className={cn("absolute inset-0 origin-left", corDaLinha, linhaAnimada, linhaCheia(e) ? "scale-x-100" : "scale-x-0")} />
                  </span>
                )}
                {embrulho(
                  i,
                  /* Compacto: 4 px acima do marcador de 32 px, para o alvo de toque de 44 px terminar 8 px abaixo dele (o
                     espaço até o conteúdo fica no grid de 8). */
                  cn("relative flex min-h-11 w-full min-w-0 flex-col items-center rounded-lg px-1", embaixo ? "pb-4" : "pb-2", modo === "compacto" ? "pt-1" : modo === "completo" ? "pt-0" : "pt-1 @min-[40rem]/stepper:pt-0"),
                  <>
                    <Marcador
                      estado={e}
                      indice={i}
                      icone={et.icone}
                      comCheck
                      clicavel={clicavel(i)}
                      timeline
                      fundo={suave}
                      tamanho={modo === "compacto" ? "size-8" : modo === "completo" ? "size-12" : "size-8 @min-[40rem]/stepper:size-12"}
                    />
                    <span aria-hidden className={cn("mt-3 min-w-0 flex-col items-center text-center", porModo.nome[modo])}>
                      <span className={cn("text-body-sm leading-tight", corDoNome(e), clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="mt-1 text-label text-muted-foreground">{et.detalhe}</span>}
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
          {embaixo && sublinhado}
        </ol>
      ) : (
        <ol className={cn("relative grid", !suave && "border-b border-border")} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
          {/* Ligação "suave" nas abas: a linha de base some nas pontas. */}
          {suave && (
            <li aria-hidden data-slot="stepper-ligacao" className="pointer-events-none absolute inset-x-0 bottom-0">
              <DivisorSuave />
            </li>
          )}
          {etapas.map((et, i) => {
            const e = estado(i);
            return (
              <li key={i} className="flex min-w-0" aria-current={e === "atual" ? "step" : undefined} aria-disabled={desab(e)}>
                {embrulho(
                  i,
                  cn("relative flex min-h-11 w-full min-w-0 items-center justify-center gap-3 rounded-t-md px-2", porModo.item[modo]),
                  <>
                    <Marcador estado={e} indice={i} tamanho={porModo.marcador[modo]} clicavel={clicavel(i)} />
                    <span aria-hidden data-slot="stepper-nome" className={cn("min-w-0 flex-col text-left", porModo.nome[modo])}>
                      <span className={cn("whitespace-nowrap", nomeTexto, e === "atual" ? "text-foreground" : e === "desabilitada" ? "text-disabled-foreground" : "text-muted-foreground", clicavel(i) && nomeClicavel)}>{et.titulo}</span>
                      {et.detalhe && <span className="whitespace-nowrap text-label font-medium text-muted-foreground">{et.detalhe}</span>}
                      <span className={cn("mt-1 whitespace-nowrap text-caption font-medium uppercase tracking-[0.06em]", e === "desabilitada" ? "text-disabled-foreground" : "text-muted-foreground")}>{tx.etapa} {i + 1}</span>
                    </span>
                    <span className="sr-only">{falado(i)}</span>
                  </>,
                )}
              </li>
            );
          })}
          {sublinhado}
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
export function StepperAcordeao({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo = "Etapas", textos, nivel = 3, children, className }: StepperAcordeaoProps) {
  const { tx, estado, clicavel, falado } = useEstados({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, textos });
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
