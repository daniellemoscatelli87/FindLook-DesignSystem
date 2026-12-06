import React, { useEffect, useRef, useState } from "react";
import { Archive, Download, FileSpreadsheet, Link2, Pause, Play, Plus, Send, Trash2, ZoomIn } from "lucide-react";
import { useI18n } from "../../../i18n";
import { CabecalhoDaPagina, AbasDaPagina, type AcaoDoMenuDaPagina } from "../../ui/painel-cabecalho";
import { Card, CardContent } from "../../ui/card";
import { Slider } from "../../ui/slider";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { ListaDePassos, PassoDaLista } from "../../ui/lista-de-passos";
import { VejaEm } from "./VejaEm";
import { cn } from "../../ui/utils";
import { SectionBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/*
 * Documentação do Cabeçalho da página (CabecalhoDaPagina e AbasDaPagina). O mesmo arquivo nos dois design systems;
 * marca escolhe um dos dois conjuntos de exemplos. Os exemplos são fictícios e genéricos.
 */
export type Marca = "dm" | "fl";
type Tr = (en: string, pt: string) => string;

function useExemplo(marca: Marca, t: Tr) {
  if (marca === "fl") {
    return {
      trilha: [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Itens do catálogo" }],
      trilhaCurta: [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Itens do catálogo" }],
      pre: "Olá, Ana! 👋",
      titulo: "Itens do catálogo",
      descricao: "Todos os itens cadastrados no catálogo. Busque, filtre e abra um item para editar as fotos, o preço e a disponibilidade.",
      principal: { rotulo: "Cadastrar item", icone: <Plus /> },
      secundaria: { rotulo: "Exportar lista", icone: <Download /> },
      mais: [
        { rotulo: "Importar planilha", icone: <FileSpreadsheet /> },
        { rotulo: "Arquivar esgotados", icone: <Archive /> },
        { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Os rascunhos somem da sua lista e não podem ser recuperados.", confirmar: "Excluir rascunhos" } },
      ] as AcaoDoMenuDaPagina[],
      abas: [
        { valor: "todas", rotulo: "Todos" }, { valor: "publicadas", rotulo: "Publicados" }, { valor: "rascunhos", rotulo: "Rascunhos" },
        { valor: "reservadas", rotulo: "Reservados" }, { valor: "esgotadas", rotulo: "Esgotados" }, { valor: "arquivadas", rotulo: "Arquivados" },
      ],
      longo: "Como o seu catálogo aparece para quem procura itens parecidos com os seus na **região**",
      modulo: "Central de inteligência",
      trilhaLonga: [{ rotulo: "Painel", onClick: () => {} }, { rotulo: "Coleções", onClick: () => {} }, { rotulo: "Outono e inverno", onClick: () => {} }, { rotulo: "Vestidos de festa", onClick: () => {} }, { rotulo: "Vestido" }],
      tituloLongo: "Vestido midi de linho",
    };
  }
  return {
    trilha: [{ rotulo: t("Panel", "Painel"), onClick: () => {} }, { rotulo: t("Community", "Comunidade"), onClick: () => {} }, { rotulo: t("Applications received", "Inscrições recebidas") }],
    trilhaCurta: [{ rotulo: t("Panel", "Painel"), onClick: () => {} }, { rotulo: t("Applications received", "Inscrições recebidas") }],
    pre: t("Hello, Ana! 👋", "Olá, Ana! 👋"),
    titulo: t("Applications **received**", "Inscrições **recebidas**"),
    descricao: t("Everyone who applied. Search, filter and open an application to review the profile and answer.", "Todas as pessoas que se inscreveram. Busque, filtre e abra uma inscrição para ver o perfil e responder."),
    principal: { rotulo: t("New announcement", "Novo comunicado"), icone: <Send /> },
    secundaria: { rotulo: t("Export", "Exportar"), icone: <Download /> },
    mais: [
      { rotulo: t("Copy the form link", "Copiar o link do formulário"), icone: <Link2 /> },
      { rotulo: t("Archive closed ones", "Arquivar encerradas"), icone: <Archive /> },
      { rotulo: t("Delete drafts", "Excluir rascunhos"), icone: <Trash2 />, destrutiva: true, confirmacao: { titulo: t("Delete the drafts?", "Excluir os rascunhos?"), descricao: t("The drafts leave your list and cannot be recovered.", "Os rascunhos saem da sua lista e não podem ser recuperados."), confirmar: t("Delete drafts", "Excluir rascunhos") } },
    ] as AcaoDoMenuDaPagina[],
    abas: [
      { valor: "todas", rotulo: t("All", "Todas") }, { valor: "novas", rotulo: t("New", "Novas") }, { valor: "analise", rotulo: t("In review", "Em análise") },
      { valor: "aprovadas", rotulo: t("Approved", "Aprovadas") }, { valor: "recusadas", rotulo: t("Declined", "Recusadas") }, { valor: "arquivadas", rotulo: t("Archived", "Arquivadas") },
    ],
    longo: t("How the people who answered the research describe their experience at the **reception**", "Como as pessoas que responderam à pesquisa descrevem a experiência na **recepção**"),
    modulo: t("Market intelligence", "Central de inteligência"),
    trilhaLonga: [{ rotulo: t("Panel", "Painel"), onClick: () => {} }, { rotulo: t("Surveys", "Pesquisas"), onClick: () => {} }, { rotulo: t("Patient experience", "Experiência do paciente"), onClick: () => {} }, { rotulo: t("Reception interviews", "Entrevistas da recepção"), onClick: () => {} }, { rotulo: "" }],
    tituloLongo: t("Interview 12", "Entrevista 12"),
  };
}

/** Rótulo curto acima de cada exemplo. */
function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

/**
 * Fundo da página do painel, onde o cabeçalho fica (sem card em volta). É também o lugar da barra de ações do celular
 * e do tablet (data-destino-da-barra, com o próprio contexto de posição): cada exemplo segue a largura como uma tela de
 * verdade, e a barra fica no pé dele, com o espaço reservado embaixo.
 */
function FundoDaPagina({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <div data-destino-da-barra className="relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]">
      <div id={id} className={cn("p-5 sm:p-8", className)}>{children}</div>
    </div>
  );
}

/** Em que ponto do ajuste o cabeçalho está (lido do próprio cabeçalho), em palavras simples. */
function useEstagioDoCabecalho(raiz: React.RefObject<HTMLElement | null>) {
  const { t } = useI18n();
  const [texto, setTexto] = useState("");
  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof MutationObserver === "undefined") return;
    const ler = () => {
      const cab = el.querySelector<HTMLElement>("[data-slot=cabecalho-da-pagina]");
      const topo = el.querySelector<HTMLElement>("[data-slot=cabecalho-da-pagina-topo]");
      if (!cab || !topo) return;
      const niveis = topo.dataset.niveis;
      setTexto(
        cab.dataset.compacto !== undefined
          ? t("No room even for 1 level: \"back\" and the actions in the bar at the foot, the whole width.", "Sem espaço nem para 1 nível: \"voltar\" e as ações na barra do pé, na largura toda.")
          : niveis === "1"
            ? t("The trail shows 1 level; the earlier ones are in the \"…\".", "A trilha mostra 1 nível; os anteriores estão no \"…\".")
            : niveis === "2"
              ? t("The trail shows 2 levels.", "A trilha mostra 2 níveis.")
              : topo.dataset.maisSoIcone !== undefined
                ? t("\"More actions\" became the three dots; the trail still shows 3 levels.", "\"Mais ações\" virou os três pontinhos; a trilha ainda mostra 3 níveis.")
                : t("Everything whole: trail with 3 levels and both buttons.", "Tudo inteiro: trilha com 3 níveis e os dois botões."),
      );
    };
    ler();
    const mo = new MutationObserver(ler);
    mo.observe(el, { attributes: true, subtree: true, attributeFilter: ["data-niveis", "data-mais-so-icone", "data-compacto"] });
    return () => mo.disconnect();
  }, [raiz, t]);
  return texto;
}

/**
 * Moldura de largura ajustável (demonstração): no computador, o controle estreita a área do cabeçalho, para ver a ordem
 * em que a linha de cima se ajusta (três pontinhos, trilha com 3, 2 e 1 nível e, por fim, o desenho compacto, com a
 * barra no pé da moldura). "Ver encolher" faz o caminho sozinho, de ponta a ponta; com "menos movimento", em degraus.
 * A legenda diz em que ponto o cabeçalho está. Abaixo de 1280 px de tela o cabeçalho já é compacto, e o controle some.
 */
function MolduraAjustavel({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const fora = useRef<HTMLDivElement>(null);
  const [maximo, setMaximo] = useState(0);
  const [largura, setLargura] = useState<number | null>(null);
  const [tocando, setTocando] = useState(false);
  const estagio = useEstagioDoCabecalho(fora);
  useEffect(() => {
    const el = fora.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setMaximo(Math.round(el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const minimo = 400;
  const atual = Math.max(minimo, Math.min(largura ?? maximo, maximo));
  // "Ver encolher": da largura toda até a mínima em cerca de 8 s (ou em degraus de 80 px, com "menos movimento").
  useEffect(() => {
    if (!tocando || maximo <= minimo) return;
    const reduzir = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let fim = false;
    if (reduzir) {
      let w = maximo;
      setLargura(w);
      const id = window.setInterval(() => {
        w = Math.max(minimo, w - 80);
        setLargura(w);
        if (w === minimo) { window.clearInterval(id); setTocando(false); }
      }, 700);
      return () => window.clearInterval(id);
    }
    const inicio = performance.now();
    const duracao = 8000;
    let raf = 0;
    const passo = (agora: number) => {
      if (fim) return;
      const p = Math.min(1, (agora - inicio) / duracao);
      setLargura(Math.round(maximo - (maximo - minimo) * p));
      if (p < 1) raf = requestAnimationFrame(passo);
      else setTocando(false);
    };
    raf = requestAnimationFrame(passo);
    return () => { fim = true; cancelAnimationFrame(raf); };
  }, [tocando, maximo]);
  return (
    <div ref={fora} className="space-y-4">
      {maximo > minimo && (
        <div data-slot="controle-de-largura" className="flex flex-wrap items-center gap-x-4 gap-y-3 max-xl:hidden">
          <span className="w-36 shrink-0 text-body-sm tabular-nums text-muted-foreground">{t("Width", "Largura")}: {atual} px</span>
          <Slider aria-label={t("Width of the header area", "Largura da área do cabeçalho")} min={minimo} max={maximo} step={4} value={[atual]} onValueChange={([v]) => { setTocando(false); setLargura(v ?? null); }} className="max-w-sm flex-1" />
          <Button type="button" variant="secondary" size="sm" onClick={() => setTocando((v) => !v)} aria-pressed={tocando}>
            {tocando ? <Pause aria-hidden /> : <Play aria-hidden />}
            {tocando ? t("Pause", "Pausar") : t("Watch it shrink", "Ver encolher")}
          </Button>
        </div>
      )}
      <div data-destino-da-barra className="relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]" style={largura !== null ? { maxWidth: atual } : undefined}>
        {children}
      </div>
      {maximo > minimo && estagio && (
        <p aria-live="polite" data-slot="legenda-do-ajuste" className="text-body-sm font-semibold text-foreground max-xl:hidden">{estagio}</p>
      )}
    </div>
  );
}

/**
 * Miniatura de uma largura (demonstração): o cabeçalho montado numa largura fixa, como numa tela daquele tamanho, e
 * reduzido para caber no espaço da página. O cabeçalho mede a largura dele mesmo (a redução não muda a medida), então
 * cada miniatura mostra o passo que aquela largura provoca. A moldura recebe a barra do pé quando ela aparece.
 * A miniatura é só uma imagem (inert: fora do Tab e da leitura de tela). Ao tocar ou clicar nela, ou no botão
 * "Ampliar", ela abre na janela do DS (Dialog) no tamanho de verdade, só a imagem (o título e a explicação ficam para os
 * leitores de tela), para ler no celular: dentro da janela, a área do
 * cabeçalho rola para os lados (e dá para arrastar com o mouse) quando a largura não cabe na tela. A janela fecha no X,
 * no Esc e ao tocar fora, e o foco volta para o botão "Ampliar".
 * Abaixo de 768 px, onde a imagem fica pequena, o botão "Ampliar" sai da vista: a própria imagem mostra que abre, com
 * cantos arredondados, borda e sombra difusa, e reage ao toque. O botão continua para o teclado e o leitor de tela
 * (aparece ao receber o foco).
 */
export function MiniaturaDeLargura({ largura, children, rotulo, passo, titulo }: { largura: number; children: React.ReactNode; rotulo: string; passo: number; titulo: string }) {
  const { t } = useI18n();
  const fora = useRef<HTMLDivElement>(null);
  const dentro = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(1);
  const [altura, setAltura] = useState<number | null>(null);
  const [aberta, setAberta] = useState(false);
  useEffect(() => {
    const f = fora.current;
    const d = dentro.current;
    if (!f || !d || typeof ResizeObserver === "undefined") return;
    const medir = () => {
      const e = Math.min(1, f.clientWidth / largura);
      setEscala(e);
      setAltura(d.offsetHeight * e);
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(f);
    // border-box: o espaço da barra (padding embaixo) também muda a altura.
    ro.observe(d, { box: "border-box" });
    return () => ro.disconnect();
  }, [largura]);
  const nomeDoPasso = `${t("Step", "Passo")} ${passo}`;
  return (
    <Dialog open={aberta} onOpenChange={setAberta}>
      <figure className="m-0 space-y-2">
        {/* Tocar ou clicar na miniatura também amplia; pelo teclado, o botão "Ampliar" faz o mesmo. No celular, a sombra
            difusa e os cantos arredondados mostram que a imagem abre. */}
        <div ref={fora} onClick={() => setAberta(true)} className="group w-full max-w-full cursor-zoom-in overflow-hidden max-md:rounded-md max-md:shadow-md max-md:transition-transform max-md:duration-[var(--duration-fast)] max-md:active:scale-[0.98] motion-reduce:transition-none" style={altura !== null ? { height: altura } : undefined}>
          <div
            ref={dentro}
            data-destino-da-barra
            data-largura-da-miniatura={largura}
            {...({ inert: "" } as Record<string, string>)}
            className="relative isolate overflow-hidden rounded-xl border border-border bg-background transition-colors duration-[var(--duration-fast)] group-hover:border-[var(--border-strong)] motion-reduce:transition-none"
            style={{ width: largura, transform: `scale(${escala})`, transformOrigin: "top left" }}
          >
            {children}
          </div>
        </div>
        {/* A legenda e o "Ampliar" ficam na largura da miniatura, junto dela (e não soltos na borda da página). */}
        <div className="flex items-center justify-between gap-3" style={{ maxWidth: Math.max(240, largura * escala) }}>
          <figcaption className="text-caption tabular-nums text-muted-foreground">{rotulo}</figcaption>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" size="sm" className="max-md:sr-only max-md:focus-visible:not-sr-only" aria-label={t(`Enlarge step ${passo}`, `Ampliar o passo ${passo}`)}>
              <ZoomIn aria-hidden />
              {t("Enlarge", "Ampliar")}
            </Button>
          </DialogTrigger>
        </div>
      </figure>
      <DialogContent
        className="grid max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden p-0 sm:max-w-none"
        style={{ width: `min(calc(100vw - 2rem), ${largura + 50}px)` }}
      >
        {/* Só a imagem ampliada: o título e a explicação ficam só para leitores de tela. */}
        <DialogHeader className="sr-only">
          <DialogTitle className="leading-snug">{nomeDoPasso}: {titulo}</DialogTitle>
          <DialogDescription>
            {t(`The header at ${largura} px, its real size. If it does not fit, drag sideways to see all of it.`, `O cabeçalho em ${largura} px, no tamanho de verdade. Se não couber, arraste para os lados para ver tudo.`)}
          </DialogDescription>
        </DialogHeader>
        <AreaQueArrasta rotulo={t(`${nomeDoPasso} at ${largura} px (scrolls sideways)`, `${nomeDoPasso} em ${largura} px (rola para os lados)`)}>
          <div
            data-destino-da-barra
            data-largura-ampliada={largura}
            className="relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]"
            style={{ width: largura }}
          >
            {children}
          </div>
        </AreaQueArrasta>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Área da janela ampliada que rola para os lados: com o dedo, a rolagem do próprio aparelho; com o mouse, dá para
 * arrastar (a mão aberta mostra que dá). Recebe o foco (as setas rolam) e tem nome para leitores de tela. Arrastar
 * não começa em cima de um botão ou link, que continuam funcionando.
 */
function AreaQueArrasta({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const arrasto = useRef<{ x: number; inicio: number } | null>(null);
  return (
    <div
      ref={area}
      role="region"
      aria-label={rotulo}
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0 || (e.target as HTMLElement).closest("button, a, [role=tab]")) return;
        arrasto.current = { x: e.clientX, inicio: area.current?.scrollLeft ?? 0 };
        area.current?.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!arrasto.current || !area.current) return;
        area.current.scrollLeft = arrasto.current.inicio - (e.clientX - arrasto.current.x);
      }}
      onPointerUp={() => { arrasto.current = null; }}
      onPointerCancel={() => { arrasto.current = null; }}
      className="min-h-0 cursor-grab overflow-auto overscroll-contain px-5 pt-14 pb-5 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:cursor-grabbing sm:px-6 sm:pb-6"
    >
      {children}
    </div>
  );
}

/** Conteúdo de exemplo embaixo do cabeçalho (o painel da aba ativa). */
function ConteudoDaAba({ idBase, aba, rotulo }: { idBase: string; aba: string; rotulo: string }) {
  return (
    <div id={`${idBase}-painel`} role="tabpanel" aria-labelledby={`${idBase}-aba-${aba}`} tabIndex={0} className="mt-6 space-y-4 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {[0, 1, 2, 3].map(i => (
        <Card key={i} className="gap-0">
          <CardContent className="space-y-3 py-5">
            {i === 0 && <p className="text-body-sm font-semibold text-foreground">{rotulo}</p>}
            <div aria-hidden className="h-3 w-2/3 rounded-full bg-muted" />
            <div aria-hidden className="h-3 w-1/2 rounded-full bg-muted" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/**
 * Tela de exemplo: o cabeçalho com abas e conteúdo, numa moldura com rolagem própria. A moldura é marcada com
 * data-destino-da-barra (e cria o próprio contexto de posição), então a barra flutuante do celular fica no pé dela.
 */
function TelaDeExemplo({ marca, modo, idBase, altura, nome, aparelho, className }: { marca: Marca; modo: "auto" | "compacto"; idBase: string; altura: string; nome: string; aparelho?: "celular" | "tablet"; className?: string }) {
  const { t } = useI18n();
  const x = useExemplo(marca, t);
  const [aba, setAba] = useState("todas");
  const rotuloAba = x.abas.find(a => a.valor === aba)?.rotulo ?? "";
  return (
    <div data-destino-da-barra={aparelho ?? ""} className={cn("relative isolate overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]", className)}>
      <div className={cn("overflow-y-auto overscroll-contain p-4 sm:p-6 xl:p-8", altura)}>
        <CabecalhoDaPagina
          modo={modo}
          nivel={3}
          trilha={x.trilha}
          preTitulo={x.pre}
          titulo={x.titulo}
          descricao={x.descricao}
          acaoPrincipal={x.principal}
          acaoSecundaria={x.secundaria}
          maisAcoes={x.mais}
          textos={{ maisAcoes: t("More actions", "Mais ações"), voltarPara: t("Back to", "Voltar para"), acoesDaPagina: t(`Page actions (${nome})`, `Ações da página (${nome})`), cancelar: t("Cancel", "Cancelar"), dicaDaJanela: t("↑ ↓ to move · Enter to choose · Esc to close", "↑ ↓ para andar · Enter para escolher · Esc para fechar"), trilha: t(`Trail (${nome})`, `Trilha (${nome})`), niveisAnteriores: t("Earlier levels", "Níveis anteriores") }}
          abas={<AbasDaPagina idBase={idBase} rotulo={t("Sections of the page (example)", "Seções da página (exemplo)")} abas={x.abas} valor={aba} onChange={setAba} />}
        />
        <ConteudoDaAba idBase={idBase} aba={aba} rotulo={t(`Content of the “${rotuloAba}” tab`, `Conteúdo da aba “${rotuloAba}”`)} />
      </div>
    </div>
  );
}

/** Larguras dos passos do ajuste (px), por marca: cada uma fica dentro da faixa em que aquele passo vale. */
const LARGURAS_DOS_PASSOS: Record<"fl" | "dm-pt" | "dm-en", [number, number, number, number, number]> = {
  fl: [1000, 820, 700, 560, 420],
  "dm-pt": [1000, 860, 720, 540, 400],
  "dm-en": [1000, 800, 680, 520, 400],
};

/**
 * As partes da documentação do cabeçalho da página, separadas para a página Cabeçalho interno (cada uma na parte certa).
 * Compartilham o mesmo estado e o mesmo exemplo.
 */
export function useSecoesDoCabecalhoDaPagina(marca: Marca) {
  const { t, lang } = useI18n();
  const x = useExemplo(marca, t);
  const [abaVariacao, setAbaVariacao] = useState("todas");
  const textos = { maisAcoes: t("More actions", "Mais ações"), voltarPara: t("Back to", "Voltar para"), acoesDaPagina: t("Page actions", "Ações da página"), cancelar: t("Cancel", "Cancelar"), dicaDaJanela: t("↑ ↓ to move · Enter to choose · Esc to close", "↑ ↓ para andar · Enter para escolher · Esc para fechar"), niveisAnteriores: t("Earlier levels", "Níveis anteriores") };
  // Os passos do ajuste, cada um numa largura que o provoca (medidas com os textos de cada marca).
  const lg = LARGURAS_DOS_PASSOS[marca === "fl" ? "fl" : lang === "en" ? "dm-en" : "dm-pt"];
  const larguras = [
    { largura: lg[0], titulo: t("Room to spare: everything whole", "Espaço de sobra: tudo inteiro"), texto: t("The trail on the left with up to 3 levels, the actions on the right, at least 60 px apart.", "A trilha à esquerda com até 3 níveis, as ações à direita, a pelo menos 60 px uma da outra.") },
    { largura: lg[1], titulo: t("\"More actions\" becomes the three dots", "\"Mais ações\" vira os três pontinhos"), texto: t("The same button and the same window, only smaller; the name shows on hover and to screen readers.", "O mesmo botão e a mesma janela, só menor; o nome aparece ao passar o mouse e para leitores de tela.") },
    { largura: lg[2], titulo: t("The trail goes from 3 to 2 levels", "A trilha passa de 3 para 2 níveis"), texto: t("The earlier levels go into the \"…\" menu, in order.", "Os níveis anteriores vão para o menu do \"…\", na ordem.") },
    { largura: lg[3], titulo: t("The trail shows only 1 level", "A trilha mostra só 1 nível"), texto: t("Only the current page stays in view, with the \"…\" before it.", "Só a página atual fica à vista, com o \"…\" antes dela.") },
    { largura: lg[4], titulo: t("Not even 1 level fits: \"back\" and the bar at the foot", "Nem 1 nível cabe: \"voltar\" e a barra no pé"), texto: t("The compact layout, also on a computer screen: an arrow back to the page above and, at the foot, the same bar as on the phone, the whole width: the round \"More actions\" button on the left and the main action up to the right edge.", "O desenho compacto, também em tela de computador: seta de voltar para a página de cima e, no pé, a mesma barra do celular, na largura toda: o botão redondo de \"Mais ações\" à esquerda e a ação principal até a borda direita.") },
  ];

  return {
    ajuste: (
      <>
      {/* Como o cabeçalho se ajusta à largura: os passos, cada um com a miniatura da largura que o provoca. */}
      <section id="cabecalho-ajuste" className="scroll-mt-32 space-y-4">
        <div className="space-y-2">
          <h3 className="text-body font-semibold text-foreground">{t("How it adjusts to the width", "Como ele se ajusta à largura")}</h3>
          <p className="max-w-[65ch] text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The buttons never go down to the line below and never leave the screen. When space runs short, the header gives up room in this order. Each picture shows the header at the width written below it; tap or click it to see it at its real size and, if it does not fit, drag sideways.",
              "Os botões nunca descem para a linha de baixo nem saem da tela. Quando falta espaço, o cabeçalho cede lugar nesta ordem. Cada imagem mostra o cabeçalho na largura escrita embaixo dela; toque ou clique nela para ver no tamanho de verdade e, se não couber, arraste para os lados.",
            )}
          </p>
        </div>
        <ListaDePassos>
          {larguras.map((l, i) => (
            <PassoDaLista key={l.largura} titulo={l.titulo} rotuloDoPasso={t("Step", "Passo")}>
              <p className="mb-3 max-w-[65ch] leading-relaxed">{l.texto}</p>
              <MiniaturaDeLargura largura={l.largura} passo={i + 1} titulo={l.titulo} rotulo={`${t("Width", "Largura")}: ${l.largura} px`}>
                <div className="p-6">
                  <CabecalhoDaPagina
                    modo="computador" nivel={4} trilha={x.trilhaLonga} titulo={x.tituloLongo}
                    acaoPrincipal={x.principal} maisAcoes={x.mais}
                    textos={{ ...textos, acoesDaPagina: t(`Page actions (${l.largura} px)`, `Ações da página (${l.largura} px)`), trilha: t(`Trail (${l.largura} px)`, `Trilha (${l.largura} px)`) }}
                  />
                </div>
              </MiniaturaDeLargura>
            </PassoDaLista>
          ))}
        </ListaDePassos>
        <div className="pt-6">
          <Rotulo>{t("Try it: long trail and two actions", "Experimente: trilha longa e duas ações")}</Rotulo>
          {/* Segue a largura (da janela ou do controle): a moldura recebe a barra do pé quando nem 1 nível cabe com as ações;
              a altura acompanha o conteúdo, sem espaço vazio embaixo do título. */}
          <MolduraAjustavel>
            <div id="cabecalho-variacao-trilha-longa" className="p-5 sm:p-8">
            <CabecalhoDaPagina
              modo="auto" nivel={3}
              trilha={x.trilhaLonga}
              titulo={x.tituloLongo}
              acaoPrincipal={x.principal} maisAcoes={x.mais}
              textos={{ ...textos, acoesDaPagina: t("Page actions (long trail)", "Ações da página (trilha longa)"), trilha: t("Trail (long)", "Trilha (longa)") }}
            />
            </div>
          </MolduraAjustavel>
          <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "The same steps, live: on the computer, drag the width control or press \"Watch it shrink\"; the line below the example says which step the header is at. On smaller screens the header is already in the phone and tablet layout.",
              "Os mesmos passos, ao vivo: no computador, arraste o controle de largura ou toque em \"Ver encolher\"; a linha embaixo do exemplo diz em que passo o cabeçalho está. Em telas menores, o cabeçalho já está no desenho do celular e do tablet.",
            )}
          </p>
        </div>
      </section>
      </>
    ),
    completo: (
      <>
      {/* Exemplo completo: segue a largura da tela (computador a partir de 1280 px). */}
      <div id="cabecalho-exemplo-completo" className="scroll-mt-32 space-y-3">
        <Rotulo>{t("Complete example (follows the screen width)", "Exemplo completo (segue a largura da tela)")}</Rotulo>
        <TelaDeExemplo marca={marca} modo="auto" idBase="cabecalho-exemplo" altura="h-[40rem]" nome={t("complete example", "exemplo completo")} className="cabecalho-exemplo-completo" />
        <p className="text-body-sm leading-relaxed text-muted-foreground">
          {t(
            "From 1280 px of screen: the trail and the actions in the first line (when space is short, the trail shrinks down to 1 level). Below that (tablet and phone), or when not even 1 level fits next to the actions, the trail becomes \"back\", the tabs scroll sideways and the actions go to the floating bar at the foot of the screen.",
            "A partir de 1280 px de tela: a trilha e as ações na primeira linha (sem espaço, a trilha encolhe até 1 nível). Abaixo disso (tablet e celular), ou quando nem 1 nível cabe ao lado das ações, a trilha vira \"voltar\", as abas rolam para o lado e as ações vão para a barra flutuante no pé da tela.",
          )}
        </p>
      </div>
      </>
    ),
    variacoes: (
      <>
      {/* Variações: cada uma segue a largura, como uma tela de verdade. */}
      <section id="cabecalho-variacoes" className="scroll-mt-32 space-y-6">
        <div className="space-y-2">
          <p className="max-w-[65ch] text-body-sm leading-relaxed text-muted-foreground">
            {t(
              "Each variation follows the width like a real screen: from 1280 px, the computer layout; below that, or when not even 1 trail level fits next to the actions, \"back\" and the bar at the foot of the example.",
              "Cada variação segue a largura como uma tela de verdade: a partir de 1280 px, o desenho do computador; abaixo disso, ou quando nem 1 nível da trilha cabe ao lado das ações, \"voltar\" e a barra no pé do exemplo.",
            )}
          </p>
        </div>
        <div>
          <Rotulo>{t("The minimum: only the title (a page opened from the menu has no trail)", "O mínimo: só o título (página aberta pelo menu não tem trilha)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-titulo">
            <CabecalhoDaPagina nivel={3} titulo={x.titulo} textos={textos} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Opened from the menu: no trail, so the action goes up to the pre-title line (on the computer)", "Aberta pelo menu: sem trilha, a ação sobe para a linha do pré-título (no computador)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-uma-acao">
            <CabecalhoDaPagina nivel={3} preTitulo={x.modulo} titulo={x.titulo} descricao={x.descricao} acaoPrincipal={x.principal} textos={textos} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Trail, two actions and \"More actions\" (the secondary goes into the menu)", "Trilha, duas ações e \"Mais ações\" (a secundária entra no menu)")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-duas-acoes">
            <CabecalhoDaPagina
              nivel={3} trilha={x.trilha} titulo={x.titulo} descricao={x.descricao}
              acaoPrincipal={x.principal} acaoSecundaria={x.secundaria} maisAcoes={x.mais} textos={{ ...textos, trilha: t("Trail (two actions)", "Trilha (duas ações)") }}
            />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Secondary and main action, without menu", "Ação secundária e principal, sem menu")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-secundaria">
            <CabecalhoDaPagina nivel={3} trilha={x.trilha} titulo={x.titulo} acaoPrincipal={x.principal} acaoSecundaria={x.secundaria} textos={{ ...textos, trilha: t("Trail (secondary action)", "Trilha (ação secundária)") }} />
          </FundoDaPagina>
        </div>
        <div>
          <Rotulo>{t("Long title: wraps naturally, never cut", "Título longo: quebra a linha, nunca é cortado")}</Rotulo>
          <FundoDaPagina id="cabecalho-variacao-titulo-longo">
            <CabecalhoDaPagina
              nivel={3} trilha={x.trilha} preTitulo={x.pre} titulo={x.longo} descricao={x.descricao}
              acaoPrincipal={x.principal} textos={{ ...textos, trilha: t("Trail (long title)", "Trilha (título longo)") }}
              abas={<AbasDaPagina idBase="cabecalho-variacao" rotulo={t("Sections of the page (example)", "Seções da página (exemplo)")} abas={x.abas.slice(0, 4)} valor={abaVariacao} onChange={setAbaVariacao} />}
            />
            <div id="cabecalho-variacao-painel" role="tabpanel" aria-labelledby={`cabecalho-variacao-aba-${abaVariacao}`} className="sr-only">{abaVariacao}</div>
          </FundoDaPagina>
        </div>
      </section>
      </>
    ),
    celular: (
      <>
      {/* Celular e tablet (o desenho compacto, fixo, para ver em qualquer tela). */}
      <section id="cabecalho-celular-tablet" className="scroll-mt-32 space-y-3">
        <h3 className="text-body font-semibold text-foreground">{t("Phone and tablet", "Celular e tablet")}</h3>
        <p className="max-w-[65ch] text-body-sm leading-relaxed text-muted-foreground">
          {t(
            "The trail becomes \"back\" and the actions go to a bar at the foot of the screen, within reach of the thumb. On the phone, the bar takes the whole width: the round \"More actions\" button on the left and the main action growing to the right edge. On the tablet, both buttons on the right. On a computer screen, when the header gets too narrow, the bar is the phone one, the whole width.",
            "A trilha vira \"voltar\" e as ações vão para uma barra no pé da tela, ao alcance do polegar. No celular, a barra ocupa a largura toda: o botão redondo de \"Mais ações\" à esquerda e a ação principal crescendo até a borda direita. No tablet, os dois botões à direita. Numa tela de computador, quando o cabeçalho fica estreito demais, a barra é a do celular, na largura toda.",
          )}
        </p>
        <div className="flex flex-wrap items-start gap-6">
          <div className="w-full max-w-[24.375rem]">
            <Rotulo>{t("Phone (390 px)", "Celular (390 px)")}</Rotulo>
            <TelaDeExemplo marca={marca} modo="compacto" aparelho="celular" idBase="cabecalho-celular" altura="h-[42rem]" nome={t("phone", "celular")} />
          </div>
          <div className="min-w-0 flex-1 basis-[32rem]">
            <Rotulo>{t("Tablet (up to 1279 px)", "Tablet (até 1279 px)")}</Rotulo>
            <TelaDeExemplo marca={marca} modo="compacto" aparelho="tablet" idBase="cabecalho-tablet" altura="h-[42rem]" nome="tablet" />
          </div>
        </div>
      </section>
      </>
    ),
    maisAcoes: (
      <>
      {/* "Mais ações": o cabeçalho só usa o botão; a documentação dele fica em Botões › Mais ações. */}
      <div id="cabecalho-mais-acoes" className="scroll-mt-32">
        <VejaEm
          secao="buttons"
          ancora="mais-acoes"
          titulo={t("\"More actions\" in the header", "\"Mais ações\" no cabeçalho")}
          texto={t(
            "The extra actions go in the \"More actions\" button: with text at the top, only the three dots when space is short and round in the bar at the foot. The button and its window are documented in Buttons.",
            "As ações a mais ficam no botão \"Mais ações\": com texto no topo, só com os três pontinhos quando falta espaço e redondo na barra do pé. O botão e a janela dele estão documentados em Botões.",
          )}
          rotuloBotao={t("See More actions", "Ver Mais ações")}
        />
      </div>
      </>
    ),
    tabelaDasPartes: (
      <>
      <DataTable
        head={[t("Part", "Parte"), t("Computer (from 1280 px)", "Computador (a partir de 1280 px)"), t("Tablet and phone (or no room for 1 trail level)", "Tablet e celular (ou sem espaço para 1 nível da trilha)")]}
        rows={[
          [t("Trail and actions", "Trilha e ações"), t("Always on the same line, at least 60 px apart. When space runs short: \"More actions\" becomes the three dots, then the trail goes from 3 to 2 and to 1 level.", "Sempre na mesma linha, a pelo menos 60 px uma da outra. Quando falta espaço: \"Mais ações\" vira os três pontinhos e depois a trilha passa de 3 para 2 e para 1 nível."), t("When not even 1 level fits next to the actions: this layout, also on a computer screen (there, with the phone bar, the whole width).", "Quando nem 1 nível cabe ao lado das ações: este desenho, também em tela de computador (lá, com a barra do celular, na largura toda).")],
          [t("Trail", "Trilha"), t("On the left of the first line, only when the page sits inside another one and the person reached it from there; it shows only the pages above (never the title again). A page opened straight from the menu has no trail; without trail and actions, the first line does not appear. The rules are on the Breadcrumb page.", "À esquerda da primeira linha, só quando a página fica dentro de outra e a pessoa chegou a ela a partir dessa outra; mostra só as páginas acima (nunca repete o título). Página aberta direto pelo menu não tem trilha; sem trilha e sem ações, a primeira linha não aparece. As regras estão na página da Trilha."), t("Arrow and name of the page above, in small text; without a page above, nothing.", "Seta e nome da página de cima, no texto pequeno; sem página de cima, nada.")],
          [t("Pre-title", "Pré-título"), t("Greeting, module or category, in the brand colour, above the title.", "Saudação, módulo ou categoria, na cor da marca, acima do título."), t("The same.", "O mesmo.")],
          [t("Title", "Título"), t("Page title token (h1): the page name, short (up to about 40 characters, 1 to 4 words, the same name as the menu). Wraps naturally, never cut. With a trail, the whole width; without a trail, the actions sit on the right, at the pre-title line, or at the title line when there is no pre-title (with the header under 768 px wide, and in the themed one, right below the text).", "Token de título da página (h1): o nome da página, curto (até cerca de 40 caracteres, de 1 a 4 palavras, o mesmo nome do menu). Quebra a linha natural, nunca é cortado. Com trilha, na largura toda; sem trilha, as ações ficam à direita, na linha do pré-título, ou na do título quando não há pré-título (com o cabeçalho abaixo de 768 px de largura, e no temático, logo abaixo do texto)."), t("The same, smaller on the phone.", "O mesmo, menor no celular.")],
          [t("Description", "Descrição"), t("Secondary text, up to about 65 characters per line.", "Texto secundário, até cerca de 65 caracteres por linha."), t("The same.", "O mesmo.")],
          [t("Actions", "Ações"), t("On the right of the first line: secondary (or \"More actions\") and the main one on the far right.", "À direita da primeira linha: secundária (ou \"Mais ações\") e a principal na ponta."), t("Floating bar at the foot of the screen. Tablet (768 to 1279 px): both buttons on the right. Phone (below 768 px) and a computer screen with the header too narrow: the bar takes the whole width, with the round \"More actions\" button on the left and the main action growing to the right edge.", "Barra flutuante no pé da tela. Tablet (768 a 1279 px): os dois botões à direita. Celular (abaixo de 768 px) e tela de computador com o cabeçalho estreito demais: a barra ocupa a largura toda, com o botão redondo de \"Mais ações\" à esquerda e a ação principal crescendo até a borda direita.")],
          [t("Tabs", "Abas"), t("Underlined, the whole width, with the divider line.", "Sublinhadas, na largura toda, com a linha divisória."), t("They scroll sideways when they do not fit; the active tab stays in view.", "Rolam para o lado quando não cabem; a aba ativa fica sempre à vista.")],
        ]}
      />
      </>
    ),
    tabelaDasAcoes: (
      <>
      <DataTable
        head={[t("Actions in the header", "Ações no cabeçalho"), t("What appears", "O que aparece")]}
        rows={[
          [t("None", "Nenhuma"), t("The action area disappears.", "A área das ações some.")],
          [t("Only the main one", "Só a principal"), t("The filled button, on the right.", "O botão cheio, à direita.")],
          [t("Main + secondary", "Principal + secundária"), t("Secondary button on the left of the main one.", "Botão secundário à esquerda da principal.")],
          [t("Main + secondary + more", "Principal + secundária + outras"), t("\"More actions\" (with the secondary at the top of the list) and the main one: never more than two buttons.", "\"Mais ações\" (com a secundária no topo da lista) e a principal: nunca mais de dois botões.")],
          [t("Little space next to the trail", "Pouco espaço ao lado da trilha"), t("The actions never go down; always 60 px between the trail and the buttons. In order: \"More actions\" becomes the three dots (same name and hint); the trail goes from 3 to 2 and to 1 level; if it still does not fit, the compact layout (\"back\" and the bar at the foot of the screen, the whole width, as on the phone), by the width left.", "As ações nunca descem; sempre 60 px entre a trilha e os botões. Na ordem: \"Mais ações\" vira os três pontinhos (mesmo nome e dica); a trilha passa de 3 para 2 e para 1 nível; se ainda não couber, o desenho compacto (\"voltar\" e a barra no pé da tela, na largura toda, como no celular), pela largura que sobra.")],
          [t("\"More actions\" options", "Opções de \"Mais ações\""), t("They open in the window of the \"More actions\" button (Buttons › More actions).", "Abrem na janela do botão \"Mais ações\" (Botões › Mais ações).")],
          [t("Destructive (delete, erase)", "Destrutiva (excluir, apagar)"), t("In the window, last, after a line, in the error colour; confirmacao opens the confirmation before it runs.", "Na janela, por último, depois de uma linha, na cor de erro; confirmacao abre a confirmação antes de executar.")],
        ]}
      />
      </>
    ),
    tabelaDosEstados: (
      <>
      <DataTable
        head={[t("State", "Estado"), t("How it looks", "Como fica")]}
        rows={[
          [t("Entrance", "Entrada"), t("The header appears rising 8 px and fading in (slow duration token); the floating bar rises from the foot. With reduced motion, everything appears in place.", "O cabeçalho aparece subindo 8 px e surgindo (token de duração lenta); a barra flutuante sobe do pé. Com menos movimento, tudo aparece no lugar.")],
          [t("Tab: hover, focus, active", "Aba: hover, foco, ativa"), t("Hover darkens the text; keyboard focus shows the DS ring inside the tab; the active one has the brand text and the indicator, which slides to it (normal duration, snappy curve).", "O hover escurece o texto; o foco pelo teclado mostra o anel do DS dentro da aba; a ativa tem o texto da marca e o indicador, que desliza até ela (duração normal, curva snappy).")],
          [t("Buttons", "Botões"), t("The states of the DS Button (hover, focus, disabled with desabilitada).", "Os estados do Button do DS (hover, foco, desabilitado com desabilitada).")],
          [t("Confirmation", "Confirmação"), t("The DS AlertDialog: Cancel and the action in the error colour.", "O AlertDialog do DS: Cancelar e a ação na cor de erro.")],
        ]}
      />
      </>
    ),
    tabelaDeAcessibilidade: (
      <>
      <DataTable
        head={[t("Accessibility", "Acessibilidade"), t("How it works", "Como funciona")]}
        rows={[
          [t("Structure", "Estrutura"), <>{t("<header> with the title as the page h1 (nivel changes it); the trail is a <nav> with the current page marked (aria-current).", "<header> com o título como o h1 da página (nivel troca); a trilha é uma <nav> com a página atual marcada (aria-current).")}</>],
          [t("Back", "Voltar"), t("The back arrow is called \"Back to\" + the page above; the page name beside it is not repeated to screen readers.", "A seta de voltar se chama \"Voltar para\" + a página de cima; o nome da página ao lado não é repetido para leitores de tela.")],
          [t("Tabs", "Abas"), <>{t("Without href: role=\"tablist\", arrows, Home and End change the tab, and idBase links each tab to its panel. With href: links in a <nav>, with aria-current on the current one.", "Sem href: role=\"tablist\", setas, Home e End trocam de aba, e idBase liga cada aba ao seu painel. Com href: links numa <nav>, com aria-current na atual.")} <Mono>idBase</Mono></>],
          [t("Actions window", "Janela de ações"), t("The one of the \"More actions\" button, with the page name for screen readers (Buttons › More actions).", "A do botão \"Mais ações\", com o nome da página para leitores de tela (Botões › Mais ações).")],
          [t("Order", "Ordem"), t("Reading and Tab order: trail, actions, title, description, tabs. In the floating bar, the round button comes before the main action.", "Ordem de leitura e do Tab: trilha, ações, título, descrição, abas. Na barra flutuante, o botão redondo vem antes da ação principal.")],
          [t("Touch", "Toque"), t("Back arrow, tabs and the floating buttons with 44 px or more.", "Seta de voltar, abas e os botões flutuantes com 44 px ou mais.")],
          [t("Nothing hidden", "Nada escondido"), t("The floating bar respects the device safe area and adds space at the end of the scroll, so the end of the page is never under it.", "A barra flutuante respeita a área segura do aparelho e soma espaço no fim da rolagem, para o fim da página nunca ficar embaixo dela.")],
        ]}
      />
      </>
    ),
    api: `import { CabecalhoDaPagina, AbasDaPagina } from "@/components/ui/painel-cabecalho";

<CabecalhoDaPagina
  trilha={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Itens do catálogo" }]}   // a última é a página atual (mostra o título)
  preTitulo="Olá, Ana! 👋"                                                // opcional, na cor da marca
  titulo="Itens do **catálogo**"                                          // o único obrigatório; ** ** = destaque
  descricao="Todos os itens cadastrados no catálogo."
  acaoPrincipal={{ rotulo: "Cadastrar item", icone: <Plus />, href: "/painel/itens/novo" }}
  acaoSecundaria={{ rotulo: "Exportar lista", icone: <Download />, onClick: exportar }}
  maisAcoes={[
    { rotulo: "Importar planilha", icone: <FileSpreadsheet />, onSelect: importar },
    { rotulo: "Excluir rascunhos", icone: <Trash2 />, destrutiva: true, onSelect: excluir,
      confirmacao: { titulo: "Excluir os rascunhos?", descricao: "Não dá para desfazer.", confirmar: "Excluir" } },
  ]}
  abas={<AbasDaPagina idBase="itens" abas={abas} valor={aba} onChange={setAba} />}
  componenteDeLink={Link}                                                 // Link do roteador do produto
/>
<div id="itens-painel" role="tabpanel" aria-labelledby={\`itens-aba-\${aba}\`}>…</div>

// Abas que trocam de página (uma rota por aba): dê href a cada uma; viram links numa <nav>, com aria-current.
<AbasDaPagina abas={[{ valor: "todos", rotulo: "Todos", href: "/itens" }, …]} valor="todas" componenteDeLink={Link} />`,
    faca: [
        t("Pass the trail only when the page sits inside another one and the person reached it from there (an item, a card, a link); a page opened straight from the menu has no trail. The rules are on the Breadcrumb page.", "Passe a trilha só quando a página fica dentro de outra e a pessoa chega a ela a partir dessa outra (um item, um card, um link); página aberta direto pelo menu não tem trilha. As regras estão na página da Trilha."),
        t("The last item of the trilha prop is the current page: it does not appear (the title is right below), it only names the screen. The trail shows the pages above it.", "O último item da prop trilha é a página atual: ele não aparece (o título está logo abaixo), só dá o nome à tela. A trilha mostra as páginas acima dela."),
        t("One main action per page, in the filled button, on the far right.", "Uma ação principal por página, no botão cheio, na ponta direita."),
        t("Main action: the filled button in the brand colour, with icon and text (the icon is optional; the text never is).", "Ação principal: botão cheio na cor da marca, com ícone e texto (o ícone é opcional; o texto, nunca)."),
        t("Short title: the page name, up to about 40 characters (1 to 4 words), the same as in the menu, like \"Catalogue items\". Longer sentences and welcome messages go in the description.", "Título curto: o nome da página, até cerca de 40 caracteres (de 1 a 4 palavras), o mesmo do menu, como \"Itens do catálogo\". Frases maiores e mensagens de boas-vindas vão na descrição."),
        t("Title: one part can be highlighted in the brand colour, with ** ** around it, as in \"Catalogue **items**\"; never the whole title.", "Título: um trecho pode ficar em destaque na cor da marca, com ** ** em volta, como em \"Itens do **catálogo**\"; nunca o título inteiro."),
        t("Extra actions in \"More actions\" (they open in a window); destructive ones last, with confirmation.", "Ações a mais em \"Mais ações\" (abrem numa janela); as destrutivas por último, com confirmação."),
        t("Actions of a card, table or form stay in that card, table or form.", "Ações de um card, tabela ou formulário ficam no card, na tabela ou no formulário."),
        t("Page tabs follow the tabs rule (Feedback › Tabs): AbasDaPagina has the same underlined design as TabsList estilo=\"sublinhado\"; pills only inside cards.", "As abas da página seguem a regra das abas (Feedback › Abas): as AbasDaPagina têm o mesmo desenho sublinhado da TabsList estilo=\"sublinhado\"; pílula só dentro de cards."),
        t("Page tabs always go in the abas prop, as AbasDaPagina, right below the description: never after a notice, a chip or a card.", "As abas da página vão sempre na prop abas, como AbasDaPagina, logo abaixo da descrição: nunca depois de um aviso, de uma etiqueta ou de um card."),
        t("A control that changes what the page shows (segmented control, filter chips, period) is part of the content, not an action: it goes outside the header, right below it and above the content it changes, or inside the card it filters.", "Um controle que muda o que a página mostra (controle segmentado, chips de filtro, período) faz parte do conteúdo, não é ação: fica fora do cabeçalho, logo abaixo dele e acima do conteúdo que muda, ou dentro do card que filtra."),
    ],
    naoFaca: [
        t("A sentence as the title, like \"See here everything you have registered in your catalogue\": the title names the page; the sentence goes in the description.", "Uma frase como título, como \"Veja aqui tudo o que você cadastrou no seu catálogo\": o título dá o nome à página; a frase vai na descrição."),
        t("Buttons only to fill the space, or a \"More actions\" menu with nothing extra.", "Botões só para preencher o espaço, ou um menu \"Mais ações\" sem nada a mais."),
        t("Three or more buttons side by side in the header.", "Três ou mais botões lado a lado no cabeçalho."),
        t("A trail touching the buttons: keep at least 60 px (the header does this by itself).", "Trilha encostada nos botões: mantenha pelo menos 60 px (o cabeçalho faz isso sozinho)."),
        t("Pushing the actions to the line below: the trail is what shrinks (3 → 2 → 1 level), and then the phone layout, with the bar the whole width.", "Jogar as ações para a linha de baixo: quem encolhe é a trilha (3 → 2 → 1 nível) e, depois, vem o desenho do celular, com a barra na largura toda."),
        t("Cut the title with an ellipsis or shrink it to fit the actions.", "Cortar o título com reticências ou diminuí-lo para caber ao lado das ações."),
        t("Pill tabs or a header inside a card: the page tabs are always the underlined ones.", "Abas em pílula ou cabeçalho dentro de um card: as abas da página são sempre as sublinhadas."),
        t("Putting in the old acoes prop a segmented control, a filter or an information label: acoes is only for buttons, and in that old form they do not go to the bar at the foot of the screen. Use acaoPrincipal, acaoSecundaria and maisAcoes.", "Pôr na prop antiga acoes um controle segmentado, um filtro ou uma etiqueta de informação: acoes é só para botões, e nessa forma antiga eles não vão para a barra do pé da tela. Use acaoPrincipal, acaoSecundaria e maisAcoes."),
        t("A \"back\" link or a title made by hand above or below the header: the trail and the title are the header's.", "Link de \"voltar\" ou título feitos à mão acima ou abaixo do cabeçalho: a trilha e o título são do cabeçalho."),
    ],
  };
}

/** Cabeçalho da página, com todas as partes em sequência (forma antiga). */
export function SecaoCabecalhoDaPagina({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const s = useSecoesDoCabecalhoDaPagina(marca);
  return (
    <SectionBlock
      id="cabecalho-pagina"
      titulo={t("Page header", "Cabeçalho da página")}
      quando={t(
        "The opening of every screen of an administrative panel: where the person is, what the page is for and the main action. One component, the same in both design systems: only the title is required; every other part that is missing leaves no empty space. It sits on the page background, outside any card; the content comes below.",
        "A abertura de toda tela de um painel administrativo: onde a pessoa está, para que serve a página e a ação principal. Um componente só, igual nos dois design systems: só o título é obrigatório; cada outra parte que falta sai sem deixar espaço vazio. Fica no fundo da página, fora de qualquer card; o conteúdo vem embaixo.",
      )}
      arquivo="src/app/components/ui/painel-cabecalho.tsx"
      nomes={["CabecalhoDaPagina", "AbasDaPagina", "Trilha", "BotaoMaisAcoes", "Button", "Heading"]}
      api={s.api}
      faca={s.faca}
      naoFaca={s.naoFaca}
    >
      {s.ajuste}{s.completo}{s.variacoes}{s.celular}{s.maisAcoes}{s.tabelaDasPartes}{s.tabelaDasAcoes}{s.tabelaDosEstados}{s.tabelaDeAcessibilidade}
    </SectionBlock>
  );
}

