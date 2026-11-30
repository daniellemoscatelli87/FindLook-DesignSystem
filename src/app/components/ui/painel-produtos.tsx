"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2, Clock, Ban, Bookmark, FilePen, Heart, MoreHorizontal, Search, SlidersHorizontal, X, Eye, Pencil, Copy, Trash2, Send } from "lucide-react";
import { cn } from "./utils";
import { IconeModa, type NomeIconeModa } from "./fashion-icons";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./dropdown-menu";
import { formatarNumero, formatarPreco, superficieDoCard } from "./painel-dados";
import { Checkbox } from "./checkbox";
import { LinhaDeLista } from "./linha-de-lista";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";


// No servidor (renderização no servidor) não existe layout: useEffect lá, useLayoutEffect no navegador (27/11/2026).
const useLayoutSeguro = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
/**
 * Produtos no painel da loja (FindLook)
 *
 * AbasComContador (filtro por status, com quantidade), CelulaDeProduto (foto ou ícone, nome e
 * detalhes), MedidorDeDesempenho (barrinhas + número em texto), StatusDePublicacao (com motivo),
 * BarraDeAcoesEmLote e TabelaDeProdutos (busca, filtros, seleção, ações por linha, rodapé;
 * vira lista de cards em telas estreitas).
 */

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* ── Abas com contador ───────────────────────────────────────── */
type Aba = { valor: string; rotulo: string; quantidade?: number; /** Ícone opcional antes do rótulo (decorativo). */ icone?: React.ReactNode };

/**
 * estilo "pagina" (Opção A, 23/11/2026): abas da página, logo abaixo do título, sem linha de base de ponta a ponta;
 * só a aba ativa tem o sublinhado. "sublinhado" mantém a linha de base (abas dentro de um card, como na tabela).
 * idBase (opcional): liga cada aba ao seu painel (id = `${idBase}-aba-${valor}`, aria-controls = `${idBase}-painel`).
 * O painel usa id `${idBase}-painel`, role="tabpanel" e aria-labelledby da aba ativa. Uso nas abas da página (Opção A).
 *
 * Quando as abas não cabem numa linha só (27/11/2026, regra das abas): elas nunca quebram em linhas irregulares
 * (2 + 2 + 1, com a última sozinha). O componente mede o espaço e, se faltar, troca as abas por uma lista de seleção
 * (Select do DS) com o mesmo rótulo, as mesmas opções e a quantidade de cada uma; a opção ativa aparece no campo.
 * No toque, cada aba tem 44 px de altura.
 */
function AbasComContador({ abas, valor, onChange, estilo = "pilula", rotulo = "Filtrar por status", idBase, className }: { abas: Aba[]; valor: string; onChange: (v: string) => void; estilo?: "pilula" | "sublinhado" | "pagina"; rotulo?: string; idBase?: string; className?: string }) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const caixa = React.useRef<HTMLDivElement>(null);
  const lista = React.useRef<HTMLDivElement>(null);
  const [emLista, setEmLista] = React.useState(false);
  // Mede a largura natural das abas (numa linha só) contra o espaço disponível.
  useLayoutSeguro(() => {
    const c = caixa.current, l = lista.current;
    if (!c || !l || typeof ResizeObserver === "undefined") return;
    const medir = () => setEmLista(l.scrollWidth > c.clientWidth + 1);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(c);
    return () => ro.disconnect();
  }, [abas.length, estilo]);
  const mover = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? abas.length - 1 : (i + dir + abas.length) % abas.length;
    refs.current[n]?.focus();
    onChange(abas[n]!.valor);
  };
  const comQuantidade = (a: Aba) => (a.quantidade !== undefined ? `${a.rotulo} (${formatarNumero(a.quantidade)})` : a.rotulo);
  return (
    <div ref={caixa} data-slot="abas-com-contador-caixa" data-modo={emLista ? "lista" : "abas"} className={cn("relative min-w-0", estilo === "pilula" ? "w-fit max-w-full" : "w-full")}>
      <div
        ref={lista}
        role="tablist"
        aria-label={rotulo}
        data-slot="abas-com-contador"
        aria-hidden={emLista || undefined}
        {...(emLista ? ({ inert: "" } as Record<string, string>) : {})}
        className={cn(
          "flex w-max flex-nowrap",
          // Em modo lista, as abas continuam no documento só para medir (largura zero, sem ocupar espaço nem rolar).
          emLista && "pointer-events-none invisible absolute left-0 top-0 h-0 w-0 overflow-hidden",
          estilo === "pilula" ? "min-h-9 items-center rounded-xl bg-muted p-1 text-muted-foreground" : estilo === "pagina" ? "-ml-3 gap-x-1" : "min-w-full gap-1 border-b border-border",
          className,
        )}
      >
        {abas.map((a, i) => {
          const ativa = a.valor === valor;
          return (
            <button
              key={a.valor}
              ref={el => { refs.current[i] = el; }}
              type="button"
              role="tab"
              id={idBase ? `${idBase}-aba-${a.valor}` : undefined}
              aria-controls={idBase ? `${idBase}-painel` : undefined}
              aria-selected={ativa}
              tabIndex={ativa ? 0 : -1}
              onClick={() => onChange(a.valor)}
              onKeyDown={e => mover(e, i)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-medium transition-[color,box-shadow]",
                foco,
                estilo === "pilula"
                  ? cn("h-8 rounded-lg border border-transparent px-3 text-body-sm toque:h-10", ativa ? "bg-card text-foreground shadow-sm dark:border-input dark:bg-input-fundo/30" : "text-foreground dark:text-muted-foreground")
                  : estilo === "pagina"
                    // Aba ativa: só o sublinhado e a cor do texto, sem caixa. Foco só pelo teclado (:focus-visible), com o anel
                    // sutil do DS colado ao rótulo (sem afastamento), nunca depois de um clique (pedido de 23/11/2026).
                    ? cn("min-h-10 border-b-2 px-3 py-2 text-body focus-visible:rounded-sm focus-visible:ring-offset-0 toque:min-h-11", ativa ? "border-primary font-semibold text-[var(--primary-text,var(--primary))]" : "border-transparent text-muted-foreground hover:text-foreground")
                    : cn("-mb-px min-h-10 border-b-2 px-4 py-2 text-body-sm toque:min-h-11", ativa ? "border-primary text-[var(--primary-text,var(--primary))]" : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"),
              )}
            >
              {a.icone && <span aria-hidden className="[&>svg]:size-4">{a.icone}</span>}
              {a.rotulo}
              {a.quantidade !== undefined && <span className={cn("rounded-full px-2 text-caption font-semibold tabular-nums", ativa ? "bg-[var(--primary-suave)] text-[var(--primary-text,var(--primary))]" : "bg-muted-foreground/10 text-muted-foreground")}>{formatarNumero(a.quantidade)}</span>}
            </button>
          );
        })}
      </div>
      {emLista && (
        <Select value={valor} onValueChange={onChange}>
          <SelectTrigger aria-label={rotulo} data-slot="abas-com-contador-lista" className="w-full bg-card font-medium text-foreground">
            <SelectValue>{comQuantidade(abas.find(a => a.valor === valor) ?? abas[0]!)}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {abas.map(a => <SelectItem key={a.valor} value={a.valor}>{comQuantidade(a)}</SelectItem>)}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}

/* ── Célula de produto ───────────────────────────────────────── */
/** Foto (ou ícone) do produto, 48 px. */
function MiniaturaDoProduto({ icone, foto }: { icone?: NomeIconeModa; foto?: string }) {
  return (
    <span aria-hidden data-slot="miniatura-do-produto" className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-muted text-muted-foreground">
      {foto ? <img src={foto} alt="" className="h-full w-full object-cover" /> : icone ? <IconeModa nome={icone} size={24} /> : null}
    </span>
  );
}

function CelulaDeProduto({ nome, detalhes, icone, foto, className }: { nome: string; detalhes?: string; icone?: NomeIconeModa; foto?: string; className?: string }) {
  return (
    <div data-slot="celula-de-produto" className={cn("flex min-w-0 items-center gap-3", className)}>
      <MiniaturaDoProduto icone={icone} foto={foto} />
      <span className="min-w-0">
        <span className="block truncate text-body-sm font-semibold text-foreground">{nome}</span>
        {detalhes && <span className="block truncate text-label text-muted-foreground">{detalhes}</span>}
      </span>
    </div>
  );
}

/* ── Medidor de desempenho ───────────────────────────────────── */
/** nivel de 0 a 5. Sempre acompanhado do número em texto. */
function MedidorDeDesempenho({ nivel, visualizacoes, favoritos, className }: { nivel: number; visualizacoes: number; favoritos?: number; className?: string }) {
  return (
    <div data-slot="medidor-de-desempenho" className={cn("flex items-center gap-3 whitespace-nowrap", className)}>
      <span aria-hidden className="flex h-4 items-end gap-1">
        {[1, 2, 3, 4, 5].map(b => (
          <span key={b} className={cn("w-[4px] rounded-sm", b <= nivel ? "bg-primary" : "bg-muted-foreground/25")} style={{ height: `${6 + b * 2}px` }} />
        ))}
      </span>
      <span className="text-label text-foreground"><span className="sr-only">Desempenho {nivel} de 5: </span>{formatarNumero(visualizacoes)} visualizações</span>
      {favoritos !== undefined && (
        <span className="inline-flex items-center gap-1 text-label text-foreground">
          <Heart aria-hidden className="h-3.5 w-3.5 text-[var(--primary-text,var(--primary))]" />
          {formatarNumero(favoritos)}<span className="sr-only"> favoritos</span>
        </span>
      )}
    </div>
  );
}

/* ── Status de publicação ────────────────────────────────────── */
type StatusProduto = "publicado" | "pendente" | "esgotado" | "reservado" | "rascunho";

/** Mesmas cores e formato do Chip de status (Estados de informação). */
const statusInfo: Record<StatusProduto, { rotulo: string; Icone: React.ElementType; cor: string; fundo: string }> = {
  publicado: { rotulo: "Publicado", Icone: CheckCircle2, cor: "text-success", fundo: "bg-success/10 border-success/30" },
  pendente:  { rotulo: "Pendente",  Icone: Clock,        cor: "text-warning-text", fundo: "bg-warning/10 border-warning/40" },
  esgotado:  { rotulo: "Esgotado",  Icone: Ban,          cor: "text-foreground", fundo: "bg-muted border-border" },
  reservado: { rotulo: "Reservado", Icone: Bookmark,     cor: "text-primary-text", fundo: "bg-[var(--primary-suave)] border-primary/30" },
  rascunho:  { rotulo: "Rascunho",  Icone: FilePen,      cor: "text-muted-foreground", fundo: "bg-card border-border" },
};

function StatusDePublicacao({ status, motivo, className }: { status: StatusProduto; motivo?: string; className?: string }) {
  const s = statusInfo[status];
  return (
    <div data-slot="status-de-publicacao" className={cn("min-w-0", className)}>
      <span className={cn("inline-flex h-6 items-center gap-1 rounded-full border px-2 text-caption font-semibold", s.fundo, s.cor)}>
        <s.Icone aria-hidden className="h-3 w-3" />
        {s.rotulo}
      </span>
      {motivo && <p className="mt-1 text-label leading-snug text-muted-foreground">{motivo}</p>}
    </div>
  );
}

/* ── Barra de ações em lote ──────────────────────────────────── */
/**
 * Textos configuráveis (27/11/2026), para qualquer lista (lojas, peças, agendamentos): `itemNoSingular` e
 * `itemNoPlural` formam "1 loja selecionada" / "3 lojas selecionadas" (padrão: produto/produtos, no masculino; para
 * itens no feminino use `selecionadaNoFeminino`), ou `textoDaContagem` escreve a frase inteira. `rotuloDaRegiao` dá o
 * nome da barra para leitores de tela (padrão: "Ações para os <plural> selecionados"). `rotuloLimpar` muda o nome do X.
 */
type TextosDoLote = {
  itemNoSingular?: string;
  itemNoPlural?: string;
  selecionadaNoFeminino?: boolean;
  textoDaContagem?: (n: number) => string;
  rotuloDaRegiao?: string;
  rotuloLimpar?: string;
};

function BarraDeAcoesEmLote({ selecionados, onLimpar, acoes, className, itemNoSingular = "produto", itemNoPlural = "produtos", selecionadaNoFeminino = false, textoDaContagem, rotuloDaRegiao, rotuloLimpar = "Limpar seleção", children }: { selecionados: number; onLimpar: () => void; acoes?: { rotulo: string; icone: React.ReactNode; destrutiva?: boolean; onClick?: () => void }[]; className?: string; /** Ações próprias (botões do DS), no lugar de `acoes` ou depois delas. */ children?: React.ReactNode } & TextosDoLote) {
  if (!selecionados) return null;
  const sel = selecionadaNoFeminino ? "selecionada" : "selecionado";
  const contagem = textoDaContagem ? textoDaContagem(selecionados) : `${selecionados} ${selecionados === 1 ? `${itemNoSingular} ${sel}` : `${itemNoPlural} ${sel}s`}`;
  return (
    <div data-slot="acoes-em-lote" role="region" aria-label={rotuloDaRegiao ?? `Ações para os ${itemNoPlural} ${sel}s`} className={cn("flex flex-wrap items-center gap-2 rounded-md border border-primary/25 bg-[var(--primary-muted)] px-3 py-2", className)}>
      {/* No celular: a contagem e o X na primeira linha, as ações numa linha própria embaixo, alinhadas à esquerda. */}
      <p className="mr-auto text-body-sm font-semibold text-foreground" aria-live="polite">{contagem}</p>
      <button type="button" onClick={onLimpar} aria-label={rotuloLimpar} className={cn("order-2 flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-card hover:text-foreground toque:size-11 sm:order-3", foco)}>
        <X aria-hidden className="h-4 w-4" />
      </button>
      <div className="order-3 flex w-full flex-wrap items-center gap-2 sm:order-2 sm:w-auto">
        {(acoes ?? []).map(a => (
          <button key={a.rotulo} type="button" onClick={a.onClick} className={cn("inline-flex h-8 items-center gap-1 rounded-sm border bg-card px-3 text-body-sm font-medium transition-colors hover:bg-muted toque:h-11 [&>svg]:h-4 [&>svg]:w-4", a.destrutiva ? "border-error/40 text-error-text" : "border-border text-foreground", foco)}>
            {a.icone}{a.rotulo}
          </button>
        ))}
        {children}
      </div>
    </div>
  );
}

/* ── Tabela de produtos ──────────────────────────────────────── */
type Produto = {
  id: string;
  nome: string;
  detalhes: string;
  icone?: NomeIconeModa;
  foto?: string;
  condicao: "Nova" | "Usada";
  estoque: number;
  preco: number;
  nivel: number;
  visualizacoes: number;
  favoritos: number;
  status: StatusProduto;
  motivo?: string;
};

type TabelaDeProdutosProps = {
  produtos: Produto[];
  /** Título e descrição no topo do card (como a Tabela de dados do DS). */
  titulo?: string;
  descricao?: string;
  /** Total de produtos da loja (para o rodapé e para a aba "Todos"). */
  total?: number;
  /** Mostra só N linhas e o link "Ver todos os produtos". */
  limite?: number;
  /** Seleção com caixas e ações em lote. */
  selecionavel?: boolean;
  estiloAbas?: "pilula" | "sublinhado";
  /** Ação do link "Ver todos os produtos" (rodapé da prévia). */
  onVerTodos?: () => void;
  /** Quantidade real por status (quando a lista mostra só parte das peças). */
  contagens?: Partial<Record<StatusProduto, number>>;
  className?: string;
};

const abasStatus: { valor: "todos" | StatusProduto; rotulo: string }[] = [
  { valor: "todos", rotulo: "Todos" }, { valor: "publicado", rotulo: "Publicados" }, { valor: "pendente", rotulo: "Pendentes" },
  { valor: "esgotado", rotulo: "Esgotados" }, { valor: "reservado", rotulo: "Reservados" },
];

/** Botão de ferramenta da tabela: mesmo desenho dos botões Filtrar/Exportar da Tabela de dados. */
const botaoFerramenta = cn("inline-flex h-9 shrink-0 items-center gap-1 rounded-sm border border-input bg-card px-3 text-body-sm font-medium text-muted-foreground transition-colors hover:bg-accent", foco);
const th = "px-4 py-3 text-left text-label font-semibold uppercase tracking-[0.06em] text-muted-foreground whitespace-nowrap";
const etiqueta = "inline-flex items-center rounded-sm border border-border bg-muted/40 px-2 py-1 text-label font-medium text-foreground";

function TabelaDeProdutos({ produtos, titulo, descricao, total, limite, selecionavel = true, estiloAbas = "sublinhado", contagens, onVerTodos, className }: TabelaDeProdutosProps) {
  const [aba, setAba] = React.useState("todos");
  const [busca, setBusca] = React.useState("");
  const [selecionados, setSelecionados] = React.useState<string[]>([]);
  const idBusca = React.useId();

  const contagem = (v: string) => (v === "todos" ? (total ?? produtos.length) : (contagens?.[v as StatusProduto] ?? produtos.filter(p => p.status === v).length));
  const filtrados = produtos.filter(p => (aba === "todos" || p.status === aba) && (!busca || `${p.nome} ${p.detalhes}`.toLowerCase().includes(busca.toLowerCase())));
  const visiveis = limite ? filtrados.slice(0, limite) : filtrados;
  const todosMarcados = visiveis.length > 0 && visiveis.every(p => selecionados.includes(p.id));
  const algunsMarcados = visiveis.some(p => selecionados.includes(p.id)) && !todosMarcados;
  const alternar = (id: string) => setSelecionados(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const alternarTodos = () => setSelecionados(s => todosMarcados ? s.filter(id => !visiveis.some(p => p.id === id)) : Array.from(new Set([...s, ...visiveis.map(p => p.id)])));

  const MenuDaLinha = ({ p }: { p: Produto }) => (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`Ações de ${p.nome}`} className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground toque:size-11", foco)}>
        <MoreHorizontal aria-hidden className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuItem><Eye />Ver na vitrine</DropdownMenuItem>
        <DropdownMenuItem><Pencil />Editar</DropdownMenuItem>
        <DropdownMenuItem><Copy />Duplicar</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive"><Trash2 />Excluir</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div data-slot="tabela-de-produtos" className={cn("@container min-w-0 overflow-hidden rounded-lg", superficieDoCard, className)}>
      {/* Cabeçalho: título à esquerda, ferramentas à direita (como a Tabela de dados) */}
      <div className="flex flex-col gap-3 border-b border-border px-4 py-4 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:px-6">
        <div className="min-w-0">
          {titulo && <h3 className="text-body font-semibold text-foreground">{titulo}</h3>}
          <p className="text-body-sm text-muted-foreground">{descricao ?? `${formatarNumero(total ?? produtos.length)} produtos na loja`}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1 @2xl:w-60 @2xl:flex-none">
            <label htmlFor={idBusca} className="sr-only">Buscar produto</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input id={idBusca} type="search" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar produto ou SKU" className={cn("h-9 w-full rounded-sm border border-input bg-input-background pl-9 pr-3 text-body-sm text-foreground placeholder:text-muted-foreground dark:bg-input-fundo/30", foco)} />
          </div>
          <button type="button" className={botaoFerramenta}><SlidersHorizontal aria-hidden className="h-4 w-4" />Filtros</button>
        </div>
      </div>

      {/* Abas por status */}
      <div className={cn("px-4 @2xl:px-6", estiloAbas === "pilula" ? "py-3" : "pt-1")}>
        <AbasComContador abas={abasStatus.map(a => ({ ...a, quantidade: contagem(a.valor) }))} valor={aba} onChange={setAba} estilo={estiloAbas} className={estiloAbas === "sublinhado" ? "border-b-0" : undefined} />
      </div>

      {selecionavel && selecionados.length > 0 && (
        <div className="px-4 pb-3 @2xl:px-6">
          <BarraDeAcoesEmLote
            selecionados={selecionados.length}
            onLimpar={() => setSelecionados([])}
            acoes={[{ rotulo: "Publicar", icone: <Send aria-hidden /> }, { rotulo: "Marcar como esgotado", icone: <Ban aria-hidden /> }, { rotulo: "Excluir", icone: <Trash2 aria-hidden />, destrutiva: true }]}
          />
        </div>
      )}

      {/* Tabela (quadros largos) */}
      {/* Sem rolagem horizontal (regra do DS): colunas menos importantes somem quando falta espaço e o nome do produto encurta. */}
      <div className="relative hidden border-t border-border @2xl:block">
        <table className="w-full">
          <caption className="sr-only">Produtos da loja{aba !== "todos" ? `, filtro: ${abasStatus.find(a => a.valor === aba)?.rotulo}` : ""}</caption>
          <thead>
            <tr className="border-b border-border bg-muted/30">
              {selecionavel && (
                <th scope="col" className="w-12 py-3 pl-6 pr-2">
                  <Checkbox aria-label="Selecionar todos os produtos visíveis" checked={todosMarcados ? true : algunsMarcados ? "indeterminate" : false} onCheckedChange={alternarTodos} />
                </th>
              )}
              <th scope="col" className={cn(th, !selecionavel && "pl-6")}>Produto</th>
              <th scope="col" className={cn(th, "hidden @4xl:table-cell")}>Condição</th>
              <th scope="col" className={cn(th, "hidden text-right @4xl:table-cell")}>Estoque</th>
              <th scope="col" className={cn(th, "text-right")}>Preço</th>
              <th scope="col" className={cn(th, "hidden @3xl:table-cell")}>Desempenho</th>
              <th scope="col" className={th}>Status</th>
              <th scope="col" className="w-12 py-3 pr-4"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody>
            {visiveis.map((p, i) => {
              const marcado = selecionados.includes(p.id);
              return (
                <tr key={p.id} data-state={marcado ? "selected" : undefined} className={cn("border-b border-border/50 transition-colors hover:bg-row-hover", i === visiveis.length - 1 && "border-b-0", marcado && "bg-[var(--primary-suave)] hover:bg-[var(--primary-suave)]")}>
                  {selecionavel && <td className="py-3 pl-6 pr-2 align-middle"><Checkbox aria-label={`Selecionar ${p.nome}`} checked={marcado} onCheckedChange={() => alternar(p.id)} /></td>}
                  <td className={cn("w-full max-w-0 px-4 py-3 align-middle", !selecionavel && "pl-6")}><CelulaDeProduto nome={p.nome} detalhes={p.detalhes} icone={p.icone} foto={p.foto} /></td>
                  <td className="hidden px-4 py-3 align-middle @4xl:table-cell"><span className={etiqueta}>{p.condicao}</span></td>
                  <td className="hidden px-4 py-3 text-right align-middle text-body-sm tabular-nums text-foreground @4xl:table-cell">{p.estoque}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right align-middle text-body-sm font-semibold tabular-nums text-foreground">{formatarPreco(p.preco)}</td>
                  <td className="hidden px-4 py-3 align-middle @3xl:table-cell"><MedidorDeDesempenho nivel={p.nivel} visualizacoes={p.visualizacoes} favoritos={p.favoritos} /></td>
                  <td className="px-4 py-3 align-middle"><StatusDePublicacao status={p.status} motivo={p.motivo} /></td>
                  <td className="py-3 pr-4 text-right align-middle"><MenuDaLinha p={p} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Lista (quadros estreitos): cada produto vira um item com as mesmas informações. Uma borda esquerda só para o
          texto (27/11/2026): a caixa de seleção e a foto ficam na coluna do início; nome, detalhes, preço, status e o menu
          de ações ficam todos na coluna do texto, começando no mesmo x do nome. O menu fica na linha do status, no fim. */}
      <ul className="divide-y divide-border/50 border-t border-border @2xl:hidden" aria-label="Produtos da loja">
        {visiveis.map(p => {
          const marcado = selecionados.includes(p.id);
          return (
            <LinhaDeLista
              key={p.id}
              as="li"
              selecionada={marcado}
              inicio={
                <span className="flex items-center gap-3">
                  {selecionavel && <Checkbox aria-label={`Selecionar ${p.nome}`} checked={marcado} onCheckedChange={() => alternar(p.id)} />}
                  <MiniaturaDoProduto icone={p.icone} foto={p.foto} />
                </span>
              }
            >
              <span className="block truncate text-body-sm font-semibold text-foreground">{p.nome}</span>
              <span className="block truncate text-label text-muted-foreground">{p.detalhes}</span>
              <p className="mt-2 text-body-sm font-semibold tabular-nums text-foreground">{formatarPreco(p.preco)}<span className="ml-1 text-label font-normal text-muted-foreground">{p.condicao} · {p.estoque} em estoque</span></p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <StatusDePublicacao status={p.status} />
                <MenuDaLinha p={p} />
              </div>
              {p.motivo && <p className="mt-1 text-label text-muted-foreground">{p.motivo}</p>}
            </LinhaDeLista>
          );
        })}
      </ul>

      {visiveis.length === 0 && (
        <div className="border-t border-border px-6 py-10 text-center">
          <p className="text-body font-semibold text-foreground">Nenhum produto encontrado</p>
          <p className="mt-1 text-body-sm text-muted-foreground">Tente outra palavra ou limpe os filtros.</p>
        </div>
      )}

      {/* Rodapé (como a Tabela de dados) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 @2xl:px-6">
        <p className="text-body-sm text-muted-foreground">Exibindo {visiveis.length ? `1–${visiveis.length}` : "0"} de {formatarNumero(contagem(aba))}</p>
        {limite !== undefined && (
          <a href="#" onClick={e => { if (onVerTodos) { e.preventDefault(); onVerTodos(); } }} className={cn("ml-auto inline-flex items-center gap-1 rounded-sm text-body-sm font-semibold text-[var(--primary-text,var(--primary))] hover:underline toque:min-h-11", foco)}>
            Ver todos os produtos <ArrowRight aria-hidden className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export { AbasComContador, CelulaDeProduto, MedidorDeDesempenho, StatusDePublicacao, BarraDeAcoesEmLote, TabelaDeProdutos, statusInfo };
export type { Produto, StatusProduto, Aba, TextosDoLote };
