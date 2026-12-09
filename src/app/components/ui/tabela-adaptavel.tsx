"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { ArrowDown, ArrowUp, ArrowUpDown, CheckIcon, ChevronDown, EyeOff, MinusIcon } from "lucide-react";
import { cn } from "./utils";
import { Dica } from "./tooltip";
import { CardComBarraLateral } from "./card-com-barra-lateral";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { SeloDeDestaque } from "./selo-de-destaque";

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
 *   "Ver detalhes" é uma sanfona (Accordion do DS) dentro do próprio registro: as informações abrem logo abaixo das
 *   que já aparecem, na mesma régua de rótulo e valor, sem card em volta, e o botão vira "Esconder detalhes".
 * - `cabecalho` na coluna (comparação de planos ou de opções): o título da coluna em partes, com um selo em cima
 *   (SeloDeDestaque, só na opção em destaque), o nome e um valor embaixo (o preço, com o complemento, como "/mês").
 *   Cada parte fica numa linha própria do cabeçalho, então as partes das colunas ficam alinhadas entre si: os selos
 *   numa linha (o espaço do selo existe mesmo na coluna sem selo), os nomes noutra e os preços noutra, mesmo quando
 *   um nome quebra de linha. Os selos ficam acima da barra dos títulos; nomes e preços, dentro dela. Na largura de
 *   lista (celular), a comparação continua lado a lado, sem rolar para o lado: as opções em colunas iguais (a faixa da
 *   coluna em destaque vai do título ao fim), cada recurso numa linha inteira e, embaixo dele, a marca de cada opção
 *   alinhada à sua coluna; a linha de totais (os botões Escolher) fica no fim, nas mesmas colunas. Use com até 4
 *   opções. Não use com seleção, ações da linha nem linhas que abrem.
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
  /**
   * Título em partes (comparação de planos): `selo` em cima (o SeloDeDestaque, por exemplo "Recomendado"), o `titulo`
   * da coluna e o `valor` embaixo (por exemplo "R$ 149,00"), com o `complemento` em letra menor (por exemplo "/mês").
   * As partes das colunas ficam alinhadas entre si, cada uma na sua linha.
   */
  cabecalho?: { selo?: string; valor?: string; complemento?: string };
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

  // Colunas que cabem, por importância; mantém a ordem original na tela.
  const visiveis = React.useMemo(() => {
    if (largura === null) return new Set(colunas.map((c) => c.id));
    let livre = largura - (selecionavel ? LARGURA_DA_SELECAO : 0) - (acoes ? larguraDasAcoes : 0) - (expandir ? LARGURA_DA_EXPANSAO : 0);
    const cabem = new Set<string>();
    for (const c of colunas.filter((c) => c.principal)) { cabem.add(c.id); livre -= c.largura ?? 140; }
    const resto = colunas.filter((c) => !c.principal).sort((a, b) => (a.prioridade ?? 99) - (b.prioridade ?? 99));
    for (const c of resto) {
      if ((c.largura ?? 140) <= livre) { cabem.add(c.id); livre -= c.largura ?? 140; }
    }
    return cabem;
  }, [largura, colunas, selecionavel, acoes, larguraDasAcoes, expandir]);

  const mostradas = colunas.filter((c) => lista || visiveis.has(c.id));

  // `distribuir`: cada coluna começa na largura mínima e recebe uma parte do espaço que sobra, pelo peso, até a
  // largura máxima; o que ainda sobrar vai para a coluna principal.
  const larguras = React.useMemo(() => {
    if (!distribuir || largura === null || lista) return null;
    const cols = colunas.filter((c) => visiveis.has(c.id));
    const mapa = new Map(cols.map((c) => [c.id, c.largura ?? 140] as [string, number]));
    const peso = (c: ColunaDaTabela<T>) => c.peso ?? (c.principal ? 2 : 1);
    let sobra = largura - (selecionavel ? LARGURA_DA_SELECAO : 0) - (acoes ? larguraDasAcoes : 0) - (expandir ? LARGURA_DA_EXPANSAO : 0) - [...mapa.values()].reduce((a, b) => a + b, 0);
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
  }, [distribuir, largura, lista, colunas, visiveis, selecionavel, acoes, larguraDasAcoes, expandir]);
  const conteudoDaCelula = (c: ColunaDaTabela<T>, l: T) => ((c.truncar ?? umaLinha) && !lista ? <TextoCortado>{c.celula(l)}</TextoCortado> : c.celula(l));
  const ocultas = lista ? [] : colunas.filter((c) => !visiveis.has(c.id));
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
  const detalhesDe = (l: T) => (expandir ? expandir(l, { ocultas }) : null);
  const totalDeColunas = mostradas.length + (selecionavel ? 1 : 0) + (acoes ? 1 : 0) + (expandir ? 1 : 0);
  // Título em partes (comparação de planos): uma linha para os selos, uma para os nomes e uma para os valores.
  const emPartes = colunas.some((c) => c.cabecalho);
  const comSelo = colunas.some((c) => c.cabecalho?.selo);
  const alinhamento = (c: ColunaDaTabela<T>) => (c.alinhar === "fim" ? "text-right" : c.alinhar === "centro" ? "text-center" : "text-left");
  // Na barra dos títulos em partes, cada célula pinta o próprio fundo (cinza, ou o rosa da coluna em destaque) e os
  // cantos das pontas são arredondados (na aparência limpa).
  const fundoDoTitulo = (c: ColunaDaTabela<T> | null) => (c?.destaque ? "bg-[var(--primary-suave)]" : "bg-muted");
  // Coluna em destaque na aparência limpa: as linhas não levam o fio transparente, para a faixa rosa ser contínua do
  // título ao botão (o fio transparente deixava frestas brancas entre as linhas).
  const comDestaque = limpa && colunas.some((c) => c.destaque);
  const cantos = (primeira: boolean, ultima: boolean, linha: "nomes" | "valores" | "as-duas") => {
    if (!limpa) return "";
    const e = linha === "as-duas" ? "rounded-l-lg" : linha === "nomes" ? "rounded-tl-lg" : "rounded-bl-lg";
    const d = linha === "as-duas" ? "rounded-r-lg" : linha === "nomes" ? "rounded-tr-lg" : "rounded-br-lg";
    return cn(primeira && e, ultima && d);
  };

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
    <div ref={ref} data-slot="tabela-adaptavel" data-modo={lista ? "lista" : "tabela"} className={cn("min-w-0", moldura === "card" && "overflow-hidden rounded-xl border border-border bg-card", className)}>
      {linhas.length === 0 && vazio ? (
        <div className="p-4">{vazio}</div>
      ) : lista && emPartes ? (
        <ComparacaoEmLista colunas={colunas} linhas={linhasNaOrdem} chave={chave} legenda={legenda} mostrarLegenda={mostrarLegenda} linhaDeTotal={linhaDeTotal} comSelo={comSelo} />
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
                  {selecionavel && <div className="pt-1"><CaixaDeSelecao marcada={marcada} onMarcadaChange={(v) => marcar(id, v)} rotulo={`${tx.selecionar} ${nome(l)}`} /></div>}
                  <div className="min-w-0 flex-1">
                    {limpa && acoes ? (
                      // Aparência limpa: o menu do registro no topo, à direita do nome (na altura da primeira linha).
                      <div className="flex items-start gap-2">
                        <div className="min-w-0 flex-1 text-body-sm font-semibold text-foreground">{titulo?.celula(l)}</div>
                        <div data-slot="acoes-do-registro" className="-my-3 -mr-2 shrink-0">{acoes(l)}</div>
                      </div>
                    ) : titulo && <div className="min-w-0 text-body-sm font-semibold text-foreground">{titulo.celula(l)}</div>}
                    {resto.length > 0 && (
                      <dl className={cn("m-0 mt-2 grid gap-x-3 gap-y-1.5 text-body-sm", limpa ? GRADE_DA_LISTA : "grid-cols-[auto_minmax(0,1fr)]")}>
                        {resto.map((c) => (
                          <React.Fragment key={c.id}>
                            <dt className="text-muted-foreground">{c.titulo}</dt>
                            <dd className="m-0 min-w-0 text-foreground [overflow-wrap:anywhere]">{c.celula(l)}</dd>
                          </React.Fragment>
                        ))}
                      </dl>
                    )}
                    {limpa && detalhesDe(l) != null ? (
                      // Tabela mestre no celular: "Ver detalhes" é uma sanfona (Accordion do DS) dentro do próprio registro. As
                      // informações abrem logo abaixo das que já aparecem, na mesma régua de rótulo e valor, sem card em volta;
                      // o botão desce e vira "Esconder detalhes".
                      <Accordion type="single" collapsible value={abertas.has(id) ? "detalhes" : ""} onValueChange={(v) => { if ((v === "detalhes") !== abertas.has(id)) alternarAberta(id); }}>
                        <AccordionItem value="detalhes" data-slot="detalhes-da-linha-sanfona" className="border-b-0">
                          <AccordionContent classeDaRegiao="motion-reduce:animate-none" className="pb-0 pt-1.5">
                            <ContextoDosDetalhes.Provider value="sanfona">{detalhesDe(l)}</ContextoDosDetalhes.Provider>
                          </AccordionContent>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                            <AccordionTrigger
                              semTitulo
                              semIcone
                              aria-label={`${abertas.has(id) ? tx.esconderDetalhes : tx.verDetalhes}: ${nome(l)}`}
                              className={cn("-mx-2 min-h-9 flex-none justify-start gap-1 rounded-sm px-2 py-0 text-body-sm font-medium text-primary-text transition-colors hover:bg-accent focus-visible:ring-offset-0 toque:min-h-11", foco)}
                            >
                              {abertas.has(id) ? tx.esconderDetalhes : tx.verDetalhes}
                              <ChevronDown aria-hidden className="size-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none" />
                            </AccordionTrigger>
                          </div>
                        </AccordionItem>
                      </Accordion>
                    ) : (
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
          <table className="w-full table-fixed border-collapse text-body-sm">
            <caption className={mostrarLegenda ? "px-4 pb-2 pt-4 text-left text-body-sm font-semibold text-foreground" : "sr-only"}>{legenda}</caption>
            <colgroup>
              {selecionavel && <col style={{ width: LARGURA_DA_SELECAO }} />}
              {expandir && <col style={{ width: LARGURA_DA_EXPANSAO }} />}
              {mostradas.map((c) => <col key={c.id} style={larguras ? { width: larguras.get(c.id) } : c.principal ? undefined : { width: c.largura ?? 140 }} />)}
              {acoes && <col style={{ width: larguraDasAcoes }} />}
            </colgroup>
            <thead>
              {emPartes && comSelo && (
                // A linha dos selos, acima da barra dos títulos: o espaço existe em todas as colunas, com selo ou não.
                <tr data-linha-dos-selos>
                  {selecionavel && <td />}
                  {expandir && <td />}
                  {mostradas.map((c) => (
                    <td key={c.id} className={cn("px-2 pb-2 align-bottom", alinhamento(c))}>
                      {c.cabecalho?.selo && <SeloDeDestaque>{c.cabecalho.selo}</SeloDeDestaque>}
                    </td>
                  ))}
                  {acoes && <td />}
                </tr>
              )}
              <tr className={cn(emPartes ? (limpa ? "" : "bg-muted") : limpa ? "[&>th]:bg-muted [&>th:first-child]:rounded-l-lg [&>th:last-child]:rounded-r-lg" : "border-b border-border bg-muted", cabecalhoFixo && !emPartes && "[&>th]:sticky [&>th]:top-0 [&>th]:z-10 [&>th]:bg-muted")}>
                {selecionavel && (
                  <th scope="col" rowSpan={emPartes ? 2 : undefined} className={cn("px-4 text-left", limpa ? "py-1.5" : "py-2", emPartes && cn(fundoDoTitulo(null), cantos(true, false, "as-duas")))}>
                    <CaixaDeSelecao marcada={todas ? true : algumas ? "indeterminate" : false} onMarcadaChange={marcarTodas} rotulo={tx.selecionarTodas} />
                  </th>
                )}
                {expandir && <th scope="col" rowSpan={emPartes ? 2 : undefined} className={cn("px-2 py-2", emPartes && cn(fundoDoTitulo(null), cantos(!selecionavel, false, "as-duas")))}><span className="sr-only">{tx.detalhes}</span></th>}
                {mostradas.map((c, i) => {
                  const primeira = i === 0 && !selecionavel && !expandir;
                  const ultima = i === mostradas.length - 1 && !acoes;
                  if (emPartes && c.cabecalho) {
                    // Título em partes: o nome nesta linha (o valor vem na linha de baixo, na mesma coluna).
                    return (
                      <th key={c.id} scope="col" className={cn("px-4 pb-1 pt-3 align-bottom text-body-sm font-bold text-foreground", alinhamento(c), fundoDoTitulo(c), cantos(primeira, ultima, "nomes"))}>
                        {c.titulo}
                      </th>
                    );
                  }
                  return (
                    <th
                      key={c.id}
                      scope="col"
                      rowSpan={emPartes ? 2 : undefined}
                      aria-sort={ordemAtual?.coluna === c.id ? (ordemAtual.direcao === "asc" ? "ascending" : "descending") : undefined}
                      className={cn("px-4 text-label font-semibold uppercase", limpa ? "py-1.5" : "py-2", " tracking-[0.06em] text-muted-foreground", alinhamento(c), c.destaque && "bg-[var(--primary-suave)] text-primary-text", emPartes && cn("align-middle", fundoDoTitulo(c), cantos(primeira, ultima, "as-duas")))}
                    >
                      {cabecalhoDaColuna(c)}
                    </th>
                  );
                })}
                {acoes && <th scope="col" rowSpan={emPartes ? 2 : undefined} className={cn("px-2 py-2", emPartes && cn(fundoDoTitulo(null), cantos(false, true, "as-duas")))}><span className="sr-only">{tx.acoes}</span></th>}
              </tr>
              {emPartes && (
                // A linha dos valores (o preço): na mesma altura em todas as colunas, mesmo quando um nome quebra de linha.
                <tr data-linha-dos-valores>
                  {mostradas.map((c, i) => c.cabecalho ? (
                    <td key={c.id} className={cn("px-4 pb-3 pt-0 align-top", alinhamento(c), fundoDoTitulo(c), cantos(i === 0 && !selecionavel && !expandir, i === mostradas.length - 1 && !acoes, "valores"))}>
                      {c.cabecalho.valor && (
                        <span className="inline-flex flex-wrap items-baseline justify-center gap-x-1 whitespace-nowrap">
                          <span className="text-h4 font-black tabular-nums leading-tight tracking-[-0.02em] text-foreground">{c.cabecalho.valor}</span>
                          {c.cabecalho.complemento && <span className="text-label font-normal text-muted-foreground">{c.cabecalho.complemento}</span>}
                        </span>
                      )}
                    </td>
                  ) : null)}
                </tr>
              )}
            </thead>
            <tbody>
              {/* Aparência limpa: um respiro de 8 px entre a barra do cabeçalho e a primeira linha. */}
              {limpa && (comDestaque ? (
                // Com coluna em destaque, o respiro também é pintado nela, para a faixa rosa não ter fresta.
                <tr aria-hidden="true" role="presentation">
                  {selecionavel && <td className="h-2 p-0" />}
                  {expandir && <td className="h-2 p-0" />}
                  {mostradas.map((c) => <td key={c.id} className={cn("h-2 p-0", c.destaque && "bg-[var(--primary-suave)]")} />)}
                  {acoes && <td className="h-2 p-0" />}
                </tr>
              ) : <tr aria-hidden="true" role="presentation"><td colSpan={totalDeColunas} className="h-2 p-0" /></tr>)}
              {linhasNaOrdem.map((l) => {
                const id = chave(l);
                const marcada = selecionadas?.has(id) ?? false;
                const atual = linhaAtual != null && id === linhaAtual;
                const detalhes = detalhesDe(l);
                const aberta = detalhes != null && abertas.has(id);
                const idDosDetalhes = `${idBase}-detalhes-${id}`;
                return (
                  <React.Fragment key={id}>
                  <tr onClick={tocarNaLinha(l)} data-selecionada={marcada || undefined} data-atual={atual || undefined} data-aberta={aberta || undefined} aria-current={atual ? "true" : undefined} className={cn("border-b transition-colors last:border-b-0", fio, (aberta || comDestaque) && "border-b-0", classeDoToque, marcada || atual ? cn("bg-[var(--primary-suave)]", CHIPS_NA_SELECAO) : aberta ? undefined : "hover:bg-[var(--row-hover)]")}>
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
                <tr data-linha-de-total className={comDestaque ? "" : limpa ? "[&>*]:bg-muted [&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg" : "border-t border-border bg-muted"}>
                  {selecionavel && <td />}
                  {expandir && <td />}
                  {mostradas.map((c) => (
                    c.principal && linhaDeTotal.rotulo
                      ? <th key={c.id} scope="row" className={cn("px-4 text-left font-semibold text-foreground", py, comDestaque && cn(fundoDoTitulo(c), cantos(mostradas[0] === c && !selecionavel && !expandir, false, "as-duas")))}>{linhaDeTotal.rotulo}</th>
                      : <td key={c.id} className={cn("px-4 font-semibold text-foreground tabular-nums", py, c.alinhar === "fim" && "text-right", c.alinhar === "centro" && "text-center", comDestaque && cn(fundoDoTitulo(c), cantos(mostradas[0] === c && !selecionavel && !expandir, mostradas[mostradas.length - 1] === c && !acoes, "as-duas")))}>{linhaDeTotal.celulas[c.id] ?? null}</td>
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

/* ── Comparação em lista (celular) ── */
/**
 * A comparação de planos na largura de lista: as opções em colunas iguais, lado a lado (nunca rola para o lado). Em
 * cima, a linha dos selos e a barra com o nome e o valor de cada opção; embaixo, cada recurso numa linha inteira e a
 * marca de cada opção alinhada à sua coluna; a faixa rosa da coluna em destaque vai da barra até o fim.
 */
function ComparacaoEmLista<T>({ colunas, linhas, chave, legenda, mostrarLegenda, linhaDeTotal, comSelo }: {
  colunas: ColunaDaTabela<T>[];
  linhas: T[];
  chave: (linha: T) => string;
  legenda: string;
  mostrarLegenda: boolean;
  linhaDeTotal?: { rotulo: string; celulas: Partial<Record<string, React.ReactNode>> };
  comSelo: boolean;
}) {
  const principal = colunas.find((c) => c.principal);
  const opcoes = colunas.filter((c) => !c.principal);
  // 8 px entre as colunas: os preços e os botões de opções vizinhas nunca se encostam.
  const grade: React.CSSProperties = { gridTemplateColumns: `repeat(${opcoes.length}, minmax(0, 1fr))`, columnGap: "var(--space-2)" };
  return (
    <div data-slot="comparacao-em-lista" className="px-4 pb-2">
      <p className={mostrarLegenda ? "m-0 pb-2 pt-4 text-body-sm font-semibold text-foreground" : "sr-only"}>{legenda}</p>
      {comSelo && (
        // Os selos ficam acima da barra, centrados na coluna; o texto do selo também vai no título da opção (para
        // leitores de tela), então esta linha é só visual.
        <div aria-hidden className="grid pb-2" style={grade}>
          {opcoes.map((c) => (
            <div key={c.id} className="flex min-w-0 justify-center">{c.cabecalho?.selo && <SeloDeDestaque>{c.cabecalho.selo}</SeloDeDestaque>}</div>
          ))}
        </div>
      )}
      <div className="relative">
        {/* A faixa da coluna em destaque, atrás de tudo, da barra dos títulos até o fim. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 grid" style={grade}>
          {opcoes.map((c) => <div key={c.id} className={c.destaque ? "rounded-lg bg-[var(--primary-suave)]" : undefined} />)}
        </div>
        {/* Nomes e valores em duas linhas da grade (subgrid): os preços ficam alinhados mesmo quando um nome quebra. */}
        <ul className="relative m-0 grid list-none p-0" style={{ ...grade, gridTemplateRows: "auto auto" }} aria-label={legenda}>
          {opcoes.map((c, i) => (
            <li key={c.id} className={cn("row-span-2 grid min-w-0 grid-rows-subgrid justify-items-center gap-y-1 px-1 pb-3 pt-3 text-center", !c.destaque && "bg-muted", i === 0 && "rounded-l-lg", i === opcoes.length - 1 && "rounded-r-lg")}>
              <span className="self-end text-label font-bold leading-tight text-foreground [overflow-wrap:break-word]">
                {c.cabecalho?.selo && <span className="sr-only">{c.cabecalho.selo}: </span>}
                {c.titulo}
              </span>
              {c.cabecalho?.valor && (
                <span className="flex flex-col items-center">
                  <span className="text-body font-black tabular-nums leading-tight text-foreground">{c.cabecalho.valor}</span>
                  {c.cabecalho.complemento && <span className="text-label text-muted-foreground">{c.cabecalho.complemento}</span>}
                </span>
              )}
            </li>
          ))}
        </ul>
        <ul className="relative m-0 list-none p-0" aria-label={principal?.titulo ?? legenda}>
          {linhas.map((l) => (
            <li key={chave(l)} className="border-b border-border/60 py-3 last:border-b-0">
              {principal && <p className="m-0 px-2 text-body-sm font-medium text-foreground">{principal.celula(l)}</p>}
              <dl className="m-0 mt-2 grid" style={grade}>
                {opcoes.map((c) => (
                  <div key={c.id} className="flex min-w-0 justify-center">
                    <dt className="sr-only">{c.titulo}</dt>
                    <dd className="m-0">{c.celula(l)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
          {linhaDeTotal && (
            <li data-linha-de-total className="pb-1 pt-3">
              {linhaDeTotal.rotulo && <p className="m-0 px-2 text-body-sm font-semibold text-foreground">{linhaDeTotal.rotulo}</p>}
              <div className="grid" style={grade}>
                {opcoes.map((c) => <div key={c.id} className="flex min-w-0 justify-center px-1">{linhaDeTotal.celulas[c.id] ?? null}</div>)}
              </div>
            </li>
          )}
        </ul>
      </div>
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
        <div className="flex flex-col gap-3 px-4 py-4 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:gap-6">
          <div className="min-w-0 @3xl:flex-1">{inicio}</div>
          <div className="flex min-w-0 flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:gap-2">
            {busca && <div className="min-w-0 @3xl:w-72">{busca}</div>}
            {botoes}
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
