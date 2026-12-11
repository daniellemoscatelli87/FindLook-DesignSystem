"use client";

import * as React from "react";
import { toast } from "sonner";
import { ArrowUpDown, Check, ChevronDown, ChevronRight, Columns3, Copy, Inbox, MoreVertical, Pencil, SearchX, SlidersHorizontal, Trash2 } from "lucide-react";
import { cn } from "./utils";
import { TabelaAdaptavel, BarraDeFerramentasDaTabela, TextoCortado, type ColunaDaTabela, type OrdemDaTabela } from "./tabela-adaptavel";
import { AbasDaPagina } from "./painel-cabecalho";
import { Separator } from "./separator";
import { Badge } from "./badge";
import { Button } from "./button";
import { CampoDeBusca } from "./campo-de-busca";
import { ChipFiltravel } from "./chip-filtravel";
import type { OpcaoDeAcao } from "./botao-de-acoes";
import { Dica } from "./tooltip";
import { JanelaDeAcoes } from "./mais-acoes";
import { BalaoDeAcoesEmLote } from "./balao-de-acoes-em-lote";
import { FolhaDeOpcoes } from "./folha-de-opcoes";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "./dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./pagination";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle,
} from "./alert-dialog";
import { SidePanel, SidePanelActions, SidePanelBody, SidePanelContent, SidePanelHeader } from "./side-panel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { Checkbox } from "./checkbox";
import { EstadoVazio } from "./estado-vazio";
import { Skeleton } from "./skeleton";
import { AcoesDoCard } from "./acoes-do-card";

/**
 * Tabela mestre (datagrid): a tabela de onde partem todas as outras, num card só: título, abas com a busca e os
 * filtros dentro, o total antes e depois dos filtros, seleção com ações em lote, editar e excluir pela linha, linhas
 * que abrem, somente leitura com botões no rodapé, por página e paginação. Mesma API nos dois DS (Dani Moscatelli e
 * FindLook); só os tokens mudam. Ela junta as peças que já existem no DS:
 *
 * - título e descrição no topo, com uma ação do cabeçalho opcional (por exemplo, "Novo registro");
 * - abas sublinhadas (AbasDaPagina: a exceção da regra das abas, porque na tabela a aba sublinhada fica mais
 *   harmoniosa) com a quantidade de cada uma, dividindo a largura da tabela em partes iguais; quando não cabem (no celular), deslizam para o lado, como um carrossel,
 *   com o canto esmaecido mostrando que há mais e a aba escolhida sempre à vista; a busca e os filtros ficam DENTRO da aba, e cada aba guarda a própria
 *   busca e os próprios filtros;
 * - busca (CampoDeBusca), filtros num menu (DropdownMenu) com os filtros aplicados em chips (ChipFiltravel) e
 *   "Limpar filtros", e o menu "Colunas" para mostrar ou esconder colunas (BarraDeFerramentasDaTabela);
 * - o total antes e depois dos filtros ("12 de 48 registros") à esquerda da busca, anunciado aos leitores de tela;
 *   Filtros, Colunas e Ordenar como botões link do DS (variant="link"), separados por divisórias verticais
 *   (Separator), no computador e no celular;
 * - seleção com o balão de ações em lote (BalaoDeAcoesEmLote: branco, sombra difusa, ações em links), com "Selecionar os 48 registros"
 *   quando a página inteira está marcada;
 * - ações de cada linha no botão de 3 pontinhos na vertical, sempre na primeira linha do registro, no canto direito (o da tabela de dados), que abre a janela de ações do DS (JanelaDeAcoes), como os três pontinhos do cabeçalho: Editar abre o painel lateral (SidePanel) com o
 *   formulário; Excluir pede confirmação (AlertDialog) e depois oferece Desfazer no aviso (toast);
 * - tocar na linha faz UMA de duas coisas, nunca as duas: abre os detalhes (acordeão, `expandir`) ou leva à página do
 *   item (`abrirLinha`). Os detalhes mostram só o que ainda não está na linha: no computador, num card com a barra da
 *   marca, logo abaixo da linha; no celular, cada registro é uma sanfona: a primeira linha mostra só o dado principal,
 *   os três pontinhos e a seta, e tocar abre o registro completo logo abaixo, sem card;
 * - uma linha só por célula, com reticências e dica; colunas que dividem o espaço sem se sobrepor, colunas que saem
 *   por importância com aviso e lista no celular (TabelaAdaptavel); CelulaCopiavel para e-mail, link ou código;
 * - linha de totais e uma linha com botão no fim ("Mostrar mais" com paginar="mais", ou "Adicionar");
 * - modo somente leitura, com botões no rodapé (AcoesDoCard);
 * - "Por página" (Select) e paginação (Pagination); ou uma prévia com "Ver todos" no rodapé;
 * - no celular (abaixo de 640 px), onde não há títulos de coluna para tocar, o botão Ordenar abre a folha que sobe da
 *   base (FolhaDeOpcoes, moldura "tela") com as ordens possíveis; a atual fica marcada e escolher fecha a folha;
 * - estados: carregando (Skeleton), sem registros e sem resultado (EstadoVazio).
 *
 * Os dados ficam com quem usa: a tabela recebe as linhas, filtra, ordena e pagina; Editar e Excluir chamam
 * `edicao.onSalvar` e `exclusao.onExcluir` (e `onDesfazer`), e quem usa atualiza as linhas.
 */

export type ColunaDaTabelaMestre<T> = ColunaDaTabela<T> & {
  /** Começa escondida; a pessoa pode mostrar pelo menu Colunas. */
  oculta?: boolean;
};

export type AbaDaTabelaMestre<T> = {
  valor: string;
  rotulo: string;
  /** Quais linhas entram nesta aba (sem filtro: todas). */
  filtro?: (linha: T) => boolean;
};

export type FiltroDaTabelaMestre<T> = {
  id: string;
  rotulo: string;
  opcoes: { valor: string; rotulo: string }[];
  /** O valor (ou os valores) da linha para este filtro. */
  valorDe: (linha: T) => string | string[];
};

export type AcaoEmLoteDaTabela<T> = {
  rotulo: string;
  icone?: React.ReactNode;
  /** Ação de um toque. Para uma ação que precisa de uma escolha, use `opcoes` e `onEscolher`. */
  onAcionar?: (linhas: T[]) => void;
  /** Ação com opções (por exemplo, "Mudar etapa" › A contatar, Contato, Visita): abre um menu no balão. */
  opcoes?: { valor: string; rotulo: string; icone?: React.ReactNode }[];
  /** Título do menu das opções (padrão: o rótulo da ação). */
  tituloDasOpcoes?: string;
  onEscolher?: (linhas: T[], valor: string) => void;
};

export type TextosDaTabelaMestre = {
  buscar: string;
  filtros: string;
  filtrosAtivos: string;
  colunas: string;
  colunasQueAparecem: string;
  mostrarTodasAsColunas: string;
  limparFiltros: string;
  tirarFiltro: string;
  porPagina: string;
  paginacao: string;
  pagina: string;
  acoesDe: string;
  editar: string;
  excluir: string;
  salvar: string;
  alteracoesSalvas: string;
  desfazer: string;
  cancelar: string;
  confirmarExclusao: (n: number, nome: string, singular: string, plural: string) => string;
  explicacaoDaExclusao: string;
  excluidos: (n: number, nome: string, singular: string, plural: string) => string;
  restaurados: (n: number, singular: string, plural: string) => string;
  contagem: (mostrados: number, total: number, filtrado: boolean, singular: string, plural: string) => string;
  intervalo: (inicio: number, fim: number, total: number) => string;
  selecionarTodosOs: (n: number, plural: string) => string;
  carregando: string;
  semResultadoTitulo: string;
  semResultadoTexto: string;
  vazioTitulo: string;
  vazioTexto: string;
  selecionarTodas: string;
  selecionar: string;
  verDetalhes: string;
  esconderDetalhes: string;
  abrir: string;
  mostrarMais: (proximos: number, restantes: number, plural: string) => string;
  mostrando: (mostrados: number, total: number) => string;
  detalhes: string;
  foraDaTela: string;
  limparSelecao: string;
  acoesEmLote: string;
  linhasDe: string;
  ordenar: string;
  ordenarPor: string;
  carregandoMais: string;
  crescente: string;
  decrescente: string;
  filtrosDescricao: string;
  fechar: string;
  verResultados: (n: number, singular: string, plural: string) => string;
  marcados: (n: number) => string;
};

const fmt = (n: number) => n.toLocaleString("pt-BR");

export const TEXTOS_DA_TABELA_MESTRE: TextosDaTabelaMestre = {
  buscar: "Buscar",
  filtros: "Filtros",
  filtrosAtivos: "Filtros aplicados",
  colunas: "Colunas",
  colunasQueAparecem: "Colunas que aparecem",
  mostrarTodasAsColunas: "Mostrar todas",
  limparFiltros: "Limpar filtros",
  tirarFiltro: "Tirar o filtro",
  porPagina: "Por página",
  paginacao: "Páginas da tabela",
  pagina: "Página",
  acoesDe: "Ações de",
  editar: "Editar",
  excluir: "Excluir",
  salvar: "Salvar alterações",
  alteracoesSalvas: "Alterações salvas.",
  desfazer: "Desfazer",
  cancelar: "Cancelar",
  confirmarExclusao: (n, nome, _s, p) => (n === 1 ? `Excluir "${nome}"?` : `Excluir ${fmt(n)} ${p}?`),
  explicacaoDaExclusao: "Logo depois de excluir, você ainda pode desfazer pelo aviso que aparece na tela.",
  excluidos: (n, nome, _s, p) => (n === 1 ? `"${nome}" foi excluído.` : `${fmt(n)} ${p} excluídos.`),
  restaurados: (n, s, p) => (n === 1 ? `O ${s} voltou para a tabela.` : `Os ${fmt(n)} ${p} voltaram para a tabela.`),
  contagem: (m, t, f, s, p) => (f ? `${fmt(m)} de ${fmt(t)} ${t === 1 ? s : p}` : `${fmt(t)} ${t === 1 ? s : p}`),
  intervalo: (i, f, t) => (t === 0 ? "0 de 0" : `${fmt(i)}–${fmt(f)} de ${fmt(t)}`),
  selecionarTodosOs: (n, p) => `Selecionar os ${fmt(n)} ${p}`,
  carregando: "Carregando os registros…",
  semResultadoTitulo: "Nenhum registro encontrado",
  semResultadoTexto: "Tente outra palavra na busca ou tire algum filtro.",
  vazioTitulo: "Ainda não há registros",
  vazioTexto: "Quando houver, eles aparecem aqui.",
  selecionarTodas: "Selecionar todas desta página",
  selecionar: "Selecionar",
  verDetalhes: "Ver detalhes",
  esconderDetalhes: "Esconder detalhes",
  abrir: "Abrir",
  mostrarMais: (n, r, p) => `Mostrar mais ${fmt(n)} (${fmt(r)} ${p} restantes)`,
  mostrando: (m, t) => `Mostrando ${fmt(m)} de ${fmt(t)}`,
  detalhes: "Detalhes",
  foraDaTela: "Nesta largura ficam de fora:",
  limparSelecao: "Limpar seleção",
  acoesEmLote: "Ações para os selecionados",
  linhasDe: "Linhas de",
  ordenar: "Ordenar",
  ordenarPor: "Ordenar por",
  carregandoMais: "carregando mais…",
  crescente: "crescente",
  decrescente: "decrescente",
  fechar: "Fechar",
  filtrosDescricao: "Combine quantos quiser. A lista se atualiza na hora.",
  verResultados: (n, s, p) => `Ver ${fmt(n)} ${n === 1 ? s : p}`,
  marcados: (n) => `${fmt(n)} ${n === 1 ? "marcado" : "marcados"}`,
};

export type TabelaMestreProps<T> = {
  /* Conteúdo */
  linhas: T[];
  colunas: ColunaDaTabelaMestre<T>[];
  chave: (linha: T) => string;
  /** Nome da linha para leitores de tela, menus e avisos ("Ana Ribeiro"). */
  rotuloDaLinha: (linha: T) => string;
  /** Como o registro se chama: { singular: "registro", plural: "registros", feminino?: false }. */
  item?: { singular: string; plural: string; feminino?: boolean };

  /* Topo */
  titulo?: string;
  descricao?: React.ReactNode;
  /** Nível do título (padrão 2). */
  nivel?: 2 | 3 | 4;
  /** Ação do cabeçalho, à direita do título (um botão cheio no máximo). */
  acaoDoCabecalho?: React.ReactNode;
  /** Legenda da tabela para leitores de tela (padrão: o título). */
  legenda?: string;

  /* Abas */
  abas?: AbaDaTabelaMestre<T>[];
  abaInicial?: string;

  /* Busca, filtros e colunas (dentro da aba) */
  /** Texto em que a busca procura (sem isto, não há busca). */
  buscarEm?: (linha: T) => string;
  textoDaBusca?: string;
  filtros?: FiltroDaTabelaMestre<T>[];
  /**
   * Onde os filtros abrem: "menu" (padrão, o menu com caixas, para poucos filtros) ou "painel" (o painel lateral do DS,
   * com o cabeçalho em degradê, para muitos filtros ou várias dimensões ao mesmo tempo). No painel, cada filtro é uma
   * sanfona; o título mostra quantas opções estão marcadas; a lista se atualiza na hora.
   */
  filtrosEm?: "menu" | "painel";
  /**
   * Aviso dentro da tabela, entre as abas e a busca. Texto que só explica a aba: Nota com borda. Algo que acontece
   * (uma importação em andamento, dados atrasados, um erro): Alert do DS. Pode depender da aba: (aba) => aviso.
   * Fica com respiro em cima e embaixo.
   */
  aviso?: React.ReactNode | ((aba: string) => React.ReactNode);
  /** Mostra o menu Colunas (mostrar ou esconder colunas que não são a principal). */
  escolherColunas?: boolean;

  /* Seleção, ações e linhas */
  /** Caixas de seleção e barra de ações em lote. */
  selecionavel?: boolean;
  acoesEmLote?: AcaoEmLoteDaTabela<T>[];
  /** Ações a mais no menu de cada linha (entre Editar e Excluir). */
  acoesDaLinha?: (linha: T) => OpcaoDeAcao[];
  /** Editar no painel lateral: o formulário, a validação e o salvar. */
  edicao?: {
    formulario: (ctx: { rascunho: T; mudar: (parcial: Partial<T>) => void; erros: Record<string, string> }) => React.ReactNode;
    validar?: (rascunho: T) => Record<string, string> | null;
    onSalvar: (linha: T) => void | Promise<void>;
    /** Texto de apoio no topo do painel. */
    descricao?: string;
  };
  /** Excluir (pela linha e em lote): confirmação, aviso e Desfazer. */
  exclusao?: {
    onExcluir: (linhas: T[]) => void;
    /** Com isto, o aviso oferece Desfazer. */
    onDesfazer?: (linhas: T[]) => void;
    /** Pede confirmação antes de excluir (padrão: sim). */
    confirmar?: boolean;
  };
  /**
   * Linhas que abrem (acordeão): o conteúdo dos detalhes (null = a linha não abre). Tocar na linha também abre. Recebe
   * as colunas que não aparecem (`ocultas`): mostre só elas e o que for a mais, nunca o que já está na linha.
   */
  expandir?: (linha: T, contexto: { ocultas: ColunaDaTabelaMestre<T>[] }) => React.ReactNode;
  /** Tocar na linha leva à página do item (com a seta no fim da linha para o teclado). Nunca junto com `expandir`. */
  abrirLinha?: (linha: T) => void;
  /** Linha de totais no fim (rótulo na coluna principal; células pelo id da coluna). */
  linhaDeTotal?: { rotulo: string; celulas: Partial<Record<string, React.ReactNode>> };
  /** Uma linha com botão no fim da tabela, na largura toda (por exemplo, "Adicionar registro"). */
  ultimaLinha?: React.ReactNode;
  /**
   * Lista longa, modelo A: onde fica o balão das ações em lote. "no-topo" (padrão): logo acima da tabela, rola com ela.
   * "acompanha": fica preso no alto da tela enquanto a página rola pela tabela, sempre à vista.
   */
  balaoDasAcoes?: "no-topo" | "acompanha";
  /** Com balaoDasAcoes="acompanha": a distância do alto da tela, em px (a altura de um cabeçalho fixo da página). */
  distanciaDoTopo?: number;
  /**
   * Lista longa, modelo B: altura máxima da área das linhas, em px. Com ela, as linhas rolam dentro da tabela; os
   * títulos das colunas ficam presos no alto da área e o balão das ações fica parado acima. É o modelo do
   * carregamento infinito (paginar="infinito").
   */
  alturaMaxima?: number;
  /**
   * As ordens do botão Ordenar do celular, com rótulos claros ("Valor (maior primeiro)"). Sem isto, cada coluna que
   * ordena vira duas opções: "<coluna> (crescente)" e "<coluna> (decrescente)".
   */
  opcoesDeOrdem?: { id: string; rotulo: string; ordem: OrdemDaTabela }[];
  /** Mostra o total de registros em cima (padrão: sim). Desligue só em tabelas de leitura de números (resumos). */
  mostrarTotal?: boolean;
  /** Uma linha só em cada célula, com reticências e dica (padrão: sim). Uma coluna pode pedir truncar: false. */
  umaLinha?: boolean;
  /**
   * A linha que é "a atual" para quem está olhando (por exemplo, a própria pessoa numa lista de equipe, ou o plano que a
   * conta usa hoje): fica no rosa do selecionado, sem caixa marcada, e os leitores de tela ouvem "atual". Pela chave.
   */
  linhaAtual?: string;
  /** No celular, quantas informações ficam à vista em cada registro (padrão 1: só a principal); as outras aparecem quando a sanfona do registro abre. */
  camposNoCelular?: number;

  /* Modo e rodapé */
  /** Só leitura: sem seleção, sem ações de linha, sem editar e excluir. */
  somenteLeitura?: boolean;
  /** Botões do rodapé (AcoesDoCard): no somente leitura ou na prévia (por exemplo, "Ver todos"). */
  rodape?: React.ReactNode;

  /* Paginação */
  /**
   * true (padrão): páginas e "Por página". false: só as primeiras `porPagina` linhas (prévia, com Ver todos no rodapé).
   * "mais": as primeiras linhas e o botão "Mostrar mais" na última linha da tabela.
   * "infinito": carregamento infinito; ao chegar ao fim das linhas, as próximas `porPagina` entram sozinhas. Use com
   * `alturaMaxima` (as linhas rolam dentro da tabela, com os títulos das colunas presos).
   */
  paginar?: boolean | "mais" | "infinito";
  porPagina?: number;
  /** Opções do "Por página" (padrão 10, 25 e 50); vazio esconde o seletor. */
  opcoesPorPagina?: number[];

  /* Estados e aparência */
  carregando?: boolean;
  /** Estado "ainda não há registros" (sem nenhuma linha): título, texto e ação. */
  vazio?: { titulo?: string; descricao?: string; acao?: React.ReactNode };
  densidade?: "confortavel" | "compacta";
  /** Largura da própria tabela abaixo da qual cada linha vira um bloco (lista). */
  larguraDaLista?: number;
  ordemInicial?: OrdemDaTabela;
  textos?: Partial<TextosDaTabelaMestre>;
  className?: string;
};

/** Respiro dos lados do card, o mesmo em todas as faixas (título, abas, ferramentas, tabela e rodapé). */
const LADOS = "px-4 @3xl:px-8";

type EstadoDaAba = { busca: string; filtros: Record<string, string[]>; pagina: number };
const estadoInicial = (): EstadoDaAba => ({ busca: "", filtros: {}, pagina: 1 });

/** Páginas mostradas: todas quando são poucas; senão a primeira, a atual com as vizinhas e a última, com reticências. */
function paginasVisiveis(atual: number, total: number, estreita: boolean): (number | "…")[] {
  const limite = estreita ? 5 : 7;
  if (total <= limite) return Array.from({ length: total }, (_, i) => i + 1);
  const vizinhas = estreita ? 0 : 1;
  const set = new Set<number>([1, total]);
  for (let p = atual - vizinhas; p <= atual + vizinhas; p++) if (p >= 1 && p <= total) set.add(p);
  if (!estreita && atual <= 3) [2, 3, 4].forEach((p) => set.add(p));
  if (!estreita && atual >= total - 2) [total - 3, total - 2, total - 1].forEach((p) => set.add(p));
  const ordenadas = [...set].sort((a, b) => a - b);
  const saida: (number | "…")[] = [];
  ordenadas.forEach((p, i) => {
    if (i > 0 && p - ordenadas[i - 1]! > 1) saida.push("…");
    saida.push(p);
  });
  return saida;
}

/**
 * Ações da linha: o botão só de ícone (3 pontinhos, sem borda) da tabela de dados do DS, com o nome numa dica. Ele abre
 * a janela de ações do DS (JanelaDeAcoes, a mesma dos três pontinhos do cabeçalho da página): centralizada no tablet e
 * no computador, folha presa à base no celular. O título da janela é o nome do registro; Excluir fica por último, em
 * vermelho, depois de uma linha. O foco volta para os três pontinhos quando a janela fecha.
 */
function MenuDaLinha({ rotulo, titulo, opcoes }: { rotulo: string; titulo: string; opcoes: OpcaoDeAcao[] }) {
  const [aberta, setAberta] = React.useState(false);
  const botao = React.useRef<HTMLButtonElement>(null);
  return (
    <>
      <Dica texto={rotulo} abrirNoToque={false}>
        <Button
          ref={botao}
          type="button"
          variant="ghost"
          size="icon"
          aria-label={rotulo}
          aria-haspopup="dialog"
          aria-expanded={aberta}
          onClick={() => setAberta(true)}
          className="text-muted-foreground hover:text-foreground"
        >
          <MoreVertical aria-hidden />
        </Button>
      </Dica>
      <JanelaDeAcoes
        aberta={aberta}
        onAbertaChange={setAberta}
        titulo={titulo}
        descricao={rotulo}
        gatilho={botao}
        acoes={opcoes.map((o) => ({ rotulo: o.rotulo, icone: o.icone, onSelect: o.onSelect, href: o.href, destrutiva: o.destrutiva, desabilitada: o.desabilitada }))}
      />
    </>
  );
}

function valorDeOrdem<T>(c: ColunaDaTabela<T>, l: T): string | number {
  if (c.valorParaOrdenar) return c.valorParaOrdenar(l);
  const x = c.celula(l);
  return typeof x === "string" || typeof x === "number" ? x : "";
}

export function TabelaMestre<T>({
  linhas,
  colunas,
  chave,
  rotuloDaLinha,
  item = { singular: "registro", plural: "registros" },
  titulo,
  descricao,
  nivel = 2,
  acaoDoCabecalho,
  legenda,
  abas,
  abaInicial,
  buscarEm,
  textoDaBusca,
  filtros,
  escolherColunas = false,
  filtrosEm = "menu",
  aviso,
  selecionavel = false,
  acoesEmLote,
  acoesDaLinha,
  edicao,
  exclusao,
  expandir,
  abrirLinha,
  linhaDeTotal,
  ultimaLinha,
  umaLinha = true,
  linhaAtual,
  camposNoCelular = 1,
  mostrarTotal = true,
  opcoesDeOrdem,
  balaoDasAcoes = "no-topo",
  distanciaDoTopo = 0,
  alturaMaxima,
  somenteLeitura = false,
  rodape,
  paginar = true,
  porPagina: porPaginaInicial = 10,
  opcoesPorPagina = [10, 25, 50],
  carregando = false,
  vazio,
  densidade = "confortavel",
  larguraDaLista,
  ordemInicial,
  textos,
  className,
}: TabelaMestreProps<T>) {
  const tx = { ...TEXTOS_DA_TABELA_MESTRE, ...textos };
  const idBase = React.useId();
  const Titulo = `h${nivel}` as React.ElementType;
  const leitura = somenteLeitura;
  const podeSelecionar = selecionavel && !leitura;
  const comEdicao = !!edicao && !leitura;
  const comExclusao = !!exclusao && !leitura;

  // Aba atual e o estado de cada aba (busca, filtros e página ficam dentro da aba).
  const [aba, setAba] = React.useState<string>(abaInicial ?? abas?.[0]?.valor ?? "");
  const [estados, setEstados] = React.useState<Record<string, EstadoDaAba>>({});
  const estado = estados[aba] ?? estadoInicial();
  const mudarEstado = (parcial: Partial<EstadoDaAba>) => setEstados((e) => ({ ...e, [aba]: { ...(e[aba] ?? estadoInicial()), ...parcial } }));

  const [porPagina, setPorPagina] = React.useState(porPaginaInicial);
  const [ordem, setOrdem] = React.useState<OrdemDaTabela | undefined>(ordemInicial);
  const [ocultas, setOcultas] = React.useState<Set<string>>(() => new Set(colunas.filter((c) => c.oculta).map((c) => c.id)));
  const [selecionadas, setSelecionadas] = React.useState<Set<string>>(() => new Set());
  const [paraExcluir, setParaExcluir] = React.useState<T[] | null>(null);
  const [editando, setEditando] = React.useState<T | null>(null);
  const [rascunho, setRascunho] = React.useState<T | null>(null);
  const [erros, setErros] = React.useState<Record<string, string>>({});
  const [salvando, setSalvando] = React.useState(false);
  const statusRef = React.useRef<HTMLParagraphElement>(null);

  // A seleção vale para o que está na tela: troca de aba, busca ou filtro limpa a seleção.
  const limparSelecao = () => setSelecionadas(new Set());

  // 1) Linhas da aba; 2) busca e filtros; 3) ordem; 4) página.
  const abaAtual = abas?.find((a) => a.valor === aba);
  const daAba = React.useMemo(() => (abaAtual?.filtro ? linhas.filter(abaAtual.filtro) : linhas), [linhas, abaAtual]);
  const termo = estado.busca.trim().toLocaleLowerCase("pt-BR");
  const filtrosAtivos = Object.entries(estado.filtros).filter(([, v]) => v.length > 0);
  const filtradas = React.useMemo(() => {
    return daAba.filter((l) => {
      if (termo && buscarEm && !buscarEm(l).toLocaleLowerCase("pt-BR").includes(termo)) return false;
      for (const [id, valores] of filtrosAtivos) {
        const f = filtros?.find((x) => x.id === id);
        if (!f) continue;
        const v = f.valorDe(l);
        const lista = Array.isArray(v) ? v : [v];
        if (!valores.some((x) => lista.includes(x))) return false;
      }
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [daAba, termo, buscarEm, JSON.stringify(estado.filtros), filtros]);
  const ordenadas = React.useMemo(() => {
    if (!ordem) return filtradas;
    const col = colunas.find((c) => c.id === ordem.coluna);
    if (!col) return filtradas;
    return [...filtradas].sort((a, b) => {
      const x = valorDeOrdem(col, a), y = valorDeOrdem(col, b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "pt-BR", { numeric: true });
      return ordem.direcao === "asc" ? r : -r;
    });
  }, [filtradas, ordem, colunas]);

  const filtrado = termo.length > 0 || filtrosAtivos.length > 0;
  const maisNoFim = paginar === "mais" || paginar === "infinito";
  const infinito = paginar === "infinito";
  const totalDePaginas = paginar ? Math.max(1, Math.ceil(ordenadas.length / porPagina)) : 1;
  const pagina = Math.min(estado.pagina, totalDePaginas);
  // "Mostrar mais": a página vira quantos blocos já apareceram (a lista cresce, não troca).
  const inicio = maisNoFim ? 0 : (pagina - 1) * porPagina;
  const daPagina = ordenadas.slice(inicio, maisNoFim ? pagina * porPagina : inicio + porPagina);

  // Tocar na linha: abre os detalhes OU leva à página do item (nunca os dois; com `expandir`, vale o acordeão).
  const [expandidas, setExpandidas] = React.useState<Set<string>>(() => new Set());
  const alternarLinha = (l: T) => setExpandidas((s) => { const n = new Set(s); const id = chave(l); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const aoTocar = expandir ? alternarLinha : abrirLinha;

  // A seleção da página é somada à das outras páginas (a caixa "selecionar todas" do cabeçalho marca só a página).
  const mudarSelecaoDaPagina = (nova: Set<string>) => {
    const n = new Set(selecionadas);
    daPagina.forEach((l) => n.delete(chave(l)));
    nova.forEach((id) => n.add(id));
    setSelecionadas(n);
  };
  const linhasSelecionadas = ordenadas.filter((l) => selecionadas.has(chave(l)));
  const paginaInteiraMarcada = daPagina.length > 0 && daPagina.every((l) => selecionadas.has(chave(l)));

  // Excluir: confirmação (opcional), aviso e Desfazer.
  const excluirAgora = (alvo: T[]) => {
    if (!exclusao) return;
    exclusao.onExcluir(alvo);
    setSelecionadas((s) => {
      const n = new Set(s);
      alvo.forEach((l) => n.delete(chave(l)));
      return n;
    });
    const nome = alvo.length === 1 ? rotuloDaLinha(alvo[0]!) : "";
    toast(tx.excluidos(alvo.length, nome, item.singular, item.plural), exclusao.onDesfazer
      ? { action: { label: tx.desfazer, onClick: () => { exclusao.onDesfazer?.(alvo); toast.success(tx.restaurados(alvo.length, item.singular, item.plural)); } } }
      : undefined);
    // O foco vai para a contagem (a linha excluída sumiu e o botão que abriu o menu também).
    requestAnimationFrame(() => statusRef.current?.focus());
  };
  const pedirExclusao = (alvo: T[]) => {
    if (exclusao?.confirmar === false) excluirAgora(alvo);
    else setParaExcluir(alvo);
  };

  // Editar: painel lateral com um rascunho; Salvar valida, chama onSalvar e avisa.
  const abrirEdicao = (l: T) => {
    // Os avisos anteriores saem: o painel ocupa o canto onde eles aparecem e não pode ficar coberto.
    toast.dismiss();
    setErros({});
    setRascunho({ ...l });
    setEditando(l);
  };
  const salvar = async () => {
    if (!edicao || !rascunho) return;
    const e = edicao.validar?.(rascunho) ?? null;
    if (e && Object.keys(e).length) { setErros(e); return; }
    setSalvando(true);
    try {
      await edicao.onSalvar(rascunho);
      setEditando(null);
      toast.success(tx.alteracoesSalvas);
    } finally {
      setSalvando(false);
    }
  };

  const opcoesDaLinha = (l: T): OpcaoDeAcao[] => [
    ...(comEdicao ? [{ rotulo: tx.editar, icone: <Pencil aria-hidden />, onSelect: () => window.setTimeout(() => abrirEdicao(l), 0) }] : []),
    ...(acoesDaLinha ? acoesDaLinha(l) : []),
    ...(comExclusao ? [{ rotulo: tx.excluir, icone: <Trash2 aria-hidden />, destrutiva: true, onSelect: () => window.setTimeout(() => pedirExclusao([l]), 0) }] : []),
  ];
  const temAcoesDaLinha = !leitura && (comEdicao || comExclusao || !!acoesDaLinha);

  const colunasMostradas = colunas.filter((c) => c.principal || !ocultas.has(c.id));
  const mudarFiltro = (id: string, valor: string, marcado: boolean) => {
    const atual = estado.filtros[id] ?? [];
    const novo = marcado ? [...atual, valor] : atual.filter((x) => x !== valor);
    mudarEstado({ filtros: { ...estado.filtros, [id]: novo }, pagina: 1 });
    limparSelecao();
  };
  const limparFiltros = () => { mudarEstado({ filtros: {}, busca: "", pagina: 1 }); limparSelecao(); };
  const quantosFiltros = filtrosAtivos.reduce((a, [, v]) => a + v.length, 0);

  // Ordenar no celular: as opções (as que vieram ou duas por coluna que ordena) e a folha que sobe da base.
  const ordens = opcoesDeOrdem ?? colunas.filter((c) => c.ordenavel).flatMap((c) => [
    { id: `${c.id}-asc`, rotulo: `${c.titulo} (${tx.crescente})`, ordem: { coluna: c.id, direcao: "asc" as const } },
    { id: `${c.id}-desc`, rotulo: `${c.titulo} (${tx.decrescente})`, ordem: { coluna: c.id, direcao: "desc" as const } },
  ]);
  const [folhaDeOrdem, setFolhaDeOrdem] = React.useState(false);
  const [painelDeFiltros, setPainelDeFiltros] = React.useState(false);
  const ordemAtualId = ordem ? ordens.find((o) => o.ordem.coluna === ordem.coluna && o.ordem.direcao === ordem.direcao)?.id : undefined;
  const ferramentasLigadas = !!(buscarEm || (filtros && filtros.length > 0) || escolherColunas || ordens.length > 0);
  const comAbrir = !!abrirLinha && !expandir;
  const ferramentas = ferramentasLigadas && !carregando && linhas.length > 0;

  const conteudoDoBotaoFiltros = (
    <>
      <SlidersHorizontal aria-hidden /> {tx.filtros}
      {quantosFiltros > 0 && <Badge className="tabular-nums">{quantosFiltros}<span className="sr-only"> {tx.filtrosAtivos}</span></Badge>}
    </>
  );
  const botaoFiltros = filtros && filtros.length > 0 && (filtrosEm === "painel" ? (
    <Button type="button" variant="link" size="sm" onClick={() => setPainelDeFiltros(true)} aria-haspopup="dialog">
      {conteudoDoBotaoFiltros}
    </Button>
  ) : (    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="link" size="sm">
          <SlidersHorizontal aria-hidden /> {tx.filtros}
          {quantosFiltros > 0 && <Badge className="tabular-nums">{quantosFiltros}<span className="sr-only"> {tx.filtrosAtivos}</span></Badge>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        {filtros.map((f, i) => (
          <React.Fragment key={f.id}>
            {i > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel>{f.rotulo}</DropdownMenuLabel>
            {f.opcoes.map((o) => (
              <DropdownMenuCheckboxItem
                key={o.valor}
                checked={(estado.filtros[f.id] ?? []).includes(o.valor)}
                onCheckedChange={(v) => mudarFiltro(f.id, o.valor, v === true)}
                onSelect={(e) => e.preventDefault()}
                className="toque:min-h-11"
              >
                {o.rotulo}
              </DropdownMenuCheckboxItem>
            ))}
          </React.Fragment>
        ))}
        {quantosFiltros > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={limparFiltros} className="toque:min-h-11">{tx.limparFiltros}</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  ));
  const botaoOrdenar = ordens.length > 0 && (
    <Button type="button" variant="link" size="sm" onClick={() => setFolhaDeOrdem(true)} aria-haspopup="dialog">
      <ArrowUpDown aria-hidden /> {tx.ordenar}
    </Button>
  );

  const botaoColunas = escolherColunas && (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="link" size="sm"><Columns3 aria-hidden /> {tx.colunas}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>{tx.colunasQueAparecem}</DropdownMenuLabel>
        {colunas.filter((c) => !c.principal).map((c) => (
          <DropdownMenuCheckboxItem
            key={c.id}
            checked={!ocultas.has(c.id)}
            onCheckedChange={(v) => setOcultas((o) => { const n = new Set(o); if (v === true) n.delete(c.id); else n.add(c.id); return n; })}
            onSelect={(e) => e.preventDefault()}
            className="toque:min-h-11"
          >
            {c.titulo}
          </DropdownMenuCheckboxItem>
        ))}
        {ocultas.size > 0 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => setOcultas(new Set())} className="toque:min-h-11">{tx.mostrarTodasAsColunas}</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const chipsDosFiltros = filtrosAtivos.length > 0 && (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={tx.filtrosAtivos}>
      {filtrosAtivos.flatMap(([id, valores]) => {
        const f = filtros?.find((x) => x.id === id);
        return valores.map((v) => {
          const r = f?.opcoes.find((o) => o.valor === v)?.rotulo ?? v;
          return (
            <ChipFiltravel key={id + v} ativo onAtivoChange={() => mudarFiltro(id, v, false)} aria-label={`${tx.tirarFiltro} ${f?.rotulo ?? ""}: ${r}`}>
              {r}
            </ChipFiltravel>
          );
        });
      })}
      <Button type="button" variant="link" size="sm" className="px-1" onClick={limparFiltros}>{tx.limparFiltros}</Button>
    </div>
  );

  // Contagem (antes e depois dos filtros): à esquerda da busca, em destaque.
  // Na prévia sem ferramentas (paginar={false}), o total fica só no rodapé ("1–4 de 48"), sem repetir em cima.
  const previa = !paginar && !ferramentasLigadas;
  const contagem = mostrarTotal && !carregando && linhas.length > 0 && !(previa && ordenadas.length > daPagina.length) && (
    <p
      ref={statusRef}
      tabIndex={-1}
      aria-live="polite"
      data-slot="tabela-mestre-contagem"
      className="m-0 rounded-sm text-body font-semibold tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {tx.contagem(ordenadas.length, daAba.length, filtrado, item.singular, item.plural)}
    </p>
  );
  // Com seleção: o balão das ações em lote, com a seta apontando para a caixa "selecionar todas".
  const balao = podeSelecionar && selecionadas.size > 0 && (
    <div
      className={cn(LADOS, "pb-4 pt-1", balaoDasAcoes === "acompanha" && "sticky z-20")}
      style={balaoDasAcoes === "acompanha" ? { top: distanciaDoTopo } : undefined}
      data-slot="tabela-mestre-lote"
    >
      <BalaoDeAcoesEmLote
        seta={26}
        selecionados={selecionadas.size}
        onLimpar={limparSelecao}
        itemNoSingular={item.singular}
        itemNoPlural={item.plural}
        selecionadaNoFeminino={item.feminino}
        rotuloLimpar={tx.limparSelecao}
        rotuloDaRegiao={`${tx.acoesEmLote}${titulo ? `: ${titulo}` : ""}`}
        acoes={[
          ...(acoesEmLote ?? []).map((a) => ({
            rotulo: a.rotulo,
            icone: a.icone ?? null,
            onClick: a.onAcionar ? () => a.onAcionar?.(linhasSelecionadas) : undefined,
            opcoes: a.opcoes,
            tituloDasOpcoes: a.tituloDasOpcoes,
            onEscolher: a.onEscolher ? (v: string) => a.onEscolher?.(linhasSelecionadas, v) : undefined,
          })),
          ...(comExclusao ? [{ rotulo: tx.excluir, icone: <Trash2 aria-hidden />, destrutiva: true, onClick: () => pedirExclusao(linhasSelecionadas) }] : []),
        ]}
      >
        {paginaInteiraMarcada && selecionadas.size < ordenadas.length && (
          <Button type="button" variant="link" size="sm" className="h-auto px-0 font-semibold" onClick={() => setSelecionadas(new Set(ordenadas.map(chave)))}>
            {tx.selecionarTodosOs(ordenadas.length, item.plural)}
          </Button>
        )}
      </BalaoDeAcoesEmLote>
    </div>
  );
  // "Mostrar mais": o botão na última linha da tabela.
  const restantes = ordenadas.length - daPagina.length;
  const linhaDoMais = maisNoFim && restantes > 0 && (infinito ? (
    // Carregamento infinito: a última linha diz quantas já apareceram; quando ela aparece na tela, as próximas entram.
    <p className="m-0 py-1 text-body-sm tabular-nums text-muted-foreground" role="status" data-slot="tabela-mestre-carregando-mais">
      {tx.mostrando(daPagina.length, ordenadas.length)} · {tx.carregandoMais}
    </p>
  ) : (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <span className="text-body-sm tabular-nums text-muted-foreground">{tx.mostrando(daPagina.length, ordenadas.length)}</span>
      <Button type="button" variant="ghost" size="sm" onClick={() => mudarEstado({ pagina: pagina + 1 })}>
        {tx.mostrarMais(Math.min(porPagina, restantes), restantes, item.plural)} <ChevronDown aria-hidden />
      </Button>
    </div>
  ));

  // Carregamento infinito: observa a última linha (dentro da área que rola, ou na página) e traz as próximas.
  const areaRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!infinito || restantes <= 0 || typeof IntersectionObserver === "undefined") return;
    const raiz = alturaMaxima ? areaRef.current : null;
    const alvo = areaRef.current?.querySelector("[data-slot=tabela-mestre-carregando-mais]");
    if (!alvo) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) mudarEstado({ pagina: pagina + 1 }); }, { root: raiz, rootMargin: "0px 0px 120px 0px" });
    io.observe(alvo);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [infinito, restantes, pagina, alturaMaxima, aba]);

  const [estreita, setEstreita] = React.useState(false);
  const caixaRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const el = caixaRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setEstreita(e!.contentRect.width < 480));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const irPara = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    mudarEstado({ pagina: Math.min(Math.max(1, p), totalDePaginas) });
  };

  const avisoDaAba = typeof aviso === "function" ? aviso(aba) : aviso;
  const corpo = (
    <>
      {avisoDaAba && (
        // O aviso da tabela: com respiro em cima (longe das abas) e embaixo (longe da busca e das linhas).
        <div data-slot="tabela-mestre-aviso" className={cn(LADOS, "pt-4", !ferramentas && "pb-4")}>{avisoDaAba}</div>
      )}
      {ferramentas ? (
        <div className={LADOS}>
        <BarraDeFerramentasDaTabela
          className="border-y-0 [&>div]:px-0"
          inicio={contagem || undefined}
          busca={buscarEm && (
            <CampoDeBusca
              id={`${idBase}-busca-${aba}`}
              rotulo={tx.buscar}
              placeholder={textoDaBusca}
              valor={estado.busca}
              onValorChange={(v) => { mudarEstado({ busca: v, pagina: 1 }); limparSelecao(); }}
            />
          )}
          filtrosAtivos={chipsDosFiltros || undefined}
        >
          {(botaoFiltros || botaoColunas || botaoOrdenar) && (
            // Filtros, Colunas e Ordenar: links do DS, separados por divisórias verticais finas (Ordenar só no celular).
            <div data-slot="tabela-mestre-ferramentas" className="flex flex-wrap items-center gap-x-1">
              {[
                { chave: "filtros", no: botaoFiltros, celular: false },
                { chave: "colunas", no: botaoColunas, celular: false },
                { chave: "ordenar", no: botaoOrdenar, celular: true },
              ].filter((b) => b.no).map((b, i) => (
                <div key={b.chave} className={cn("flex items-center gap-x-1", b.celular && "sm:hidden")}>
                  {i > 0 && <Separator orientation="vertical" className="h-5 data-[orientation=vertical]:h-5" />}
                  {b.no}
                </div>
              ))}
            </div>
          )}
        </BarraDeFerramentasDaTabela>
        </div>
      ) : contagem ? (
        <div className={cn(LADOS, "py-4")}>{contagem}</div>
      ) : null}
      {!carregando && ordenadas.length > 0 && balao}

      {carregando ? (
        <div role="status" aria-busy="true" data-slot="tabela-mestre-carregando" className={cn(LADOS, "divide-y divide-border/60 pb-2")}>
          <span className="sr-only">{tx.carregando}</span>
          {Array.from({ length: Math.min(porPagina, 5) }, (_, i) => (
            <div key={i} aria-hidden className="flex items-center gap-4 px-4 py-4">
              {podeSelecionar && <Skeleton className="size-5 shrink-0 rounded-sm" />}
              <Skeleton className="h-4 min-w-0 flex-1" />
              <Skeleton className="hidden h-4 w-24 @xl:block" />
              <Skeleton className="hidden h-4 w-20 @3xl:block" />
              <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
            </div>
          ))}
        </div>
      ) : linhas.length === 0 ? (
        <div className={cn(LADOS, "py-10")}>
          <EstadoVazio icone={<Inbox aria-hidden />} titulo={vazio?.titulo ?? tx.vazioTitulo} descricao={vazio?.descricao ?? tx.vazioTexto} acoes={vazio?.acao} nivel={Math.min(nivel + 1, 4) as 3 | 4} />
        </div>
      ) : ordenadas.length === 0 ? (
        <div className={cn(LADOS, "py-10")}>
          <EstadoVazio
            icone={<SearchX aria-hidden />}
            titulo={tx.semResultadoTitulo}
            descricao={tx.semResultadoTexto}
            nivel={Math.min(nivel + 1, 4) as 3 | 4}
            acoes={filtrado ? <Button type="button" variant="outline" onClick={limparFiltros}>{tx.limparFiltros}</Button> : undefined}
          />
        </div>
      ) : (
        <div className={LADOS}>
        <div
          ref={areaRef}
          data-slot="tabela-mestre-area-das-linhas"
          className={cn(alturaMaxima && "overflow-y-auto overscroll-contain rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
          style={alturaMaxima ? { maxHeight: alturaMaxima } : undefined}
          tabIndex={alturaMaxima ? 0 : undefined}
          role={alturaMaxima ? "region" : undefined}
          aria-label={alturaMaxima ? `${tx.linhasDe} ${legenda ?? titulo ?? item.plural}` : undefined}
        >
        <TabelaAdaptavel
          moldura="nenhuma"
          aparencia="limpa"
          cabecalhoFixo={!!alturaMaxima}
          distribuir
          colunas={colunasMostradas}
          linhas={daPagina}
          chave={chave}
          legenda={legenda ?? titulo ?? item.plural}
          rotuloDaLinha={rotuloDaLinha}
          selecionadas={podeSelecionar ? selecionadas : undefined}
          onSelecionadasChange={podeSelecionar ? mudarSelecaoDaPagina : undefined}
          ordem={ordem}
          onOrdenar={(o) => { setOrdem(o); mudarEstado({ pagina: 1 }); }}
          acoes={temAcoesDaLinha || comAbrir ? (l) => (
            <span className="inline-flex items-center justify-end gap-1">
              {temAcoesDaLinha && <MenuDaLinha rotulo={`${tx.acoesDe} ${rotuloDaLinha(l)}`} titulo={rotuloDaLinha(l)} opcoes={opcoesDaLinha(l)} />}
              {comAbrir && (
                <Button type="button" variant="ghost" size="icon" aria-label={`${tx.abrir} ${rotuloDaLinha(l)}`} onClick={() => abrirLinha?.(l)} className="text-muted-foreground hover:text-foreground">
                  <ChevronRight aria-hidden />
                </Button>
              )}
            </span>
          ) : undefined}
          larguraDasAcoes={(temAcoesDaLinha ? 60 : 16) + (comAbrir ? 44 : 0)}
          expandir={expandir ? (l, ctx) => expandir(l, { ocultas: [...colunas.filter((c) => !c.principal && ocultas.has(c.id)), ...ctx.ocultas] }) : undefined}
          expandidas={expandidas}
          onExpandidasChange={setExpandidas}
          onLinhaClick={aoTocar}
          umaLinha={umaLinha}
          linhaAtual={linhaAtual}
          camposNoCelular={camposNoCelular}
          linhaDeTotal={linhaDeTotal}
          ultimaLinha={linhaDoMais || ultimaLinha || undefined}
          densidade={densidade}
          larguraDaLista={larguraDaLista}
          textos={{ selecionarTodas: tx.selecionarTodas, selecionar: tx.selecionar, verDetalhes: tx.verDetalhes, esconderDetalhes: tx.esconderDetalhes, detalhes: tx.detalhes, foraDaTela: tx.foraDaTela }}
        />
        </div>
        </div>
      )}

      {/* Rodapé: intervalo, "Por página" e páginas; ou a prévia com o rodapé (por exemplo, "Ver todos"). */}
      {!carregando && ordenadas.length > 0 && paginar === true && (ordenadas.length > Math.min(...(opcoesPorPagina.length ? opcoesPorPagina : [porPagina])) || totalDePaginas > 1) && (
        // Três partes: o intervalo à esquerda, o "Por página" no meio e as páginas à direita (no celular, uma embaixo da outra).
        <div data-slot="tabela-mestre-paginacao" className={cn(LADOS, "pb-5")}>
          <div className="flex flex-col gap-3 border-t border-border/60 pt-4 @2xl:grid @2xl:grid-cols-[1fr_auto_1fr] @2xl:items-center @2xl:gap-6">
            <p className="m-0 text-body-sm tabular-nums text-foreground">{tx.intervalo(inicio + 1, inicio + daPagina.length, ordenadas.length)}</p>
            {opcoesPorPagina.length > 0 ? (
              <div className="flex items-center gap-2">
                <span id={`${idBase}-por-pagina`} className="text-body-sm text-foreground">{tx.porPagina}:</span>
                <Select value={String(porPagina)} onValueChange={(v) => { setPorPagina(Number(v)); setEstados((e) => Object.fromEntries(Object.entries(e).map(([k, x]) => [k, { ...x, pagina: 1 }]))); }}>
                  <SelectTrigger aria-labelledby={`${idBase}-por-pagina`} className="w-20 tabular-nums"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {opcoesPorPagina.map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            ) : <span aria-hidden />}
          {totalDePaginas > 1 ? (
            <Pagination aria-label={titulo ? `${tx.paginacao}: ${titulo}` : tx.paginacao} className="mx-0 w-auto justify-start @2xl:justify-end">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" onClick={irPara(pagina - 1)} aria-disabled={pagina === 1 || undefined} className={cn(pagina === 1 && "pointer-events-none opacity-50")} />
                </PaginationItem>
                {paginasVisiveis(pagina, totalDePaginas, estreita).map((p, i) => (
                  <PaginationItem key={`${p}-${i}`}>
                    {p === "…" ? <PaginationEllipsis /> : (
                      <PaginationLink href="#" isActive={p === pagina} onClick={irPara(p)} aria-label={`${tx.pagina} ${p}`} className="tabular-nums">{p}</PaginationLink>
                    )}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext href="#" onClick={irPara(pagina + 1)} aria-disabled={pagina === totalDePaginas || undefined} className={cn(pagina === totalDePaginas && "pointer-events-none opacity-50")} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          ) : <span aria-hidden />}
          </div>
        </div>
      )}
      {!carregando && rodape && (
        <div data-slot="tabela-mestre-rodape" className={cn(LADOS, "pb-5")}><div className="border-t border-border/60 pt-4">
          <AcoesDoCard divisor={false} info={!paginar && ordenadas.length > daPagina.length ? <span className="tabular-nums">{tx.intervalo(1, daPagina.length, ordenadas.length)}</span> : undefined}>
            {rodape}
          </AcoesDoCard>
        </div></div>
      )}
    </>
  );

  return (
    <section
      ref={caixaRef}
      data-slot="tabela-mestre"
      data-somente-leitura={leitura || undefined}
      aria-labelledby={titulo ? `${idBase}-titulo` : undefined}
      aria-label={titulo ? undefined : legenda ?? item.plural}
      /* overflow-clip (e não hidden): corta nos cantos sem criar uma área de rolagem, então o balão pode ficar preso no alto. */
      className={cn("@container min-w-0 overflow-clip rounded-xl border border-border bg-card", className)}
    >
      {(titulo || descricao || acaoDoCabecalho) && (
        <div className={cn(LADOS, "flex flex-col gap-3 pb-4 pt-6 @xl:flex-row @xl:items-start @xl:justify-between @xl:gap-4 @3xl:pt-8")}>
          <div className="min-w-0 flex-1">
            {titulo && <Titulo id={`${idBase}-titulo`} className="m-0 text-h4 font-bold text-foreground">{titulo}</Titulo>}
            {descricao && <p className="m-0 mt-1 text-body-sm text-muted-foreground">{descricao}</p>}
          </div>
          {/* Celular: a ação embaixo do título, na largura toda (regra da ação nos cards). */}
          {acaoDoCabecalho && <div className="flex shrink-0 flex-col gap-2 @xl:flex-row @xl:items-center [&>*]:w-full @xl:[&>*]:w-auto">{acaoDoCabecalho}</div>}
        </div>
      )}

      {abas && abas.length > 0 ? (
        <>
          {/* Na tabela, as abas são sublinhadas (exceção da regra das abas): a linha delas fecha o topo da tabela. São as
              AbasDaPagina do DS: quando não cabem (no celular), deslizam para o lado, com a aba escolhida sempre à vista. */}
          <div className={cn(LADOS, !(titulo || descricao || acaoDoCabecalho) && "pt-4")}>
            <AbasDaPagina
              idBase={`${idBase}-abas`}
              distribuir
              rotulo={titulo ? `${titulo}: ${tx.filtros.toLocaleLowerCase("pt-BR")}` : tx.filtros}
              valor={aba}
              onChange={(v) => { setAba(v); limparSelecao(); }}
              abas={abas.map((a) => ({ valor: a.valor, rotulo: a.rotulo, quantidade: a.filtro ? linhas.filter(a.filtro).length : linhas.length }))}
            />
          </div>
          <div role="tabpanel" id={`${idBase}-abas-painel`} aria-labelledby={`${idBase}-abas-aba-${aba}`} className="focus-visible:outline-none">
            {corpo}
          </div>
        </>
      ) : (
        corpo
      )}

      {/* Ordenar no celular: a folha que sobe da base */}
      {ordens.length > 0 && (
        <FolhaDeOpcoes
          moldura="tela"
          titulo={tx.ordenarPor}
          aberta={folhaDeOrdem}
          onFechar={() => setFolhaDeOrdem(false)}
          selecionada={ordemAtualId}
          opcoes={ordens.map((o) => ({ id: o.id, titulo: o.rotulo }))}
          onEscolher={(o) => {
            const escolhida = ordens.find((x) => x.id === o.id);
            if (escolhida) { setOrdem(escolhida.ordem); mudarEstado({ pagina: 1 }); }
            setFolhaDeOrdem(false);
          }}
          textos={{ fechar: tx.cancelar }}
        />
      )}

      {/* Excluir: confirmação */}
      <AlertDialog open={paraExcluir !== null} onOpenChange={(v) => { if (!v) setParaExcluir(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {paraExcluir && tx.confirmarExclusao(paraExcluir.length, paraExcluir.length === 1 ? rotuloDaLinha(paraExcluir[0]!) : "", item.singular, item.plural)}
            </AlertDialogTitle>
            <AlertDialogDescription>{exclusao?.onDesfazer ? tx.explicacaoDaExclusao : ""}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tx.cancelar}</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => { const alvo = paraExcluir; setParaExcluir(null); if (alvo) excluirAgora(alvo); }}
            >
              {tx.excluir}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Filtros no painel lateral: cada filtro numa sanfona, com quantas opções estão marcadas no título. */}
      {filtros && filtros.length > 0 && filtrosEm === "painel" && (
        <SidePanel open={painelDeFiltros} onOpenChange={setPainelDeFiltros}>
          <SidePanelContent closeLabel={tx.fechar}>
            <SidePanelHeader title={tx.filtros} description={tx.filtrosDescricao} />
            <SidePanelBody>
              <Accordion type="multiple" defaultValue={filtros.filter((f) => (estado.filtros[f.id] ?? []).length > 0).map((f) => f.id).concat(filtros[0] ? [filtros[0].id] : [])} data-slot="tabela-mestre-painel-de-filtros" className="space-y-1">
                {filtros.map((f) => {
                  const marcados = (estado.filtros[f.id] ?? []).length;
                  return (
                    <AccordionItem key={f.id} value={f.id} className="border-b-0">
                      <AccordionTrigger className="py-3 hover:no-underline">
                        <span className="flex items-center gap-2">
                          {f.rotulo}
                          {marcados > 0 && <Badge className="tabular-nums" aria-label={tx.marcados(marcados)}>{fmt(marcados)}</Badge>}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-2">
                        <ul className="m-0 list-none p-0">
                          {f.opcoes.map((o) => {
                            const idDaOpcao = `${idBase}-filtro-${f.id}-${o.valor}`;
                            const marcado = (estado.filtros[f.id] ?? []).includes(o.valor);
                            return (
                              <li key={o.valor}>
                                <label htmlFor={idDaOpcao} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-1 text-body-sm text-foreground transition-colors hover:bg-muted">
                                  <Checkbox id={idDaOpcao} checked={marcado} onCheckedChange={(v) => mudarFiltro(f.id, o.valor, v === true)} />
                                  {o.rotulo}
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </SidePanelBody>
            <SidePanelActions className="flex gap-3">
              <Button type="button" variant="outline" className="flex-1" disabled={quantosFiltros === 0} onClick={limparFiltros}>{tx.limparFiltros}</Button>
              <Button type="button" className="flex-1" onClick={() => setPainelDeFiltros(false)}>{tx.verResultados(ordenadas.length, item.singular, item.plural)}</Button>
            </SidePanelActions>
          </SidePanelContent>
        </SidePanel>
      )}

      {/* Editar: painel lateral */}
      {comEdicao && (
        <SidePanel open={editando !== null} onOpenChange={(v) => { if (!v) setEditando(null); }}>
          <SidePanelContent closeLabel={tx.cancelar}>
            <SidePanelHeader eyebrow={tx.editar} title={editando ? rotuloDaLinha(editando) : ""} description={edicao?.descricao} />
            <SidePanelBody>
              <form
                id={`${idBase}-edicao`}
                noValidate
                onSubmit={(e) => { e.preventDefault(); void salvar(); }}
                className="space-y-5"
              >
                {rascunho && edicao?.formulario({ rascunho, mudar: (p) => setRascunho((r) => (r ? { ...r, ...p } : r)), erros })}
              </form>
            </SidePanelBody>
            <SidePanelActions>
              <Button type="submit" form={`${idBase}-edicao`} carregando={salvando} className="w-full">{tx.salvar}</Button>
            </SidePanelActions>
          </SidePanelContent>
        </SidePanel>
      )}
    </section>
  );
}

/**
 * CelulaCopiavel: um valor numa linha só (e-mail, link, código) com o botão de copiar ao lado. O texto cortado mostra o
 * valor inteiro numa dica; a dica do botão diz o que ele copia. Depois de copiar, o ícone vira um visto por 2 segundos e
 * o aviso "Copiado" é lido pelos leitores de tela. O botão é pequeno (28 px) e ganha 44 px de área no toque.
 */
export function CelulaCopiavel({ valor, rotulo = "Copiar", copiado = "Copiado", className }: { valor: string; rotulo?: string; copiado?: string; className?: string }) {
  const [ok, setOk] = React.useState(false);
  React.useEffect(() => {
    if (!ok) return;
    const t = window.setTimeout(() => setOk(false), 2000);
    return () => window.clearTimeout(t);
  }, [ok]);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(valor);
      setOk(true);
    } catch {
      setOk(false);
    }
  };
  return (
    <span data-slot="celula-copiavel" className={cn("flex min-w-0 items-center gap-1", className)}>
      <span className="min-w-0 flex-1"><TextoCortado>{valor}</TextoCortado></span>
      <Dica texto={ok ? copiado : `${rotulo}: ${valor}`} abrirNoToque={false}>
        <button
          type="button"
          data-alvo-compacto
          onClick={(e) => { e.stopPropagation(); void copiar(); }}
          aria-label={`${rotulo}: ${valor}`}
          className="relative inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring after:absolute after:-inset-2 after:content-[''] toque:after:-inset-2"
        >
          {ok ? <Check aria-hidden className="size-4 text-success-text" /> : <Copy aria-hidden className="size-4" />}
        </button>
      </Dica>
      <span className="sr-only" aria-live="polite">{ok ? copiado : ""}</span>
    </span>
  );
}
