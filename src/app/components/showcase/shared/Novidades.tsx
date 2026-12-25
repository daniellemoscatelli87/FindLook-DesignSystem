import React, { useState } from "react";
import {
  Accessibility, AppWindow, ArrowRight, BadgeCheck, BadgeDollarSign, Bell, BellRing, Blocks, BookOpen, Bot, Box, Brush, Cat,
  ChartNoAxesCombined, CircleUser, GalleryHorizontal, ClipboardList, Code2, Coins, Compass, Crop, FileWarning, Fingerprint, Frame, Gauge, Gift,
  GlassWater, Grid3X3, Home, Image as ImageIcon, Inbox, KeyRound, Lamp, Layers, LayoutDashboard, LayoutGrid, LayoutTemplate,
  LibraryBig, Lightbulb, List, ListChecks, ListOrdered, Loader, Mail, Megaphone, Menu, MessageCircle, MessageSquare,
  Milestone, Minus, MonitorPlay, MousePointer2, MousePointerClick, Navigation, Network, Newspaper, Palette, PanelBottom,
  PanelRight, PanelsTopLeft, PanelTop, PartyPopper, PenLine, Pill, Plug, Quote, RefreshCw, Rocket, Search, Send, Shapes,
  Share2, ShoppingBag, Smartphone, Sparkles, SquareCheck, SquareDot, SquareKanban, Store, Tag, Tags, TableProperties,
  TextCursorInput, ToggleLeft, Type, UploadCloud, Users, Wind, type LucideIcon,
} from "lucide-react";
import { useI18n } from "../../../i18n";
import { Timeline } from "../../ui/timeline";
import { ChipDeEstado, type TomDoChip } from "../../ui/chip-de-estado";
import { Button } from "../../ui/button";
import { changelog, type ChangeEntry, type ChangeKind } from "./changelog";

/* Novidades da página inicial: a Timeline do DS com, em cada item, o título, uma frase curta, a etiqueta do tipo
   (ChipDeEstado), a data e o botão Visualizar, que leva à página ou à seção da mudança. Mostra as mais recentes
   primeiro e abre mais itens com "Ver mais". O texto completo de cada mudança (detalhes) fica só no código. O ícone
   da linha é o assunto da mudança (iconeDaNovidade); o tipo fica na etiqueta. */

const PRIMEIROS = 6;
const POR_VEZ = 10;

const TIPO: Record<ChangeKind, { en: string; pt: string; tom: TomDoChip; Icone: typeof Sparkles }> = {
  New: { en: "New", pt: "Novo", tom: "marca", Icone: Sparkles },
  Updated: { en: "Updated", pt: "Atualizado", tom: "neutro", Icone: RefreshCw },
  Removed: { en: "Removed", pt: "Removido", tom: "neutro", Icone: Minus },
};
/* Ícone de cada novidade: o assunto da mudança (o tipo continua na etiqueta). Ordem: o campo `icone` da entrada; as
   palavras do título; a seção (anchor); a página, com o mesmo ícone do menu; por fim, o ícone do tipo. Todos da
   Lucide, a família do DS, no tamanho que a Timeline usa. Mesmo arquivo nos dois design systems. */
const ICONES = {
  abas: PanelsTopLeft, alerta: Bell, alertaComAcao: BellRing, alternador: ToggleLeft, avatar: Users, barra: PanelTop,
  beneficios: Gift, botao: MousePointer2, acao: MousePointerClick, busca: Search, cadastro: ClipboardList,
  campo: TextCursorInput, campoComBotao: Send, cardComLuz: Lamp, catalogo: LibraryBig, chip: Tags, cor: Palette,
  codigo: Code2, confete: PartyPopper, consentimento: SquareCheck, convite: Mail, depoimento: Quote, diagrama: Network,
  documentacao: BookOpen, escolha: ListChecks, etiqueta: Tag, foto: Crop, grafico: ChartNoAxesCombined, grade: LayoutGrid,
  ilustracao: Brush, icone: Shapes, iconeComBase: SquareDot, janela: AppWindow, kpi: Gauge, lista: List, logo: Fingerprint,
  menu: Menu, menuDaConta: CircleUser, mascote: Cat, moldura: Frame, movimento: Wind, novidades: Megaphone,
  painel: LayoutDashboard, painelLateral: PanelRight, passos: ListOrdered, pilula: Pill, preco: BadgeDollarSign,
  produto: ShoppingBag, quadro: SquareKanban, rede: Share2, rodape: PanelBottom, selo: BadgeCheck, senha: KeyRound,
  simulacao: MonitorPlay, tabela: TableProperties, tipografia: Type, tooltip: MessageSquare, trilha: Navigation,
  upload: UploadCloud, vidro: GlassWater, vitrine: Store, whatsapp: MessageCircle, brilho: Sparkles, erro: FileWarning,
  timeline: Milestone, carregando: Loader, celular: Smartphone, inteligencia: Bot, escrita: PenLine, carrossel: GalleryHorizontal,
} satisfies Record<string, LucideIcon>;
export type IconeDaNovidade = keyof typeof ICONES;

// Palavras do título (em português) que dizem o assunto; a primeira que aparece vale.
const PELO_TITULO: [RegExp, IconeDaNovidade][] = [
  [/\btrilha\b/i, "trilha"], [/\bbusca\b/i, "busca"], [/\babas?\b/i, "abas"], [/novidades/i, "novidades"],
  [/depoimento/i, "depoimento"], [/whatsapp/i, "whatsapp"], [/convite/i, "convite"], [/painel lateral/i, "painelLateral"],
  [/menu da conta/i, "menuDaConta"], [/\bmenu\b/i, "menu"], [/tooltip|bal[õo]es|\bdicas?\b/i, "tooltip"],
  [/etiqueta/i, "etiqueta"], [/\bchips?\b/i, "chip"], [/\bselos?\b/i, "selo"], [/campo com bot[ãa]o/i, "campoComBotao"],
  [/consentimento/i, "consentimento"], [/\bcampos?\b|formul[áa]rio/i, "campo"], [/\bsenha\b/i, "senha"],
  [/[íi]cone com base/i, "iconeComBase"], [/[íi]cones?\b/i, "icone"], [/\bpilares?\b|passos|etapa/i, "passos"],
  [/p[íi]lulas?/i, "pilula"], [/card com luz/i, "cardComLuz"], [/vidro/i, "vidro"], [/benef[íi]cios/i, "beneficios"],
  [/redes? socia/i, "rede"], [/gr[áa]fico|barras|anel/i, "grafico"], [/tabela|colunas/i, "tabela"], [/\blistas?\b/i, "lista"],
  [/\bcor\b|\bcores\b|rosas/i, "cor"], [/tipografia|fonte/i, "tipografia"], [/\blogo\b|s[íi]mbolo|assinatura/i, "logo"],
  [/mascote/i, "mascote"], [/ilustra/i, "ilustracao"], [/confete/i, "confete"], [/recorte|foto/i, "foto"],
  [/upload|envio de arquivo/i, "upload"], [/diagrama/i, "diagrama"], [/simula|demonstra/i, "simulacao"],
  [/carross|publica[çc][õo]es/i, "carrossel"], [/janelas?\b/i, "janela"],
  [/rodap[ée]/i, "rodape"], [/cabe[çc]alho|faixa/i, "barra"], [/sino|alerta|aviso|erro/i, "alerta"],
  [/documenta[çc][ãa]o/i, "documentacao"], [/pre[çc]o|plano/i, "preco"], [/bot[ãa]o|bot[õo]es|alternador/i, "botao"],
];

// Seção da mudança (anchor), quando o título não diz o assunto.
const PELA_SECAO: Record<string, IconeDaNovidade> = {
  "whats-new": "novidades", "card-shine": "brilho", "shine-border": "brilho", "card-acao": "acao", "card-actions": "acao",
  "card-escolher": "escolha", "cartoes-de-escolha": "escolha", "card-fundos": "cor", "card-glass": "vidro",
  "card-glass-escuro": "vidro", "card-guidelines": "documentacao", "card-uso": "documentacao", "card-mesma-altura": "grade",
  "card-layout": "grade", "card-nested": "grade", "card-partner": "convite", "card-publicacao": "documentacao",
  "card-andamento": "kpi", "card-ia": "inteligencia", "card-mostrar-mais": "lista", "card-produto": "produto",
  "avatar-circles": "avatar", etiquetas: "etiqueta", selo: "selo", "selo-secao": "selo", "listas-painel": "lista",
  "alternador-compacto": "alternador", password: "senha", segmented: "botao", "botao-principal": "botao",
  "campo-com-botao": "campoComBotao", "campos-campo": "campo", "campo-padrao": "campo", "espaco-entre-campos": "campo", "campos-com-formato": "campo", "campos-consentimento": "consentimento",
  "caixa-de-consentimento": "consentimento", "catalogo-lista": "catalogo", "cores-selecao": "cor", colors: "cor",
  "rosas-claros": "cor", typography: "tipografia", "chip-de-estado": "chip", "chip-de-estado-no-ar": "chip",
  "linhas-colunas": "tabela", "grafico-anel": "grafico", "grafico-participacao": "grafico", "kpi-painel": "kpi",
  "surgir-ao-rolar": "movimento", "dev-catalogo": "codigo", alerts: "alerta", "alerta-sem-titulo": "alerta", "titulo-e-descricao": "alerta",
  "alerta-com-acao": "alertaComAcao", "card-de-resultado": "grafico", "grid-visao": "grade", "grid-celular": "celular",
  "header-demo": "barra", "header-logo-celular": "logo", "icon-library": "icone", "icon-base": "iconeComBase",
  "icon-sizes": "icone", "mascote-ativos": "mascote", "mascote-estilo": "mascote", "mascote-personagem": "mascote",
  "molduras-cabecalho": "moldura", "molduras-erro": "erro", loaders: "carregando", "nav-hero-aba": "abas",
  "barra-superior": "barra", "botao-de-acoes": "menu", "cabecalho-pagina": "barra", "menu-da-conta": "menuDaConta",
  "menu-painel": "menu", pagination: "lista", tooltips: "tooltip", quadro: "quadro", "admin-caixa": "alerta",
  "produto-busca": "busca", "produto-cadastro": "cadastro", "produto-vitrine": "vitrine", "secoes-beneficios": "beneficios",
  "site-beneficios": "beneficios", "secoes-botao-whatsapp": "whatsapp", "site-botao-whatsapp": "whatsapp",
  "secoes-card-rede-social": "rede", "secoes-redes-sociais": "rede", "site-redes-sociais": "rede", "secoes-convite": "convite",
  "secoes-depoimentos": "depoimento", "site-depoimentos": "depoimento", "secoes-pilares": "passos",
  "secoes-pilulas-destaque": "pilula", "site-pilulas-destaque": "pilula", "site-frentes": "cardComLuz",
  "site-card-com-luz": "cardComLuz", "site-rodape": "rodape", "site-cabecalho": "barra", "site-erro": "erro",
  "sidepanel-anatomy": "painelLateral", "sidepanel-faixas": "painelLateral", "stepper-anatomy": "passos", "stepper-estados": "passos", "stepper-controles": "passos", "stepper-modelos": "passos", "stepper-conteudo": "passos", "stepper-avisos": "passos", "stepper-modelo-abas": "passos", "stepper-modelo-icones": "passos", "stepper-modelo-barra": "passos", "stepper-modelo-lateral": "passos", "stepper-modelo-acordeao": "passos",
  "stepper-demo": "passos", "template-dashboard": "painel", "template-icone-com-base": "iconeComBase",
  "template-painel": "painel", "template-painel-no-ar": "painel", "template-painel-pecas": "painel",
  "template-pricing": "preco", "template-flutuantes": "botao", "template-landing": "painel", "timeline-demo": "timeline",
  "upload-dropzone": "upload", "escrita-principios": "escrita", "voice-inteligencia": "inteligencia",
  "doodle-bg": "ilustracao", "brand-assinatura": "logo", "brand-simbolo": "logo", "ilustracao-404": "ilustracao",
};

// Página da mudança: o mesmo ícone do menu do site do DS.
const PELA_PAGINA: Record<string, LucideIcon> = {
  overview: Home, "get-started": Rocket, principles: Lightbulb, develop: Code2, brand: Fingerprint, ilustracoes: Brush,
  colors: Palette, grid: LayoutGrid, tokens: Coins, integration: Plug, usability: Compass, voice: MessageCircle,
  accessibility: Accessibility, states: BadgeCheck, backgrounds: ImageIcon, motion: Wind, templates: LayoutTemplate,
  catalogo: LibraryBig, produto: Blocks, buttons: MousePointer2, cards: Grid3X3, graficos: ChartNoAxesCombined,
  data: TableProperties, feedback: Bell, badges: Layers, icons: Shapes, overlays: Box, site: AppWindow, molduras: Frame,
  campos: TextCursorInput, "pecas-admin": Inbox, "secoes-site": Newspaper, "navegacao-landing": PanelBottom,
  header: PanelTop, sidepanel: PanelRight, timeline: Milestone, stepper: ListOrdered, upload: UploadCloud,
  "chips-e-estados": Tags, "painel-e-admin": SquareKanban, demonstracoes: Sparkles,
};

function iconeDaNovidade(e: ChangeEntry): LucideIcon | null {
  if (e.icone) return ICONES[e.icone];
  const titulo = e.title.pt;
  const pelaPalavra = PELO_TITULO.find(([re]) => re.test(titulo));
  if (pelaPalavra) return ICONES[pelaPalavra[1]];
  if (e.anchor && PELA_SECAO[e.anchor]) return ICONES[PELA_SECAO[e.anchor]];
  if (e.page && PELA_PAGINA[e.page]) return PELA_PAGINA[e.page];
  return null;
}

const MES_PT: Record<string, string> = { Jan: "Jan", Feb: "Fev", Mar: "Mar", Apr: "Abr", May: "Mai", Jun: "Jun", Jul: "Jul", Aug: "Ago", Sep: "Set", Oct: "Out", Nov: "Nov", Dec: "Dez" };

export function Novidades({ onNavigate }: { onNavigate: (page: string, anchor?: string) => void }) {
  const { t, bi, lang } = useI18n();
  const [quantos, setQuantos] = useState(PRIMEIROS);
  const data = (d: string) => (lang === "pt" ? d.replace(/^[A-Za-z]{3}/, m => MES_PT[m] ?? m) : d);
  const visiveis = changelog.slice(0, quantos);
  const restantes = changelog.length - visiveis.length;

  const etapas = visiveis.map(e => {
    const tipo = TIPO[e.kind] ?? TIPO.Updated;
    const Assunto = iconeDaNovidade(e) ?? tipo.Icone;
    return {
      icone: <Assunto aria-hidden />,
      titulo: bi(e.title),
      descricao: (
        <>
          <span className="block">{bi(e.desc)}</span>
          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <ChipDeEstado tom={tipo.tom} icone={<tipo.Icone />}>{t(tipo.en, tipo.pt)}</ChipDeEstado>
            <time className="text-label text-muted-foreground">{data(e.date)}</time>
            {e.page && (
              <Button variant="link" className="px-0 has-[>svg]:px-0 sm:ml-auto" onClick={() => onNavigate(e.page!, e.anchor)}>
                {t("View", "Visualizar")}
                <span className="sr-only">: {bi(e.title)}</span>
                <ArrowRight aria-hidden />
              </Button>
            )}
          </span>
        </>
      ),
    };
  });

  return (
    <div>
      {/* key: a Timeline mede os itens quando monta; ao abrir mais itens, ela recomeça com a lista nova. */}
      <h3 className="sr-only">{t("Latest changes", "Últimas mudanças")}</h3>
      <Timeline key={quantos} etapas={etapas} />
      {restantes > 0 && (
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" onClick={() => setQuantos(q => q + POR_VEZ)}>
            {t("See more", "Ver mais")}{" "}
            <span className="text-muted-foreground">({restantes})</span>
          </Button>
        </div>
      )}
    </div>
  );
}
