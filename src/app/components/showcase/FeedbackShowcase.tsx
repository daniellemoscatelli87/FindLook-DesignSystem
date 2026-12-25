import React, { useState } from "react";
import { TokenTable, type TokenGroup } from "./shared/TokenTable";
import { Skeleton } from "../ui/skeleton";
import { SecaoEtiquetas, type ExemplosDeEtiquetas } from "./shared/EtiquetasDocs";
import { AvatarCircles } from "@/app/components/ui/avatar-circles";
import { Circle, CircleCheck, CircleX, GraduationCap, Hourglass, MapPin, Shirt, Sparkles, SearchX, Store, Plus, XCircle } from "lucide-react";
import {
  CheckCircle, CheckCircle2, AlertCircle, Info, X,
  Loader2, Clock, Check,
} from "lucide-react";
import { Search, Heart, CalendarCheck, MessageCircle, Camera, Ruler, TrendingUp, ListChecks } from "lucide-react";
import { useI18n } from "../../i18n";
import { Alert as UiAlert, AlertTitle, AlertDescription } from "../ui/alert";
import { AlertaComAcao, LinkDoAlerta } from "../ui/alerta-com-acao";
import { Callout, DataTable, DoDont, Mono } from "./shared/Guidance";
import { AbasComContador } from "@/app/components/ui/painel-produtos";
import { BannerPromocional } from "@/app/components/ui/painel-cabecalho";
import { CardComCabecalho, ItemDeAtividade, ItemDeAcao, ListaDeTendencias } from "@/app/components/ui/painel-dados";
import { ContagemDeRequisitos, ListaDeRequisitos } from "../ui/progresso-de-requisitos";
import { IconeModa } from "@/app/components/ui/fashion-icons";
import { SectionHeader } from "./shared/SectionHeader";
import { Nota } from "../ui/nota";
import { AlertaComAcaoDoc } from "./AlertaComAcaoShowcase";
import { VejaEm } from "./shared/VejaEm";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { MolduraDoCadastro, EtapaDoCadastro, BarraDaEtapa, CampoDoCadastro } from "../ui/cadastro-lojista";
import { ChipFiltravel, GrupoDeChips } from "../ui/chip-filtravel";
import { EstadoVazio } from "../ui/estado-vazio";
import { SecaoAbas } from "./shared/AbasDocs";
import { GradeDeCards } from "../ui/grade-de-cards";
import { SecaoConfete, SecaoAvatarDecorativo } from "./shared/LacunasDocs";

type Bi = { en: string; pt: string };
type TFn = (en: string, pt: string) => string;

const DEMO_AVATARS = ["Ana", "Bruno", "Carla", "Diego", "Elisa", "Fábio"].map((name, i) => ({
  imageUrl: `${import.meta.env.BASE_URL}avatares/avatar-${i + 1}.svg`,
  profileUrl: "#avatar-circles",
  name,
}));

function ShowcaseCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      {children}
    </div>
  );
}


function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h3 className="text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground mb-5">{title}</h3>
      {/* Peças da subseção (exemplo, tabela, faça e não faça) com 16 px entre elas */}
      <div className="space-y-4 [&>div:empty]:mb-0">{children}</div>
    </div>
  );
}

/* ── Alert component ── */
type AlertKind = "success" | "error" | "warning" | "info";
const alertConfig: Record<AlertKind, { icon: React.ElementType; title: Bi; msg: Bi; bg: string; border: string; iconColor: string; titleColor: string }> = {
  success: {
    icon: CheckCircle2, title: { en: "Peças conferidas hoje", pt: "Peças conferidas hoje" },
    msg: { en: "Elas continuam aparecendo para quem procura na plataforma.", pt: "Elas continuam aparecendo para quem procura na plataforma." },
    bg: "bg-[var(--success-muted,rgba(21,128,61,0.07))]",
    border: "border-success/20", iconColor: "text-success", titleColor: "text-success-text",
  },
  info: {
    icon: Info, title: { en: "Novos recursos disponíveis", pt: "Novos recursos disponíveis" },
    msg: { en: "Veja o que mudou no painel em Novidades.", pt: "Veja o que mudou no painel em Novidades." },
    bg: "bg-[var(--info-muted,rgba(29,78,216,0.07))]",
    border: "border-info/20", iconColor: "text-info", titleColor: "text-info-text",
  },
  warning: {
    icon: AlertCircle, title: { en: "Assinatura prestes a expirar", pt: "Assinatura prestes a expirar" },
    msg: { en: "Atualize o pagamento em até 3 dias para evitar interrupções.", pt: "Atualize o pagamento em até 3 dias para evitar interrupções." },
    bg: "bg-[var(--warning-muted,rgba(180,83,9,0.07))]",
    border: "border-warning/20", iconColor: "text-warning-text", titleColor: "text-warning-text",
  },
  error: {
    icon: XCircle, title: { en: "Não foi possível enviar a foto", pt: "Não foi possível enviar a foto" },
    msg: { en: "Confira sua internet e tente novamente.", pt: "Confira sua internet e tente novamente." },
    bg: "bg-[var(--error-muted,rgba(140,27,27,0.07))]",
    border: "border-primary/20", iconColor: "text-primary", titleColor: "text-error-text",
  },
};

function Alert({ kind, dismissible = false }: { kind: AlertKind; dismissible?: boolean }) {
  const { t, bi } = useI18n();
  const [visible, setVisible] = useState(true);
  const cfg = alertConfig[kind];
  const Icon = cfg.icon;
  if (!visible) return null;
  // Componente real (ui/alert), o mesmo que o produto copia
  return (
    <UiAlert variant={kind} onFechar={dismissible ? () => setVisible(false) : undefined} rotuloFechar={t("Dismiss", "Dispensar")}>
      <Icon aria-hidden />
      <AlertTitle>{bi(cfg.title)}</AlertTitle>
      <AlertDescription>{bi(cfg.msg)}</AlertDescription>
    </UiAlert>
  );
}

/** Alerta com "x": some ao fechar e volta pelo link, para a demonstração não ficar vazia. */
function AlertaComFechar({ tom, children }: { tom: "info" | "sucesso"; children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(true);
  if (!visivel) return <Button variant="link" size="sm" className="justify-self-start" onClick={() => setVisivel(true)}>Mostrar o alerta de novo</Button>;
  return <UiAlert tom={tom} onFechar={() => setVisivel(false)}>{children}</UiAlert>;
}

/* Contraste medido no navegador (Playwright, cor do texto sobre o fundo pintado do alerta, tema claro e escuro). */
const CONTRASTE_DO_ALERTA: { tom: string; titulo: string; descricao: string }[] = [
  { tom: "Erro", titulo: "5,7:1 · 7,5:1", descricao: "4,80:1 · 8,2:1" },
  { tom: "Aviso", titulo: "4,8:1 · 8,0:1", descricao: "5,1:1 · 7,3:1" },
  { tom: "Informação", titulo: "5,1:1 · 6,2:1", descricao: "4,96:1 · 7,7:1" },
  { tom: "Sucesso", titulo: "5,1:1 · 6,2:1", descricao: "4,93:1 · 7,7:1" },
];

/* Contraste da descrição da Nota (--muted-foreground), medido no navegador como o do alerta. */
const CONTRASTE_DA_NOTA = "5,4:1 (escuro 8,3:1)";

/* ── Aviso temporário (toast): textos de exemplo dentro da regra das duas linhas (até 30 caracteres cada) ── */
type TipoDoAviso = "success" | "error" | "warning" | "info" | "loading";
const avisosDeExemplo: { tipo: TipoDoAviso; rotulo: string; titulo: string; descricao?: string }[] = [
  { tipo: "success", rotulo: "Sucesso", titulo: "Registro salvo com sucesso." },
  { tipo: "error", rotulo: "Erro", titulo: "Não foi possível salvar", descricao: "Verifique a conexão." },
  { tipo: "warning", rotulo: "Aviso", titulo: "Pagamento pendente", descricao: "Atualize o cartão até sexta." },
  { tipo: "info", rotulo: "Informação", titulo: "Nova versão disponível", descricao: "Recarregue a página." },
  { tipo: "loading", rotulo: "Carregando", titulo: "Enviando fotos…" },
];

function mostrarAviso({ tipo, titulo, descricao }: (typeof avisosDeExemplo)[number]) {
  const opcoes = descricao ? { description: descricao } : undefined;
  if (tipo === "success") toast.success(titulo, opcoes);
  else if (tipo === "error") toast.error(titulo, opcoes);
  else if (tipo === "warning") toast.warning(titulo, opcoes);
  else if (tipo === "info") toast.info(titulo, opcoes);
  else {
    // Carregando: sem prazo, sem a linha do tempo; quando termina, o mesmo aviso vira sucesso.
    const id = toast.loading(titulo);
    window.setTimeout(() => toast.success("Fotos enviadas.", { id }), 2000);
  }
}

/* ── Skeleton ── */

/* ── Lista de requisitos: metas e textos de exemplo ── */
const REQUISITOS_EM_ANDAMENTO = [
  { rotulo: "Dias de cadastro", atual: 15, meta: 15, unidade: "dias" },
  { rotulo: "Pedidos respondidos", atual: 8, meta: 8 },
  { rotulo: "Avaliações recebidas", atual: 1, meta: 3, comoAvancar: "Faltam 2. Peça uma avaliação a quem já concluiu um pedido com você." },
];
const REQUISITOS_CUMPRIDOS = REQUISITOS_EM_ANDAMENTO.map((r) => ({ ...r, atual: r.meta }));

/* ── Progress ── */
const progressItems = [
  { label: { en: "Storage", pt: "Armazenamento" },    value: 65, color: "var(--chart-1)" },
  { label: { en: "Bandwidth", pt: "Largura de banda" },  value: 32, color: "var(--chart-2)" },
  { label: { en: "API Calls", pt: "Chamadas de API" },  value: 88, color: "var(--warning)" },
  { label: { en: "Seats", pt: "Assentos" },      value: 20, color: "var(--success)" },
];

/* ── Abas com contador ── */
const abasContador = [
  { valor: "todos",      rotulo: "Todos",      quantidade: 137, leitura: "137 produtos no total" },
  { valor: "publicados", rotulo: "Publicados", quantidade: 128, leitura: "128 produtos publicados" },
  { valor: "pendentes",  rotulo: "Pendentes",  quantidade: 6,   leitura: "6 produtos pendentes de revisão" },
  { valor: "esgotados",  rotulo: "Esgotados",  quantidade: 3,   leitura: "3 produtos esgotados" },
];

function DemoAbasComContador({ estilo }: { estilo: "pilula" | "sublinhado" }) {
  const [aba, setAba] = useState("todos");
  const atual = abasContador.find(a => a.valor === aba)!;
  return (
    <div className="min-w-0">
      <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        {estilo === "pilula" ? "Pílula" : "Sublinhado"} <span className="font-mono normal-case tracking-normal">· estilo="{estilo}"</span>
      </p>
      <AbasComContador abas={abasContador} valor={aba} onChange={setAba} estilo={estilo} rotulo={`Filtrar produtos por status (${estilo === "pilula" ? "pílula" : "sublinhado"})`} />
      <div role="tabpanel" aria-label={atual.rotulo} className="mt-4 rounded-md bg-muted/30 border border-border p-4 text-body-sm text-muted-foreground">
        Mostrando <strong className="text-foreground">{atual.leitura}</strong>.
      </div>
    </div>
  );
}

/* ── Banner promocional ── */
function DemoBannerPromocional() {
  const [aberto, setAberto] = useState(true);
  const area = React.useRef<HTMLDivElement>(null);
  const primeiraVez = React.useRef(true);
  // Leva o foco para o próximo controle visível ao fechar e ao reabrir (o botão clicado some da tela)
  React.useEffect(() => {
    if (primeiraVez.current) { primeiraVez.current = false; return; }
    const alvo = area.current?.querySelector<HTMLButtonElement>(aberto ? 'button[aria-label^="Fechar"]' : "button");
    alvo?.focus();
  }, [aberto]);
  return (
    <div ref={area} className="@container">
      {aberto ? (
        <BannerPromocional
          titulo="Destaque sua coleção"
          texto="Fotos com boa luz e fundo neutro deixam a sua vitrine mais atrativa."
          acao="Ver dicas de foto"
          imagem={<IconeModa nome="cabide" size={44} />}
          onAcao={() => {}}
          onFechar={() => setAberto(false)}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border px-4 py-3">
          <p className="text-body-sm text-muted-foreground">Você fechou o banner.</p>
          <button type="button" onClick={() => setAberto(true)} className="inline-flex items-center gap-2 h-9 px-4 text-body-sm font-semibold rounded-full border border-border bg-card hover:bg-accent text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-offset-background">
            Mostrar de novo
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Listas do painel ── */
const evitarSalto = (e: React.MouseEvent) => e.preventDefault();

function TituloDaLista({ titulo, componente }: { titulo: string; componente: string }) {
  return (
    <div className="mb-4">
      <h4 className="text-body font-semibold text-foreground">{titulo}</h4>
      <p className="mt-1 font-mono text-label text-muted-foreground">{componente}</p>
    </div>
  );
}

/* ── Badges ── */

const chipVariants = [
  { label: "Design", pt: "Design", active: true },
  { label: "Development", pt: "Desenvolvimento", active: false },
  { label: "Marketing", pt: "Marketing", active: false },
  { label: "Finance", pt: "Finanças", active: true },
  { label: "Operations", pt: "Operações", active: false },
];


/* ── Timeline ── */
const timelineItems = [
  { icon: Check,         color: "bg-success text-success-foreground",   title: { en: "Item published", pt: "Peça publicada" },    desc: { en: "The floral midi dress is now visible.", pt: "O vestido midi floral já está visível na loja." },    time: { en: "Just now", pt: "Agora mesmo" } },
  { icon: Loader2,       color: "bg-info text-info-foreground",      title: { en: "Uploading photos", pt: "Enviando fotos" },           desc: { en: "3 of 5 photos sent.", pt: "3 de 5 fotos enviadas." },                time: { en: "2 min ago", pt: "há 2 min" } },
  { icon: Clock,         color: "bg-muted text-muted-foreground", title: { en: "Item in review", pt: "Peça em revisão" },  desc: { en: "Waiting for you to confirm the size.", pt: "Aguardando você confirmar o tamanho." },                  time: { en: "5 min ago", pt: "há 5 min" } },
  { icon: AlertCircle,   color: "bg-warning text-warning-foreground",   title: { en: "Item without size", pt: "Atenção: peça sem tamanho" },    desc: { en: "Add the size of the item.", pt: "Informe o tamanho da peça." },         time: { en: "12 min ago", pt: "há 12 min" } },
  { icon: CheckCircle,   color: "bg-success text-success-foreground",   title: { en: "Store updated", pt: "Loja atualizada" },          desc: { en: "Opening hours changed.", pt: "Horário de funcionamento alterado." },            time: { en: "1 hr ago", pt: "há 1 h" } },
];

function FeedbackShowcaseBase({ parte = "feedback" }: { parte?: "feedback" | "rotulos" }) {
  const { t, bi, lang } = useI18n();
  /* Exemplos das etiquetas: textos de exemplo (de landing e de página para parceiros) e estados que já aparecem nos
     templates e demonstrações deste DS. */
  const exemplosFl: ExemplosDeEtiquetas = {
    abertura: { texto: "Ponto de encontro da moda", icone: MapPin },
    aberturaEscura: { texto: "Para lojas e marcas", icone: Store },
    sobreFoto: { texto: "Novo", alt: "", ilustracao: <IconeModa nome="jaqueta" size={56} /> },
    secoes: ["Para quem vende", "Para quem procura", "Como funciona"],
    tituloDaSecao: "Sua presença na plataforma",
    temas: ["Loja", "Brechó", "Ateliê", "Outlet"],
    pilulas: [
      { icone: MapPin, texto: "Curitiba, PR" },
      { icone: Store, texto: "Lojas e brechós locais" },
      { icone: Shirt, texto: "Peças novas e usadas" },
    ],
    estados: [
      { estado: "Nova", tom: "novo", icone: Sparkles, nomeDoIcone: "Sparkles" },
      { estado: "Publicada", tom: "sucesso", icone: CircleCheck, nomeDoIcone: "CircleCheck" },
      { estado: "Ativa", tom: "sucesso", icone: CircleCheck, nomeDoIcone: "CircleCheck" },
      { estado: "Online", tom: "sucesso", ponto: "aceso" },
      { estado: "Pendente", tom: "aviso", icone: Hourglass, nomeDoIcone: "Hourglass" },
      { estado: "Contato", tom: "aviso", icone: MessageCircle, nomeDoIcone: "MessageCircle" },
      { estado: "Visita", tom: "aviso", icone: MapPin, nomeDoIcone: "MapPin" },
      { estado: "Treinamento", tom: "info", icone: GraduationCap, nomeDoIcone: "GraduationCap" },
      { estado: "Sem interesse", tom: "erro", icone: CircleX, nomeDoIcone: "CircleX" },
      { estado: "A contatar", tom: "neutro", icone: Circle, nomeDoIcone: "Circle" },
      { estado: "Offline", tom: "neutro", ponto: "apagado" },
    ],
    origemDosEstados: "Estados que já aparecem nos templates e demonstrações deste DS (situação da peça, etapas da ativação de lojas, Online e Offline). A etapa \"Cadastro\" fica de fora desta tabela porque o tom dela ainda não foi definido: hoje ela usa tom=\"marca\", que passou a ser preenchido (o mesmo que \"novo\").",
    /* Contraste medido no navegador (proposta 2026-11-29-tipos-de-etiqueta). */
    contraste: {
      marcador: "Contraste medido (texto sobre o fundo): 10,6:1 (escuro 11,8:1; contorno 14,2:1); o marcador, 4,6:1 (escuro 3,8:1), acima dos 3:1 de elemento gráfico.",
      secao: "Contraste medido: 5,9:1 (escuro 6,9:1 a 8,6:1).",
      tema: "Contraste medido: 19,4:1 (escuro 14,2:1).",
      pilula: "Contraste medido: texto 20,3:1; o ícone acima de 3:1.",
      estado: "Contraste medido (sobre o card): novo 4,62:1, sucesso 4,9:1, aviso 6,3:1, erro 5,5:1, info 4,9:1, neutro 19,4:1; no escuro: novo 4,62:1, sucesso 5,8:1, aviso 8,2:1, erro 7,3:1, info 5,7:1, neutro 14,7:1.",
    },
  };
  const [chipActive, setChipActive] = useState<string[]>(["Design", "Finance"]);

  return (
    <div className="space-y-16">

      {/* ── TABS ── */}
      {parte === "feedback" && (
      <SecaoAbas fundo="bg-muted">
        <div id="abas-contador" className="scroll-mt-32" />
        <SubSection title="Abas com contador">
          <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            Filtro por status com a quantidade de cada um. Segue a mesma regra das abas: estilo="pilula" dentro de um card; direto no fundo da página, estilo="pagina" ou "sublinhado", que têm o mesmo desenho sublinhado das abas (linha divisória sutil e indicador na cor da marca).
          </p>
          <ShowcaseCard>
            <div className="space-y-6">
              <DemoAbasComContador estilo="pilula" />
              <DemoAbasComContador estilo="sublinhado" />
            </div>
          </ShowcaseCard>
        </SubSection>
      </SecaoAbas>
      )}

      {/* ── ALERTS ── */}
      {parte === "feedback" && (
      <section id="alerts">
        <SectionHeader title={t("Alerts", "Alertas")} description="Mensagens de status para feedback, avisos e erros. Todos os alertas seguem o mesmo padrão: ícone com base, um título curto em negrito que diz o que aconteceu, uma descrição em peso regular que diz o que a pessoa pode fazer e fundo com a cor do estado. Sem ação, use o Alerta simples; quando a pessoa precisa agir, use o Alerta com ação." />
        <SubSection title={t("Alert Variants", "Variantes de alerta")}>
          <ShowcaseCard>
            <div className="space-y-3">
              {(Object.keys(alertConfig) as AlertKind[]).map(k => (
                <Alert key={k} kind={k} />
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Dismissible Alerts", "Alertas dispensáveis")}>
          <div id="alerta-fechar" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Os alertas não têm "x" por padrão. Com onFechar, o alerta mostra o "x" no canto superior direito (um botão de 32 px com o nome "Fechar", ou o nome de rotuloFechar), e a página esconde o alerta. O "x" fica na cor de texto do tom. Use o "x" só quando fechar não esconde algo que a pessoa ainda precisa resolver: um aviso sobre um problema que continua fica sem "x" e some sozinho quando o problema é resolvido. O "x" nunca aparece junto com a seta do acordeão: enquanto o alerta está recolhido no celular, ele não se fecha.
            </p>
            <div className="space-y-3">
              {(["success", "warning"] as AlertKind[]).map(k => (
                <Alert key={k} kind={k} dismissible />
              ))}
            </div>
          </ShowcaseCard>
          <DoDont
            dos={["Use o \"x\" para uma mensagem que é só notícia (\"Peças conferidas hoje\").", "Dê ao \"x\" um nome que diga o que ele fecha quando houver mais de um alerta na página."]}
            donts={["Pôr \"x\" num aviso sobre um problema que continua aberto: a pessoa perderia o aviso sem resolver o problema.", "Montar o \"x\" à mão: use onFechar."]}
          />
        </SubSection>

        <SubSection title="Um tamanho só">
          <div id="alerta-compacto" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              O alerta tem um tamanho só, compacto no computador e no celular, para nunca ocupar espaço demais na tela. O mesmo alerta serve sozinho na página e dentro de outra peça (um card, uma etapa de cadastro, uma lista). A propriedade tamanho continua aceita, para o código que já a usa não quebrar, mas "padrao" e "compacto" têm hoje o mesmo desenho.
            </p>
            <DataTable
              head={["Parte", "Como é"]}
              rows={[
                ["Caixa", "Fundo do card com a cor do estado a 7% (9% no aviso) e borda a 22%. Respiro de 12 × 16 px e cantos de 16 px."],
                ["Ícone", "Sempre presente, à esquerda: base de 40 px, com cantos médios, na cor do estado a 18% (30% no aviso, para o âmbar claro aparecer no fundo amarelo) e ícone de 20 px na cor de ícone do estado. Sem um ícone escolhido, o alerta põe o ícone do estado."],
                ["Título", "14 px, negrito, na cor de texto do estado."],
                ["Descrição", "14 px, peso regular, em cinza (--muted-foreground), 4 px abaixo do título. Linhas de 20 px."],
                ["Alinhamento", "Com descrição, o título fica alinhado com o topo do ícone. Só com o título, ele fica centralizado na altura do ícone."],
                ["Largura", "O texto ocupa toda a largura que sobra ao lado do ícone, e cada linha vai até o fim antes de quebrar: nada de linha de cima curta com espaço sobrando à direita."],
                ["Altura", "Sempre a do próprio conteúdo, com o mesmo respiro em cima e embaixo. Numa grade, o alerta não estica para ficar da altura do vizinho."],
                ["Celular", "O ícone pode sair para o alerta ficar menor (ocultarIconeNoCelular). Descrição longa vira acordeão (veja abaixo)."],
              ]}
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <UiAlert tom="erro"><AlertTitle>Precisa de atenção.</AlertTitle><AlertDescription>O CNPJ não confere com o nome da empresa.</AlertDescription></UiAlert>
              <UiAlert tom="aviso" ocultarIconeNoCelular><AlertTitle>Em análise.</AlertTitle><AlertDescription>Estamos conferindo os documentos enviados.</AlertDescription></UiAlert>
              <UiAlert tom="info"><AlertTitle>Rascunho salvo</AlertTitle><AlertDescription>Você pode terminar depois.</AlertDescription></UiAlert>
              <AlertaComFechar tom="sucesso"><AlertTitle>Peças conferidas hoje.</AlertTitle></AlertaComFechar>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo. O alerta "Em análise." usa ocultarIconeNoCelular: abaixo de 640 px, fica sem o ícone.</p>
          </ShowcaseCard>
          <DoDont
            dos={["Use o mesmo alerta sozinho na página ou dentro de um card, de uma etapa ou de uma lista.", "No celular, tire o ícone com ocultarIconeNoCelular quando quiser o alerta menor."]}
            donts={["Usar a propriedade tamanho para mudar o desenho: há um tamanho só.", "Esticar o alerta para a altura do vizinho numa grade: ele tem a altura do próprio conteúdo."]}
          />
        </SubSection>

        <SubSection title="Acordeão: só para erros longos">
          <div id="alerta-acordeao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              A maioria dos alertas fica aberta, sem acordeão, no computador e no celular. O acordeão é só para um erro que precisa de muita explicação, e é ligado com recolhivel. Fechado, ele mostra o título e, embaixo, o link "Saiba mais" com a seta para baixo, que convida a pessoa a abrir. Aberto, a descrição vem logo abaixo do título e o link vira "Ver menos", no fim. O link tem o desenho do link do alerta: sublinhado, na cor de texto do estado, com área de toque de 44 px. Enquanto é acordeão, o alerta não tem "x". Alerta com ações nunca vira acordeão.
            </p>
            <UiAlert tom="erro" recolhivel>
              <AlertTitle>Não foi possível importar a planilha</AlertTitle>
              <AlertDescription>
                <p>3 linhas têm problemas:</p>
                <ul>
                  <li>Linha 4: o preço está vazio</li>
                  <li>Linha 9: o tamanho tem letras demais</li>
                  <li>Linha 15: falta a foto da peça</li>
                </ul>
                <p>Corrija essas linhas na planilha e importe de novo.</p>
              </AlertDescription>
            </UiAlert>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo. Sem a propriedade recolhivel, o alerta fica aberto em qualquer tela. A descrição abre e fecha com a altura e o esmaecer dos tokens de movimento; com "menos movimento", ela só aparece.</p>
          </ShowcaseCard>
          <DoDont
            dos={["Deixe o alerta aberto: a maioria das mensagens cabe num título e numa descrição curta.", "Use o acordeão num erro que precisa de muito detalhe, com o título à mostra e o link \"Saiba mais\"."]}
            donts={["Esconder uma mensagem curta num acordeão: a pessoa teria de abrir para ler duas linhas.", "Abrir o acordeão só pelo título, sem o link: a pessoa pode não perceber que há mais para ler."]}
          />
        </SubSection>

        <SubSection title="Descrição longa: em tópicos">
          <div id="alerta-topicos" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Quando a descrição explica vários problemas (um erro com detalhes, uma lista de pendências), ela segue sempre a mesma ordem, para a pessoa achar cada parte sem ler tudo: 1) uma frase de contexto, que diz quantos e onde ("3 linhas têm problemas:"); 2) os tópicos, um por problema, curtos e sem ponto final ("Linha 4: o preço está vazio"); 3) uma frase que diz o que fazer ("Corrija essas linhas na planilha e importe de novo."). Os tópicos usam a lista do próprio alerta (ul ou ol dentro da descrição), com o marcador na cor da descrição. Veja o exemplo do acordeão acima.
            </p>
          </ShowcaseCard>
          <DoDont
            dos={["Um tópico por problema, começando pelo lugar (linha, campo, peça) e depois o que está errado.", "Terminar com uma frase que diz o que fazer."]}
            donts={["Juntar vários problemas numa frase corrida: a pessoa precisa ler tudo para achar o dela.", "Usar tópicos para uma mensagem de uma ou duas frases."]}
          />
        </SubSection>

        <SubSection title="Link dentro do alerta">
          <div id="alerta-link" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Um link dentro de qualquer alerta segue as cores do alerta: sublinhado, na cor de texto do estado (alerta azul, link azul; alerta vermelho, link vermelho), nunca na cor da marca. É o LinkDoAlerta, do alerta com ação. Quando a única ação é secundária, o alerta tem só o link, embaixo do texto e alinhado com o título, sem botão cheio. O texto pode levar até ele, terminando em "ou:".
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <AlertaComAcao tom="info" titulo="Seus dados foram recuperados" acoes={<LinkDoAlerta>Começar do zero</LinkDoAlerta>}>
                Continue de onde parou ou:
              </AlertaComAcao>
              <AlertaComAcao tom="erro" titulo="Pagamento não aprovado" acoes={<LinkDoAlerta>Trocar cartão</LinkDoAlerta>}>
                Tente de novo em alguns minutos ou:
              </AlertaComAcao>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo.</p>
          </ShowcaseCard>
          <DoDont
            dos={["Use o LinkDoAlerta, na cor de texto do estado."]}
            donts={["Usar o link na cor da marca (Button variant=\"link\") dentro de um alerta: ele quebra a cor da mensagem."]}
          />
        </SubSection>

        <SubSection title="Mensagem: título e descrição">
          <div id="titulo-e-descricao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Toda mensagem de alerta tem duas partes. O título é curto, em negrito, na cor do tom, e diz o que aconteceu. A descrição fica em peso regular, em cinza, e diz o que a pessoa pode fazer. Uma frase só, em negrito ou não, não é o padrão: separe em título e descrição.
            </p>
            <DataTable
              head={["Parte", "O que diz", "Como aparece", "Exemplo"]}
              rows={[
                ["Título (AlertTitle)", "O que aconteceu, em poucas palavras", "Negrito, 14 px, na cor de texto do tom", "Sem conexão com o servidor"],
                ["Descrição (AlertDescription)", "O que a pessoa pode fazer", "Regular, 14 px, em cinza (--muted-foreground)", "Confira sua internet e tente novamente."],
              ]}
            />
            <div className="mt-6 space-y-3">
              <UiAlert tom="erro"><AlertTitle>Sem conexão com o servidor</AlertTitle><AlertDescription>Confira sua internet e tente novamente.</AlertDescription></UiAlert>
              <UiAlert tom="erro"><AlertTitle>E-mail ou senha incorretos</AlertTitle><AlertDescription>Confira os dados e tente novamente.</AlertDescription></UiAlert>
            </div>
          </ShowcaseCard>
          <DoDont
            dos={["Título: o que aconteceu (\"Sem conexão com o servidor\").", "Descrição: o que fazer (\"Confira sua internet e tente novamente.\")."]}
            donts={["Escrever a mensagem inteira numa frase só (\"Sem conexão com o servidor. Confira sua internet e tente de novo.\").", "Inventar uma descrição quando não há nada a fazer: use só o título."]}
          />
        </SubSection>

        <SubSection title="Exceção: só título">
          <div id="alerta-sem-titulo" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Só o título: quando não há nada para a pessoa fazer e uma descrição inventaria conteúdo. O título fica centralizado na altura do ícone e termina com ponto, porque é a mensagem inteira. Uma frase de apoio sem título (uma dica, uma observação) não é alerta: use a Nota, logo abaixo nesta página.
            </p>
            <div className="space-y-3">
              <UiAlert tom="sucesso"><AlertTitle>Peças conferidas hoje.</AlertTitle></UiAlert>
              <Nota borda tipo="observacao">A disponibilidade das peças deve ser confirmada com a loja.</Nota>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Cor e peso do texto">
          <div id="cor-do-texto-do-alerta" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              O título fica em negrito, na cor de texto do tom: erro --error-text, aviso --warning-text, informação --info-text, sucesso --success-text (no alerta neutro, --foreground). A descrição fica em peso regular, em cinza (--muted-foreground), em todos os tons: assim o título se destaca e a descrição fica tranquila de ler. Um &lt;strong&gt; dentro da descrição fica em negrito, no mesmo cinza. Igual no Alerta com ação. A base do ícone mistura a cor do tom com o card em sRGB, para manter o rosa da marca (em oklab, puxava para o vermelho).
            </p>
            <DataTable
              head={["Tom", "Título (claro · escuro)", "Descrição (claro · escuro)"]}
              rows={CONTRASTE_DO_ALERTA.map((c) => [c.tom, c.titulo, c.descricao])}
            />
            <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">Contraste do texto sobre o fundo de cada alerta, medido no navegador. O AA pede 4,5:1.</p>
          </ShowcaseCard>
          <DoDont
            dos={["Deixe o componente cuidar das cores: título na cor do tom, descrição em cinza.", "Título em negrito (o que aconteceu) e descrição em peso regular (o que fazer), em todos os alertas."]}
            donts={["Pintar a descrição na cor do tom: ela fica em cinza.", "Escrever o título e a descrição com o mesmo peso."]}
          />
        </SubSection>

        <SubSection title="Erro no formulário">
          <div id="erro-no-formulario" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Quando o formulário não pode ser enviado (campo obrigatório vazio, e-mail inválido, falha no envio), a mensagem vai num Alert de erro (tom="erro": o X no círculo) perto do botão de envio. Como em todo alerta, o título fica na cor de erro (--error-text, a mesma da MensagemDeErro do campo) e a descrição em cinza. Com 2 erros ou mais, use o ResumoDeErros, que lista cada campo com um link para ele. Cada campo continua com a própria mensagem.
            </p>
            <div className="space-y-3">
              <UiAlert tom="erro"><AlertTitle>Não foi possível enviar</AlertTitle><AlertDescription>Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.</AlertDescription></UiAlert>
            </div>
            <p className="mt-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Contraste no fundo do alerta de erro, medido no navegador: título {CONTRASTE_DO_ALERTA[0].titulo}; descrição {CONTRASTE_DO_ALERTA[0].descricao} (claro · escuro; o AA pede 4,5:1).
            </p>
          </ShowcaseCard>
          <DoDont
            dos={["Use o Alert de erro (tom=\"erro\") para a mensagem do formulário.", "O título diz o que aconteceu (\"Não foi possível enviar\"); a descrição diz o que fazer (\"Preencha os campos obrigatórios (*)\")."]}
            donts={["Escrever a mensagem de erro numa caixa feita à mão.", "Usar o Alert de aviso (amarelo, \"!\" no círculo) para um erro."]}
          />
        </SubSection>

        <div id="alerta-com-acao" className="scroll-mt-32 mb-12">
          <AlertaComAcaoDoc />
        </div>

        <div id="banner-promocional" className="scroll-mt-32" />
        <SubSection title="Banner promocional">
          <ShowcaseCard>
            <DemoBannerPromocional />
          </ShowcaseCard>
        </SubSection>
      </section>
      )}

      {/* ── NOTA ── */}
      {parte === "feedback" && (
      <section id="nota" className="scroll-mt-32">
        <SectionHeader title="Nota" description="Texto de apoio curto ao lado de um conteúdo: uma dica de preenchimento, uma observação, um “Para quem” num card. Não é um alerta nem um aviso temporário: não conta um acontecimento nem um estado e não some. Por isso não usa as cores de estado." />

        <SubSection title="Modelo">
          <div id="nota-branca" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Card branco com cantos de 16 px, em três partes: ícone, termo em destaque e descrição. O ícone fica sozinho à esquerda, numa base redonda de 40 px (base rosa clara, ícone na cor da marca); à direita, o termo em negrito em cima e a descrição embaixo, sem linha de separação. Uma onda decorativa fica no canto inferior esquerdo, perto do ícone, na cor da base do ícone. Sobre um fundo cinza (a página, por exemplo), fica sem borda: o fundo já separa o card. Sobre um fundo branco ou muito claro (dentro de um card, por exemplo), use borda: uma borda fina de 1 px na cor das bordas, para a nota não se misturar com o fundo.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="min-w-0 rounded-lg bg-muted p-4">
                <p className="mb-3 text-caption font-semibold text-muted-foreground">Sobre fundo cinza: sem borda</p>
                <Nota tipo="dica">Descreva a peça como você contaria a uma amiga: cor, tecido e ocasião.</Nota>
              </div>
              <div className="min-w-0 rounded-lg border border-border p-4">
                <p className="mb-3 text-caption font-semibold text-muted-foreground">Sobre fundo branco: com borda</p>
                <Nota borda tipo="observacao">O horário de funcionamento aparece no perfil público.</Nota>
              </div>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo.</p>
          </ShowcaseCard>
          <DataTable
            head={["Parte", "Como é"]}
            rows={[
              ["Fundo e borda", "Card branco (--card), cantos --radius-lg. Sem borda sobre fundo cinza; com borda, uma linha fina de 1 px na cor das bordas, para fundo branco ou muito claro."],
              ["Ícone", "Base redonda de 40 px, rosa clara, com o ícone na cor da marca, sozinho à esquerda."],
              ["Termo", "Em negrito, em cima da descrição. Sem linha de separação."],
              ["Descrição", "14 px, linhas de 20 px, em cinza (--muted-foreground); cada linha vai até o fim antes de quebrar."],
              ["Onda", "Na cor da base do ícone (--primary-muted), no canto inferior esquerdo, perto do ícone."],
            ]}
          />
        </SubSection>

        <SubSection title="Tipos e termo">
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              O tipo escolhe o ícone e o termo. "dica" (lâmpada, termo "Dica") é uma sugestão de como fazer; "observacao" (bloco de anotação, termo "Observação", o padrão) é um esclarecimento. O "i" fica para os alertas de informação, para o mesmo sinal não ter dois sentidos. O termo pode ser trocado por rotulo ("Para quem", "Exemplo fictício"); um ":" no fim do termo é tirado, porque o termo fica sozinho. icone troca o ícone.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Nota borda tipo="dica" rotulo="Para quem">Lojas que estão começando e querem testar a plataforma com poucas peças.</Nota>
              <Nota borda rotulo="Exemplo fictício:">Lojas e posições ilustrativas.</Nota>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo. O segundo termo foi escrito com ":" e aparece sem ele.</p>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Espaço estreito">
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              A Nota se ajusta à largura dela, não à da tela. Com menos de 28 rem (no celular ou num card de preço), o ícone continua à esquerda, com base de 32 px, e os respiros diminuem.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0 max-w-[20rem]"><Nota borda tipo="dica">Fotos com luz natural mostram melhor a cor da peça.</Nota></div>
              <div className="min-w-0 max-w-[20rem]"><Nota borda tipo="observacao">O CNPJ não aparece no perfil público.</Nota></div>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo, em colunas de até 20 rem.</p>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Quando usar">
          <DoDont
            dos={[
              "Use para uma dica de preenchimento, uma observação ou um “Para quem” num card.",
              "Escolha o tipo pelo sentido: dica para sugerir como fazer, observação para esclarecer.",
              "Sobre fundo branco ou muito claro, use a nota com borda.",
            ]}
            donts={[
              "Usar a Nota para contar um acontecimento ou um estado (sucesso, aviso, erro): use o Alerta.",
              "Usar a Nota para o resultado de uma ação: use o aviso temporário.",
              "Pôr ação ou botão de fechar na Nota: ela não tem nenhum dos dois.",
              "Trocar o ícone pelo “i”: ele é dos alertas de informação.",
            ]}
          />
          <p className="max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
            Componentes do DS que já usam a Nota: o card de preço (“Para quem”), o aviso acima do mapa de lojas, a dica do campo de busca de peças e a coluna lateral do cadastro em etapas (propriedade nota).
          </p>
        </SubSection>

        <SubSection title="Como usar">
          <DataTable
            head={["Prop", "O que faz"]}
            rows={[
              [<Mono>tipo</Mono>, "\"observacao\" (padrão, bloco de anotação) · \"dica\" (lâmpada)."],
              [<Mono>rotulo</Mono>, "Troca o termo em destaque (padrão: \"Observação\" ou \"Dica\"). Um \":\" no fim é tirado."],
              [<Mono>icone</Mono>, "Troca o ícone do tipo (ícone Lucide)."],
              [<Mono>borda</Mono>, "Borda fina, para fundo branco ou muito claro."],
              [<Mono>children</Mono>, "A descrição."],
            ]}
          />
          <pre className="whitespace-pre-wrap break-words rounded-lg border border-border bg-card p-4 text-label leading-relaxed text-muted-foreground"><code>{`import { Nota } from "@/app/components/ui/nota";

<Nota tipo="dica">Fotos com luz natural mostram melhor a cor da peça.</Nota>
<Nota rotulo="Para quem" tipo="dica">Lojas que estão começando.</Nota>
<Nota borda>O CNPJ não aparece no perfil público.</Nota>`}</code></pre>
          <div>
            <Callout title="Acessibilidade">
              O termo vem em negrito e, para leitores de tela, seguido de dois pontos: a leitura fica “Dica: …”. O ícone e a onda são enfeite e ficam escondidos dos leitores de tela. A Nota não recebe foco e não tem nada para clicar. A descrição em cinza fica com {CONTRASTE_DA_NOTA} no card branco (medido no navegador; o AA pede 4,5:1).
            </Callout>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── AVISO TEMPORÁRIO (TOAST) ── */}
      {parte === "feedback" && (
      <section id="toasts">
        <SectionHeader title={t("Aviso temporário (toast)", "Aviso temporário (toast)")} description={t("Conta o resultado de uma ação e some sozinho. Monte o Toaster uma vez na raiz do app e chame toast.success, toast.error, toast.warning, toast.info ou toast.loading: o tipo dá a cor e o ícone.", "Conta o resultado de uma ação e some sozinho. Monte o Toaster uma vez na raiz do app e chame toast.success, toast.error, toast.warning, toast.info ou toast.loading: o tipo dá a cor e o ícone.")} />
        <SubSection title={t("Experimente", "Experimente")}>
          <ShowcaseCard>
            <p className="mb-3 text-body-sm text-muted-foreground">Cada botão mostra um aviso de verdade (ui/sonner): no computador, a faixa no topo da tela; no celular, a barra no rodapé. Textos de exemplo.</p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {avisosDeExemplo.map((a) => (
                <Button key={a.tipo} variant="outline" className={a.tipo === "loading" ? "col-span-2 sm:col-auto" : undefined} onClick={() => mostrarAviso(a)}>
                  {a.rotulo}
                </Button>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Computador e celular">
          <DataTable
            head={["Parte", "Computador e tablet", "Celular (abaixo de 640 px)"]}
            rows={[
              ["Lugar", "Faixa de ponta a ponta no topo da tela, da altura do cabeçalho, cobrindo-o por inteiro.", "Barra no rodapé, na largura da tela com 16 px de margem, perto do polegar."],
              ["Forma", "Borda só embaixo, na cor do tipo, e sombra leve.", "Cantos retos, borda discreta em volta e sombra mais forte."],
              ["Texto", "Uma frase só, em negrito, numa linha, centralizada: o título e a descrição aparecem juntos, com um ponto entre eles.", "Título em negrito em cima e descrição embaixo, em cinza, à esquerda."],
              ["Ícone", "Ao lado do texto, centralizado com ele.", "À esquerda, alinhado com o título (no alto), não com o meio do texto."],
              ["Fechar (\"x\")", "No canto direito.", "À direita, com 44 px de área de toque."],
              ["Movimento", "Desce de cima e, no fim do tempo, some subindo.", "Sobe de baixo e some descendo."],
            ]}
          />
        </SubSection>

        <SubSection title="Cores por tipo">
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              A mesma linguagem do alerta, com o mesmo sentido. Fundo claro na cor do tipo, borda na cor do tipo, ícone e texto em negrito na cor de texto do tipo. Prefira sempre um tipo: sem tipo, o aviso usa o tom de informação.
            </p>
            <DataTable
              head={["Tipo", "Chamada", "Cor", "Ícone"]}
              rows={[
                ["Sucesso", <Mono>toast.success</Mono>, "Verde (--success, --success-text)", "Check no círculo"],
                ["Erro", <Mono>toast.error</Mono>, "Vermelho (--error, --error-text)", "X no círculo"],
                ["Aviso", <Mono>toast.warning</Mono>, "Âmbar (--warning, --warning-text)", "\"!\" no círculo"],
                ["Informação", <Mono>toast.info</Mono>, "Azul (--info, --info-text)", "\"i\" no círculo"],
                ["Carregando", <Mono>toast.loading</Mono>, "Tom de informação", "Círculo girando (parado com \"menos movimento\")"],
              ]}
            />
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Tempo e movimento">
          <ShowcaseCard>
            <ul className="max-w-3xl list-disc space-y-2 pl-5 text-body-sm leading-relaxed text-muted-foreground">
              <li>O aviso fica 5 segundos na tela (duration no Toaster). Uma linha fina no pé, na cor do tipo, cresce da esquerda para a direita, no sentido da leitura; quando chega ao fim, o aviso some.</li>
              <li>Com o mouse em cima, a linha para e o aviso espera.</li>
              <li>O carregando não tem a linha, porque não tem prazo: quando a tarefa termina, troque-o por um aviso de sucesso ou de erro com o mesmo id.</li>
              <li>Entra e sai deslizando, com os tempos de movimento do DS. Com "menos movimento", só aparece e some, sem a linha do tempo.</li>
              <li>O "x" fecha antes do tempo: 32 px de desenho e 44 px de área de toque no celular.</li>
            </ul>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Como escrever">
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              No celular, o aviso tem no máximo duas linhas: o título numa e a descrição na outra. Escreva cada um com até 30 caracteres, contando os espaços, para caber numa linha até nos celulares menores. O aviso não corta o texto: quem garante as duas linhas é a escrita. Como no computador título e descrição viram uma frase só, escreva o título sem ponto final e a descrição como frase completa.
            </p>
            <DataTable
              head={["Tipo", "Título", "Descrição"]}
              rows={[
                ["Erro", "Não foi possível salvar", "Verifique a conexão."],
                ["Aviso", "Pagamento pendente", "Atualize o cartão até sexta."],
                ["Informação", "Nova versão disponível", "Recarregue a página."],
                ["Sucesso", "Registro salvo com sucesso.", "(sem descrição)"],
              ]}
            />
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos de exemplo. No computador, o primeiro aparece como “Não foi possível salvar. Verifique a conexão.”</p>
          </ShowcaseCard>
          <DoDont
            dos={[
              "Título com até 30 caracteres, sem ponto final (\"Não foi possível salvar\").",
              "Descrição com até 30 caracteres, como frase completa (\"Verifique a conexão.\").",
              "Sem nada a acrescentar, só o título, como frase inteira (\"Registro salvo com sucesso.\").",
              "Escolha o tipo pelo resultado: sucesso, erro, aviso, informação ou carregando.",
            ]}
            donts={[
              "Passar de 30 caracteres: no celular, o texto quebra numa terceira linha.",
              "Pôr ponto final no título quando há descrição: no computador ficariam dois pontos seguidos.",
              "Usar o aviso temporário para algo que a pessoa precisa resolver: ele some. Use o Alerta.",
              "Chamar toast() sem tipo: a cor e o ícone vêm do tipo.",
            ]}
          />
        </SubSection>

        <SubSection title="Como usar">
          <pre className="whitespace-pre-wrap break-words rounded-lg border border-border bg-card p-4 text-label leading-relaxed text-muted-foreground"><code>{`import { Toaster } from "@/app/components/ui/sonner";
import { toast } from "sonner";

// Uma vez, na raiz do app:
<Toaster />

toast.error("Não foi possível salvar", { description: "Verifique a conexão." });
toast.success("Registro salvo com sucesso.");

const id = toast.loading("Enviando fotos…");
toast.success("Fotos enviadas.", { id }); // quando terminar`}</code></pre>
          <div>
            <Callout title="Acessibilidade">
              A cor nunca vem sozinha: o ícone e o texto dizem o tipo. O ícone é enfeite e fica escondido dos leitores de tela. O "x" tem nome e área de toque de 44 px no celular. Com "menos movimento", o aviso não desliza, o círculo do carregando fica parado e a linha do tempo não aparece.
            </Callout>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── PROGRESS ── */}
      {parte === "feedback" && (
      <section id="progress">
        <SectionHeader title={t("Progress Bars", "Barras de progresso")} description={t("Visual feedback for task completion and resource utilization.", "Feedback visual para conclusão de tarefas e uso de recursos.")} />
        <SubSection title={t("Progress Variants", "Variantes de progresso")}>
          <ShowcaseCard>
            <div className="space-y-5">
              {progressItems.map(p => (
                <div key={p.label.en}>
                  <div className="flex justify-between text-body-sm mb-1">
                    <span className="font-medium text-foreground">{bi(p.label)}</span>
                    <span className="text-muted-foreground font-mono">{p.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${p.value}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title={t("Formulário com mais de 5 etapas", "Formulário com mais de 5 etapas")}>
          <div id="progress-etapas" className="scroll-mt-32 space-y-4">
            <p className="text-body-sm text-muted-foreground">
              {t("Até 5 etapas, o formulário usa o Stepper. Com mais de 5, usa esta Barra de progresso: o nome da etapa em cima, com “Etapa X de N” embaixo dele no celular e à direita no computador; o trilho fica cinza claro e a barra enche conforme as etapas ficam prontas. Muitas etapas lado a lado ficam apertadas e difíceis de ler. O cadastro em etapas (MolduraDoCadastro) troca sozinho. Dentro de uma janela, no celular e no tablet, o título da janela e “Etapa X de N” somem quando a pessoa rola, e ficam o nome da etapa e a barra; no computador, nada some.", "Até 5 etapas, o formulário usa o Stepper. Com mais de 5, usa esta Barra de progresso: o nome da etapa em cima, com “Etapa X de N” embaixo dele no celular e à direita no computador; o trilho fica cinza claro e a barra enche conforme as etapas ficam prontas. Muitas etapas lado a lado ficam apertadas e difíceis de ler. O cadastro em etapas (MolduraDoCadastro) troca sozinho. Dentro de uma janela, no celular e no tablet, o título da janela e “Etapa X de N” somem quando a pessoa rola, e ficam o nome da etapa e a barra; no computador, nada some.")}
            </p>
            <DemoProgressoDoCadastro />
          </div>
        </SubSection>

        <SubSection title={t("Indeterminate / Loading", "Indeterminado / Carregando")}>
          <ShowcaseCard>
            <div className="space-y-4">
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-primary rounded-full animate-[progress-indeterminate_1.5s_ease-in-out_infinite]"
                  style={{ animation: "indeterminate 1.5s ease-in-out infinite" }}
                />
              </div>
              <div className="flex items-center gap-2 text-body-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin text-primary" />
                {t("Processing your request...", "Processando sua solicitação...")}
              </div>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Lista de requisitos">
          <div id="lista-de-requisitos" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              O caminho até liberar algo: uma linha por requisito, mostrando o que já foi cumprido, o que falta e o que fazer para avançar. É um status, não um alerta: mostre a lista fora dos alertas, num card. Ela só informa: nada nela se clica nem se marca. A contagem ("2 de 3 cumpridos") fica no recorte do canto do card, com a ContagemDeRequisitos.
            </p>
            <div className="rounded-lg bg-muted p-4">
              <GradeDeCards colunas={{ base: 1, xl: 2 }} className="gap-4">
                <CardComCabecalho
                  icone={<ListChecks />}
                  titulo="Requisitos para participar"
                  descricao="Para participar, sua conta precisa:"
                  recorte={<ContagemDeRequisitos itens={REQUISITOS_EM_ANDAMENTO} />}
                  nivel={4}
                >
                  <ListaDeRequisitos
                    itens={REQUISITOS_EM_ANDAMENTO}
                    aoCumprir={<><strong>Cumpra todos os requisitos</strong> e libere o recurso na sua conta.</>}
                    aoConcluir={<>Tudo pronto! O recurso foi <strong>liberado na sua conta</strong>.</>}
                  />
                </CardComCabecalho>
                <CardComCabecalho
                  icone={<ListChecks />}
                  titulo="Requisitos para participar"
                  descricao="Para participar, sua conta precisa:"
                  recorte={<ContagemDeRequisitos itens={REQUISITOS_CUMPRIDOS} />}
                  nivel={4}
                >
                  <ListaDeRequisitos
                    itens={REQUISITOS_CUMPRIDOS}
                    aoCumprir={<><strong>Cumpra todos os requisitos</strong> e libere o recurso na sua conta.</>}
                    aoConcluir={<>Tudo pronto! O recurso foi <strong>liberado na sua conta</strong>.</>}
                  />
                </CardComCabecalho>
              </GradeDeCards>
            </div>
            <p className="mt-3 max-w-3xl text-caption text-muted-foreground">Textos e metas de exemplo. À esquerda, um requisito ainda falta; à direita, tudo cumprido: o troféu aparece na contagem e o pé troca para a mensagem de conclusão.</p>
          </ShowcaseCard>
          <DataTable
            head={["Parte", "Como é"]}
            rows={[
              ["Sinal de cada linha", "Cumprido: check na base quadrada verde clara (o sinal de sucesso do DS). Falta: círculo tracejado vazio (\"a fazer\"). Não usa caixa de seleção, que convidaria a marcar."],
              ["Peso", "O que falta fica em destaque: nome em negrito, contagem forte e, se houver, a dica de como avançar (comoAvancar). O que já foi cumprido fica discreto: nome e contagem em cinza."],
              ["Barra", "Verde suave quando cumprido, para não disputar atenção com o que falta; âmbar enquanto está em andamento (a mesma cor do \"em andamento\" das etiquetas de estado). Não usa a cor da marca, para não ser lida como alerta."],
              ["Pé da lista", "Numa caixa cinza, com o ícone de presente e um traço: aoCumprir diz o que a pessoa ganha ao cumprir tudo. Com tudo cumprido, aparece aoConcluir (sem ele, continua aoCumprir). O trecho principal vai em <strong> e fica em negrito na cor da marca."],
              ["Contagem", "ContagemDeRequisitos: \"2 de 3 cumpridos\" com check verde enquanto falta algum; troféu quando todos estão cumpridos. Vai no recorte do card."],
              ["Largura", "Em espaço estreito, a barra fica embaixo do nome. Com a lista a partir de 42 rem (672 px), a barra fica na mesma linha, entre o nome e a contagem, numa coluna fixa, para as barras terem o mesmo comprimento."],
            ]}
          />
          <div>
            <DataTable
              head={["Componente e prop", "O que faz"]}
              rows={[
                [<Mono>ListaDeRequisitos itens</Mono>, "Um requisito por item: rotulo, detalhe (opcional), atual, meta, unidade (opcional) e comoAvancar (o que fazer para avançar; aparece só enquanto não foi cumprido)."],
                [<Mono>aoCumprir · aoConcluir</Mono>, "O pé da lista: o que a pessoa ganha ao cumprir tudo e a mensagem quando tudo está cumprido (o trecho principal em <strong>)."],
                [<Mono>rotulos</Mono>, "O estado escrito para leitores de tela (padrão \"Cumprido\" e \"Em andamento\")."],
                [<Mono>ContagemDeRequisitos itens · rotulo</Mono>, "A contagem para o recorte do card; rotulo troca a palavra \"cumpridos\"."],
                [<Mono>CardComCabecalho recorte</Mono>, "Uma marcação curta (ícone e poucas palavras) num recorte vazado do canto superior direito: a borda do card desce em curva e a marcação fica fora do card, sobre o que estiver atrás dele (o recorte não tem fundo). Serve para um estado que resume o card inteiro. Em card estreito, o cabeçalho desce para baixo do recorte. Não use junto com acao nem com fundo \"marca\"."],
              ]}
            />
          </div>
          <div>
            <DoDont
              dos={["Mostre a lista num card, fora dos alertas: é um status.", "Diga em comoAvancar o que a pessoa pode fazer para cumprir o que falta.", "Use o recorte do card para a contagem, que resume o card inteiro."]}
              donts={["Pôr a lista dentro de um Alerta com ação.", "Usar caixa de seleção ou deixar as linhas clicáveis: a lista só informa.", "Usar o recorte junto com a ação do card (acao) ou com o fundo \"marca\"."]}
            />
          </div>
          <div>
            <Callout title="Acessibilidade">
              O estado de cada linha ("Cumprido" ou "Em andamento") é lido pelos leitores de tela logo depois do nome; o sinal, a barra e o troféu são enfeite e ficam escondidos deles. O estado nunca fica só na cor: o sinal muda de forma (check ou círculo tracejado) e a contagem vem escrita. Metas e textos vêm do produto.
            </Callout>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── SKELETON ── */}
      {parte === "feedback" && (
      <section id="skeleton">
        <SectionHeader title={t("Skeleton Loading", "Skeleton loading")} description={t("Placeholder content while data loads. Matches the shape of the actual content.", "Conteúdo provisório enquanto os dados carregam. Segue a forma do conteúdo real.")} />
        <SubSection title={t("Skeleton States", "Estados de skeleton")}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card skeleton */}
            <ShowcaseCard>
              <div className="flex items-start gap-3 mb-4">
                <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
                <Skeleton className="h-3.5 w-4/6" />
              </div>
              <div className="mt-4 flex gap-2">
                <Skeleton className="h-8 w-20 rounded-sm" />
                <Skeleton className="h-8 w-16 rounded-sm" />
              </div>
            </ShowcaseCard>

            {/* Table skeleton */}
            <ShowcaseCard className="p-0 overflow-hidden">
              <div className="px-5 py-3 border-b border-border">
                <Skeleton className="h-4 w-28" />
              </div>
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center gap-3 px-5 py-3 border-b border-border/50">
                  <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-3.5 w-36" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-6 w-16 rounded-sm" />
                  <Skeleton className="h-3.5 w-16" />
                </div>
              ))}
            </ShowcaseCard>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── BADGES CHIPS TAGS ── */}
      {parte === "rotulos" && (
      <section id="badges" className="space-y-12">
        {/* Etiquetas: os tipos. Substituem os antigos Badges, Tags, Selo e Selo de seção desta página. */}
        <SecaoEtiquetas exemplos={exemplosFl} />

        <div id="chips-filtraveis" className="scroll-mt-32">
        <SubSection title={t("Filter chips (clickable)", "Chips filtráveis (clicáveis)")}>
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">Não é etiqueta: o chip filtrável liga e desliga um filtro, e uma etiqueta de tema que precisa de clique vira este chip. Chip ativo (regra dos rosas claros): fundo no rosa do selecionado (--primary-suave), texto --primary-text (5,7:1), borda rosa sutil e o check, e continua rosa com o mouse em cima; chip não ativo com o mouse em cima: cinza claro (--accent), nunca rosa; nunca preenchido de pink, porque só a ação principal da área é preenchida. aria-pressed diz se está marcado.</p>
            {/* ChipFiltravel do DS (ui/chip-filtravel). */}
            <GrupoDeChips rotulo={t("Filters", "Filtros")}>
              {chipVariants.map(c => {
                const active = chipActive.includes(c.label);
                return (
                  <ChipFiltravel key={c.label} ativo={active} onAtivoChange={() => setChipActive(prev => active ? prev.filter(x => x !== c.label) : [...prev, c.label])}>
                    {lang === "en" ? c.label : c.pt}
                  </ChipFiltravel>
                );
              })}
            </GrupoDeChips>
          </ShowcaseCard>
        </SubSection>
        </div>
      </section>
      )}

      {/* ── TIMELINE ── */}
      {parte === "rotulos" && (
      <section id="rotulos-timeline">
        <VejaEm secao="timeline" titulo={t("The timeline has its own page", "A linha do tempo tem página própria")} texto={t("Steps, states and accessibility of the timeline are in Components > Timeline.", "Etapas, estados e acessibilidade da linha do tempo ficam em Componentes > Linha do tempo.")} rotuloBotao={t("See Timeline", "Ver Linha do tempo")} />
      </section>
      )}

      {/* ── AVATAR ── */}
      {parte === "rotulos" && (
      <section id="avatar">
        <SectionHeader title={t("Avatar", "Avatar")} description={t("User identity representation in various sizes with presence indicators.", "Representação da identidade do usuário em vários tamanhos, com indicadores de presença.")} />
        <SubSection title={t("Avatar Sizes & States", "Tamanhos e estados de avatar")}>
          <ShowcaseCard>
            <div className="flex flex-wrap items-end gap-6">
              {[
                { size: "h-6 w-6 text-caption",  label: "XS" },
                { size: "h-8 w-8 text-caption", label: "SM" },
                { size: "h-10 w-10 text-label",label: "MD" },
                { size: "h-12 w-12 text-body-sm",label: "LG" },
                { size: "h-14 w-14 text-body",   label: "XL" },
              ].map(({ size, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="relative">
                    <div className={`${size} rounded-full bg-primary/15 text-primary font-semibold flex items-center justify-center border-2 border-background`}>
                      AN
                    </div>
                    {label === "MD" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-success border-2 border-background" />
                    )}
                  </div>
                  <span className="text-caption text-muted-foreground">{label}</span>
                </div>
              ))}
              {/* Avatar group */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex -space-x-2">
                  {["AN", "SL", "YT", "LO"].map((init, i) => (
                    <div
                      key={init}
                      className="h-10 w-10 rounded-full flex items-center justify-center text-label font-semibold border-2 border-background"
                      style={{ backgroundColor: `hsl(${i * 60}, 40%, ${35 + i * 8}%)`, color: "white", zIndex: 4 - i }}
                    >
                      {init}
                    </div>
                  ))}
                  <div className="h-10 w-10 rounded-full bg-muted border-2 border-background flex items-center justify-center text-label font-semibold text-muted-foreground z-0">
                    +5
                  </div>
                </div>
                <span className="text-caption text-muted-foreground">{t("Group", "Grupo")}</span>
              </div>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Avatar Circles">
          <div id="avatar-circles" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="text-body-sm leading-relaxed text-muted-foreground mb-5">
              {t("Overlapping avatar circles with a final “+N” circle, ported from Magic UI and adapted to the system tokens: borders follow the background, so it works on light and dark themes, and the “+N” only becomes a link when a destination is given. Use it as social proof next to a call to action. ", "Círculos de avatares sobrepostos com um último círculo “+N”, portado do Magic UI e adaptado aos tokens do sistema: as bordas seguem o fundo, então funciona nos temas claro e escuro, e o “+N” só vira link quando há um destino. Use como prova social ao lado de uma chamada para ação. ")}
              {t('Stores already registered in the city, people who saved an item or followers of a store.', 'Lojas já cadastradas na cidade, pessoas que salvaram uma peça ou seguidores de uma loja.')}
            </p>
            <div className="flex flex-col gap-6">
              {([["sm", "SM · 32 px"], ["md", "MD · 40 px"], ["lg", "LG · 48 px"]] as const).map(([size, label]) => (
                <div key={size} className="flex flex-wrap items-center gap-4">
                  <AvatarCircles size={size} numPeople={99} moreHref="#avatar-circles" avatarUrls={DEMO_AVATARS} />
                  <span className="text-caption text-muted-foreground">{label}</span>
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-muted/40 p-4">
                <AvatarCircles numPeople={120} avatarUrls={DEMO_AVATARS.slice(0, 4)} />
                <p className="text-body-sm text-foreground">
                  <span className="font-semibold">{t("124 stores", "124 lojas")}</span>{" "}
                  <span className="text-muted-foreground">{t("already found by people nearby.", "já são encontradas por quem está perto.")}</span>
                </p>
              </div>
            </div>
            <pre className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] rounded-md bg-muted/60 p-3 text-label text-muted-foreground"><code>{`import { AvatarCircles } from "@/app/components/ui/avatar-circles";

<AvatarCircles
  numPeople={99}
  moreHref="/pessoas"
  avatarUrls={[
    { imageUrl: "/avatares/avatar-1.svg", profileUrl: "/perfil/ana", name: "Ana" },
    { imageUrl: "/avatares/avatar-2.svg", profileUrl: "/perfil/bruno", name: "Bruno" },
  ]}
/>`}</code></pre>
            <ul className="mt-4 grid gap-1 text-body-sm text-muted-foreground sm:grid-cols-2">
              <li>• {t("Props: avatarUrls (imageUrl, profileUrl, name), numPeople, moreHref, size sm | md | lg, className.", "Props: avatarUrls (imageUrl, profileUrl, name), numPeople, moreHref, size sm | md | lg, className.")}</li>
              <li>• {t("Three to six avatars; beyond that, the “+N” carries the rest.", "De três a seis avatares; acima disso, o “+N” resume o restante.")}</li>
              <li>• {t("Always pass name: it becomes the image alt text and the tooltip.", "Sempre informe name: vira o texto alternativo da imagem e o tooltip.")}</li>
              <li>• {t("Only show real people with consent; otherwise use initials avatars.", "Só mostre pessoas reais com consentimento; senão, use avatares de iniciais.")}</li>
            </ul>
          </ShowcaseCard>
        </SubSection>
      </section>
      )}

      {/* ── EMPTY STATE ── */}
      {parte === "rotulos" && (
      <section id="empty-states">
        <SectionHeader title={t("Empty States", "Estados vazios")} description={t("Clear, actionable empty states that guide users forward.", "Estados vazios claros e acionáveis que orientam o usuário.")} />
        {/* EstadoVazio do DS (ui/estado-vazio); mais exemplos em Chips e estados › Estado vazio. */}
        <GradeDeCards className="md:grid-cols-2 gap-4">
          <EstadoVazio
            moldura="card"
            icone={<SearchX />}
            titulo={t("No results found", "Nenhum resultado encontrado")}
            descricao={t("Try adjusting your search or filters to find what you're looking for.", "Tente ajustar sua busca ou os filtros para encontrar o que procura.")}
            acoes={<Button variant="outline" className="h-10 toque:h-11">{t("Clear filters", "Limpar filtros")}</Button>}
          />
          <EstadoVazio
            moldura="card"
            icone={<Plus />}
            titulo={t("Create your first project", "Crie seu primeiro projeto")}
            descricao={t("Projects help you organize your work and collaborate with your team.", "Projetos ajudam você a organizar seu trabalho e colaborar com sua equipe.")}
            acoes={<Button className="h-10 toque:h-11"><Plus aria-hidden /> {t("New Project", "Novo projeto")}</Button>}
          />
        </GradeDeCards>
      </section>
      )}

      {/* ── LISTAS DO PAINEL ── */}
      {parte === "rotulos" && (
      <section id="listas-painel">
        <SectionHeader title="Listas de atividade e ações" description="Três listas de um painel administrativo: o que aconteceu, o que fazer agora e o que está em alta nas buscas." />
        <SubSection title="Atividade, ações e tendências">
          <GradeDeCards className="lg:grid-cols-3 gap-4">
            <ShowcaseCard>
              <TituloDaLista titulo="Atividade recente" componente="ItemDeAtividade" />
              <ul className="-my-3 divide-y divide-border" aria-label="Atividade recente">
                <ItemDeAtividade icone={<Search />} titulo="Sua peça apareceu em buscas" detalhe="“vestido midi de linho”" quando="há 12 min" />
                <ItemDeAtividade icone={<Heart />} titulo="Peça favoritada" detalhe="Vestido midi · R$ 249,90" quando="há 26 min" />
                <ItemDeAtividade icone={<CalendarCheck />} titulo="Reserva solicitada" detalhe="Vestido midi · Tam. P" quando="há 1 h" />
                <ItemDeAtividade icone={<MessageCircle />} titulo="Contato de interesse" detalhe="Dúvida sobre uma peça" quando="há 2 h" />
              </ul>
            </ShowcaseCard>
            <ShowcaseCard>
              <TituloDaLista titulo="Insight e próxima ação" componente="ItemDeAcao" />
              <div className="space-y-2">
                <ItemDeAcao onClick={evitarSalto} midia={<IconeModa nome="calca" size={24} />} titulo="Calças wide leg em alta" descricao="8 buscas combinam com suas peças." />
                <ItemDeAcao onClick={evitarSalto} midia={<Camera />} titulo="Melhore 3 fotos" descricao="Fotos nítidas ajudam a peça a ser escolhida." />
                <ItemDeAcao onClick={evitarSalto} midia={<Ruler />} titulo="Cadastre os tamanhos" descricao="3 peças estão sem tamanho." />
              </div>
            </ShowcaseCard>
            <ShowcaseCard>
              <TituloDaLista titulo="Buscas em alta na região" componente="ListaDeTendencias" />
              <ListaDeTendencias itens={[{ termo: "Vestido midi", variacao: 62 }, { termo: "Calça wide leg", variacao: 48 }, { termo: "Blazer feminino", variacao: 37 }, { termo: "Saia de linho", variacao: 29 }, { termo: "Bolsa de palha", variacao: 21 }, { termo: "Tênis branco", variacao: -8 }]} />
            </ShowcaseCard>
          </GradeDeCards>
          <ShowcaseCard className="mt-4">
          </ShowcaseCard>
        </SubSection>
        <SubSection title="Atividade com iniciais">
          <p className="mb-3 max-w-2xl text-body-sm text-muted-foreground">
            Quando o título do card já diz o tipo (por exemplo, "Lojas encontradas até agora"), o mesmo ícone em todos os itens não ajuda a diferenciar.
            Use iniciaisDe: o avatar mostra até duas iniciais do nome, na mesma base rosa.
          </p>
          <div className="max-w-md">
            <ShowcaseCard>
              <TituloDaLista titulo="Lojas encontradas até agora" componente="ItemDeAtividade (iniciaisDe)" />
              <ul className="-my-3 divide-y divide-border" aria-label="Lojas encontradas até agora">
                <ItemDeAtividade iniciaisDe="Outlet São Braz" titulo="Outlet São Braz" detalhe="São Braz · Outlet" quando="há 8 dias" />
                <ItemDeAtividade iniciaisDe="Moda Ortiz Fashion" titulo="Moda Ortiz Fashion" detalhe="CIC · Loja multimarcas" quando="há 8 dias" />
                <ItemDeAtividade iniciaisDe="Clube da Biju" titulo="Clube da Biju" detalhe="Campo Comprido · Loja de acessórios" quando="há 8 dias" />
              </ul>
            </ShowcaseCard>
          </div>
        </SubSection>
      </section>
      )}

      {/* ── Feedback Tokens ── */}
      {parte === "feedback" && (
      <section id="feedback-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Tokens — Feedback", "Tokens — Feedback")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("CSS custom properties used by alerts, toasts, and status components.", "Propriedades CSS customizadas usadas por alertas, toasts e componentes de status.")}</p>
        </div>
        <TokenTable groups={feedbackTokenGroups(t)} />
      </section>
      )}

      {/* ── Labels / Badges Tokens ── */}
      {parte === "rotulos" && (
      <section id="badges-tokens" className="space-y-5">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-h3 font-semibold tracking-[-0.02em] text-foreground">{t("Tokens — Labels & Badges", "Tokens — Rótulos e badges")}</h2>
          <p className="text-body-sm text-muted-foreground mt-1">{t("CSS custom properties used by badges, tags, avatars, and status pills.", "Propriedades CSS customizadas usadas por badges, tags, avatares e pílulas de status.")}</p>
        </div>
        <TokenTable groups={badgesTokenGroups(t)} />
      </section>
      )}
    </div>
  );
}

const feedbackTokenGroups = (t: TFn): TokenGroup[] => [
  {
    group: t("Status Colors", "Cores de status"),
    tokens: [
      { name: "--success",              description: t("Positive / confirmed action", "Ação positiva / confirmada"),    light: "#31835D", dark: "#41B47F", isColor: true },
      { name: "--success-foreground",   description: t("Text on success", "Texto sobre sucesso"),               light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
      { name: "--success-muted",        description: t("Success tinted background", "Fundo com tom de sucesso"),      light: "rgba(79,181,123,0.10)", dark: "rgba(34,197,94,0.12)", isColor: true },
      { name: "--success-text",         description: "Texto e ícone de sucesso sobre fundo claro (botão do Alerta com ação)", light: "#2B7553", dark: "#41B47F", isColor: true },
      { name: "--warning",              description: t("Caution / pending action", "Atenção / ação pendente"),       light: "#F0B135", dark: "#F0B135", isColor: true },
      { name: "--warning-foreground",   description: t("Text on warning", "Texto sobre aviso"),               light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
      { name: "--warning-muted",        description: t("Warning tinted background", "Fundo com tom de aviso"),      light: "rgba(229,169,78,0.10)", dark: "rgba(245,179,32,0.12)", isColor: true },
      { name: "--warning-text",         description: "Texto e ícone de aviso sobre fundo claro (ícone e botão dos alertas)", light: "#A15F00", dark: "#F0B135", isColor: true },
      { name: "--error",                description: t("Error / failure state", "Estado de erro / falha"),          light: "#FC0256", dark: "#FC0256", isColor: true },
      { name: "--error-foreground",     description: t("Icon or large text on error (3.98:1); filled error buttons use --destructive", "Ícone ou texto grande sobre o erro (3,98:1); botão cheio de erro usa --destructive"), light: "#FFFFFF", dark: "#000000", isColor: true },
      { name: "--error-muted",          description: t("Fundo com tom de erro (etiqueta, chip de estado, estado vazio, Stepper)", "Fundo com tom de erro (etiqueta, chip de estado, estado vazio, Stepper)"),        light: "rgba(252,2,86,0.10)",  dark: "rgba(252,2,86,0.15)",  isColor: true },
      { name: "--mensagem-de-erro-fundo", description: t("Fundo da mensagem de erro embaixo de um campo (MensagemDeErro): o rosa do erro mais suave; texto de erro sobre ele 5,8:1 (claro) e 7,3:1 (escuro)", "Fundo da mensagem de erro embaixo de um campo (MensagemDeErro): o rosa do erro mais suave; texto de erro sobre ele 5,8:1 (claro) e 7,3:1 (escuro)"), light: "rgba(252,2,86,0.06)", dark: "rgba(252,2,86,0.09)", isColor: true },
      { name: "--error-text",           description: "Texto e ícone de erro (= --primary-text; ícone e botão dos alertas)", light: "#BC0A41", dark: "#F78BA7", isColor: true },
      { name: "--info",                 description: t("Informational notice", "Aviso informativo"),           light: "#347BA9", dark: "#59A8DC", isColor: true },
      { name: "--info-foreground",      description: t("Text on info", "Texto sobre info"),                  light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
      { name: "--info-muted",           description: t("Info tinted background", "Fundo com tom de info"),         light: "rgba(68,138,188,0.10)", dark: "rgba(59,130,246,0.12)", isColor: true },
      { name: "--info-text",            description: "Texto e ícone de info sobre fundo claro (botão do Alerta com ação)", light: "#2E6E98", dark: "#59A8DC", isColor: true },
      { name: "--destructive",          description: t("Destructive / irreversible", "Destrutivo / irreversível"),     light: "#E8004E", dark: "#E8004E", isColor: true },
      { name: "--destructive-foreground",description: t("Text on destructive", "Texto sobre destrutivo"),           light: "#FFFFFF", dark: "#FFFFFF", isColor: true },
    ],
  },
  {
    group: "Superfície do aviso temporário (toast)",
    tokens: [
      { name: "--popover",           description: "Base do fundo do aviso, com a cor do tipo clara por cima", light: "#FFFFFF", dark: "rgba(25,25,28,0.97)", isColor: true },
      { name: "--shadow-md",         description: "Sombra da faixa do topo (computador e tablet)", light: "0 4px 12px …" },
      { name: "--shadow-xl",         description: "Sombra da barra do rodapé (celular)", light: "0 16px 48px …" },
    ],
  },
];

const badgesTokenGroups = (t: TFn): TokenGroup[] => [
  {
    group: t("Badge / Tag Colors", "Cores de badge / tag"),
    tokens: [
      { name: "--primary",      description: t("Primary badge fill", "Preenchimento do badge primário"),   light: "#E8004E", dark: "#E8004E", isColor: true },
      { name: "--primary-muted",description: t("Primary badge tinted", "Badge primário com tom"), light: "rgba(252,2,86,0.10)", dark: "rgba(252,2,86,0.15)", isColor: true },
      { name: "--success",      description: t("Success badge", "Badge de sucesso"),        light: "#31835D", dark: "#41B47F", isColor: true },
      { name: "--success-muted",description: t("Success badge tinted", "Badge de sucesso com tom"), light: "rgba(79,181,123,0.10)", dark: "rgba(34,197,94,0.12)", isColor: true },
      { name: "--warning",      description: t("Warning badge", "Badge de aviso"),        light: "#F0B135", dark: "#F0B135", isColor: true },
      { name: "--warning-muted",description: t("Warning badge tinted", "Badge de aviso com tom"), light: "rgba(229,169,78,0.10)", dark: "rgba(245,179,32,0.12)", isColor: true },
      { name: "--info",         description: t("Info badge", "Badge de info"),           light: "#347BA9", dark: "#59A8DC", isColor: true },
      { name: "--info-muted",   description: t("Info badge tinted", "Badge de info com tom"),    light: "rgba(68,138,188,0.10)", dark: "rgba(59,130,246,0.12)", isColor: true },
      { name: "--violet",       description: t("Violet accent badge", "Badge de destaque violeta"),  light: "#ba69dc", dark: "#eb6cff", isColor: true },
      { name: "--violet-muted", description: t("Violet badge tinted", "Badge violeta com tom"),  light: "rgba(186,105,220,0.10)", dark: "rgba(235,108,255,0.12)", isColor: true },
      { name: "--orange",       description: t("Orange accent badge", "Badge de destaque laranja"),  light: "#fa9852", dark: "#ff8833", isColor: true },
      { name: "--orange-muted", description: t("Orange badge tinted", "Badge laranja com tom"),  light: "rgba(250,152,82,0.10)", dark: "rgba(255,136,51,0.12)", isColor: true },
      { name: "--card 95% / --graphite-200", description: t("Tag with marker: background and border (dark: --card and --border-strong)", "Etiqueta com marcador: fundo e borda (escuro: --card e --border-strong)"), light: "#FFFFFF / #D4D4D9", dark: "card", isColor: false },
      { name: "--graphite-700", description: t("Tag with marker: text (graphite-200 in dark)", "Etiqueta com marcador: texto (graphite-200 no escuro)"), light: "#3E3E46", dark: "#D4D4D9", isColor: true },
      { name: "--etiqueta-secao-fundo", description: t("Section tag background (pink-50; brand at 15% in dark)", "Fundo da etiqueta de seção (pink-50; marca a 15% no escuro)"), light: "#FFF2F5", dark: "rgba(232,0,78,0.15)", isColor: true },
      { name: "--etiqueta-secao-borda", description: t("Section tag border (pink-100; pink-300 at 35% in dark)", "Borda da etiqueta de seção (pink-100; pink-300 a 35% no escuro)"), light: "#FEDFE6", dark: "rgba(247,139,167,0.35)", isColor: true },
      { name: "--muted",        description: t("Neutral / default badge", "Badge neutro / padrão"),light: "#E9E9EC", dark: "rgba(44,44,51,0.60)", isColor: true },
    ],
  },
  {
    group: t("Avatar", "Avatar"),
    tokens: [
      { name: "--border",        description: t("Avatar ring border", "Borda do anel do avatar"),      light: "rgba(25,25,28,0.09)", dark: "rgba(255,255,255,0.07)", isColor: true },
      { name: "--muted",         description: t("Avatar fallback bg", "Fundo de fallback do avatar"),     light: "#E9E9EC",             dark: "rgba(44,44,51,0.60)",    isColor: true },
      { name: "--muted-foreground",description: t("Avatar initials text", "Texto das iniciais do avatar"), light: "#888896",             dark: "#B3B3BC",                isColor: true },
      { name: "--primary",       description: t("Avatar active ring", "Anel ativo do avatar"),     light: "#E8004E",             dark: "#E8004E",                isColor: true },
    ],
  },
];

/* Peças compartilhadas (shared/LacunasDocs): a mesma documentação nos dois design systems. */

/* Formulário com mais de 5 etapas: a moldura do cadastro troca o Stepper pela Barra de progresso sozinha. */
function DemoProgressoDoCadastro() {
  const { t } = useI18n();
  const etapas = [{ titulo: t("Seus dados", "Seus dados") }, { titulo: t("Endereço", "Endereço") }, { titulo: t("Experiência", "Experiência") }, { titulo: t("Áreas", "Áreas") }, { titulo: t("Disponibilidade", "Disponibilidade") }, { titulo: t("Portfólio", "Portfólio") }, { titulo: t("Revisão", "Revisão") }];
  const [atual, setAtual] = useState(2);
  const ultima = atual === etapas.length - 1;
  return (
    <MolduraDoCadastro etapas={etapas} atual={atual} rotulo={t("Etapas do cadastro", "Etapas do cadastro")}>
      <EtapaDoCadastro
        titulo={etapas[atual].titulo}
        obrigatorios
        onSubmit={(e) => { e.preventDefault(); setAtual((a) => (a + 1) % etapas.length); }}
        barra={<BarraDaEtapa onVoltar={atual > 0 ? () => setAtual((a) => a - 1) : undefined} rotuloContinuar={ultima ? t("Recomeçar", "Recomeçar") : t("Continuar", "Continuar")} />}
      >
        <CampoDoCadastro rotulo={etapas[atual].titulo} obrigatorio placeholder={t("Digite aqui", "Digite aqui")} />
      </EtapaDoCadastro>
    </MolduraDoCadastro>
  );
}

export function FeedbackShowcase({ parte = "feedback" }: { parte?: "feedback" | "rotulos" }) {
  return (
    <>
      <FeedbackShowcaseBase parte={parte} />
      {parte === "feedback" && (
        <div className="mt-20 space-y-20">
        <SecaoConfete />
        <SecaoAvatarDecorativo />
        </div>
      )}
    </>
  );
}
