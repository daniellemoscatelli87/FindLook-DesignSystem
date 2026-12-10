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
import { Search, Heart, CalendarCheck, MessageCircle, Camera, Ruler, TrendingUp } from "lucide-react";
import { useI18n } from "../../i18n";
import { Alert as UiAlert, AlertTitle, AlertDescription } from "../ui/alert";
import { DataTable, DoDont } from "./shared/Guidance";
import { AbasComContador } from "@/app/components/ui/painel-produtos";
import { BannerPromocional } from "@/app/components/ui/painel-cabecalho";
import { ItemDeAtividade, ItemDeAcao, ListaDeTendencias } from "@/app/components/ui/painel-dados";
import { IconeModa } from "@/app/components/ui/fashion-icons";
import { SectionHeader } from "./shared/SectionHeader";
import { AlertaComAcaoDoc } from "./AlertaComAcaoShowcase";
import { VejaEm } from "./shared/VejaEm";
import { toast } from "sonner";
import { Button } from "../ui/button";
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
      {children}
    </div>
  );
}

/* ── Alert component ── */
type AlertKind = "success" | "error" | "warning" | "info";
const alertConfig: Record<AlertKind, { icon: React.ElementType; title: Bi; msg: Bi; bg: string; border: string; iconColor: string; titleColor: string }> = {
  success: {
    icon: CheckCircle2, title: { en: "Alterações salvas", pt: "Alterações salvas" },
    msg: { en: "Você pode continuar editando ou voltar ao painel.", pt: "Você pode continuar editando ou voltar ao painel." },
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

/** Alerta compacto com "x": some ao fechar e volta pelo link, para a demonstração não ficar vazia. */
function AlertaCompactoComFechar() {
  const [visivel, setVisivel] = useState(true);
  if (!visivel) return <Button variant="link" size="sm" className="justify-self-start" onClick={() => setVisivel(true)}>Mostrar o alerta de novo</Button>;
  return <UiAlert tom="sucesso" tamanho="compacto" onFechar={() => setVisivel(false)}><AlertTitle>Alterações salvas</AlertTitle></UiAlert>;
}

/* ── Toast ── */
const toastTypes = [
  { label: { en: "Success", pt: "Sucesso" }, tipo: "success", icon: CheckCircle, color: "text-success", bg: "bg-card", msg: { en: "Item saved.", pt: "Peça salva." } },
  { label: { en: "Error", pt: "Erro" },      tipo: "error",   icon: XCircle, color: "text-error-text",   bg: "bg-card", msg: { en: "Could not save the item. Try again.", pt: "Não foi possível salvar a peça. Tente de novo." } },
  { label: { en: "Warning", pt: "Aviso" },   tipo: "warning", icon: AlertCircle, color: "text-warning-text", bg: "bg-card", msg: { en: "2 items without size.", pt: "2 peças sem tamanho." } },
  { label: "Loading",                         tipo: "loading", icon: Loader2,     color: "text-info",    bg: "bg-card", msg: { en: "Sending photos…", pt: "Enviando fotos…" } },
];

/* ── Skeleton ── */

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
          <button type="button" onClick={() => setAberto(true)} className="inline-flex items-center gap-2 h-9 px-4 text-body-sm font-semibold rounded-full border border-border bg-card hover:bg-accent text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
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
              Os alertas não têm "x" por padrão. Com onFechar, o alerta mostra o "x" no canto superior direito (um botão de 32 px com o nome "Fechar", ou o nome de rotuloFechar), e a página esconde o alerta. Use o "x" só quando fechar não esconde algo que a pessoa ainda precisa resolver: um aviso sobre um problema que continua fica sem "x" e some sozinho quando o problema é resolvido.
            </p>
            <div className="space-y-3">
              {(["success", "warning"] as AlertKind[]).map(k => (
                <Alert key={k} kind={k} dismissible />
              ))}
            </div>
          </ShowcaseCard>
          <DoDont
            dos={["Use o \"x\" para uma mensagem que é só notícia (\"Alterações salvas\").", "Dê ao \"x\" um nome que diga o que ele fecha quando houver mais de um alerta na página."]}
            donts={["Pôr \"x\" num aviso sobre um problema que continua aberto: a pessoa perderia o aviso sem resolver o problema.", "Montar o \"x\" à mão: use onFechar."]}
          />
        </SubSection>

        <SubSection title="Tamanho compacto">
          <div id="alerta-compacto" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Para um alerta dentro de outra peça (um card, uma etapa de cadastro, uma lista), onde o tamanho padrão pesaria demais: tamanho="compacto". Respiro menor (12 × 16 px), título e descrição de 14 px, a descrição em cinza e, com ícone, base de 36 px. Mesmos cantos, borda, fundo e cor do título do padrão. A mensagem segue a mesma regra: título curto e descrição. Sem ícone (icone={"{false}"}) quando a peça ao lado já mostra o sinal.
            </p>
            <DataTable
              head={["Variação", "Quando"]}
              rows={[
                ["Compacto com ícone", "Dentro de um card ou de uma lista, sozinho"],
                ["Compacto sem ícone", "Ao lado de um marcador que já mostra o estado (uma etapa de cadastro)"],
                ["Compacto com \"x\"", "Uma notícia curta que a pessoa pode dispensar"],
              ]}
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              <UiAlert tom="erro" tamanho="compacto"><AlertTitle>Precisa de atenção.</AlertTitle><AlertDescription>O CNPJ não confere com o nome da empresa.</AlertDescription></UiAlert>
              <UiAlert tom="aviso" tamanho="compacto" ocultarIconeNoCelular><AlertTitle>Em análise.</AlertTitle><AlertDescription>Estamos conferindo os documentos enviados.</AlertDescription></UiAlert>
              <UiAlert tom="info" tamanho="compacto"><AlertTitle>Rascunho salvo</AlertTitle><AlertDescription>Você pode terminar depois.</AlertDescription></UiAlert>
              <AlertaCompactoComFechar />
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Mensagem: título e descrição">
          <div id="titulo-e-descricao" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Toda mensagem de alerta tem duas partes. O título é curto, em negrito, e diz o que aconteceu. A descrição fica em peso regular e diz o que a pessoa pode fazer. Uma frase só, em negrito ou não, não é o padrão: separe em título e descrição.
            </p>
            <DataTable
              head={["Parte", "O que diz", "Como aparece", "Exemplo"]}
              rows={[
                ["Título (AlertTitle)", "O que aconteceu, em poucas palavras", "Negrito, 15 px, na cor do tom", "Sem conexão com o servidor"],
                ["Descrição (AlertDescription)", "O que a pessoa pode fazer", "Regular, 14 px, na cor do tom", "Confira sua internet e tente novamente."],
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

        <SubSection title="Exceções: só título, só descrição">
          <div id="alerta-sem-titulo" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Só o título: quando não há nada para a pessoa fazer e uma descrição inventaria conteúdo. O título fica centralizado na altura do ícone. Só a descrição: para uma nota de apoio que não conta um acontecimento (por exemplo, um destaque numa coluna lateral); fica em peso regular, centralizada na altura do ícone. As duas são exceções, não o padrão.
            </p>
            <div className="space-y-3">
              <UiAlert tom="sucesso"><AlertTitle>Alterações salvas</AlertTitle></UiAlert>
              <UiAlert tom="info"><AlertDescription>A disponibilidade das peças deve ser confirmada com a loja.</AlertDescription></UiAlert>
            </div>
          </ShowcaseCard>
        </SubSection>

        <SubSection title="Cor e peso do texto">
          <div id="cor-do-texto-do-alerta" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              O texto de todo alerta fica na cor do seu tom, no título e na descrição: erro --error-text, aviso --warning-text, informação --info-text, sucesso --success-text (o alerta neutro continua com --foreground e --muted-foreground). O título fica em negrito, para se separar bem da descrição, que fica em peso regular; um &lt;strong&gt; dentro da descrição também vai em negrito. Igual em todos os alertas e no alerta com ação. A base do ícone mistura o tom com o card em sRGB, para manter o rosa da FindLook (em oklab, puxava para o vermelho).
            </p>
            <DataTable
              head={["Tom", "Claro", "Escuro"]}
              rows={[["Erro", "5,7:1", "7,5:1"], ["Aviso", "4,5:1", "8,0:1"], ["Informação", "5,1:1", "6,2:1"], ["Sucesso", "5,1:1", "6,2:1"]]}
            />
            <p className="mt-3 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">Contraste do texto no fundo de cada alerta, medido no navegador.</p>
          </ShowcaseCard>
          <DoDont
            dos={["Escreva o texto do alerta na cor do tom (o componente já faz).", "Título em negrito (o que aconteceu) e descrição em peso regular (o que fazer), em todos os alertas."]}
            donts={["Escrever o texto de um alerta colorido em preto ou cinza.", "Escrever o título e a descrição com o mesmo peso."]}
          />
        </SubSection>

        <SubSection title="Erro no formulário">
          <div id="erro-no-formulario" className="scroll-mt-32" />
          <ShowcaseCard>
            <p className="mb-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Quando o formulário não pode ser enviado (campo obrigatório vazio, e-mail inválido, falha no envio), a mensagem vai num Alert de erro (tom="erro": o X no círculo) perto do botão de envio. Como em todo alerta, o texto fica na cor do tom: --error-text, a mesma cor de erro da MensagemDeErro do campo. Com 2 erros ou mais, use o ResumoDeErros, que lista cada campo com um link para ele. Cada campo continua com a própria mensagem.
            </p>
            <div className="space-y-3">
              <UiAlert tom="erro"><AlertTitle>Não foi possível enviar</AlertTitle><AlertDescription>Preencha os campos obrigatórios (*) e confira o e-mail e o telefone.</AlertDescription></UiAlert>
            </div>
            <p className="mt-4 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">
              Contraste do texto de erro no fundo do alerta de erro: cerca de 5,7:1 no tema claro e 7,5:1 no escuro (o AA pede 4,5:1).
            </p>
          </ShowcaseCard>
          <DoDont
            dos={["Use o Alert de erro (tom=\"erro\") para a mensagem do formulário, com o texto na cor de erro.", "O título diz o que aconteceu (\"Não foi possível enviar\"); a descrição diz o que fazer (\"Preencha os campos obrigatórios (*)\")."]}
            donts={["Escrever a mensagem de erro em preto ou numa caixa feita à mão.", "Usar o Alert de aviso (amarelo, \"!\" no círculo) para um erro."]}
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

      {/* ── TOASTS ── */}
      {parte === "feedback" && (
      <section id="toasts">
        <SectionHeader title={t("Toasts", "Toasts")} description={t("Floating notification toasts for transient feedback messages.", "Notificações flutuantes (toasts) para mensagens de feedback temporárias.")} />
        <SubSection title={t("Try it", "Experimente")}>
          <ShowcaseCard>
            <p className="mb-3 text-body-sm text-muted-foreground">{t("Each button shows a real notification in the corner of the screen (ui/sonner).", "Cada botão mostra uma notificação de verdade no canto da tela (ui/sonner).")}</p>
            {/* Celular: 2 colunas iguais (4 botões, nenhum sozinho na linha) */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {toastTypes.map(tt => (
                <Button key={tt.tipo} variant="outline" onClick={() => {
                  const msg = bi(tt.msg);
                  if (tt.tipo === "success") toast.success(msg);
                  else if (tt.tipo === "error") toast.error(msg);
                  else if (tt.tipo === "warning") toast.warning(msg);
                  else { const id = toast.loading(msg); setTimeout(() => toast.success(t("Done.", "Pronto."), { id }), 1800); }
                }}>
                  {typeof tt.label === "string" ? t("Loading", "Carregando") : bi(tt.label)}
                </Button>
              ))}
            </div>
          </ShowcaseCard>
        </SubSection>
        <SubSection title={t("Toast Variants", "Variantes de toast")}>
          <ShowcaseCard>
            <div className="space-y-2 max-w-sm">
              {toastTypes.map(toast => {
                const Icon = toast.icon;
                return (
                  <div key={toast.label} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3" style={{ boxShadow: "var(--shadow-md)" }}>
                    <Icon className={`h-4.5 w-4.5 shrink-0 ${toast.color} ${toast.label === "Loading" ? "animate-spin" : ""}`} style={{ height: "18px", width: "18px" }} />
                    <span className="text-body-sm font-medium text-foreground flex-1">{bi(toast.msg)}</span>
                    <button aria-label={t("Close", "Fechar")} className="text-muted-foreground hover:text-foreground transition-colors shrink-0">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </ShowcaseCard>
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
      { name: "--warning-text",         description: "Texto e ícone de aviso sobre fundo claro (ícone e botão dos alertas)", light: "#A66200", dark: "#F0B135", isColor: true },
      { name: "--error",                description: t("Error / failure state", "Estado de erro / falha"),          light: "#FC0256", dark: "#FC0256", isColor: true },
      { name: "--error-foreground",     description: t("Icon or large text on error (3.98:1); filled error buttons use --destructive", "Ícone ou texto grande sobre o erro (3,98:1); botão cheio de erro usa --destructive"), light: "#FFFFFF", dark: "#000000", isColor: true },
      { name: "--error-muted",          description: t("Error tinted background", "Fundo com tom de erro"),        light: "rgba(252,2,86,0.10)",  dark: "rgba(252,2,86,0.15)",  isColor: true },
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
    group: t("Toast / Notification Surface", "Superfície de toast / notificação"),
    tokens: [
      { name: "--popover",           description: t("Toast background", "Fundo do toast"),       light: "#FFFFFF",             dark: "rgba(25,25,28,0.95)", isColor: true },
      { name: "--popover-foreground",description: t("Toast text", "Texto do toast"),             light: "#19191C",             dark: "#F6F6F7",             isColor: true },
      { name: "--border",            description: t("Toast border", "Borda do toast"),           light: "rgba(25,25,28,0.09)", dark: "rgba(255,255,255,0.07)", isColor: true },
      { name: "--shadow-md",         description: t("Toast elevation", "Elevação do toast"),       light: "0 4px 12px …" },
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
