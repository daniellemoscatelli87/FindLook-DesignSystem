"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { ArrowDown, ArrowUp, ArrowUpDown, CheckIcon, ChevronDown, EyeOff, MinusIcon } from "lucide-react";
import { cn } from "./utils";
import { Dica } from "./tooltip";
import { CardComBarraLateral } from "./card-com-barra-lateral";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

/**
 * Tabela adaptável: o mesmo componente nos dois DS (FindLook e Dani Moscatelli): seleção, ordem
 * controlada (ordem + onOrdenar) ou da própria tabela, e as colunas que cabem pela medida da largura (`largura`).
 * A tabela das listas do painel (lojas, peças, agendamentos) que nunca rola para o lado. Ela mede a própria largura e:
 * - mostra as colunas que cabem, da mais importante para a menos importante (`prioridade`, menor = mais importante);
 *   a coluna `principal` (o nome) aparece sempre; as que não couberem são avisadas embaixo da tabela
 *   ("Nesta largura ficam de fora: Público, Estilos.");
 * - abaixo de `larguraDaLista` (600 px de largura da própria tabela, padrão), vira lista: cada linha é um bloco com a
 *   coluna principal como título, as outras como "Rótulo: valor" embaixo, e as ações numa linha própria, alinhadas
 *   à borda esquerda do texto (regra das linhas no celular).
 * Linha aberta (acordeão): fica na cor de sempre, sem o cinza do hover (o hover cinza claro vale para as outras).
 * Seleção (opcional): caixa de 44 px no celular (a caixa desenhada tem 20 px, como o Checkbox), "selecionar todas" no
 * cabeçalho; linha selecionada no rosa do selecionado (--primary-suave); hover da linha cinza (--row-hover), de ponta
 * a ponta e sem cantos. Linha atual (`linhaAtual`): o mesmo rosa, com aria-current, sem caixa. Ordenação (opcional): botão no título da coluna com a seta da direção e aria-sort.
 * Ordenação pela própria tabela: `ordemInicial` e `valorParaOrdenar` nas colunas. Textos: `textos`. Vazio: `vazio`.
 * BarraDeFerramentasDaTabela: a faixa de cima (busca à esquerda; até três botões de ferramenta à direita) e, embaixo,
 * os filtros aplicados. Quando a tabela é estreita, os botões descem para baixo da busca, numa linha só, com a mesma
 * largura; com mais de dois botões no celular, ponha os outros num menu "Mais".
 *
 * Opções da Tabela mestre (todas opcionais; sem elas, a tabela fica como sempre foi):
 * - `distribuir`: o espaço que sobra é dividido entre as colunas que aparecem (pelo `peso` de cada uma, até a
 *   `larguraMaxima`), em vez de ir todo para a coluna principal. Nenhuma coluna fica com espaço de sobra enquanto outra
 *   aperta o texto, e nada de uma célula passa para a vizinha (a célula corta o que não cabe).
 * - `truncar` na coluna: uma linha só, com reticências; o texto inteiro aparece numa dica (mouse, foco e toque).
 * - `expandir`: linhas que abrem (acordeão). Um botão com a seta no início da linha mostra os detalhes logo abaixo,
 *   na largura toda; na lista do celular, o botão "Ver detalhes" fica embaixo do texto.
 * - `densidade`: "confortavel" (padrão, 12 px em cima e embaixo) ou "compacta" (8 px).
 * - `umaLinha`: toda célula fica numa linha só, com reticências e a dica (menos as colunas com `truncar: false`).
 * - `onLinhaClick`: a linha inteira se toca (abrir a página do item OU abrir os detalhes; nunca os dois).
 * - `linhaDeTotal`: a última linha com os totais (rodapé da tabela). `ultimaLinha`: uma linha na largura toda depois
 *   da última (por exemplo, "Mostrar mais" ou "Adicionar"). `destaque` na coluna: a coluna em destaque (comparação).
 * Os detalhes da linha aberta ficam numa base cinza, alinhada à primeira coluna de dados; use DetalhesDaLinha dentro.
 * - `aparencia="limpa"` (a da tabela mestre): sem linhas sobrando. O cabeçalho das colunas é uma barra cinza clara de
 *   cantos arredondados, sem linhas; as linhas da tabela não têm fio entre elas (só a lista do celular, um fio suave); a
 *   seta de abrir fica na cor da marca; os detalhes da linha aberta ficam num CardComBarraLateral (barra da marca à
 *   esquerda), da seta até o fim da linha; o aviso das colunas de fora fica sem linha em cima. Na lista do celular,
 *   cada registro é uma sanfona (Accordion do DS): a primeira linha mostra a seta na cor da marca à esquerda (como no
 *   computador), o dado principal e o menu de três pontinhos à direita; tocar abre o registro completo logo abaixo, na
 *   mesma régua de rótulo e valor, sem card em volta, e a seta gira.
 */

export type ColunaDaTabela<T> = {
  id: string;
  titulo: string;
  celula: (linha: T) => React.ReactNode;
  /** 1 = mais importante; qualquer número: a tabela mede a largura e põe as que cabem, por ordem. */
  prioridade?: number;
  alinhar?: "inicio" | "centro" | "fim";
  /** A coluna principal (o nome): aparece sempre e vira o título de cada item na lista. */
  principal?: boolean;
  ordenavel?: boolean;
  /** Valor usado para ordenar (padrão: o texto da célula, quando for texto ou número). */
  valorParaOrdenar?: (linha: T) => string | number;
  /** Largura mínima da coluna, em px (padrão 140), para medir quais cabem. */
  largura?: number;
  /** Uma linha só: o que não cabe termina em reticências e o texto inteiro aparece numa dica. */
  truncar?: boolean;
  /** Com `distribuir`: a parte do espaço que sobra que esta coluna recebe (padrão: 2 na principal, 1 nas outras). */
  peso?: number;
  /** Com `distribuir`: a coluna não passa desta largura, em px; o resto vai para as outras. */
  larguraMaxima?: number;
  /** Coluna em destaque (por exemplo, a opção recomendada numa comparação). Não use com seleção de linhas. */
  destaque?: boolean;
};
/** Nome antigo (deste DS), mesmo tipo. */
export type ColunaAdaptavel<T> = ColunaDaTabela<T>;

export type OrdemDaTabela = { coluna: string; direcao: "asc" | "desc" };

export type TabelaAdaptavelProps<T> = {
  colunas: ColunaDaTabela<T>[];
  linhas: T[];
  chave: (linha: T) => string;
  /** Legenda da tabela (lida por leitores de tela; visível com `mostrarLegenda`). */
  legenda: string;
  mostrarLegenda?: boolean;
  /** Ordem inicial quando a própria tabela ordena (colunas com valorParaOrdenar, sem onOrdenar). */
  ordemInicial?: OrdemDaTabela;
  textos?: { foraDaTela?: string; acoes?: string; coluna?: string; colunas?: string; ordenar?: string; selecionarTodas?: string; selecionar?: string; verDetalhes?: string; esconderDetalhes?: string; detalhes?: string };
  /** Nome da linha para leitores de tela ("Selecionar Ateliê Aurora"). */
  rotuloDaLinha?: (linha: T) => string;
  selecionadas?: Set<string>;
  onSelecionadasChange?: (s: Set<string>) => void;
  /**
   * Linha atual, pela chave: a linha em destaque sem seleção (o bairro do plano, o item aberto ao lado).
   * Fica no rosa de selecionado (--primary-suave), com aria-current="true"; não precisa de caixa de seleção. Como o
   * estado não pode ser só a cor, escreva também na célula o que ela é (por exemplo, um Badge "no plano").
   */
  linhaAtual?: string | null;
  acoes?: (linha: T) => React.ReactNode;
  /** Largura das ações, em px (padrão 56). */
  larguraDasAcoes?: number;
  ordem?: OrdemDaTabela;
  onOrdenar?: (o: OrdemDaTabela) => void;
  larguraDaLista?: number;
  vazio?: React.ReactNode;
  /** Divide o espaço que sobra entre as colunas (pelo `peso`, até a `larguraMaxima`). */
  distribuir?: boolean;
  /**
   * Linhas que abrem (acordeão): o conteúdo dos detalhes de cada linha (null = a linha não abre). Recebe as colunas
   * que não aparecem nesta largura (`ocultas`), para os detalhes mostrarem só o que não está na linha.
   */
  expandir?: (linha: T, contexto: { ocultas: ColunaDaTabela<T>[] }) => React.ReactNode;
  /** Linhas abertas, pela chave (controlado); sem isto, a própria tabela guarda quais estão abertas. */
  expandidas?: Set<string>;
  onExpandidasChange?: (s: Set<string>) => void;
  /** "confortavel" (padrão) ou "compacta". */
  densidade?: "confortavel" | "compacta";
  /**
   * Aparência limpa, na lista do celular: quantas informações ficam à vista em cada registro (a principal conta;
   * padrão 1, só a principal). As outras aparecem quando a sanfona do registro abre, pela ordem de `prioridade`.
   */
  camposNoCelular?: number;
  /** Toda célula numa linha só, com reticências e dica (menos as colunas com truncar: false). */
  umaLinha?: boolean;
  /** A linha inteira se toca: abre a página do item ou abre os detalhes (escolha um dos dois). */
  onLinhaClick?: (linha: T) => void;
  /** Linha de totais no fim da tabela: o rótulo vai na coluna principal; `celulas` pelo id da coluna. */
  linhaDeTotal?: { rotulo: string; celulas: Partial<Record<string, React.ReactNode>> };
  /** Uma linha na largura toda depois da última (botão "Mostrar mais", "Adicionar"…). */
  ultimaLinha?: React.ReactNode;
  /** "padrao" ou "limpa" (cabeçalho em barra arredondada, sem linhas sobrando; o da tabela mestre). */
  aparencia?: "padrao" | "limpa";
  /** Títulos das colunas presos no alto quando as linhas rolam dentro de uma área com altura limitada. */
  cabecalhoFixo?: boolean;
  /**
   * "card": a tabela no próprio card (borda, cantos de 12 px e fundo branco); "nenhuma": sem moldura, para ficar dentro
   * de um card que já existe. Padrão: "nenhuma".
   */
  moldura?: "card" | "nenhuma";
  className?: string;
};

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const LARGURA_DA_SELECAO = 52;
const LARGURA_DA_EXPANSAO = 52;
/**
 * Chips de estado numa linha selecionada (ou atual): o fundo do chip é translúcido e, sobre o rosa da seleção, o texto
 * caía abaixo de 4,5:1. Na linha marcada, o tom do chip é pintado sobre o branco do card, como fica fora da seleção.
 */
const CHIPS_NA_SELECAO = [
  "[&_[data-slot=chip-de-estado][data-tom=sucesso]]:[background:linear-gradient(var(--success-muted),var(--success-muted)),var(--card)]",
  "[&_[data-slot=chip-de-estado][data-tom=aviso]]:[background:linear-gradient(var(--warning-muted),var(--warning-muted)),var(--card)]",
  "[&_[data-slot=chip-de-estado][data-tom=erro]]:[background:linear-gradient(var(--error-muted),var(--error-muted)),var(--card)]",
  "[&_[data-slot=chip-de-estado][data-tom=info]]:[background:linear-gradient(var(--info-muted),var(--info-muted)),var(--card)]",
].join(" ");

/** Caixa de seleção com área de toque de 44 px no celular (36 px no computador); o desenho é o do Checkbox do DS. */
function CaixaDeSelecao({ marcada, onMarcadaChange, rotulo }: { marcada: boolean | "indeterminate"; onMarcadaChange: (v: boolean) => void; rotulo: string }) {
  return (
    <CheckboxPrimitive.Root
      checked={marcada}
      onCheckedChange={(v) => onMarcadaChange(v === true)}
      aria-label={rotulo}
      className={cn("group/caixa -m-3 flex size-9 shrink-0 items-center justify-center rounded-md sm:-m-2 toque:size-11", foco)}
    >
      <span
        aria-hidden
        className="flex size-5 items-center justify-center rounded-sm border-(length:--input-borda-largura) border-input-borda bg-input-background text-primary-foreground transition-colors group-data-[state=checked]/caixa:border-primary group-data-[state=checked]/caixa:bg-primary group-data-[state=indeterminate]/caixa:border-primary group-data-[state=indeterminate]/caixa:bg-primary"
      >
        <CheckIcon className="hidden size-3.5 group-data-[state=checked]/caixa:block" strokeWidth={3} />
        <MinusIcon className="hidden size-3.5 group-data-[state=indeterminate]/caixa:block" strokeWidth={3} />
      </span>
    </CheckboxPrimitive.Root>
  );
}

const useLayoutSeguro = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/**
 * Texto de uma linha só: o que não cabe termina em reticências. Só quando o texto foi cortado, ele ganha o foco do
 * teclado e a dica do DS com o texto inteiro (mouse, foco e toque).
 */
export function TextoCortado({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [cortado, setCortado] = React.useState(false);
  const [texto, setTexto] = React.useState("");
  useLayoutSeguro(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      setCortado(el.scrollWidth > el.clientWidth + 1);
      setTexto(el.textContent ?? "");
    };
    medir();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);
  return (
    <Dica texto={texto} aberto={cortado ? undefined : false}>
      <span ref={ref} data-texto-cortado={cortado || undefined} tabIndex={cortado ? 0 : undefined} className={cn("block min-w-0 truncate rounded-sm", foco)}>
        {children}
      </span>
    </Dica>
  );
}

/** Botão da seta que abre e fecha os detalhes de uma linha (44 px no toque). */
function BotaoDeExpandir({ aberta, onClick, rotulo, controla, marca }: { aberta: boolean; onClick: () => void; rotulo: string; controla: string; marca?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={aberta}
      aria-controls={controla}
      aria-label={rotulo}
      className={cn("-m-2 flex size-9 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-accent toque:size-11", marca ? "text-primary-text" : "text-muted-foreground hover:text-foreground", foco)}
    >
      <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none", aberta && "rotate-180")} />
    </button>
  );
}

function useLargura<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [largura, setLargura] = React.useState<number | null>(null);
  useLayoutSeguro(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setLargura(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, largura };
}

export function TabelaAdaptavel<T>({
  colunas,
  linhas,
  chave,
  legenda,
  mostrarLegenda = false,
  ordemInicial,
  textos,
  rotuloDaLinha,
  selecionadas,
  onSelecionadasChange,
  linhaAtual,
  acoes,
  larguraDasAcoes = 56,
  ordem,
  onOrdenar,
  moldura = "nenhuma",
  larguraDaLista = 600,
  vazio,
  distribuir = false,
  expandir,
  expandidas,
  onExpandidasChange,
  densidade = "confortavel",
  camposNoCelular = 1,
  umaLinha = false,
  onLinhaClick,
  linhaDeTotal,
  ultimaLinha,
  aparencia = "padrao",
  cabecalhoFixo = false,
  className,
}: TabelaAdaptavelProps<T>) {
  const limpa = aparencia === "limpa";
  // Fio entre as linhas: o normal no padrão. Na aparência limpa, a tabela não tem fio entre as linhas (o respiro e o
  // hover separam); na lista do celular, um fio suave.
  const fio = limpa ? "border-transparent" : "border-border";
  const fioDaLista = limpa ? "border-border/60" : "border-border";
  const tx = { foraDaTela: "Nesta largura ficam de fora:", acoes: "Ações", ordenar: "Ordenar por", selecionarTodas: "Selecionar todas", selecionar: "Selecionar", verDetalhes: "Ver detalhes", esconderDetalhes: "Esconder detalhes", detalhes: "Detalhes", ...textos };
  // Linhas abertas (acordeão): controladas (expandidas + onExpandidasChange) ou da própria tabela.
  const [abertasProprias, setAbertasProprias] = React.useState<Set<string>>(() => new Set());
  const abertas = expandidas ?? abertasProprias;
  const alternarAberta = (id: string) => {
    const n = new Set(abertas);
    if (n.has(id)) n.delete(id); else n.add(id);
    if (onExpandidasChange) onExpandidasChange(n); else setAbertasProprias(n);
  };
  const idBase = React.useId();
  const py = densidade === "compacta" ? "py-2" : "py-3";
  // Ordem: controlada (ordem + onOrdenar) ou da própria tabela (ordemInicial + valorParaOrdenar).
  const [ordemPropria, setOrdemPropria] = React.useState<OrdemDaTabela | undefined>(ordemInicial);
  const ordemAtual = onOrdenar ? ordem : ordemPropria;
  const ordenar = onOrdenar ?? setOrdemPropria;
  const linhasNaOrdem = React.useMemo(() => {
    if (onOrdenar || !ordemPropria) return linhas;
    const col = colunas.find((c) => c.id === ordemPropria.coluna);
    if (!col) return linhas;
    // Sem valorParaOrdenar, ordena pelo texto da célula quando ela é texto ou número (como no DS Dani Moscatelli).
    const v = col.valorParaOrdenar ?? ((l: T) => { const x = col.celula(l); return typeof x === "string" || typeof x === "number" ? x : ""; });
    return [...linhas].sort((a, b) => {
      const x = v(a), y = v(b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "pt-BR", { numeric: true });
      return ordemPropria.direcao === "asc" ? r : -r;
    });
  }, [linhas, colunas, ordemPropria, onOrdenar]);
  const { ref, largura } = useLargura<HTMLDivElement>();
  const selecionavel = Boolean(selecionadas && onSelecionadasChange);
  const lista = largura !== null && largura < larguraDaLista;

  // A largura de cada título de coluna (medida nos títulos escondidos, com o mesmo texto): o título nunca quebra de
  // linha, então a coluna nunca fica mais estreita que ele.
  const titulosRef = React.useRef<HTMLDivElement>(null);
  const [titulos, setTitulos] = React.useState<Map<string, number> | null>(null);
  useLayoutSeguro(() => {
    const el = titulosRef.current;
    if (!el) return;
    const m = new Map<string, number>();
    el.querySelectorAll<HTMLElement>("[data-titulo]").forEach((t) => m.set(t.dataset.titulo!, Math.ceil(t.getBoundingClientRect().width)));
    setTitulos((a) => (a && a.size === m.size && [...m].every(([k, v]) => a.get(k) === v) ? a : m));
  }, [colunas, largura]);
  // Respiro da célula (16 px de cada lado) e a seta de ordenar (20 px) somados ao título.
  const minimaDoTitulo = (c: ColunaDaTabela<T>) => (titulos?.get(c.id) ?? 0) + 32 + (c.ordenavel ? 20 : 0);
  const minima = (c: ColunaDaTabela<T>) => Math.max(c.largura ?? 140, limpa ? minimaDoTitulo(c) : 0);

  // Colunas que cabem, por importância; mantém a ordem original na tela.
  const visiveis = React.useMemo(() => {
    if (largura === null) return new Set(colunas.map((c) => c.id));
    let livre = largura - (selecionavel ? LARGURA_DA_SELECAO : 0) - (acoes ? larguraDasAcoes : 0) - (expandir ? LARGURA_DA_EXPANSAO : 0);
    const cabem = new Set<string>();
    for (const c of colunas.filter((c) => c.principal)) { cabem.add(c.id); livre -= minima(c); }
    const resto = colunas.filter((c) => !c.principal).sort((a, b) => (a.prioridade ?? 99) - (b.prioridade ?? 99));
    for (const c of resto) {
      if (minima(c) <= livre) { cabem.add(c.id); livre -= minima(c); }
    }
    return cabem;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [largura, colunas, selecionavel, acoes, larguraDasAcoes, expandir, titulos, limpa]);

  // Lista do celular na aparência limpa: só as `camposNoCelular` informações mais importantes à vista (padrão: só a
  // principal); as outras aparecem quando a sanfona do registro abre.
  const noCelular = React.useMemo(() => {
    if (!limpa) return null;
    const principais = colunas.filter((c) => c.principal);
    const resto = colunas.filter((c) => !c.principal).sort((a, b) => (a.prioridade ?? 99) - (b.prioridade ?? 99));
    return new Set([...principais, ...resto.slice(0, Math.max(0, camposNoCelular - principais.length))].map((c) => c.id));
  }, [limpa, colunas, camposNoCelular]);
  const mostradas = colunas.filter((c) => (lista ? !noCelular || noCelular.has(c.id) : visiveis.has(c.id)));

  // `distribuir`: a largura de cada coluna segue o que ela precisa mostrar. A tabela mede o conteúdo de cada coluna (o
  // maior texto e o título) e:
  // - se tudo cabe, cada coluna recebe o que precisa e o espaço que sobra é dividido na proporção de cada uma (até a
  //   `larguraMaxima`), sem uma coluna ficar com o espaço todo;
  // - se não cabe, as colunas que precisam de pouco ficam com o que precisam e as maiores dividem o resto por igual
  //   (só elas cortam o texto, com reticências e a dica). Nunca uma coluna com espaço em branco sobrando enquanto outra
  //   corta o texto.
  // Antes da primeira medida, cada coluna começa na largura mínima e o que sobra é dividido pelo peso.
  const tabelaRef = React.useRef<HTMLTableElement>(null);
  const [naturais, setNaturais] = React.useState<Map<string, number> | null>(null);
  const idsMostradas = mostradas.map((c) => c.id).join("|");
  useLayoutSeguro(() => {
    const tabela = tabelaRef.current;
    const raiz = ref.current;
    if (!distribuir || lista || !tabela || !raiz) return;
    const desloc = (selecionavel ? 1 : 0) + (expandir ? 1 : 0);
    const medidor = document.createElement("div");
    medidor.setAttribute("aria-hidden", "true");
    medidor.style.cssText = "position:absolute;left:-100000px;top:0;visibility:hidden;width:max-content;pointer-events:none";
    raiz.appendChild(medidor);
    const m = new Map<string, number>();
    mostradas.forEach((c, i) => {
      const n = i + desloc + 1;
      const celulas = tabela.querySelectorAll<HTMLElement>(`tbody > tr:not([data-detalhes]):not([data-linha-de-total]):not([data-ultima-linha]) > td:nth-child(${n})`);
      if (!celulas.length) return;
      const t = document.createElement("table");
      t.style.cssText = "width:max-content;table-layout:auto;border-collapse:collapse";
      const corpo = document.createElement("tbody");
      celulas.forEach((td) => { const tr = document.createElement("tr"); tr.appendChild(td.cloneNode(true)); corpo.appendChild(tr); });
      t.appendChild(corpo);
      medidor.appendChild(t);
      m.set(c.id, Math.ceil(t.getBoundingClientRect().width) + 2);
    });
    medidor.remove();
    setNaturais((a) => (a && a.size === m.size && [...m].every(([k, v]) => Math.abs((a.get(k) ?? 0) - v) <= 1) ? a : m));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [distribuir, lista, largura, idsMostradas, linhasNaOrdem, selecionavel, expandir]);

  const larguras = React.useMemo(() => {
    if (!distribuir || largura === null || lista) return null;
    const cols = colunas.filter((c) => visiveis.has(c.id));
    const disponivel = largura - (selecionavel ? LARGURA_DA_SELECAO : 0) - (acoes ? larguraDasAcoes : 0) - (expandir ? LARGURA_DA_EXPANSAO : 0);
    const peso = (c: ColunaDaTabela<T>) => c.peso ?? (c.principal ? 2 : 1);
    const medidas = naturais && cols.every((c) => naturais.has(c.id)) ? naturais : null;
    if (medidas) {
      // O que cada coluna precisa: o conteúdo ou o título, o que for maior.
      const precisa = new Map(cols.map((c) => [c.id, Math.max(medidas.get(c.id)!, limpa ? minimaDoTitulo(c) : 0)] as [string, number]));
      const total = [...precisa.values()].reduce((a, b) => a + b, 0);
      const mapa = new Map<string, number>();
      if (total <= disponivel) {
        // Tudo cabe: cada uma com o que precisa; a sobra, na proporção do que cada uma precisa (até a largura máxima).
        cols.forEach((c) => mapa.set(c.id, precisa.get(c.id)!));
        let sobra = disponivel - total;
        let abertas = cols.filter((c) => c.larguraMaxima === undefined || mapa.get(c.id)! < c.larguraMaxima);
        for (let volta = 0; volta < 6 && sobra > 0.5 && abertas.length; volta++) {
          const soma = abertas.reduce((a, c) => a + precisa.get(c.id)!, 0);
          const proximas: ColunaDaTabela<T>[] = [];
          let usada = 0;
          for (const c of abertas) {
            const atual = mapa.get(c.id)!;
            const nova = Math.min(atual + (sobra * precisa.get(c.id)!) / soma, c.larguraMaxima ?? Infinity);
            usada += nova - atual;
            mapa.set(c.id, nova);
            if (c.larguraMaxima === undefined || nova < c.larguraMaxima) proximas.push(c);
          }
          sobra -= usada;
          abertas = proximas;
        }
        const principal = cols.find((c) => c.principal) ?? cols[0];
        if (sobra > 0.5 && principal) mapa.set(principal.id, mapa.get(principal.id)! + sobra);
      } else {
        // Não cabe: começa no mínimo de cada uma (nunca menor que o título) e divide o resto por igual entre as que ainda
        // precisam; quem precisa de pouco fica com o que precisa.
        const piso = (c: ColunaDaTabela<T>) => Math.min(precisa.get(c.id)!, Math.max(limpa ? minimaDoTitulo(c) : 0, Math.min(c.largura ?? 140, precisa.get(c.id)!)));
        cols.forEach((c) => mapa.set(c.id, piso(c)));
        let resto = disponivel - [...mapa.values()].reduce((a, b) => a + b, 0);
        let faltando = cols.filter((c) => mapa.get(c.id)! < precisa.get(c.id)!);
        for (let volta = 0; volta < 12 && resto > 0.5 && faltando.length; volta++) {
          const parte = resto / faltando.length;
          const proximas: ColunaDaTabela<T>[] = [];
          for (const c of faltando) {
            const atual = mapa.get(c.id)!;
            const nova = Math.min(atual + parte, precisa.get(c.id)!);
            resto -= nova - atual;
            mapa.set(c.id, nova);
            if (nova < precisa.get(c.id)!) proximas.push(c);
          }
          faltando = proximas;
        }
      }
      return mapa;
    }
    const mapa = new Map(cols.map((c) => [c.id, minima(c)] as [string, number]));
    let sobra = disponivel - [...mapa.values()].reduce((a, b) => a + b, 0);
    let abertasAoEspaco = cols.filter((c) => c.larguraMaxima === undefined || mapa.get(c.id)! < c.larguraMaxima);
    for (let volta = 0; volta < 6 && sobra > 0.5 && abertasAoEspaco.length; volta++) {
      const total = abertasAoEspaco.reduce((a, c) => a + peso(c), 0);
      const proximas: ColunaDaTabela<T>[] = [];
      let usada = 0;
      for (const c of abertasAoEspaco) {
        const atual = mapa.get(c.id)!;
        const nova = Math.min(atual + (sobra * peso(c)) / total, c.larguraMaxima ?? Infinity);
        usada += nova - atual;
        mapa.set(c.id, nova);
        if (c.larguraMaxima === undefined || nova < c.larguraMaxima) proximas.push(c);
      }
      sobra -= usada;
      abertasAoEspaco = proximas;
    }
    const principal = cols.find((c) => c.principal);
    if (sobra > 0.5 && principal) mapa.set(principal.id, mapa.get(principal.id)! + sobra);
    return mapa;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [distribuir, largura, lista, colunas, visiveis, selecionavel, acoes, larguraDasAcoes, expandir, naturais, titulos, limpa]);
  const conteudoDaCelula = (c: ColunaDaTabela<T>, l: T) => ((c.truncar ?? umaLinha) && !lista ? <TextoCortado>{c.celula(l)}</TextoCortado> : c.celula(l));
  const ocultas = lista ? (noCelular ? colunas.filter((c) => !noCelular.has(c.id)) : []) : colunas.filter((c) => !visiveis.has(c.id));
  // Linha que se toca: o clique em botões, links e caixas de dentro da linha continua sendo deles.
  const tocarNaLinha = (l: T) => (e: React.MouseEvent) => {
    if (!onLinhaClick) return;
    if ((e.target as HTMLElement).closest("button, a, input, label, [role=checkbox], [role=menuitem]")) return;
    if (window.getSelection()?.toString()) return;
    onLinhaClick(l);
  };
  const classeDoToque = onLinhaClick ? "cursor-pointer" : "";
  const fora = lista ? [] : colunas.filter((c) => !visiveis.has(c.id)).map((c) => c.titulo);
  const todas = linhas.length > 0 && linhas.every((l) => selecionadas?.has(chave(l)));
  const algumas = !todas && linhas.some((l) => selecionadas?.has(chave(l)));
  const marcar = (id: string, v: boolean) => {
    const n = new Set(selecionadas);
    if (v) n.add(id); else n.delete(id);
    onSelecionadasChange?.(n);
  };
  const marcarTodas = (v: boolean) => onSelecionadasChange?.(v ? new Set(linhas.map(chave)) : new Set());
  const nome = (l: T) => rotuloDaLinha?.(l) ?? chave(l);
  // Sem `expandir`, a lista do celular da aparência limpa mostra as informações que ficaram de fora em "Ver detalhes".
  const detalhesDe = (l: T) =>
    expandir ? expandir(l, { ocultas })
    : lista && limpa && ocultas.length ? <DetalhesDaLinha itens={ocultas.map((c) => ({ rotulo: c.titulo, valor: c.celula(l) }))} />
    : null;
  const totalDeColunas = mostradas.length + (selecionavel ? 1 : 0) + (acoes ? 1 : 0) + (expandir ? 1 : 0);

  const cabecalhoDaColuna = (c: ColunaAdaptavel<T>) => {
    if (!c.ordenavel) return c.titulo;
    const atual = ordemAtual?.coluna === c.id ? ordemAtual.direcao : null;
    const Seta = atual === "asc" ? ArrowUp : atual === "desc" ? ArrowDown : ArrowUpDown;
    return (
      <button
        type="button"
        onClick={() => ordenar({ coluna: c.id, direcao: atual === "asc" ? "desc" : "asc" })}
        aria-label={`${tx.ordenar} ${c.titulo}`}
        className={cn("-mx-2 inline-flex min-h-9 items-center gap-1 rounded-sm px-2 uppercase tracking-[0.06em] transition-colors hover:bg-accent hover:text-foreground", atual && "text-foreground", foco)}
      >
        {c.titulo}
        <Seta aria-hidden className="size-3.5" />
      </button>
    );
  };

  return (
    <div ref={ref} data-slot="tabela-adaptavel" data-modo={lista ? "lista" : "tabela"} className={cn("relative min-w-0", moldura === "card" && "overflow-hidden rounded-xl border border-border bg-card", className)}>
      {limpa && (
        // Os títulos das colunas, escondidos, só para medir a largura de cada um (o título nunca quebra de linha).
        <div ref={titulosRef} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 flex h-0 w-max overflow-hidden">
          {colunas.map((c) => <span key={c.id} data-titulo={c.id} className="whitespace-nowrap text-label font-semibold uppercase tracking-[0.06em]">{c.titulo}</span>)}
        </div>
      )}
      {linhas.length === 0 && vazio ? (
        <div className="p-4">{vazio}</div>
      ) : lista ? (
        <>
          <p className={mostrarLegenda ? "m-0 px-4 pb-2 pt-4 text-body-sm font-semibold text-foreground" : "sr-only"}>{legenda}</p>
          {selecionavel && (
            <div className={cn("flex items-center gap-3 border-b px-4 py-1", limpa ? "rounded-lg border-transparent bg-muted py-2" : "border-border")}>
              <CaixaDeSelecao marcada={todas ? true : algumas ? "indeterminate" : false} onMarcadaChange={marcarTodas} rotulo={tx.selecionarTodas} />
              <span aria-hidden className="text-body-sm text-muted-foreground">{tx.selecionarTodas}</span>
            </div>
          )}
          <ul className="m-0 list-none p-0" aria-label={legenda}>
            {linhasNaOrdem.map((l) => {
              const id = chave(l);
              const marcada = selecionadas?.has(id) ?? false;
              const atual = linhaAtual != null && id === linhaAtual;
              const [titulo, ...resto] = mostradas.filter((c) => c.principal).concat(mostradas.filter((c) => !c.principal).sort((a, b) => (a.prioridade ?? 99) - (b.prioridade ?? 99)));
              return (
                <li
                  key={id}
                  data-selecionada={marcada || undefined}
                  data-atual={atual || undefined}
                  aria-current={atual ? "true" : undefined}
                  onClick={tocarNaLinha(l)}
                  className={cn("flex gap-3 border-b px-4 transition-colors last:border-b-0", fioDaLista, py, classeDoToque, marcada || atual ? cn("bg-[var(--primary-suave)]", CHIPS_NA_SELECAO) : abertas.has(id) ? undefined : "hover:bg-[var(--row-hover)]")}
                >
                  {selecionavel && (
                    // Na sanfona, a caixa fica no meio da primeira linha (a do nome).
                    <div className={limpa ? "flex min-h-9 items-center self-start toque:min-h-11" : "pt-1"}><CaixaDeSelecao marcada={marcada} onMarcadaChange={(v) => marcar(id, v)} rotulo={`${tx.selecionar} ${nome(l)}`} /></div>
                  )}
                  <div className="min-w-0 flex-1">
                    {limpa ? (
                      // Tabela mestre no celular: cada registro é uma sanfona (Accordion do DS). A primeira linha mostra só o
                      // dado principal, com a seta à esquerda (como no computador) e o menu de três pontinhos à direita; tocar
                      // abre o registro completo logo abaixo, na mesma régua de rótulo e valor, sem card em volta. Sem
                      // `onLinhaClick`, a linha toda abre a sanfona.
                      <Accordion type="single" collapsible value={abertas.has(id) ? "detalhes" : ""} onValueChange={(v) => { if ((v === "detalhes") !== abertas.has(id)) alternarAberta(id); }}>
                        <AccordionItem value="detalhes" data-slot="registro-sanfona" className="border-b-0">
                          {/* A seta fica à esquerda do nome, como no computador; os três pontinhos, à direita. */}
                          <div className="relative flex min-h-9 items-center gap-1 toque:min-h-11">
                            {detalhesDe(l) != null && (
                              <AccordionTrigger
                                semTitulo
                                semIcone
                                aria-label={`${abertas.has(id) ? tx.esconderDetalhes : tx.verDetalhes}: ${nome(l)}`}
                                className={cn(
                                  "-my-2 -ml-2 size-9 flex-none justify-center rounded-md p-0 text-primary-text transition-colors hover:bg-accent focus-visible:ring-offset-0 toque:size-11 [&[data-state=open]>svg]:rotate-180",
                                  !onLinhaClick && "after:absolute after:inset-0 after:content-['']",
                                  foco,
                                )}
                              >
                                <ChevronDown aria-hidden className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none" />
                              </AccordionTrigger>
                            )}
                            <div className="min-w-0 flex-1 px-1 text-body-sm font-semibold text-foreground">{titulo?.celula(l)}</div>
                            {acoes && <div data-slot="acoes-do-registro" className="relative z-10 -my-2 shrink-0">{acoes(l)}</div>}
                          </div>
                          {resto.length > 0 && (
                            <dl className={cn("m-0 mt-2 grid gap-x-3 gap-y-1.5 text-body-sm", GRADE_DA_LISTA)}>
                              {resto.map((c) => (
                                <React.Fragment key={c.id}>
                                  <dt className="text-muted-foreground">{c.titulo}</dt>
                                  <dd className="m-0 min-w-0 text-foreground [overflow-wrap:anywhere]">{c.celula(l)}</dd>
                                </React.Fragment>
                              ))}
                            </dl>
                          )}
                          {detalhesDe(l) != null && (
                            <AccordionContent classeDaRegiao="motion-reduce:animate-none" className="pb-1 pt-2">
                              <ContextoDosDetalhes.Provider value="sanfona">{detalhesDe(l)}</ContextoDosDetalhes.Provider>
                            </AccordionContent>
                          )}
                        </AccordionItem>
                      </Accordion>
                    ) : titulo && <div className="min-w-0 text-body-sm font-semibold text-foreground">{titulo.celula(l)}</div>}
                    {!limpa && resto.length > 0 && (
                      <dl className="m-0 mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-body-sm">
                        {resto.map((c) => (
                          <React.Fragment key={c.id}>
                            <dt className="text-muted-foreground">{c.titulo}</dt>
                            <dd className="m-0 min-w-0 text-foreground [overflow-wrap:anywhere]">{c.celula(l)}</dd>
                          </React.Fragment>
                        ))}
                      </dl>
                    )}
                    {limpa ? null : (
                    <>
                    {((acoes && !limpa) || detalhesDe(l) != null) && (
                      // Ações e "Ver detalhes" numa linha só, alinhadas à borda esquerda do texto (regra das linhas no celular).
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                        {!limpa && acoes?.(l)}
                        {detalhesDe(l) != null && (
                          <button
                            type="button"
                            onClick={() => alternarAberta(id)}
                            aria-expanded={abertas.has(id)}
                            aria-controls={`${idBase}-detalhes-${id}`}
                            aria-label={`${abertas.has(id) ? tx.esconderDetalhes : tx.verDetalhes}: ${nome(l)}`}
                            className={cn("-mx-2 inline-flex min-h-9 items-center gap-1 rounded-sm px-2 text-body-sm font-medium text-primary-text transition-colors hover:bg-accent toque:min-h-11", foco)}
                          >
                            {abertas.has(id) ? tx.esconderDetalhes : tx.verDetalhes}
                            <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none", abertas.has(id) && "rotate-180")} />
                          </button>
                        )}
                      </div>
                    )}
                    {detalhesDe(l) != null && abertas.has(id) && (
                      <div id={`${idBase}-detalhes-${id}`} role="region" aria-label={`${tx.detalhes}: ${nome(l)}`} data-slot="detalhes-da-linha-base" className="mt-3 rounded-lg bg-muted p-3 animate-in fade-in-0 slide-in-from-top-1 duration-[var(--duration-normal)] motion-reduce:animate-none">
                        {detalhesDe(l)}
                      </div>
                    )}
                    </>
                    )}
                  </div>
                </li>
              );
            })}
            {linhaDeTotal && (
              <li data-linha-de-total className="border-t border-border bg-muted px-4 py-3">
                <p className="m-0 text-body-sm font-semibold text-foreground">{linhaDeTotal.rotulo}</p>
                <dl className="m-0 mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-body-sm">
                  {colunas.filter((c) => !c.principal && linhaDeTotal.celulas[c.id] != null).map((c) => (
                    <React.Fragment key={c.id}>
                      <dt className="text-muted-foreground">{c.titulo}</dt>
                      <dd className="m-0 min-w-0 font-semibold text-foreground">{linhaDeTotal.celulas[c.id]}</dd>
                    </React.Fragment>
                  ))}
                </dl>
              </li>
            )}
            {ultimaLinha && <li data-ultima-linha className="border-t border-border px-4 py-2">{ultimaLinha}</li>}
          </ul>
        </>
      ) : (
        <>
          <table ref={tabelaRef} className="w-full table-fixed border-collapse text-body-sm">
            <caption className={mostrarLegenda ? "px-4 pb-2 pt-4 text-left text-body-sm font-semibold text-foreground" : "sr-only"}>{legenda}</caption>
            <colgroup>
              {selecionavel && <col style={{ width: LARGURA_DA_SELECAO }} />}
              {expandir && <col style={{ width: LARGURA_DA_EXPANSAO }} />}
              {mostradas.map((c) => <col key={c.id} style={larguras ? { width: larguras.get(c.id) } : c.principal ? undefined : { width: c.largura ?? 140 }} />)}
              {acoes && <col style={{ width: larguraDasAcoes }} />}
            </colgroup>
            <thead>
              <tr className={cn(limpa ? "[&>th]:bg-muted [&>th:first-child]:rounded-l-lg [&>th:last-child]:rounded-r-lg" : "border-b border-border bg-muted", cabecalhoFixo && "[&>th]:sticky [&>th]:top-0 [&>th]:z-10 [&>th]:bg-muted")}>
                {selecionavel && (
                  <th scope="col" className={cn("px-4 text-left", limpa ? "py-1.5" : "py-2")}>
                    <CaixaDeSelecao marcada={todas ? true : algumas ? "indeterminate" : false} onMarcadaChange={marcarTodas} rotulo={tx.selecionarTodas} />
                  </th>
                )}
                {expandir && <th scope="col" className="px-2 py-2"><span className="sr-only">{tx.detalhes}</span></th>}
                {mostradas.map((c) => (
                  <th
                    key={c.id}
                    scope="col"
                    aria-sort={ordemAtual?.coluna === c.id ? (ordemAtual.direcao === "asc" ? "ascending" : "descending") : undefined}
                    className={cn("px-4 text-label font-semibold uppercase", limpa ? "py-1.5 whitespace-nowrap" : "py-2", " tracking-[0.06em] text-muted-foreground", c.alinhar === "fim" ? "text-right" : c.alinhar === "centro" ? "text-center" : "text-left", c.destaque && "bg-[var(--primary-suave)] text-primary-text")}
                  >
                    {cabecalhoDaColuna(c)}
                  </th>
                ))}
                {acoes && <th scope="col" className="px-2 py-2"><span className="sr-only">{tx.acoes}</span></th>}
              </tr>
            </thead>
            <tbody>
              {/* Aparência limpa: um respiro de 8 px entre a barra do cabeçalho e a primeira linha. */}
              {limpa && <tr aria-hidden="true" role="presentation"><td colSpan={totalDeColunas} className="h-2 p-0" /></tr>}
              {linhasNaOrdem.map((l) => {
                const id = chave(l);
                const marcada = selecionadas?.has(id) ?? false;
                const atual = linhaAtual != null && id === linhaAtual;
                const detalhes = detalhesDe(l);
                const aberta = detalhes != null && abertas.has(id);
                const idDosDetalhes = `${idBase}-detalhes-${id}`;
                return (
                  <React.Fragment key={id}>
                  <tr onClick={tocarNaLinha(l)} data-selecionada={marcada || undefined} data-atual={atual || undefined} data-aberta={aberta || undefined} aria-current={atual ? "true" : undefined} className={cn("border-b transition-colors last:border-b-0", fio, aberta && "border-b-0", classeDoToque, marcada || atual ? cn("bg-[var(--primary-suave)]", CHIPS_NA_SELECAO) : aberta ? undefined : "hover:bg-[var(--row-hover)]")}>
                    {selecionavel && (
                      <td className={cn("px-4 align-middle", py)}>
                        <CaixaDeSelecao marcada={marcada} onMarcadaChange={(v) => marcar(id, v)} rotulo={`${tx.selecionar} ${nome(l)}`} />
                      </td>
                    )}
                    {expandir && (
                      <td className={cn("px-4 align-middle", py)}>
                        {detalhes != null && <BotaoDeExpandir marca={limpa} aberta={aberta} onClick={() => alternarAberta(id)} controla={idDosDetalhes} rotulo={`${aberta ? tx.esconderDetalhes : tx.verDetalhes}: ${nome(l)}`} />}
                      </td>
                    )}
                    {mostradas.map((c) => (
                      <td key={c.id} className={cn("px-4 align-middle text-foreground", py, distribuir ? "overflow-hidden [overflow-wrap:break-word]" : "[overflow-wrap:anywhere]", c.alinhar === "fim" && "text-right", c.alinhar === "centro" && "text-center", c.principal && "font-semibold", c.destaque && !(marcada || atual) && "bg-[var(--primary-suave)]")}>
                        {conteudoDaCelula(c, l)}
                      </td>
                    ))}
                    {acoes && (
                      // Aparência limpa: o menu da linha fica sempre na altura da primeira linha do registro, no canto direito.
                      <td className={cn("px-2 text-right", limpa ? cn("align-top pb-1", densidade === "compacta" ? "pt-0" : "pt-1") : cn("align-middle", py))}>{acoes(l)}</td>
                    )}
                  </tr>
                  {aberta && (
                    <tr data-detalhes className={cn("border-b last:border-b-0", fio, marcada || atual ? cn("bg-[var(--primary-suave)]", CHIPS_NA_SELECAO) : "")}>
                      {limpa ? (
                        // Aparência limpa: os detalhes num card com a barra da marca à esquerda, da seta até antes das ações.
                        <td colSpan={totalDeColunas} className="pb-4 pt-0" style={{ paddingLeft: (selecionavel ? LARGURA_DA_SELECAO : 0) + 8, paddingRight: 8 }}>
                          <CardComBarraLateral id={idDosDetalhes} role="region" aria-label={`${tx.detalhes}: ${nome(l)}`} className="p-4 animate-in fade-in-0 slide-in-from-top-1 duration-[var(--duration-normal)] motion-reduce:animate-none">
                            {detalhes}
                          </CardComBarraLateral>
                        </td>
                      ) : (
                      /* A base cinza começa na borda da primeira coluna de dados; com o respiro de 16 px, o texto de dentro
                          fica alinhado ao texto das colunas. */
                      <td colSpan={totalDeColunas} className="pb-4 pr-4 pt-0" style={{ paddingLeft: (selecionavel ? LARGURA_DA_SELECAO : 0) + LARGURA_DA_EXPANSAO }}>
                        <div id={idDosDetalhes} role="region" aria-label={`${tx.detalhes}: ${nome(l)}`} data-slot="detalhes-da-linha-base" className="rounded-lg bg-muted p-4 animate-in fade-in-0 slide-in-from-top-1 duration-[var(--duration-normal)] motion-reduce:animate-none">
                          {detalhes}
                        </div>
                      </td>
                      )}
                    </tr>
                  )}
                  </React.Fragment>
                );
              })}
              {ultimaLinha && (
                <tr data-ultima-linha className={cn("border-t", fio)}>
                  <td colSpan={totalDeColunas} className="px-4 py-2">{ultimaLinha}</td>
                </tr>
              )}
            </tbody>
            {linhaDeTotal && (
              <tfoot>
                <tr data-linha-de-total className={limpa ? "[&>*]:bg-muted [&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg" : "border-t border-border bg-muted"}>
                  {selecionavel && <td />}
                  {expandir && <td />}
                  {mostradas.map((c) => (
                    c.principal && linhaDeTotal.rotulo
                      ? <th key={c.id} scope="row" className={cn("px-4 text-left font-semibold text-foreground", py)}>{linhaDeTotal.rotulo}</th>
                      : <td key={c.id} className={cn("px-4 font-semibold text-foreground tabular-nums", py, c.alinhar === "fim" && "text-right", c.alinhar === "centro" && "text-center")}>{linhaDeTotal.celulas[c.id] ?? null}</td>
                  ))}
                  {acoes && <td />}
                </tr>
              </tfoot>
            )}
          </table>
          {fora.length > 0 && (
            <p className={cn("m-0 flex items-start gap-1.5 px-4 py-3 text-label text-muted-foreground", !limpa && "border-t border-border")} data-colunas-fora>
              <EyeOff aria-hidden className="mt-0.5 size-3.5 shrink-0" /> {tx.foraDaTela} {fora.join(", ")}.
            </p>
          )}
        </>
      )}
    </div>
  );
}

/* ── Barra de ferramentas ── */
/**
 * `inicio` (opcional): o que fica à esquerda (por exemplo, o total "48 registros"); com ele, a busca e os botões ficam
 * juntos à direita. Busca e botões com a mesma altura (40 px; 44 px no toque): use o Button de tamanho padrão.
 */
export function BarraDeFerramentasDaTabela({ busca, children, filtrosAtivos, inicio, className }: { busca?: React.ReactNode; children?: React.ReactNode; filtrosAtivos?: React.ReactNode; inicio?: React.ReactNode; className?: string }) {
  const botoes = children && <div className="grid auto-cols-fr grid-flow-col gap-2 @3xl:flex @3xl:flex-wrap @3xl:items-center">{children}</div>;
  return (
    <div data-slot="barra-de-ferramentas-da-tabela" className={cn("@container border-b border-border", className)}>
      {inicio ? (
        // Com o total à esquerda: total, busca e botões numa linha só a partir de 42rem (por exemplo, numa tela de 900 px);
        // mais estreito, um embaixo do outro.
        <div className="flex flex-col gap-3 px-4 py-4 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:gap-6">
          <div className="min-w-0 @2xl:shrink-0">{inicio}</div>
          <div className="flex min-w-0 flex-col gap-3 @2xl:flex-1 @2xl:flex-row @2xl:items-center @2xl:justify-end @2xl:gap-2">
            {busca && <div className="min-w-0 @2xl:max-w-80 @2xl:flex-1">{busca}</div>}
            {children && <div className="grid auto-cols-fr grid-flow-col gap-2 @2xl:flex @2xl:flex-nowrap @2xl:items-center">{children}</div>}
          </div>
        </div>
      ) : (
      <div className="flex flex-col gap-3 px-4 py-4 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        {busca && <div className="min-w-0 flex-1 @3xl:max-w-sm">{busca}</div>}
        {botoes}
      </div>
      )}
      {filtrosAtivos && <div className="px-4 pb-3">{filtrosAtivos}</div>}
    </div>
  );
}

/* ── Detalhes da linha ── */
/** A régua de rótulo e valor da lista do celular na tabela mestre: a mesma nos dados do registro e nos detalhes abertos. */
const GRADE_DA_LISTA = "grid-cols-[7rem_minmax(0,1fr)]";
/** Onde os detalhes aparecem: "sanfona" é a lista do celular da tabela mestre (sem card, na régua do registro). */
const ContextoDosDetalhes = React.createContext<"linha" | "sanfona">("linha");
/**
 * DetalhesDaLinha: o conteúdo dos detalhes de uma linha aberta. Mostre só o que ainda não está na linha (as colunas
 * `ocultas` que a tabela passa ao `expandir` e informações a mais).
 * - variante "lista" (padrão): pares rótulo e valor alinhados (os rótulos numa coluna, os valores na outra).
 * - variante "blocos" (a da tabela mestre): cada informação num bloco cinza bem claro, lado a lado e quebrando de linha
 *   numa linha só quando há espaço e quebrando de linha nas larguras estreitas; em cada bloco, o ícone (opcional) e o
 *   rótulo em cinza em cima e o valor embaixo.
 */
export function DetalhesDaLinha({ itens, variante = "lista", className }: { itens: { rotulo: string; valor: React.ReactNode; icone?: React.ReactNode }[]; variante?: "lista" | "blocos"; className?: string }) {
  const onde = React.useContext(ContextoDosDetalhes);
  if (onde === "sanfona") {
    // Na sanfona do celular: continua a lista do registro (rótulo em cinza, valor ao lado, na mesma régua), sem blocos.
    return (
      <dl data-slot="detalhes-da-linha" data-variante="sanfona" className={cn("m-0 grid gap-x-3 gap-y-1.5 text-body-sm", GRADE_DA_LISTA, className)}>
        {itens.map((i) => (
          <React.Fragment key={i.rotulo}>
            <dt className="text-muted-foreground">{i.rotulo}</dt>
            <dd className="m-0 min-w-0 text-foreground [overflow-wrap:anywhere]">{i.valor}</dd>
          </React.Fragment>
        ))}
      </dl>
    );
  }
  if (variante === "blocos") {
    return (
      // Numa linha só quando há espaço (a partir de 44rem de largura): os blocos dividem a largura na proporção do que
      // têm dentro; mais estreito, quebram de linha.
      <div className="@container">
      <dl data-slot="detalhes-da-linha" data-variante="blocos" className={cn("m-0 flex flex-wrap gap-2 text-body-sm @[44rem]:flex-nowrap", className)}>
        {itens.map((i) => (
          <div key={i.rotulo} className="min-w-32 max-w-full rounded-md bg-muted/40 px-2.5 py-2 @[44rem]:min-w-0 @[44rem]:flex-auto">
            <dt className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">{i.icone && <span aria-hidden className="inline-flex [&>svg]:size-4">{i.icone}</span>}{i.rotulo}</dt>
            <dd className="m-0 mt-1 min-w-0 text-foreground [overflow-wrap:break-word]">{i.valor}</dd>
          </div>
        ))}
      </dl>
      </div>
    );
  }
  return (
    <dl data-slot="detalhes-da-linha" className={cn("m-0 grid grid-cols-[minmax(0,max-content)_minmax(0,1fr)] gap-x-6 gap-y-2 text-body-sm", className)}>
      {itens.map((i) => (
        <React.Fragment key={i.rotulo}>
          <dt className="text-muted-foreground">{i.rotulo}</dt>
          <dd className="m-0 min-w-0 text-foreground [overflow-wrap:break-word]">{i.valor}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}
