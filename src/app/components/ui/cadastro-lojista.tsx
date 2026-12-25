"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Check, Store, X, XCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn, semViuvas } from "./utils";
import { Button } from "./button";
import { Stepper, type StepperEtapa, type StepperVariante } from "./stepper";
import { Progress } from "./progress";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { IconeComBase } from "./painel-dados";
import { Nota } from "./nota";
import { Campo, MensagemDeErro, GradeDeCampos, ResumoDeErros, AnuncioDeErros, type CampoProps, type ErroDoResumo } from "./campo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "./drawer";
import { useSobreposicaoCompacta } from "./sobreposicao";

/**
 * Cadastro do lojista
 *
 * 1º passo, na gaveta "Vamos apresentar sua loja?" (página para parceiros):
 * - FormularioApresentarLoja: nome da loja e e-mail, botão Continuar e, se o produto passar, frases de tranquilidade.
 * - GavetaApresentarLoja: a gaveta inferior com o formulário (tom escuro em páginas no tema escuro).
 *
 * Cadastro em 5 etapas (Responsável · Dados da loja · Plano · Revisão · Pagamento), peças reaproveitáveis:
 * - MolduraDoCadastro: card com o Stepper do design system no topo (abas, ícones ou barra) ou numa coluna à esquerda (vertical).
 *   Com mais de 5 etapas, o Stepper dá lugar à Barra de progresso do DS (Progress), com o nome da etapa em cima e
 *   "Etapa X de N" embaixo dele no celular (à direita, na mesma linha, no computador); o trilho da barra fica cinza
 *   claro até começar a ser preenchido. Em qualquer variante: muitas etapas lado a lado ficam apertadas e difíceis de ler.
 * - EtapaDoCadastro: título da etapa visível acima da explicação (20 px no celular, 24 px do 640 px em diante; recebe
 *   o foco a cada etapa; títulos de bloco dentro da etapa ficam menores: 18 px no celular, 20 px do 640 px em diante), explicação, aviso de campos obrigatórios, erro geral,
 *   formulário, coluna lateral e a barra de ações presa ao pé. Os erros dos campos aparecem só embaixo de cada campo,
 *   mesmo com 2 ou mais, sem resumo no topo; ao Continuar, o foco vai para o primeiro campo com erro (irAoPrimeiroErro).
 * - GradeDeCampos: um campo por linha; dois por linha só quando cada campo fica com 240 px ou mais.
 * - ResumoDeErros: Alerta de erro com a lista dos campos a conferir (cada item leva ao campo). Fica fora do cadastro em
 *   etapas: nas etapas, cada erro aparece só embaixo do seu campo, mesmo com 2 ou mais.
 *
 * Responsivo pela largura do próprio cadastro (container queries), não pela
 * largura da tela: o mesmo cadastro funciona na página inteira, num card estreito ou ao lado de outra coluna.
 * - A coluna lateral só fica ao lado do formulário quando a etapa tem 56rem (896 px) ou mais; antes disso, desce para
 *   baixo do formulário. O formulário é sempre a coluna principal; a lateral tem de 15rem a 18rem.
 * - LateralDaEtapa: ícone na base (IconeComBase, tom marca), título, explicação e um destaque num Alerta do design system
 *   (info; aviso usa o Alerta de aviso).
 * - BarraDaEtapa: Voltar (secundário) e Continuar (principal), juntos no canto inferior direito, com estado
 *   "carregando"; presa ao pé da tela (respeitando a área segura do celular) quando o formulário é mais alto que a tela.
 * - ListaDeRevisao, BlocoDeRevisao e LinhaDeDado: o resumo da etapa Revisão, em blocos que abrem e fecham,
 *   com Editar para voltar à etapa.
 *
 * Só apresentação: nenhum componente grava dados nem consulta serviços. A validação padrão do 1º passo é de
 * formato (nome com 2 letras ou mais e e-mail no formato nome@exemplo.com); regras de negócio ficam no produto.
 */

const foco = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0";

/* ── Campo com rótulo, ajuda e erro ─────────────────────────────── */
/* O campo padrão do DS é o Campo (ui/campo.tsx): CampoDoCadastro e MensagemDeErro são os mesmos
   componentes, com os nomes de antes para quem já os usa. */
type CampoDoCadastroProps = CampoProps;
const CampoDoCadastro = Campo;

/* ── 1º passo: Vamos apresentar sua loja? ────────────────────────── */
const textosPadraoApresentar = {
  titulo: "Vamos apresentar sua loja?",
  loja: "Como sua loja se chama?",
  lojaPlaceholder: "Ex.: Ateliê Aurora",
  email: "E-mail",
  emailPlaceholder: "nome@exemplo.com",
  botao: "Continuar",
  tranquilidade: [] as string[],
  jaTem: "Já tem conta?",
  entrar: "Entrar",
  fechar: "Fechar",
  erroLoja: "Informe o nome da loja (pelo menos 2 letras).",
  erroEmailVazio: "Informe seu e-mail.",
  erroEmail: "Confira o e-mail. Ele precisa ter o formato nome@exemplo.com.",
};
type TextosApresentar = typeof textosPadraoApresentar;
type DadosApresentar = { loja: string; email: string };
type ErrosApresentar = Partial<Record<keyof DadosApresentar, string | null>>;

function validarApresentar(d: DadosApresentar, tx: TextosApresentar): ErrosApresentar {
  const loja = d.loja.trim();
  const email = d.email.trim();
  return {
    loja: (loja.match(/\p{L}/gu) ?? []).length < 2 ? tx.erroLoja : null,
    email: !email ? tx.erroEmailVazio : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? null : tx.erroEmail,
  };
}

type FormularioApresentarLojaProps = {
  /** card: com título próprio. gaveta: o título fica no cabeçalho da gaveta. */
  variante?: "card" | "gaveta";
  idTitulo?: string;
  valoresIniciais?: Partial<DadosApresentar>;
  onContinuar?: (dados: DadosApresentar) => void;
  /** Troca a validação padrão (formato). */
  validar?: (dados: DadosApresentar) => ErrosApresentar;
  /** Link "Entrar" (padrão: #). */
  hrefEntrar?: string;
  textos?: Partial<TextosApresentar>;
  className?: string;
};

function FormularioApresentarLoja({ variante = "card", idTitulo, valoresIniciais, onContinuar, validar, hrefEntrar = "#", textos, className }: FormularioApresentarLojaProps) {
  const tx = { ...textosPadraoApresentar, ...textos };
  const gaveta = variante === "gaveta";
  const id = React.useId();
  const [dados, setDados] = React.useState<DadosApresentar>({ loja: valoresIniciais?.loja ?? "", email: valoresIniciais?.email ?? "" });
  const [erros, setErros] = React.useState<ErrosApresentar>({});
  const [tentou, setTentou] = React.useState(false);
  const checar = (d: DadosApresentar) => (validar ? validar(d) : validarApresentar(d, tx));

  const mudar = (campo: keyof DadosApresentar, valor: string) => {
    const novo = { ...dados, [campo]: valor };
    setDados(novo);
    if (tentou) setErros(checar(novo));
  };

  function continuar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTentou(true);
    const novos = checar(dados);
    setErros(novos);
    if (Object.values(novos).some(Boolean)) {
      // O foco vai para o primeiro campo com erro, depois que a tela mostra os erros.
      const form = e.currentTarget;
      requestAnimationFrame(() => form.querySelector<HTMLInputElement>("[aria-invalid=true]")?.focus());
      return;
    }
    onContinuar?.({ loja: dados.loja.trim(), email: dados.email.trim() });
  }

  return (
    <form
      data-slot="formulario-apresentar-loja"
      onSubmit={continuar}
      noValidate
      aria-labelledby={gaveta ? idTitulo : `${id}-titulo`}
      aria-label={gaveta && !idTitulo ? tx.titulo : undefined}
      className={className}
    >
      {!gaveta && (
        <h2 id={`${id}-titulo`} className="mb-5 flex items-center gap-2 text-h4 leading-7 font-extrabold tracking-tight text-foreground">
          <Store className="size-5 shrink-0 text-primary-text" aria-hidden />
          {tx.titulo}
        </h2>
      )}
      <div className="ds-campos">
        <CampoDoCadastro rotulo={tx.loja} placeholder={tx.lojaPlaceholder} autoComplete="organization" maxLength={120} value={dados.loja} onChange={(e) => mudar("loja", e.target.value)} erro={erros.loja} />
        <CampoDoCadastro rotulo={tx.email} placeholder={tx.emailPlaceholder} type="email" inputMode="email" autoComplete="email" maxLength={254} value={dados.email} onChange={(e) => mudar("email", e.target.value)} erro={erros.email} />
      </div>
      <Button type="submit" size="lg" className="mt-6 h-12 w-full text-body leading-6">
        {tx.botao} <ArrowRight aria-hidden />
      </Button>
      <ul className="mt-4 space-y-1">
        {tx.tranquilidade.map((t) => (
          <li key={t} className="flex items-start gap-2 text-body-sm leading-5 text-muted-foreground">
            <Check className="mt-1 size-4 shrink-0 text-success" aria-hidden /> {t}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-body-sm leading-5 text-muted-foreground">
        {tx.jaTem}{" "}
        <a href={hrefEntrar} className={cn("rounded-sm font-semibold text-primary-text underline underline-offset-4", foco)}>{tx.entrar}</a>
      </p>
    </form>
  );
}

type GavetaApresentarLojaProps = Omit<FormularioApresentarLojaProps, "variante" | "idTitulo"> & {
  aberta: boolean;
  onAbertaChange: (aberta: boolean) => void;
  /** escuro: em páginas que usam o tema escuro. */
  tom?: "claro" | "escuro";
  container?: HTMLElement | null;
};

function GavetaApresentarLoja({ aberta, onAbertaChange, tom = "claro", container, textos, ...props }: GavetaApresentarLojaProps) {
  const tx = { ...textosPadraoApresentar, ...textos };
  return (
    <Drawer open={aberta} onOpenChange={onAbertaChange}>
      <DrawerContent container={container} className={cn("max-h-[92dvh] text-foreground md:mx-auto md:max-w-lg", tom === "escuro" && "dark bg-[var(--graphite-950)]")}>
        <DrawerHeader className="flex-row items-center justify-between gap-3 px-5 pt-3 pb-2 text-left">
          <DrawerTitle className="flex items-center gap-2 text-h4 leading-7 font-extrabold tracking-tight text-foreground">
            <Store className="size-5 shrink-0 text-primary-text" aria-hidden />
            {tx.titulo}
          </DrawerTitle>
          <DrawerClose aria-label={tx.fechar} className={cn("flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground", foco)}>
            <X className="size-5" aria-hidden />
          </DrawerClose>
          <DrawerDescription className="sr-only">{tx.titulo}</DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <FormularioApresentarLoja {...props} textos={textos} variante="gaveta" />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

/* ── Cadastro em etapas ──────────────────────────────────────────── */
type MolduraDoCadastroProps = {
  etapas: StepperEtapa[];
  atual: number;
  concluidas?: number[];
  /** Etapas feitas com algo a corrigir (marcador vermelho com "!"). */
  comAtencao?: number[];
  /** Etapas que esperam algo que não depende da pessoa (marcador âmbar com relógio). */
  aguardando?: number[];
  /** Etapas que a pessoa não pode abrir agora (marcador cinza com cadeado). */
  desabilitadas?: number[];
  onIrPara?: (indice: number) => void;
  rotulo?: string;
  /**
   * Desenho do Stepper (padrão "abas"). "vertical": a lista de etapas fica numa coluna à esquerda, presa no topo ao
   * rolar, quando o cadastro tem 56rem (896 px) ou mais; abaixo disso, vira a barra de progresso no topo.
   */
  variante?: StepperVariante;
  /** Título curto acima da lista vertical (por exemplo, "Cadastro"). */
  tituloDaLista?: string;
  /**
   * Avisos da etapa (AlertaComAcao de erro ou de aviso, com onFechar), na área de conteúdo, acima do título. Ficam na
   * moldura, fora da etapa: continuam no lugar nas etapas seguintes, sem piscar nem ser anunciados de novo, até a
   * pessoa fechar.
   */
  aviso?: React.ReactNode;
  /**
   * Dentro de uma janela (Sobreposição ou SidePanel): sem a borda do card, que a janela já faz esse papel. Com mais de 5
   * etapas, o progresso sai da moldura e vai para o cabeçalho da janela (ProgressoDoCadastro), que encolhe ao rolar. A
   * etapa ocupa o corpo todo da janela e a barra de botões fica no pé dela, mesmo com poucos campos.
   */
  dentroDeJanela?: boolean;
  children: React.ReactNode;
  className?: string;
};

function MolduraDoCadastro({ etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo = "Etapas do cadastro da loja", variante = "abas", tituloDaLista, aviso, dentroDeJanela = false, children, className }: MolduraDoCadastroProps) {
  const caixa = dentroDeJanela ? "@container/moldura flex min-w-0 flex-1 flex-col" : "@container/moldura min-w-0 rounded-xl border border-border bg-card";
  const janela = dentroDeJanela ? "" : undefined;
  const comuns = { etapas, atual, concluidas, comAtencao, aguardando, desabilitadas, onIrPara, rotulo };
  /* Área de conteúdo: os avisos (se houver) e a etapa. Os avisos usam o mesmo respiro lateral da etapa. */
  const conteudo = (
    <div data-slot="conteudo-do-cadastro" className={cn("@container/conteudo min-w-0", dentroDeJanela && "flex flex-1 flex-col")}>
      {aviso && (
        <div data-slot="avisos-da-etapa" className="space-y-4 px-4 pt-6 @min-[40rem]/conteudo:px-8 @min-[40rem]/conteudo:pt-8">
          {aviso}
        </div>
      )}
      {children}
    </div>
  );
  /* Mais de 5 etapas: a Barra de progresso do DS (Progress) no lugar do Stepper, em qualquer variante. Em cima, "Etapa X
     de N" e o nome da etapa atual; a barra enche conforme as etapas já preenchidas (feitas, com algo a corrigir ou em
     análise), como na pesquisa em etapas. */
  if (etapas.length > 5) {
    return (
      <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante="progresso" className={cn(caixa, className)}>
        {!dentroDeJanela && (
          <div className="px-4 pt-6 @min-[40rem]/moldura:px-8 @min-[40rem]/moldura:pt-8">
            <ProgressoDoCadastro etapas={etapas} atual={atual} concluidas={concluidas} comAtencao={comAtencao} aguardando={aguardando} rotulo={rotulo} />
          </div>
        )}
        {conteudo}
      </div>
    );
  }
  if (variante === "vertical") {
    return (
      <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante="vertical" className={cn(caixa, className)}>
        <div className="@min-[56rem]/moldura:grid @min-[56rem]/moldura:grid-cols-[18rem_minmax(0,1fr)]">
          <div data-slot="lista-de-etapas" className="hidden border-r border-border p-6 @min-[56rem]/moldura:block">
            <div className="sticky top-6">
              {tituloDaLista && <p className="mb-4 px-3 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{tituloDaLista}</p>}
              <Stepper {...comuns} variante="vertical" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="px-4 pt-6 @min-[40rem]/moldura:px-8 @min-[40rem]/moldura:pt-8 @min-[56rem]/moldura:hidden">
              <Stepper {...comuns} variante="barra" />
            </div>
            {conteudo}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div data-slot="moldura-do-cadastro" data-janela={janela} data-variante={variante} className={cn(caixa, className)}>
      <div className={cn("px-4 pt-6 @min-[40rem]/moldura:px-8", variante === "abas" ? "@min-[40rem]/moldura:pt-4" : "@min-[40rem]/moldura:pt-8", dentroDeJanela && "pt-0 @min-[40rem]/moldura:pt-0")}>
        <Stepper {...comuns} variante={variante} />
      </div>
      {conteudo}
    </div>
  );
}

type ProgressoDoCadastroProps = Pick<MolduraDoCadastroProps, "etapas" | "atual" | "concluidas" | "comAtencao" | "aguardando" | "rotulo"> & { className?: string };

/**
 * Progresso de um cadastro com mais de 5 etapas: o nome da etapa atual, "Etapa X de N" (embaixo do nome no celular e à
 * direita, na mesma linha, a partir de 640 px) e a Barra de progresso do DS, com o trilho cinza claro até começar a ser
 * preenchido. A barra enche conforme as etapas já preenchidas (feitas, com algo a corrigir ou em análise).
 * Fica na MolduraDoCadastro ou, numa janela, no cabeçalho dela (SobreposicaoCabecalho com esconderTituloAoRolar): quando
 * a pessoa rola, tudo fica numa linha só. No computador, a linha tem o título, o nome da etapa, a barra, "Etapa X de N"
 * e o X. No celular e no tablet, tem o título da janela (14 px) com o nome da etapa embaixo, em letras maiúsculas
 * (Legenda pequena, 10 px), a barra, "X/N" e o X.
 */
function ProgressoDoCadastro({ etapas, atual, concluidas, comAtencao, aguardando, rotulo = "Etapas do cadastro da loja", className }: ProgressoDoCadastroProps) {
  const compacto = useSobreposicaoCompacta();
  const reduzir = useReducedMotion();
  const total = etapas.length;
  const feitas = concluidas ?? etapas.map((_, i) => i).filter((i) => i < atual);
  const preenchidas = new Set([...feitas, ...(comAtencao ?? []), ...(aguardando ?? [])]).size;
  const valor = Math.round((Math.min(preenchidas, total) / total) * 100);
  const corrente = etapas[atual];
  // Ao passar de duas linhas para uma (e voltar), o nome e a barra deslizam até o novo lugar.
  const movimento = { duration: reduzir ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] as const };
  return (
    <div
      data-slot="progresso-do-cadastro"
      data-compacto={compacto ? "" : undefined}
      className={cn("@container/progresso min-w-0", compacto && "flex items-center gap-4 pr-8 group-data-[linha-empilhada]/sobreposicao:contents", className)}
    >
      {corrente && (
        // Marcada como recolhível: a janela soma a altura dela ao espaço que ganha ao encolher (a barra sobe para a linha do nome).
        <div
          data-recolhivel={compacto ? undefined : ""}
          className={cn(
            "flex min-w-0 flex-col",
            compacto ? "contents" : "@min-[40rem]/progresso:flex-row @min-[40rem]/progresso:items-baseline @min-[40rem]/progresso:justify-between @min-[40rem]/progresso:gap-4",
          )}
        >
          <motion.p layout="position" transition={movimento} key={atual} className={cn("min-w-0 text-body font-bold sm:text-subtitle leading-tight text-foreground animate-in fade-in slide-in-from-bottom-1 duration-[var(--duration-normal)] motion-reduce:animate-none", compacto && "max-w-[60%] truncate text-body group-data-[linha-empilhada]/sobreposicao:col-start-1 group-data-[linha-empilhada]/sobreposicao:row-start-2 group-data-[linha-empilhada]/sobreposicao:max-w-none group-data-[linha-empilhada]/sobreposicao:pt-0.5 group-data-[linha-empilhada]/sobreposicao:text-caption-sm group-data-[linha-empilhada]/sobreposicao:font-semibold group-data-[linha-empilhada]/sobreposicao:uppercase group-data-[linha-empilhada]/sobreposicao:tracking-[0.08em] group-data-[linha-empilhada]/sobreposicao:text-muted-foreground sm:group-data-[linha-empilhada]/sobreposicao:text-caption-sm sm:group-data-[linha-empilhada]/sobreposicao:font-semibold sm:group-data-[linha-empilhada]/sobreposicao:uppercase sm:group-data-[linha-empilhada]/sobreposicao:tracking-[0.08em] sm:group-data-[linha-empilhada]/sobreposicao:text-muted-foreground")}>
            {compacto ? corrente.titulo : semViuvas(corrente.titulo)}
          </motion.p>
          {/* Encolhido, "Etapa X de N" some no celular e vai para depois da barra no computador (linha completa). */}
          <p
            className={cn(
              "shrink-0 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground animate-in fade-in duration-[var(--duration-normal)] motion-reduce:animate-none",
              compacto ? "order-3 hidden group-data-[linha-completa]/sobreposicao:block group-data-[linha-empilhada]/sobreposicao:col-start-3 group-data-[linha-empilhada]/sobreposicao:row-span-2 group-data-[linha-empilhada]/sobreposicao:row-start-1" : "pt-1 @min-[40rem]/progresso:pt-0",
            )}
          >
            {compacto ? (
              <>
                <span aria-hidden className="sm:hidden">{atual + 1}/{total}</span>
                <span className="sr-only sm:not-sr-only">Etapa {atual + 1} de {total}</span>
              </>
            ) : (
              <>Etapa {atual + 1} de {total}</>
            )}
          </p>
        </div>
      )}
      <motion.div layout transition={movimento} className={cn("min-w-0", compacto ? "order-2 min-w-12 flex-1 group-data-[linha-empilhada]/sobreposicao:col-start-2 group-data-[linha-empilhada]/sobreposicao:row-span-2 group-data-[linha-empilhada]/sobreposicao:row-start-1" : "mt-4")}>
        <Progress
          value={valor}
          aria-label={rotulo}
          getValueLabel={() => (corrente ? `Etapa ${atual + 1} de ${total}: ${corrente.titulo}` : `${valor}%`)}
          className="bg-disabled"
        />
      </motion.div>
    </div>
  );
}

type EtapaDoCadastroProps = {
  titulo: string;
  explicacao?: string;
  /** Recebe o foco a cada troca de etapa (leitores de tela anunciam a nova etapa). */
  tituloRef?: React.Ref<HTMLHeadingElement>;
  /**
   * Aviso de campos obrigatórios (omita quando a etapa não tem campos). `true` mostra o texto padrão, "Campo(s)
   * marcado(s) com (*) são obrigatório(s).". Num texto próprio, o asterisco também fica na cor do asterisco dos campos.
   */
  obrigatorios?: string | true;
  /** Erro geral da etapa (por exemplo, falha ao salvar), num Alerta de erro. */
  erro?: React.ReactNode;
  /** Título do alerta de erro: o que aconteceu, curto (por exemplo, "Não foi possível salvar"). Com ele, `erro` vira a
   *  descrição: o que a pessoa pode fazer. É o padrão de todo alerta (título + descrição). */
  tituloDoErro?: React.ReactNode;
  /**
   * Erros dos campos ao Continuar. Na tela, cada erro fica só embaixo do seu campo, mesmo com 2 ou mais (sem resumo no
   * topo); esta lista serve para o leitor de tela ouvir quantos campos conferir (AnuncioDeErros, invisível na tela).
   */
  resumoDeErros?: ErroDoResumo[];
  lateral?: React.ReactNode;
  barra?: React.ReactNode;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
};

/** Texto padrão do aviso de campos obrigatórios. */
const AVISO_DE_OBRIGATORIOS = "Campo(s) marcado(s) com (*) são obrigatório(s).";

/** O asterisco do aviso na mesma cor do asterisco dos campos (Campo e Label); o resto do texto segue cinza. */
function comAsteriscoMarcado(texto: string) {
  const partes = semViuvas(texto).split("*");
  return partes.map((parte, i) => (
    <React.Fragment key={i}>
      {parte}
      {i < partes.length - 1 && <span className="text-primary-text">*</span>}
    </React.Fragment>
  ));
}

/**
 * O aviso de campos obrigatórios sozinho, para usar fora da etapa (por exemplo, no cabeçalho de uma janela, dentro de
 * SobreposicaoRecolhivel). Sem texto, mostra o padrão.
 */
function AvisoDeObrigatorios({ children = AVISO_DE_OBRIGATORIOS, className }: { children?: string; className?: string }) {
  return <p data-slot="aviso-de-obrigatorios" className={cn("text-body-sm leading-5 text-muted-foreground", className)}>{comAsteriscoMarcado(children)}</p>;
}

function EtapaDoCadastro({ titulo, explicacao, tituloRef, obrigatorios, erro, tituloDoErro, resumoDeErros, lateral, barra, onSubmit, children }: EtapaDoCadastroProps) {
  return (
    <form data-slot="etapa-do-cadastro" onSubmit={(e) => (onSubmit ? onSubmit(e) : e.preventDefault())} noValidate className="@container/etapa in-data-[janela]:flex in-data-[janela]:flex-1 in-data-[janela]:flex-col">
      <div
        className={cn(
          "grid content-start gap-8 px-4 pt-6 pb-10 in-data-[janela]:flex-1 in-[[data-janela][data-variante=progresso]]:pt-0! @min-[40rem]/etapa:px-8 @min-[40rem]/etapa:pt-8",
          lateral && "@min-[56rem]/etapa:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)] @min-[56rem]/etapa:gap-8",
        )}
      >
        {/* O título da etapa fica visível no topo do conteúdo (recebe o foco a cada troca de etapa): 20 px no celular,
            24 px do 640 px em diante, para não empurrar os campos para baixo no celular. A explicação, o aviso de
            obrigatórios ou o formulário vêm 8 px abaixo dele. A distância até o Stepper é a do respiro da etapa
            (24 px no celular, 32 px do 640 px em diante). */}
        <div className="min-w-0 [&>*:nth-child(2)]:mt-2">
          <h2 ref={tituloRef} tabIndex={-1} className="text-h4 font-bold leading-tight tracking-[-0.02em] text-foreground outline-none @min-[40rem]/etapa:text-h3">
            {titulo}
          </h2>
          {explicacao && <p className="mt-0 max-w-2xl leading-relaxed text-muted-foreground">{semViuvas(explicacao)}</p>}
          {obrigatorios && <p className="mt-4 text-body-sm leading-5 text-muted-foreground">{comAsteriscoMarcado(obrigatorios === true ? AVISO_DE_OBRIGATORIOS : obrigatorios)}</p>}
          {erro && (
            <Alert variant="error" className="mt-4">
              <XCircle aria-hidden />
              {tituloDoErro && <AlertTitle>{tituloDoErro}</AlertTitle>}
              <AlertDescription>{erro}</AlertDescription>
            </Alert>
          )}
          {resumoDeErros && <AnuncioDeErros quantidade={resumoDeErros.length} />}
          <div className="mt-6">{children}</div>
        </div>
        {lateral}
      </div>
      {barra}
    </form>
  );
}

type BarraDaEtapaProps = {
  onVoltar?: () => void;
  rotuloVoltar?: string;
  rotuloContinuar?: React.ReactNode;
  /** Mostra o carregamento no botão principal (Button carregando: cor do botão esmaecida, giro, sem clique). */
  carregando?: boolean;
  textoCarregando?: string;
  desativado?: boolean;
  /**
   * id do texto que explica o Continuar (por exemplo, "Você revisa tudo antes de publicar" ou o motivo de estar
   * desativado): vira o aria-describedby do botão principal.
   */
  descricaoDoContinuar?: string;
  /** Troca os botões padrão. */
  children?: React.ReactNode;
  className?: string;
};

function BarraDaEtapa({ onVoltar, rotuloVoltar = "Voltar", rotuloContinuar, carregando = false, textoCarregando = "Salvando…", desativado = false, descricaoDoContinuar, children, className }: BarraDaEtapaProps) {
  // Os dois botões ficam juntos no canto inferior direito: Voltar (secundário) e, por último, Continuar (principal),
  // também dentro de uma janela (MolduraDoCadastro dentroDeJanela), como nas ações de toda janela e de todo formulário.
  // Em espaço estreito (abaixo de 30rem, 480 px: o celular), dividem a linha; quando não cabem (rótulo longo), cada um ocupa a largura toda e o principal fica em
  // cima (nunca passam da borda nem ficam com larguras diferentes).
  const botao = "flex-[1_1_0%] min-w-fit @min-[30rem]/etapa:min-w-40 @min-[30rem]/etapa:flex-none";
  // Presa ao pé da tela quando o formulário é mais alto que a tela: a marca logo depois da barra sai da tela e a barra
  // fica por cima do formulário, que rola por baixo do degradê; ela volta ao lugar quando a pessoa chega ao fim.
  // Desenho: o da barra de ação do painel lateral (classe .ds-painel-lateral__acoes do theme.css): sem linha em cima,
  // uma faixa clara que se dissolve em degradê no conteúdo, com o que rola por baixo desfocado atrás dos botões; só os
  // botões recebem o clique.
  const marcaRef = React.useRef<HTMLDivElement>(null);
  const [presa, setPresa] = React.useState(false);
  React.useEffect(() => {
    const marca = marcaRef.current;
    if (!marca || typeof IntersectionObserver === "undefined") return;
    // A área que rola: a página ou um contêiner com rolagem própria (gaveta, janela, moldura de celular).
    let rolagem: HTMLElement | null = marca.parentElement;
    while (rolagem && !/(auto|scroll)/.test(getComputedStyle(rolagem).overflowY)) rolagem = rolagem.parentElement;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        const fundo = e.rootBounds?.bottom ?? window.innerHeight;
        setPresa(!e.isIntersecting && e.boundingClientRect.top >= fundo - 1);
      },
      { root: rolagem },
    );
    io.observe(marca);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div
        data-slot="barra-da-etapa"
        data-presa={presa || undefined}
        className={cn(
          "ds-painel-lateral__acoes sticky bottom-0 z-20 flex flex-wrap-reverse justify-end gap-3 rounded-b-xl px-4 pb-[max(var(--space-3),env(safe-area-inset-bottom))] data-[presa]:rounded-b-none in-data-[janela]:rounded-b-none @min-[40rem]/etapa:px-8",
          className,
        )}
      >
        {children ?? (
          <>
            {onVoltar && (
              <Button type="button" variant="secondary" size="lg" className={botao} onClick={onVoltar}>
                <ArrowLeft aria-hidden /> {rotuloVoltar}
              </Button>
            )}
            {/* Carregando = o Button carregando: na cor do botão, um pouco esmaecido, com o giro; nunca o cinza de desativado. */}
            <Button type="submit" size="lg" className={botao} disabled={desativado} carregando={carregando} textoCarregando={textoCarregando} aria-describedby={descricaoDoContinuar}>
              {rotuloContinuar ?? (
                <>
                  Continuar <ArrowRight aria-hidden />
                </>
              )}
            </Button>
          </>
        )}
      </div>
      <div ref={marcaRef} aria-hidden data-slot="barra-da-etapa-marca" className="h-px" />
    </>
  );
}

/* O destaque é um Alerta do design system: info (padrão; "marca" também vira info, o Alerta não tem tom de marca) ou aviso. */
const TONS_LATERAL = { info: "info", marca: "info", aviso: "warning" } as const;

type LateralDaEtapaProps = {
  icone: React.ReactNode;
  titulo: string;
  paragrafos?: string[];
  destaque?: string;
  /** Explicação curta que não é um aviso (por exemplo, "Seus dados não aparecem no perfil público."): vai numa Nota
      do tipo observação, e não num Alerta. */
  nota?: string;
  tom?: keyof typeof TONS_LATERAL;
  /** Troca o ícone do Alerta (lucide). Sem ele, o Alerta mostra o ícone do estado (o ícone do alerta está sempre
      presente; ver ui/alert). */
  iconeDestaque?: React.ReactElement;
  className?: string;
};

function LateralDaEtapa({ icone, titulo, paragrafos = [], destaque, nota, tom = "info", iconeDestaque, className }: LateralDaEtapaProps) {
  const id = React.useId();
  return (
    <aside data-slot="lateral-da-etapa" aria-labelledby={id} className={cn("@container/lateral min-w-0 self-start rounded-xl border border-border bg-card p-5 @min-[56rem]/etapa:p-6", className)}>
      <IconeComBase tom="informativo" tamanho="lg">{icone}</IconeComBase>
      <h3 id={id} className="mt-4 text-subtitle font-bold tracking-[-0.01em] text-foreground">{titulo}</h3>
      {paragrafos.map((p) => (
        <p key={p} className="mt-2 text-body-sm leading-relaxed text-muted-foreground">{p}</p>
      ))}
      {destaque && (
        <Alert variant={TONS_LATERAL[tom]} role="note" className="mt-4">
          {iconeDestaque}
          <AlertDescription>{destaque}</AlertDescription>
        </Alert>
      )}
      {nota && (
        <Nota borda tipo="observacao" className="mt-4">
          {nota}
        </Nota>
      )}
    </aside>
  );
}

/* ── Revisão ─────────────────────────────────────────────────────── */
function ListaDeRevisao({ children, valoresAbertos, className }: { children: React.ReactNode; valoresAbertos?: string[]; className?: string }) {
  return (
    <Accordion type="multiple" defaultValue={valoresAbertos} className={cn("space-y-3", className)}>
      {children}
    </Accordion>
  );
}

type BlocoDeRevisaoProps = {
  valor: string;
  /** Título do bloco, por exemplo "02 · Dados da loja". */
  titulo: string;
  /** Nome da etapa, lido junto com Editar ("Editar dados da loja"). */
  nomeEtapa?: string;
  /** Partes do resumo mostrado com o bloco fechado (as vazias são ignoradas). */
  resumo?: (string | false | null | undefined)[];
  onEditar?: () => void;
  rotuloEditar?: string;
  /** Conteúdo depois da lista de dados (por exemplo, os recursos do plano). */
  depois?: React.ReactNode;
  children: React.ReactNode;
};

function BlocoDeRevisao({ valor, titulo, nomeEtapa, resumo = [], onEditar, rotuloEditar = "Editar", depois, children }: BlocoDeRevisaoProps) {
  const texto = resumo.filter(Boolean).join(" · ");
  return (
    <AccordionItem value={valor} data-slot="bloco-de-revisao" className="@container/revisao rounded-lg border border-border px-5 last:border-b">
      <AccordionTrigger className="min-w-0 items-center py-4 hover:no-underline [&>svg]:size-5 [&>svg]:text-primary-text">
        <span className="min-w-0">
          <span className="block text-body leading-6 font-bold text-foreground">{titulo}</span>
          {texto && <span className="mt-1 block truncate text-body-sm leading-5 font-normal text-muted-foreground">{texto}</span>}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <dl className="grid gap-x-6 gap-y-3 text-body-sm leading-5 @min-[30rem]/revisao:grid-cols-2">{children}</dl>
        {depois}
        {onEditar && (
          <button type="button" onClick={onEditar} className={cn("mt-4 rounded-sm text-body-sm leading-5 font-semibold text-primary-text underline underline-offset-4", foco)}>
            {rotuloEditar}
            {nomeEtapa && <span className="sr-only"> {nomeEtapa.toLowerCase()}</span>}
          </button>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

/**
 * Um dado de uma lista de leitura (dentro de um <dl>): rótulo pequeno em cinza em cima e o valor embaixo. Sem valor,
 * mostra `vazio`. Com `icone`, o ícone fica à esquerda numa base cinza (IconeComBase tom="informativo", 44 px): o dado
 * só informa, não se toca. Numa lista com ícones, separe as linhas com divisórias (divide-y no <dl>).
 */
function LinhaDeDado({ rotulo, valor, vazio = "Não informado", icone, className }: { rotulo: string; valor?: React.ReactNode; vazio?: string; icone?: React.ReactNode; className?: string }) {
  if (icone) {
    // O ícone vai dentro do <dt> (o <dl> só aceita dt e dd), posicionado à esquerda e centralizado na altura da linha.
    return (
      <div data-slot="linha-de-dado" data-com-icone="" className={cn("relative flex min-h-11 min-w-0 flex-col justify-center ps-15", className)}>
        <dt className="text-label leading-4 text-muted-foreground">
          <IconeComBase tom="informativo" tamanho="lg" className="absolute start-0 top-1/2 -translate-y-1/2">{icone}</IconeComBase>
          {rotulo}
        </dt>
        <dd className="mt-1 break-words text-body font-medium text-foreground">{valor || vazio}</dd>
      </div>
    );
  }
  return (
    <div data-slot="linha-de-dado" className={cn("min-w-0", className)}>
      <dt className="text-label leading-4 text-muted-foreground">{rotulo}</dt>
      <dd className="break-words font-medium text-foreground">{valor || vazio}</dd>
    </div>
  );
}

export {
  CampoDoCadastro, MensagemDeErro, GradeDeCampos, ResumoDeErros, FormularioApresentarLoja, GavetaApresentarLoja, MolduraDoCadastro, ProgressoDoCadastro, AvisoDeObrigatorios, EtapaDoCadastro,
  BarraDaEtapa, LateralDaEtapa, ListaDeRevisao, BlocoDeRevisao, LinhaDeDado, validarApresentar, textosPadraoApresentar,
};
export type { CampoDoCadastroProps, ErroDoResumo, DadosApresentar, ErrosApresentar, TextosApresentar, FormularioApresentarLojaProps, GavetaApresentarLojaProps, MolduraDoCadastroProps, ProgressoDoCadastroProps, EtapaDoCadastroProps, BarraDaEtapaProps, LateralDaEtapaProps, BlocoDeRevisaoProps };
