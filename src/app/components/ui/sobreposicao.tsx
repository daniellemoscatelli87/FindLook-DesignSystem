"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Lock, XIcon } from "lucide-react";

import { cn, semViuvasNos } from "./utils";
import { EtiquetaComMarcador } from "./etiqueta";
import { entradaDoFoco, focarConformeAEntrada } from "./entrada-do-foco";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./alert-dialog";

/**
 * Sobreposição: os quatro modelos de janela que abrem sobre a página sem tirar a pessoa de onde ela está.
 *
 * Um componente só, com a mesma anatomia nos quatro modelos; o que muda é onde a caixa aparece e o tamanho dela:
 * - "grande": janela no centro, 840 px de largura, com margem em volta e a página de origem aparecendo atrás.
 *   "extra-grande": a mesma janela com 1200 px de largura e até quase a tela toda de altura, para conteúdos largos
 *   (tabelas, comparações, análises).
 * - "tela-cheia": ocupa a tela inteira; para jornadas longas e imersivas (cadastros em etapas, editores).
 * - "lateral": painel que entra pela direita (ou esquerda), com a página visível ao lado; para tarefas
 *   complementares (contato, edição de um registro, filtros). É o mesmo desenho do SidePanel (ui/side-panel.tsx).
 * - "inferior": folha que sobe da parte de baixo e pode ocupar quase a tela toda; tem uma alça para arrastar e
 *   fechar. No computador fica centralizada, com 640 px.
 *
 * Troca de modelo pela tela: `modeloNoCelular` usa outro modelo abaixo de 1024 px (celular e tablet). Exemplo: o
 * cadastro em etapas abre na janela grande no computador e no painel lateral (tela inteira) no celular.
 *
 * Anatomia (sempre nesta ordem):
 *   SobreposicaoCabecalho  fixo. Título (obrigatório), descrição (opcional), botão fechar (sempre) e um conteúdo extra
 *                          opcional (a barra de progresso de um cadastro, uma barra de ferramentas). Sem etiqueta
 *                          (pré-título) dentro de janelas: ela pesa e aumenta o cabeçalho. Ao rolar o corpo, o
 *                          cabeçalho encolhe: some a descrição (e o que estiver em SobreposicaoRecolhivel) e o título
 *                          fica menor; o conteúdo extra continua. Volta ao tamanho cheio quando a pessoa volta ao topo.
 *                          Cadastro em etapas (`esconderTituloAoRolar`): ao rolar, tudo fica numa linha só. No
 *                          computador: o título, o nome da etapa, a barra, "Etapa X de N" e o X. No celular e no
 *                          tablet: o título (14 px) com o nome da etapa embaixo, em letras maiúsculas (10 px), a barra,
 *                          "X/N" e o X.
 *   SobreposicaoCorpo      a única área que rola.
 *   SobreposicaoAcoes      fixa na base (opcional): as ações juntas, alinhadas à direita, a principal na ponta; no
 *                          celular, uma ação ocupa a largura toda e duas ficam lado a lado, dividindo a largura (nunca
 *                          uma embaixo da outra). Rótulos de até duas palavras.
 *   SobreposicaoRodape     nota discreta embaixo das ações (opcional). A nota "Ambiente seguro." é a propriedade
 *                          `ambienteSeguro` das ações, desligada por padrão: só em janelas com dados pessoais ou
 *                          pagamento.
 *
 * Faixas do cabeçalho e das ações: só aparecem quando há conteúdo passando por baixo. O cabeçalho ganha a faixa cinza
 * clara (que se dissolve em branco) depois que a pessoa rola para baixo do topo; as ações, enquanto ainda há conteúdo
 * abaixo. Sem rolagem, os dois ficam limpos, no branco da janela.
 *
 * Altura: as janelas acompanham o conteúdo até 90% da tela. Cadastro em etapas (Stepper ou barra de progresso) usa
 * `alturaFixa`, para a janela não mudar de tamanho de uma etapa para outra.
 *
 * Foco ao abrir: pelo teclado, vai para o primeiro elemento da caixa. Pelo toque ou clique, se o primeiro elemento é um
 * campo, o foco fica na própria caixa: o campo só aparece selecionado quando a pessoa tocar nele.
 *
 * Comportamento (Radix Dialog): fundo escurecido com desfoque, foco preso dentro da caixa, rolagem da página travada,
 * fecha por Esc, clique fora ou no X e devolve o foco a quem abriu. Com `confirmarAoFechar` (dados preenchidos,
 * alterações não salvas), qualquer forma de fechar pergunta antes ("Sair sem salvar?"); com `bloquearFechamento`
 * (um envio em andamento), nenhuma fecha até terminar. Movimento pelos tokens do DS; com "menos movimento", a caixa
 * aparece sem deslizar e o cabeçalho encolhe sem animação.
 */

export type ModeloDeSobreposicao = "grande" | "extra-grande" | "tela-cheia" | "lateral" | "inferior";

/** Textos da pergunta "Sair sem salvar?". Os botões têm até duas palavras: "Sair" (secundário) e "Continuar" (principal). */
type TextosDaConfirmacao = { titulo?: string; descricao?: string; ficar?: string; sair?: string };

type ContextoDaSobreposicao = {
  /** O corpo foi rolado o bastante para o cabeçalho encolher. */
  rolado: boolean;
  setRolado: (v: boolean) => void;
  /** Fecha respeitando a confirmação e o bloqueio (o X e a alça usam isto). */
  pedirParaFechar: () => void;
};

/** O modelo em uso na tela atual (o cabeçalho da folha inferior abre espaço para a alça). */
const ContextoDoModelo = React.createContext<ModeloDeSobreposicao>("grande");

const Contexto = React.createContext<ContextoDaSobreposicao | null>(null);

/** Diz se o cabeçalho da sobreposição está encolhido (para peças próprias que queiram reagir a isso). */
export function useSobreposicaoCompacta() {
  return React.useContext(Contexto)?.rolado ?? false;
}

type SobreposicaoProps = Omit<React.ComponentProps<typeof DialogPrimitive.Root>, "modal"> & {
  /** Há dados preenchidos ou alterações não salvas: fechar pergunta antes. */
  confirmarAoFechar?: boolean;
  textosDaConfirmacao?: TextosDaConfirmacao;
  /** Um processo em andamento (envio, gravação): a janela não fecha até terminar. */
  bloquearFechamento?: boolean;
};

/** Raiz: controla abrir e fechar (controlada com open/onOpenChange ou sozinha com defaultOpen). */
function Sobreposicao({ open, defaultOpen, onOpenChange, confirmarAoFechar = false, textosDaConfirmacao, bloquearFechamento = false, children, ...props }: SobreposicaoProps) {
  const [interno, setInterno] = React.useState(defaultOpen ?? false);
  const aberto = open ?? interno;
  const [rolado, setRolado] = React.useState(false);
  const [confirmando, setConfirmando] = React.useState(false);

  const mudar = React.useCallback(
    (v: boolean) => {
      if (open === undefined) setInterno(v);
      onOpenChange?.(v);
      if (!v) setRolado(false);
    },
    [open, onOpenChange],
  );

  const pedirParaFechar = React.useCallback(() => {
    if (bloquearFechamento) return;
    if (confirmarAoFechar) setConfirmando(true);
    else mudar(false);
  }, [bloquearFechamento, confirmarAoFechar, mudar]);

  const ctx = React.useMemo(() => ({ rolado, setRolado, pedirParaFechar }), [rolado, pedirParaFechar]);
  const tx = {
    titulo: "Sair sem salvar?",
    descricao: "O que você preencheu nesta janela vai se perder.",
    ficar: "Continuar",
    sair: "Sair",
    ...textosDaConfirmacao,
  };

  return (
    <Contexto.Provider value={ctx}>
      <DialogPrimitive.Root
        data-slot="sobreposicao"
        open={aberto}
        onOpenChange={(v) => (v ? mudar(true) : pedirParaFechar())}
        {...props}
      >
        {children}
      </DialogPrimitive.Root>
      <AlertDialog open={confirmando} onOpenChange={setConfirmando}>
        {/* Ao abrir, o foco vai para "Continuar" (a ação segura), nunca para "Sair", que perde o que foi preenchido.
            Sem contorno para quem abriu com toque ou clique; com contorno grafite para quem abriu pelo teclado. */}
        <AlertDialogContent onOpenAutoFocus={(e) => { e.preventDefault(); focarConformeAEntrada((e.currentTarget as HTMLElement | null)?.querySelector<HTMLElement>('[data-acao="continuar"]')); }}>
          <AlertDialogHeader>
            <AlertDialogTitle>{tx.titulo}</AlertDialogTitle>
            <AlertDialogDescription>{tx.descricao}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => { setConfirmando(false); mudar(false); }}>{tx.sair}</AlertDialogCancel>
            <AlertDialogAction data-acao="continuar" onClick={() => setConfirmando(false)}>{tx.ficar}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Contexto.Provider>
  );
}

function SobreposicaoGatilho(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sobreposicao-gatilho" {...props} />;
}

/** Botão ou link que fecha (respeita a confirmação e o bloqueio). */
function SobreposicaoFechar({ onClick, asChild, ...props }: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const ctx = React.useContext(Contexto);
  if (asChild && React.isValidElement(props.children)) {
    const filho = props.children as React.ReactElement<{ onClick?: React.MouseEventHandler }>;
    return React.cloneElement(filho, {
      onClick: (e: React.MouseEvent) => { filho.props.onClick?.(e); if (!e.defaultPrevented) ctx?.pedirParaFechar(); },
    });
  }
  return <button type="button" data-slot="sobreposicao-fechar" onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) ctx?.pedirParaFechar(); }} {...props} />;
}

/* ── Tamanho e posição de cada modelo ─────────────────────────────── */
const MODELOS: Record<ModeloDeSobreposicao, string> = {
  grande:
    "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] sm:w-[min(840px,calc(100vw-4rem))] max-h-[min(90dvh,920px)] rounded-2xl " +
    "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-bottom-4",
  "extra-grande":
    "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] sm:w-[min(1200px,calc(100vw-4rem))] max-h-[90dvh] rounded-2xl " +
    "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=open]:slide-in-from-bottom-4",
  "tela-cheia":
    "inset-0 h-dvh w-full rounded-none data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
  lateral: "inset-y-0 h-dvh",
  inferior:
    "inset-x-0 bottom-0 max-h-[92dvh] w-full rounded-t-2xl sm:left-1/2 sm:right-auto sm:w-[min(640px,calc(100vw-2rem))] sm:-translate-x-1/2 " +
    "data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
};

const LARGURAS_DO_LATERAL = {
  md: "w-full sm:w-[500px] md:w-[540px]",
  lg: "w-full sm:w-[560px] md:w-[640px]",
} as const;

const DURACAO: Record<ModeloDeSobreposicao, string> = {
  grande: "duration-[var(--duration-normal)]",
  "extra-grande": "duration-[var(--duration-normal)]",
  "tela-cheia": "duration-[var(--duration-slow)]",
  lateral: "duration-300",
  inferior: "duration-[var(--duration-slow)]",
};

/** true a partir de 1024 px (computador). */
function useComputador() {
  return React.useSyncExternalStore(
    (avisar) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {};
      const mq = window.matchMedia("(min-width: 1024px)");
      mq.addEventListener("change", avisar);
      return () => mq.removeEventListener("change", avisar);
    },
    () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(min-width: 1024px)").matches : true),
    () => true,
  );
}

type SobreposicaoConteudoProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** Modelo no computador (e em todas as telas, sem `modeloNoCelular`). Padrão: "grande". */
  modelo?: ModeloDeSobreposicao;
  /** Outro modelo abaixo de 1024 px (celular e tablet). */
  modeloNoCelular?: Exclude<ModeloDeSobreposicao, "grande" | "extra-grande">;
  /**
   * Altura fixa, só para cadastro em etapas (Stepper ou barra de progresso): a grande fica com 90% da tela (até 920 px) e
   * a extra grande com 90% da tela, sem mudar de tamanho de uma etapa para outra. Sem ela, as duas acompanham o conteúdo
   * até esse limite.
   */
  alturaFixa?: boolean;
  /** Lado do painel lateral. */
  lado?: "direita" | "esquerda";
  /** Largura do painel lateral a partir do tablet: md (500/540 px) ou lg (560/640 px). */
  larguraDoLateral?: keyof typeof LARGURAS_DO_LATERAL;
  /** Texto do botão fechar para leitores de tela. */
  rotuloFechar?: string;
};

/** A caixa: fundo escurecido + a caixa do modelo, com as zonas (cabeçalho, corpo, ações, rodapé) em `children`. */
function SobreposicaoConteudo({
  modelo = "grande",
  modeloNoCelular,
  alturaFixa = false,
  lado = "direita",
  larguraDoLateral = "md",
  rotuloFechar = "Fechar",
  className,
  children,
  onOpenAutoFocus,
  ...props
}: SobreposicaoConteudoProps) {
  const ctx = React.useContext(Contexto);
  const computador = useComputador();
  const efetivo: ModeloDeSobreposicao = !computador && modeloNoCelular ? modeloNoCelular : modelo;
  const lateral = efetivo === "lateral";
  const inferior = efetivo === "inferior";
  const caixaRef = React.useRef<HTMLDivElement>(null);

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        data-slot="sobreposicao-fundo"
        className="fixed inset-0 z-50 bg-sobreposicao data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 duration-300 motion-reduce:animate-none"
      />
      <DialogPrimitive.Content
        ref={caixaRef}
        data-slot="sobreposicao-conteudo"
        data-modelo={efetivo}
        data-rolagem=""
        tabIndex={-1}
        onOpenAutoFocus={(e) => {
          onOpenAutoFocus?.(e);
          if (e.defaultPrevented || entradaDoFoco() !== "ponteiro") return;
          // Aberta pelo toque ou clique: se o primeiro elemento é um campo, o foco fica na caixa (o campo não aparece
          // selecionado antes de a pessoa tocar nele).
          const primeiro = primeiroFocavel(caixaRef.current);
          if (primeiro && ehCampo(primeiro)) {
            e.preventDefault();
            caixaRef.current?.focus({ preventScroll: true });
          }
        }}
        className={cn(
          "fixed z-50 flex max-w-full flex-col overflow-hidden bg-card text-card-foreground shadow-[var(--shadow-xl)] outline-none",
          "data-[state=open]:animate-in data-[state=closed]:animate-out ease-[var(--ease-out)] motion-reduce:animate-none",
          MODELOS[efetivo],
          DURACAO[efetivo],
          efetivo === "grande" && alturaFixa && "h-[min(90dvh,920px)]",
          efetivo === "extra-grande" && alturaFixa && "h-[90dvh]",
          lateral && LARGURAS_DO_LATERAL[larguraDoLateral],
          lateral &&
            (lado === "direita"
              ? "right-0 sm:rounded-l-3xl data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right"
              : "left-0 sm:rounded-r-3xl data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left"),
          className,
        )}
        {...props}
      >
        {inferior && <AlcaDaFolha caixaRef={caixaRef} />}
        <ContextoDoModelo.Provider value={efetivo}>{children}</ContextoDoModelo.Provider>
        <button
          type="button"
          aria-label={rotuloFechar}
          onClick={() => ctx?.pedirParaFechar()}
          className={cn(
            "absolute right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-[var(--duration-fast)] hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-4",
            inferior ? "top-5 sm:top-6" : "top-3 sm:top-4",
          )}
        >
          <XIcon className="h-5 w-5" aria-hidden />
        </button>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

/** Primeiro elemento que recebe o foco pelo Tab dentro da caixa (visível e habilitado). */
function primeiroFocavel(caixa: HTMLElement | null): HTMLElement | null {
  if (!caixa) return null;
  for (const el of caixa.querySelectorAll<HTMLElement>(FOCAVEIS)) {
    if (el.tabIndex < 0 || el.closest("[inert], [aria-hidden='true']")) continue;
    if (el.getClientRects().length === 0) continue;
    return el;
  }
  return null;
}

/** Campo de digitar ou escolher: mostra a borda de selecionado quando recebe o foco. */
function ehCampo(el: HTMLElement) {
  if (el.isContentEditable || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return true;
  if (el instanceof HTMLInputElement) return !["button", "submit", "reset", "checkbox", "radio", "range", "color", "file", "image"].includes(el.type);
  const papel = el.getAttribute("role");
  return papel === "combobox" || papel === "textbox" || papel === "searchbox" || papel === "spinbutton";
}

/**
 * Alça da folha inferior: arrastar para baixo fecha (mais de 120 px ou um puxão rápido); soltar antes volta ao lugar.
 * Fica por cima do cabeçalho, na borda de cima da folha, para a faixa do cabeçalho chegar até os cantos arredondados.
 * Para quem não arrasta, o X e o Esc continuam fechando; a alça em si é só visual para leitores de tela.
 */
function AlcaDaFolha({ caixaRef }: { caixaRef: React.RefObject<HTMLDivElement | null> }) {
  const ctx = React.useContext(Contexto);
  const inicio = React.useRef<{ y: number; t: number } | null>(null);
  const mover = (dy: number, animar: boolean) => {
    const caixa = caixaRef.current;
    if (!caixa) return;
    caixa.style.transition = animar ? "transform var(--duration-normal) var(--ease-out)" : "none";
    caixa.style.transform = dy > 0 ? `translateY(${dy}px)` : "";
  };
  return (
    <div
      aria-hidden
      data-slot="sobreposicao-alca"
      className="absolute inset-x-0 top-0 z-30 flex h-5 cursor-grab touch-none justify-center pt-2 active:cursor-grabbing"
      onPointerDown={(e) => {
        inicio.current = { y: e.clientY, t: performance.now() };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!inicio.current) return;
        mover(Math.max(0, e.clientY - inicio.current.y), false);
      }}
      onPointerUp={(e) => {
        if (!inicio.current) return;
        const dy = e.clientY - inicio.current.y;
        const veloz = dy / Math.max(1, performance.now() - inicio.current.t) > 0.6;
        inicio.current = null;
        mover(0, true);
        if (dy > 120 || (veloz && dy > 24)) ctx?.pedirParaFechar();
      }}
      onPointerCancel={() => { inicio.current = null; mover(0, true); }}
    >
      <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
    </div>
  );
}

type SobreposicaoCabecalhoProps = {
  /**
   * Obsoleto: janelas e painéis não têm etiqueta (pré-título); o cabeçalho é título e descrição. Continua aceito só
   * para não quebrar quem já usa.
   * @deprecated
   */
  etiqueta?: React.ReactNode;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  /**
   * A situação do item, acima do título (por exemplo, um ChipDeEstado "Entregue" nos detalhes de um pedido). Some quando
   * o cabeçalho encolhe, junto com a descrição.
   */
  situacao?: React.ReactNode;
  /**
   * Ilustração à direita do título e da descrição (um IconeIlustrado, como a caixa com check de um pedido entregue).
   * Opcional e decorativa; some quando o cabeçalho encolhe. Use junto com `situacao`, que deixa o canto do X livre.
   */
  ilustracao?: React.ReactNode;
  /**
   * Encolhe ao rolar o corpo (padrão): some a descrição e o título fica menor. `false` mantém o cabeçalho cheio.
   * `"celular"` encolhe só abaixo de 1024 px (celular e tablet); no computador o cabeçalho fica inteiro (cadastro em
   * etapas).
   */
  compactarAoRolar?: boolean | "celular";
  /**
   * Quando o cabeçalho encolhe, tudo fica numa linha só, ao lado do X: no computador, o título e o conteúdo extra
   * (no cadastro em etapas, o nome da etapa, a barra e "Etapa X de N"); no celular e no tablet, o título (14 px) com o
   * nome da etapa embaixo, em letras maiúsculas (10 px), a barra e "X/N". Para o cadastro em etapas.
   */
  esconderTituloAoRolar?: boolean;
  /**
   * Conteúdo extra embaixo do título, que continua visível quando o cabeçalho encolhe (o progresso de um cadastro, uma
   * barra de ferramentas). Ocupa a largura toda, até a mesma margem do corpo.
   */
  children?: React.ReactNode;
  className?: string;
  "data-slot"?: string;
};

/**
 * Cabeçalho fixo. Sem rolagem, fica limpo, no branco da janela; quando o conteúdo passa por baixo, ganha uma faixa cinza
 * clara que se dissolve em branco sobre o corpo. Título 20 px no celular e 24 px a partir de 640 px; encolhido, 18 px e
 * 20 px, sem a descrição.
 */
function SobreposicaoCabecalho({ etiqueta, titulo, descricao, situacao, ilustracao, compactarAoRolar = true, esconderTituloAoRolar = false, children, className, "data-slot": slot }: SobreposicaoCabecalhoProps) {
  const ctx = React.useContext(Contexto);
  const modelo = React.useContext(ContextoDoModelo);
  const computador = useComputador();
  const compactavel = compactarAoRolar === true || (compactarAoRolar === "celular" && !computador);
  const compacto = compactavel && !!ctx?.rolado;
  // Com esconderTituloAoRolar, ao encolher, tudo fica numa linha só: o título, o conteúdo extra e o X.
  const semTitulo = false;
  const linhaCompleta = compacto && esconderTituloAoRolar;
  // No celular e no tablet, o nome da etapa vira um rótulo pequeno embaixo do título, para caber tudo na mesma faixa.
  const empilhada = linhaCompleta && !computador;
  // Ao passar para o computador com o cabeçalho encolhido (girar o tablet, por exemplo), ele volta inteiro.
  React.useEffect(() => {
    if (!compactavel && ctx?.rolado) ctx.setRolado(false);
  }, [compactavel, ctx]);
  return (
    <div
      data-slot={slot ?? "sobreposicao-cabecalho"}
      data-compacto={compacto ? "" : undefined}
      data-compactavel={compactavel ? "" : undefined}
      data-titulo-oculto={semTitulo ? "" : undefined}
      data-linha-completa={linhaCompleta ? "" : undefined}
      data-linha-empilhada={empilhada ? "" : undefined}
      className={cn(
        "ds-painel-lateral__topo ds-painel-lateral__topo--sobre group/sobreposicao relative z-10 shrink-0 px-4 pt-4 pr-14 sm:px-8 sm:pt-5 sm:pr-16",
        modelo === "inferior" && "pt-6 sm:pt-7",
        empilhada ? "grid grid-cols-[minmax(0,auto)_minmax(3rem,1fr)_auto] items-center gap-x-3 pt-4 sm:pt-5" : linhaCompleta && "flex items-center gap-4 pt-6",
        className,
      )}
    >
      {(etiqueta || situacao) && (
        <Recolhivel compacto={compacto}>
          {etiqueta && (
            <div className="mb-2">
              <EtiquetaComMarcador tamanho="auto-p">{etiqueta}</EtiquetaComMarcador>
            </div>
          )}
          {situacao && <div data-slot="sobreposicao-situacao" className="mb-2 flex flex-wrap items-center gap-2">{situacao}</div>}
        </Recolhivel>
      )}
      <TituloRecolhivel ativo={esconderTituloAoRolar} compacto={semTitulo} className={cn(empilhada ? "col-start-1 row-start-1 min-w-0" : linhaCompleta && "shrink-0")}>
      <div data-slot="sobreposicao-titulo-e-ilustracao" className={cn(ilustracao && "flex items-center gap-4")}>
        <div className={cn(ilustracao && "min-w-0 flex-1")}>
          <DialogPrimitive.Title
            data-slot="sobreposicao-titulo"
            className={cn(
              "font-extrabold leading-tight tracking-[-0.025em] text-foreground transition-[font-size] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
              empilhada ? "truncate text-body-sm sm:text-body-sm" : linhaCompleta ? "text-subtitle" : compacto ? "text-subtitle sm:text-h4" : "text-h4 sm:text-h3",
            )}
          >
            {semViuvasNos(titulo)}
          </DialogPrimitive.Title>
          {descricao ? (
            <Recolhivel compacto={compacto}>
              <DialogPrimitive.Description className="mt-1 text-label leading-snug text-muted-foreground sm:text-body-sm">
                {semViuvasNos(descricao)}
              </DialogPrimitive.Description>
            </Recolhivel>
          ) : (
            <DialogPrimitive.Description className="sr-only">{titulo}</DialogPrimitive.Description>
          )}
        </div>
        {ilustracao && (
          // Com a situação acima, a ilustração pode avançar até a margem do corpo (o X fica na linha da situação).
          <div
            data-slot="sobreposicao-ilustracao"
            aria-hidden
            className={cn(
              "shrink-0 overflow-hidden transition-[max-width,opacity,margin] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
              situacao && !compacto && "-mr-12 sm:-mr-10",
              compacto ? "max-w-0 opacity-0" : "max-w-44 opacity-100",
            )}
          >
            {/* 8 px de folga em volta: a mancha inclinada da ilustração não fica cortada pela borda. */}
            <Recolhivel compacto={compacto}><div className="p-2">{ilustracao}</div></Recolhivel>
          </div>
        )}
      </div>
      </TituloRecolhivel>
      {children && (
        <div
          data-slot="sobreposicao-cabecalho-extra"
          className={cn(
            "-mr-10 transition-[margin] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none sm:-mr-8",
            empilhada ? "contents" : linhaCompleta ? "mt-0 min-w-0 flex-1 border-l border-border pl-4" : semTitulo ? "mt-2 sm:mt-0.5" : compacto ? "mt-3" : "mt-4",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/** Com `esconderTituloAoRolar`, o título fica num bloco que se encaixa na linha única do cabeçalho encolhido. */
function TituloRecolhivel({ ativo, compacto, className, children }: { ativo: boolean; compacto: boolean; className?: string; children: React.ReactNode }) {
  return ativo ? <Recolhivel compacto={compacto} className={className}>{children}</Recolhivel> : <>{children}</>;
}

/** Some (encolhendo) quando o cabeçalho encolhe. Interno; para peças do conteúdo extra, use SobreposicaoRecolhivel. */
function Recolhivel({ compacto, children, className }: { compacto: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden={compacto || undefined}
      data-recolhivel=""
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--duration-normal)] ease-[var(--ease-out)] motion-reduce:transition-none",
        compacto ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
        className,
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

/** Parte do conteúdo extra do cabeçalho que some quando ele encolhe (por exemplo, "Etapa 2 de 9" ou um aviso). */
function SobreposicaoRecolhivel({ children, className }: { children: React.ReactNode; className?: string }) {
  const compacto = useSobreposicaoCompacta();
  return <Recolhivel compacto={compacto} className={className}>{children}</Recolhivel>;
}

/**
 * Corpo: a única área que rola. Informa a rolagem ao cabeçalho (encolhe depois de 24 px rolados e volta perto do topo,
 * com folga entre os dois para não ficar piscando; com pouco conteúdo para rolar, o cabeçalho não encolhe) e marca a
 * caixa para as faixas: `data-rolado-acima` (há conteúdo passando por baixo do cabeçalho) e `data-mais-abaixo` (ainda há
 * conteúdo embaixo das ações). Confere de novo quando o conteúdo ou a janela mudam de tamanho.
 */
const SobreposicaoCorpo = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(function SobreposicaoCorpo({ className, onScroll, ...props }, ref) {
  const ctx = React.useContext(Contexto);
  const interno = React.useRef<HTMLDivElement | null>(null);
  const juntarRef = React.useCallback(
    (el: HTMLDivElement | null) => {
      interno.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
    },
    [ref],
  );

  /* As faixas do cabeçalho e das ações: só com conteúdo passando por baixo. */
  const marcarFaixas = React.useCallback(() => {
    const el = interno.current;
    const caixa = el?.closest<HTMLElement>("[data-rolagem]");
    if (!el || !caixa) return;
    const acima = el.scrollTop > 1;
    const abaixo = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    caixa.toggleAttribute("data-rolado-acima", acima);
    caixa.toggleAttribute("data-mais-abaixo", abaixo);
  }, []);

  React.useLayoutEffect(() => {
    const el = interno.current;
    if (!el) return;
    marcarFaixas();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => marcarFaixas());
    const observar = () => {
      ro.disconnect();
      ro.observe(el);
      Array.from(el.children).forEach((filho) => ro.observe(filho));
    };
    observar();
    const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(() => { observar(); marcarFaixas(); });
    mo?.observe(el, { childList: true });
    return () => { ro.disconnect(); mo?.disconnect(); };
  }, [marcarFaixas]);

  return (
    <div
      ref={juntarRef}
      data-slot="sobreposicao-corpo"
      className={cn("ds-painel-lateral__corpo flex-1 overflow-y-auto overscroll-contain px-4 sm:px-8", className)}
      onScroll={(e) => {
        onScroll?.(e);
        marcarFaixas();
        if (!ctx) return;
        const el = e.currentTarget;
        const y = el.scrollTop;
        // Sem cabeçalho que encolhe (compactarAoRolar false, ou "celular" no computador), nada some ao rolar.
        const cabecalho = el.parentElement?.querySelector<HTMLElement>("[data-compactavel]");
        if (!ctx.rolado && y > 24 && cabecalho) {
          // Só encolhe se, depois de encolher, ainda sobrar conteúdo para rolar; senão o corpo cresceria, a rolagem
          // voltaria ao topo e o cabeçalho abriria de novo (piscando). O ganho: o que some e o título que diminui.
          const titulo = cabecalho.querySelector<HTMLElement>("[data-slot=sobreposicao-titulo]");
          const ganho =
            [...cabecalho.querySelectorAll<HTMLElement>("[data-recolhivel]")].filter((r) => !r.parentElement?.closest("[data-recolhivel]")).reduce((t, r) => t + r.offsetHeight, 0) +
            (titulo ? titulo.offsetHeight * 0.4 : 0) +
            24;
          if (el.scrollHeight - el.clientHeight - ganho > 24) ctx.setRolado(true);
        } else if (ctx.rolado && (y < 4 || !cabecalho)) ctx.setRolado(false);
      }}
      {...props}
    />
  );
});

type SobreposicaoAcoesProps = React.ComponentProps<"div"> & {
  /**
   * Mostra a nota "Ambiente seguro." (cadeado) embaixo das ações. Desligada por padrão: use só em janelas que pedem
   * dados pessoais (documento, endereço, telefone, senha) ou pagamento, onde a nota tranquiliza quem preenche. Numa
   * janela de edição simples, de leitura ou de configuração, ela não diz nada e só ocupa espaço.
   */
  ambienteSeguro?: boolean;
  /** Texto da nota de segurança. Padrão: "Ambiente seguro.". */
  rotuloDoAmbienteSeguro?: React.ReactNode;
};

/**
 * Ações fixas na base, a mesma regra do alinhamento das ações de formulários e janelas: juntas e alinhadas à direita, com
 * a principal na ponta (escreva a secundária primeiro). No celular, uma ação ocupa a largura toda; duas ficam lado a
 * lado, dividindo a largura, nunca uma embaixo da outra; rótulos de até duas palavras. A faixa só aparece enquanto há conteúdo rolando por baixo. Com `ambienteSeguro`,
 * a nota de segurança aparece centralizada embaixo dos botões, na mesma faixa.
 */
function SobreposicaoAcoes({ className, ambienteSeguro = false, rotuloDoAmbienteSeguro = "Ambiente seguro.", ...props }: SobreposicaoAcoesProps) {
  const acoes = (
    <div
      data-slot="sobreposicao-acoes"
      className={cn(
        "ds-painel-lateral__acoes flex shrink-0 items-center justify-end gap-3 px-4 sm:px-8 max-sm:grid max-sm:auto-cols-fr max-sm:grid-flow-col max-sm:*:min-w-0",
        className,
      )}
      {...props}
    />
  );
  if (!ambienteSeguro) return acoes;
  return (
    <>
      {acoes}
      <SobreposicaoRodape><Lock aria-hidden />{rotuloDoAmbienteSeguro}</SobreposicaoRodape>
    </>
  );
}

/**
 * Nota discreta embaixo das ações, centralizada; na faixa das ações quando ela aparece. Para a nota de segurança, use
 * `ambienteSeguro` nas ações; o rodapé fica para outra nota curta que a janela precise.
 */
function SobreposicaoRodape({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sobreposicao-rodape" className={cn("ds-painel-lateral__rodape shrink-0 px-4 sm:px-8", className)} {...props} />;
}

export {
  Sobreposicao,
  SobreposicaoGatilho,
  SobreposicaoFechar,
  SobreposicaoConteudo,
  SobreposicaoCabecalho,
  SobreposicaoRecolhivel,
  SobreposicaoCorpo,
  SobreposicaoAcoes,
  SobreposicaoRodape,
};
export type { SobreposicaoProps, SobreposicaoConteudoProps, SobreposicaoCabecalhoProps, SobreposicaoAcoesProps, TextosDaConfirmacao };
