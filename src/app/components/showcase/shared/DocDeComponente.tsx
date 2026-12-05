import React, { useEffect, useRef, useState } from "react";
import { Asterisk, Check, CircleDashed, GitBranch } from "lucide-react";
import { useI18n } from "../../../i18n";
import { TabelaAdaptavel, type ColunaDaTabela } from "../../ui/tabela-adaptavel";
import { ChipDeEstado } from "../../ui/chip-de-estado";
import { IconeComBase } from "../../ui/painel-dados";
import { cn } from "../../ui/utils";
import { DoDont, Mono } from "./Guidance";
import { NivelDoTituloDaSecao } from "./SectionHeader";

/*
 * Kit das páginas de componente (o mesmo arquivo nos dois design systems). Toda página de componente segue as mesmas
 * 12 partes, nesta ordem: visão geral, contextos de uso, anatomia, atributos, variações, combinações, estados e
 * comportamento, responsividade, acessibilidade, boas práticas, exemplos e especificações. A parte que não se aplica
 * fica de fora (e some do índice). Não é componente do DS: é a moldura da documentação.
 */

export type IdDaParte =
  | "visao-geral" | "contextos" | "anatomia" | "atributos" | "variacoes" | "combinacoes"
  | "estados" | "responsividade" | "acessibilidade" | "boas-praticas" | "exemplos" | "especificacoes";

const ORDEM: IdDaParte[] = [
  "visao-geral", "contextos", "anatomia", "atributos", "variacoes", "combinacoes",
  "estados", "responsividade", "acessibilidade", "boas-praticas", "exemplos", "especificacoes",
];

function useNomesDasPartes(): Record<IdDaParte, { titulo: string; frase: string }> {
  const { t } = useI18n();
  return {
    "visao-geral": { titulo: t("Visão geral", "Visão geral"), frase: t("O que é e para que serve.", "O que é e para que serve.") },
    contextos: { titulo: t("Contextos de uso", "Contextos de uso"), frase: t("Onde usar e onde não usar.", "Onde usar e onde não usar.") },
    anatomia: { titulo: t("Anatomia", "Anatomia"), frase: t("As partes, em ordem. Aponte uma parte da lista para vê-la no exemplo.", "As partes, em ordem. Aponte uma parte da lista para vê-la no exemplo.") },
    atributos: { titulo: t("Atributos", "Atributos"), frase: t("O que cada parte pede: obrigatória, opcional ou condicional.", "O que cada parte pede: obrigatória, opcional ou condicional.") },
    variacoes: { titulo: t("Variações", "Variações"), frase: t("As versões prontas do componente.", "As versões prontas do componente.") },
    combinacoes: { titulo: t("Combinações", "Combinações"), frase: t("Quais atributos andam juntos e para que serve cada combinação.", "Quais atributos andam juntos e para que serve cada combinação.") },
    estados: { titulo: t("Estados e comportamento", "Estados e comportamento"), frase: t("Como reage à rolagem, ao toque, ao teclado e ao carregamento.", "Como reage à rolagem, ao toque, ao teclado e ao carregamento.") },
    responsividade: { titulo: t("Responsividade", "Responsividade"), frase: t("Celular, tablet e computador.", "Celular, tablet e computador.") },
    acessibilidade: { titulo: t("Acessibilidade", "Acessibilidade"), frase: t("O que já vem pronto e o que fica por conta da página.", "O que já vem pronto e o que fica por conta da página.") },
    "boas-praticas": { titulo: t("Boas práticas", "Boas práticas"), frase: t("Faça e não faça.", "Faça e não faça.") },
    exemplos: { titulo: t("Exemplos", "Exemplos"), frase: t("Estruturas reais, com nomes fictícios.", "Estruturas reais, com nomes fictícios.") },
    especificacoes: { titulo: t("Especificações e tokens", "Especificações e tokens"), frase: t("Tamanhos, espaçamentos, movimento e os tokens usados.", "Tamanhos, espaçamentos, movimento e os tokens usados.") },
  };
}

/**
 * As partes da página de um componente, na ordem padrão, com o índice "Nesta página" no topo. prefixo: o começo das
 * âncoras de cada parte (por exemplo, "header-global-landing" → "header-global-landing-anatomia").
 */
export function PartesDoComponente({ prefixo, partes }: { prefixo: string; partes: Partial<Record<IdDaParte, React.ReactNode>> }) {
  const { t } = useI18n();
  const nomes = useNomesDasPartes();
  const presentes = ORDEM.filter((id) => partes[id] != null);
  const reduzir = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className="space-y-16">
      <nav aria-label={t("Nesta página", "Nesta página")} className="rounded-xl border border-border bg-card p-4 sm:p-6">
        <p className="mb-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Nesta página", "Nesta página")}</p>
        <ol className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-1 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {presentes.map((id) => (
            <li key={id}>
              <a
                href={`#${prefixo}-${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const alvo = document.getElementById(`${prefixo}-${id}`);
                  alvo?.scrollIntoView({ behavior: reduzir() ? "auto" : "smooth", block: "start" });
                  alvo?.focus({ preventScroll: true });
                }}
                className="group flex min-h-11 items-center gap-3 rounded-md px-2 text-body-sm font-medium text-foreground transition-colors duration-[var(--duration-fast)] hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span aria-hidden className="w-5 text-right text-label font-semibold tabular-nums text-muted-foreground group-hover:text-primary-text">{ORDEM.indexOf(id) + 1}</span>
                {nomes[id].titulo}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {presentes.map((id) => (
        <section key={id} id={`${prefixo}-${id}`} tabIndex={-1} aria-labelledby={`${prefixo}-${id}-titulo`} className="scroll-mt-32 space-y-6 outline-none">
          <div>
            <p aria-hidden className="mb-1 text-label font-semibold uppercase tracking-[0.08em] text-primary-text">{String(ORDEM.indexOf(id) + 1).padStart(2, "0")}</p>
            <h2 id={`${prefixo}-${id}-titulo`} className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{nomes[id].titulo}</h2>
            <p className="mt-1 max-w-3xl text-body leading-relaxed text-muted-foreground">{nomes[id].frase}</p>
          </div>
          <NivelDoTituloDaSecao.Provider value={3}>{partes[id]}</NivelDoTituloDaSecao.Provider>
        </section>
      ))}
    </div>
  );
}

/** Texto corrido de uma parte (visão geral, explicações curtas). */
export function TextoDaParte({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[65ch] space-y-3 text-body leading-relaxed text-foreground [text-wrap:pretty]">{children}</div>;
}

/** Moldura de um exemplo ao vivo, com um rótulo opcional. */
export function MolduraDoExemplo({ rotulo, children, className }: { rotulo?: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={cn("m-0 space-y-3", className)}>
      {rotulo && <figcaption className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{rotulo}</figcaption>}
      <div className="relative isolate overflow-hidden rounded-xl border border-border bg-background">{children}</div>
    </figure>
  );
}

/** Contextos de uso: onde usar (com ícone) e, em separado, onde não usar. */
export function ContextosDeUso({ usar, naoUsar }: { usar: { icone: React.ReactNode; titulo: string; texto: string }[]; naoUsar?: string[] }) {
  const { t } = useI18n();
  return (
    <div className="space-y-6">
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {usar.map((c) => (
          <li key={c.titulo} className="flex gap-4 rounded-xl border border-border bg-card p-4 sm:p-6">
            <IconeComBase tom="informativo">{c.icone}</IconeComBase>
            <div className="min-w-0">
              <p className="text-body font-semibold text-foreground">{c.titulo}</p>
              <p className="mt-1 text-body-sm leading-relaxed text-muted-foreground">{c.texto}</p>
            </div>
          </li>
        ))}
      </ul>
      {naoUsar?.length ? (
        <div className="rounded-xl border border-border bg-muted/40 p-4 sm:p-6">
          <p className="mb-2 text-body-sm font-semibold text-foreground">{t("Não use para", "Não use para")}</p>
          <ul className="m-0 grid list-disc gap-1 pl-5 text-body-sm leading-relaxed text-muted-foreground">
            {naoUsar.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export type ParteDaAnatomia = {
  nome: string;
  descricao: string;
  /** Seletor CSS da parte dentro do exemplo (por exemplo, '[data-slot="cabecalho-acao"]'). */
  seletor?: string;
};

/** Verdadeiro quando a tela tem pelo menos essa largura (px): os exemplos largos usam o desenho de computador só onde ele
 *  cabe e, abaixo disso, o desenho do celular. */
export function useLarguraMinima(px: number) {
  const consulta = `(min-width: ${px}px)`;
  const [larga, setLarga] = useState(() => typeof window !== "undefined" && window.matchMedia(consulta).matches);
  useEffect(() => {
    const m = window.matchMedia(consulta);
    const mudar = () => setLarga(m.matches);
    mudar();
    m.addEventListener("change", mudar);
    return () => m.removeEventListener("change", mudar);
  }, [consulta]);
  return larga;
}

/**
 * Anatomia: o exemplo ao vivo e a lista numerada das partes. Ao apontar (mouse ou foco) uma parte da lista, ela ganha
 * um contorno no exemplo; no toque, um toque fixa o destaque e outro solta. largo: para componentes que ocupam a largura
 * da tela (header, hero), o exemplo vem na largura toda e a lista embaixo, em colunas.
 */
export function AnatomiaInterativa({ exemplo, partes, rotulo, largo = false }: { exemplo: React.ReactNode; partes: ParteDaAnatomia[]; rotulo?: string; largo?: boolean }) {
  const { t } = useI18n();
  const caixa = useRef<HTMLDivElement>(null);
  const [ativa, setAtiva] = useState<number | null>(null);
  const [fixa, setFixa] = useState<number | null>(null);
  const atual = ativa ?? fixa;
  useEffect(() => {
    const raiz = caixa.current;
    if (!raiz) return;
    raiz.querySelectorAll("[data-anatomia]").forEach((el) => el.removeAttribute("data-anatomia"));
    const seletor = atual != null ? partes[atual]?.seletor : undefined;
    if (seletor) raiz.querySelectorAll(seletor).forEach((el) => el.setAttribute("data-anatomia", "ativa"));
  }, [atual, partes]);
  return (
    <div className={cn("grid grid-cols-1 gap-6", !largo && "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start")}>
      <MolduraDoExemplo rotulo={rotulo}>
        <div
          ref={caixa}
          className="[&_[data-anatomia=ativa]]:rounded-sm [&_[data-anatomia=ativa]]:outline [&_[data-anatomia=ativa]]:outline-2 [&_[data-anatomia=ativa]]:outline-offset-2 [&_[data-anatomia=ativa]]:outline-primary motion-safe:[&_[data-anatomia]]:transition-[outline-color]"
        >
          {exemplo}
        </div>
      </MolduraDoExemplo>
      <ol aria-label={t("Partes", "Partes")} className={cn("m-0 grid list-none gap-1 p-0", largo && "sm:grid-cols-2 lg:grid-cols-3")}>
        {partes.map((p, i) => {
          const marcada = atual === i;
          return (
            <li key={p.nome}>
              <button
                type="button"
                aria-pressed={fixa === i}
                onMouseEnter={() => setAtiva(i)}
                onMouseLeave={() => setAtiva(null)}
                onFocus={() => setAtiva(i)}
                onBlur={() => setAtiva(null)}
                onClick={() => setFixa((f) => (f === i ? null : i))}
                className={cn(
                  "flex w-full gap-3 rounded-md px-3 py-2 text-left transition-colors duration-[var(--duration-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  marcada ? "bg-[var(--primary-suave)]" : "hover:bg-accent",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-label font-bold tabular-nums transition-colors duration-[var(--duration-fast)]",
                    marcada ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className={cn("block text-body-sm font-semibold", marcada ? "text-primary-text" : "text-foreground")}>{p.nome}</span>
                  <span className="block text-body-sm leading-relaxed text-muted-foreground">{p.descricao}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export type Atributo = {
  /** Nome da prop no código. */
  prop: string;
  /** Nome da parte, em linguagem simples. */
  nome: string;
  uso: "obrigatorio" | "opcional" | "condicional";
  descricao: string;
  /** Valor padrão, quando houver. */
  padrao?: string;
};

/** Tabela de atributos: nome, uso (obrigatório, opcional, condicional), o que faz e o padrão. Vira lista no celular. */
export function TabelaDeAtributos({ atributos, legenda }: { atributos: Atributo[]; legenda: string }) {
  const { t } = useI18n();
  const uso = {
    obrigatorio: { rotulo: t("Obrigatório", "Obrigatório"), icone: <Asterisk aria-hidden /> },
    opcional: { rotulo: t("Opcional", "Opcional"), icone: <CircleDashed aria-hidden /> },
    condicional: { rotulo: t("Condicional", "Condicional"), icone: <GitBranch aria-hidden /> },
  } as const;
  const colunas: ColunaDaTabela<Atributo>[] = [
    {
      id: "nome", titulo: t("Atributo", "Atributo"), principal: true, largura: 200,
      celula: (a) => (
        <span className="flex flex-col gap-1">
          <span className="font-semibold text-foreground">{a.nome}</span>
          <span><Mono>{a.prop}</Mono></span>
        </span>
      ),
    },
    {
      id: "uso", titulo: t("Uso", "Uso"), prioridade: 1, largura: 150,
      celula: (a) => <ChipDeEstado tom={a.uso === "obrigatorio" ? "info" : "neutro"} icone={uso[a.uso].icone}>{uso[a.uso].rotulo}</ChipDeEstado>,
    },
    { id: "descricao", titulo: t("O que faz", "O que faz"), prioridade: 2, largura: 260, celula: (a) => <span className="text-muted-foreground">{a.descricao}</span> },
    { id: "padrao", titulo: t("Padrão", "Padrão"), prioridade: 3, largura: 140, celula: (a) => (a.padrao ? <Mono>{a.padrao}</Mono> : <span className="text-muted-foreground">—</span>) },
  ];
  return (
    <div className="rounded-xl border border-border bg-card p-2 sm:p-4">
      <TabelaAdaptavel colunas={colunas} linhas={atributos} chave={(a) => a.prop} legenda={legenda} />
    </div>
  );
}

/** Lista com marca de verificação (acessibilidade, especificações curtas). */
export function ListaVerificada({ itens, colunas = 2 }: { itens: string[]; colunas?: 1 | 2 }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
      <ul className={cn("m-0 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0", colunas === 2 && "md:grid-cols-2")}>
        {itens.map((item) => (
          <li key={item} className="flex gap-2 text-body-sm leading-relaxed text-muted-foreground">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-success-text" /> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Combinações: cada linha diz quais atributos andam juntos e para que serve. */
export function TabelaDeCombinacoes({ combinacoes }: { combinacoes: { nome: string; atributos: string[]; quando: string; exemplo?: React.ReactNode }[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {combinacoes.map((c) => (
        <div key={c.nome} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:p-6">
          <p className="text-body font-semibold text-foreground">{c.nome}</p>
          <div className="flex flex-wrap gap-2">{c.atributos.map((a) => <Mono key={a}>{a}</Mono>)}</div>
          <p className="text-body-sm leading-relaxed text-muted-foreground">{c.quando}</p>
          {c.exemplo && <div className="mt-auto overflow-hidden rounded-lg border border-border bg-background">{c.exemplo}</div>}
        </div>
      ))}
    </div>
  );
}

/** Boas práticas: o Faça e não faça do DS. */
export function BoasPraticas({ faca, naoFaca }: { faca: string[]; naoFaca: string[] }) {
  return <DoDont dos={faca} donts={naoFaca} />;
}
