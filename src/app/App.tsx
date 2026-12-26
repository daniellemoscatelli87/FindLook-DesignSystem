import React, { useState, useEffect, useRef } from "react";
import logoSimbolo from "../imports/findlook/findlook-simbolo.png";
import {
  LayoutGrid,
  Sun, Moon, Palette, Type, Layers, MousePointer2,
  BarChart2, Bell, Grid3X3,
  ChevronRight, Zap,
  TableProperties, Box,
  Search, X, Code2, Shapes, LayoutTemplate, Wind, Image, Fingerprint, Coins, Plug, Rocket, Accessibility, Compass, Lightbulb, Home, MessageCircle, BadgeCheck,
  PanelRight, PanelTop, LayoutPanelTop, UploadCloud, Milestone, Brush, ListOrdered, LibraryBig, Blocks, ChartNoAxesCombined,
  AppWindow, SquareStack, TextCursorInput, Tags, SquareKanban, Sparkles,
} from "lucide-react";
import { I18nProvider, useI18n } from "./i18n";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "./components/ui/breadcrumb";
import { BuscaDoSite } from "./BuscaDoSite";
import { Button } from "./components/ui/button";
import { FoundationShowcase } from "./components/showcase/FoundationShowcase";
import { IllustrationsShowcase } from "./components/showcase/IllustrationsShowcase";
import { FormShowcase } from "./components/showcase/FormShowcase";
import { DataShowcase } from "./components/showcase/DataShowcase";
import { FeedbackShowcase } from "./components/showcase/FeedbackShowcase";
import { OverlaysShowcase } from "./components/showcase/OverlaysShowcase";
import { IconsShowcase } from "./components/showcase/IconsShowcase";
import { TemplatesShowcase } from "./components/showcase/TemplatesShowcase";
import { MotionShowcase } from "./components/showcase/MotionShowcase";
import { BackgroundsShowcase } from "./components/showcase/BackgroundsShowcase";
import { BrandShowcase } from "./components/showcase/BrandShowcase";
import { TokensShowcase } from "./components/showcase/TokensShowcase";
import { IntegrationShowcase } from "./components/showcase/IntegrationShowcase";
import { DevelopShowcase } from "./components/showcase/DevelopShowcase";
import { GetStartedShowcase } from "./components/showcase/GetStartedShowcase";
import { HomeShowcase } from "./components/showcase/HomeShowcase";
import { PrinciplesShowcase } from "./components/showcase/PrinciplesShowcase";
import { UsabilityShowcase } from "./components/showcase/UsabilityShowcase";
import { AccessibilityShowcase } from "./components/showcase/AccessibilityShowcase";
import { CardShowcase } from "./components/showcase/CardShowcase";
import { SidePanelShowcase } from "./components/showcase/SidePanelShowcase";
import { SobreposicoesShowcase } from "./components/showcase/SobreposicoesShowcase";
import { HeaderGlobalShowcase } from "./components/showcase/HeaderGlobalShowcase";
import { MenuLateralShowcase } from "./components/showcase/MenuLateralShowcase";
import { CabecalhoInternoShowcase } from "./components/showcase/CabecalhoInternoShowcase";
import { HeroShowcase } from "./components/showcase/HeroShowcase";
import { paginaDaAncoraDeNavegacao, PAGINAS_ANTIGAS } from "./components/showcase/shared/RotasDaNavegacao";
import { GridShowcase } from "./components/showcase/GridShowcase";
import { TimelineShowcase } from "./components/showcase/TimelineShowcase";
import { StepperShowcase } from "./components/showcase/StepperShowcase";
import { UploadShowcase } from "./components/showcase/UploadShowcase";
import { VoiceShowcase } from "./components/showcase/VoiceShowcase";
import { StatesShowcase } from "./components/showcase/StatesShowcase";
import { Toaster } from "./components/ui/sonner";
import { AlternadorCompacto } from "./components/ui/alternador-compacto";
import { CatalogoShowcase } from "./components/showcase/CatalogoShowcase";
import { ProdutoShowcase } from "./components/showcase/ProdutoShowcase";
import { GraficosShowcase } from "./components/showcase/GraficosShowcase";
import { SiteShowcase } from "./components/showcase/SiteShowcase";
import { NavegacaoLandingShowcase } from "./components/showcase/NavegacaoLandingShowcase";
import { Mouse as IconeNavegacaoLanding } from "lucide-react";
import { CamposShowcase } from "./components/showcase/CamposShowcase";
import { ChipsEstadosShowcase } from "./components/showcase/ChipsEstadosShowcase";
import { PainelAdminShowcase } from "./components/showcase/PainelAdminShowcase";
import { DemonstracoesShowcase } from "./components/showcase/DemonstracoesShowcase";

/* ── pt-BR labels for nav (keys are the English labels) ── */
const ptLabels: Record<string, string> = {
  "Start": "Comece aqui",
  "Brand": "Marca",
  "Foundation": "Fundamentos",
  "Concepts": "Conceitos",
  "Guidelines": "Diretrizes",
  "Backgrounds": "Fundos",
  "Motion": "Movimento",
  "Templates": "Templates",
  "Components": "Componentes",
  "Home": "Início",
  "Get Started": "Primeiros passos",
  "Design Principles": "Princípios de design",
  "Develop": "Desenvolvimento",
  "Brand Identity": "Marca",
  "Logo Vertical": "Logo vertical",
  "Logo Horizontal": "Logo horizontal",
  "Symbol / Icon": "Símbolo / Ícone",
  "Symbol Usage": "Uso do símbolo",
  "Responsiveness": "Responsividade",
  "Application on Backgrounds": "Aplicação em fundos",
  "Brand Palette": "Paleta da marca",
  "Typography": "Tipografia",
  "Usage Rules": "Regras de uso",
  "Clear Space": "Área de respiro",
  "Color Palette": "Paleta de cores",
  "Spacing": "Espaçamento",
  "Radius": "Raio",
  "Shadows": "Sombras",
  "Tokens": "Tokens",
  "Design Tokens": "Tokens de design",
  "What are tokens": "O que são tokens",
  "The three layers": "As três camadas",
  "Guide for designers": "Guia para designers",
  "AI and tokens": "IA e tokens",
  "Design ↔ Dev Mapping": "Mapeamento Design ↔ Dev",
  "Implementation in code": "Implementação em código",
  "Integration": "Integração",
  "Usability": "Usabilidade",
  "Accessibility": "Acessibilidade",
  "Principles": "Princípios",
  "Action hierarchy": "Hierarquia de ações",
  "Target size": "Tamanho de alvo",
  "System status": "Status do sistema",
  "Content states": "Estados de conteúdo",
  "Errors & microcopy": "Erros e microcopy",
  "Destructive actions": "Ações destrutivas",
  "Quick review": "Revisão rápida",
  "Contrast": "Contraste",
  "Focus": "Foco",
  "Keyboard": "Teclado",
  "Forms & labels": "Formulários e rótulos",
  "Structure & ARIA": "Estrutura e ARIA",
  "Checklist": "Lista de verificação (checklist)",
  "Gradient Animation": "Gradiente animado",
  "Canvas Reveal": "Revelação ao passar o mouse (canvas reveal)",
  "Vortex": "Vórtice",
  "Background Lines": "Linhas de fundo",
  "Motion Design": "Movimento",
  "Enter & Exit Presets": "Presets de entrada e saída",
  "Easing Reference": "Referência de easing",
  "Spring Physics": "Física de mola",
  "Stagger & Sequences": "Stagger e sequências",
  "Hover Interactions": "Interações de hover",
  "Micro-interactions": "Microinterações",
  "Loaders & Progress": "Loaders e progresso",
  "Layout Transitions": "Transições de layout",
  "Marquee": "Faixa rolante (marquee)",
  "Animated List": "Lista animada",
  "Orbiting Circles": "Círculos orbitais",
  "Wobble Card": "Card Wobble",
  "Shine Border": "Borda brilhante (shine border)",
  "Motion Tokens": "Tokens de movimento",
  "Dashboard": "Início do painel",
  "Settings": "Configurações da loja",
  "Auth": "Entrar e criar conta",
  "Team": "Equipe da loja",
  "Inbox": "Notificações",
  "Pricing": "Preços e planos",
  "Contact": "Suporte",
  "Landing Page": "Landing page para parceiros",
  "Buttons": "Botões",
  "Button Variants": "Variantes de botão",
  "Form Controls": "Controles de formulário",
  "Cards": "Cards",
  "Card Anatomy": "Anatomia do card",
  "Variants": "Variantes",
  "Layout & Sizing": "Layout e dimensionamento",
  "Nested Cards": "Cards aninhados",
  "Buttons in Cards": "Botões em cards",
  "The action in the card": "A ação no card",
  "Publication card": "Card de publicação",
  "Actions button": "Botão de ações",
  "More actions": "Mais ações",
  "Interactive States": "Estados interativos",
  "Usage Guidelines": "Diretrizes de uso",
  "Card Accessibility": "Acessibilidade do card",
  "Card Tokens": "Tokens de card",
  "Data Display": "Exibição de dados",
  "KPI Cards": "Cards de KPI",
  "Charts": "Gráficos",
  "Table": "Tabela",
  "Rows with tags and actions": "Linhas com tags e ações",
  "Feedback": "Feedback",
  "Tabs": "Abas",
  "Alerts": "Alertas",
  "Toasts": "Aviso temporário (toast)",
  "Progress": "Progresso",
  "Skeleton": "Carregamento (skeleton)",
  "Labels": "Rótulos",
  "Avatar": "Avatar",
  "Empty States": "Estados vazios",
  "Timeline": "Linha do tempo",
  "Icons": "Ícones",
  "Sizes & Colors": "Tamanhos e cores",
  "Library": "Biblioteca",
  "Component catalog": "Catálogo de componentes",
  "All components": "Todos os componentes",
  "Product patterns": "Padrões do produto",
  "Hero search": "Busca do hero",
  "Store card and map": "Card de loja e mapa",
  "Store registration": "Cadastro do lojista",
  "Thermometer, seal and report": "Termômetro, selo e relato",
  "Choosing a chart": "Como escolher",
  "Chart colors": "Cores dos gráficos",
  "Donut chart": "Rosca",
  "Recommended charts": "Gráficos recomendados",
  "Full catalog": "Catálogo completo",
  "Intelligence design": "Design de inteligência",
  "Result card": "Card de resultado",
  "Result summary": "Resumo de resultado",
  "Chart components": "Componentes e props",
  "Chart accessibility": "Acessibilidade dos gráficos",
  "Overlays": "Sobreposições",
  "Breadcrumb": "Trilha de navegação (breadcrumb)",
  "Pagination": "Paginação",
  "Tooltips": "Dica de contexto (tooltip)",
  "Disabled button & errors": "Botão cinza e mensagem abaixo",
  "Dropdown": "Menu suspenso (dropdown)",
  "Dialogs": "Diálogos",
  "Accordion": "Sanfona (accordion)",
  "Labels & Patterns": "Rótulos e padrões",
  "Dialogs and sheets": "Janelas e folhas",
  "Avatar Circles": "Círculos de avatares",
  "Movimento: Step Indicator": "Movimento: indicador de etapas",
};

/* ── Sidebar nav structure ── */
type SubItem = { id: string; label: string; sectionId: string };
type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  items?: SubItem[];
};

const navGroups: { group: string; items: NavItem[] }[] = [
  {
    group: "Start",
    items: [
      { id: "overview", label: "Home", icon: Home },
      { id: "get-started", label: "Get Started", icon: Rocket },
      { id: "principles", label: "Design Principles", icon: Lightbulb },
      { id: "develop", label: "Develop", icon: Code2 },
    ],
  },
  {
    group: "Brand",
    items: [
      { id: "brand", label: "Brand Identity", icon: Fingerprint,
        items: [
          { id: "brand-assinatura",  label: "Assinatura horizontal",  sectionId: "brand" },
          { id: "brand-vertical",    label: "Assinatura vertical",    sectionId: "brand" },
          { id: "brand-simbolo",     label: "Símbolo",                sectionId: "brand" },
          { id: "brand-wordmark",    label: "Wordmark",               sectionId: "brand" },
          { id: "brand-slogan",      label: "Assinatura com slogan",  sectionId: "brand" },
          { id: "brand-uso-simbolo", label: "Quando usar o símbolo",  sectionId: "brand" },
          { id: "brand-responsivo",  label: "Escala e legibilidade",  sectionId: "brand" },
          { id: "brand-fundos",      label: "Fundo e contraste",      sectionId: "brand" },
          { id: "brand-paleta",      label: "Identidade cromática",   sectionId: "brand" },
          { id: "brand-tipografia",  label: "Tipografia",             sectionId: "brand" },
          { id: "brand-regras",      label: "Regras para crescer",    sectionId: "brand" },
          { id: "brand-respiro",     label: "Área de proteção",       sectionId: "brand" },
        ],
      },
      { id: "ilustracoes", label: "Mascote & Ilustrações", icon: Brush,
        items: [
          { id: "mascote-personagem",     label: "Personagem (Nyx)",       sectionId: "ilustracoes" },
          { id: "mascote-expressoes",     label: "Expressões e poses",     sectionId: "ilustracoes" },
          { id: "mascote-estilo",         label: "Estilo de ilustração",   sectionId: "ilustracoes" },
          { id: "mascote-estados-vazios", label: "Estados vazios",         sectionId: "ilustracoes" },
          { id: "mascote-estados-erro",   label: "Estados de erro",        sectionId: "ilustracoes" },
          { id: "mascote-diretrizes",     label: "Diretrizes de uso",      sectionId: "ilustracoes" },
          { id: "mascote-ativos",         label: "Ativos e nomenclatura",  sectionId: "ilustracoes" },
        ],
      },
    ],
  },
  {
    group: "Foundation",
    items: [
      { id: "colors", label: "Foundation", icon: Palette,
        items: [
          { id: "colors",          label: "Color Palette",   sectionId: "colors" },
          { id: "typography",      label: "Typography",       sectionId: "colors" },
          { id: "radius",          label: "Radius",           sectionId: "colors" },
          { id: "shadows",         label: "Shadows",          sectionId: "colors" },
          { id: "colors-tokens",   label: "Tokens",           sectionId: "colors" },
        ],
      },
      { id: "grid", label: "Grid e espaçamento", icon: LayoutGrid,
        items: [
          { id: "grid-visao", label: "Visão geral", sectionId: "grid" },
          { id: "grid-escala", label: "Escala de espaçamento", sectionId: "grid" },
          { id: "grid-colunas", label: "Grid de colunas", sectionId: "grid" },
          { id: "grid-larguras", label: "Larguras máximas", sectionId: "grid" },
          { id: "grid-ritmo", label: "Ritmo vertical", sectionId: "grid" },
          { id: "grid-cabecalho", label: "Espaço abaixo do cabeçalho", sectionId: "grid" },
          { id: "grid-uso", label: "Como usar", sectionId: "grid" },
          { id: "grid-celular", label: "Celular: alinhamento e toque", sectionId: "grid" },
          { id: "grid-evitar", label: "O que evitar", sectionId: "grid" },
          { id: "grid-tokens", label: "Tokens", sectionId: "grid" },
        ],
      },
    ],
  },
  {
    group: "Concepts",
    items: [
      { id: "tokens", label: "Design Tokens", icon: Coins,
        items: [
          { id: "tokens-intro",      label: "What are tokens",        sectionId: "tokens" },
          { id: "tokens-hierarchy",  label: "The three layers",         sectionId: "tokens" },
          { id: "tokens-design",     label: "Guide for designers",     sectionId: "tokens" },
          { id: "tokens-ia",         label: "AI and tokens",             sectionId: "tokens" },
          { id: "tokens-bridge",     label: "Design ↔ Dev Mapping", sectionId: "tokens" },
          { id: "tokens-definition", label: "Implementation in code", sectionId: "tokens" },
        ],
      },
      { id: "integration", label: "Integration", icon: Plug },
    ],
  },
  {
    group: "Guidelines",
    items: [
      { id: "usability", label: "Usability", icon: Compass,
        items: [
          { id: "ux-principles",   label: "Principles",         sectionId: "usability" },
          { id: "ux-hierarchy",    label: "Action hierarchy",   sectionId: "usability" },
          { id: "ux-targets",      label: "Target size",        sectionId: "usability" },
          { id: "ux-feedback",     label: "System status",      sectionId: "usability" },
          { id: "ux-states",       label: "Content states",     sectionId: "usability" },
          { id: "ux-errors",       label: "Errors & microcopy", sectionId: "usability" },
          { id: "ux-destructive",  label: "Destructive actions",sectionId: "usability" },
          { id: "ux-checklist",    label: "Quick review",       sectionId: "usability" },
        ],
      },
      { id: "accessibility", label: "Accessibility", icon: Accessibility,
        items: [
          { id: "a11y-principles", label: "Principles",         sectionId: "accessibility" },
          { id: "a11y-contrast",   label: "Contrast",           sectionId: "accessibility" },
          { id: "a11y-focus",      label: "Focus",              sectionId: "accessibility" },
          { id: "a11y-keyboard",   label: "Keyboard",           sectionId: "accessibility" },
          { id: "a11y-forms",      label: "Forms & labels",     sectionId: "accessibility" },
          { id: "a11y-structure",  label: "Structure & ARIA",   sectionId: "accessibility" },
          { id: "a11y-motion",     label: "Motion",             sectionId: "accessibility" },
          { id: "a11y-checklist",  label: "Checklist",          sectionId: "accessibility" },
        ],
      },
      { id: "voice", label: "Tom de voz", icon: MessageCircle,
        items: [
          { id: "voice-principios", label: "Três pilares",             sectionId: "voice" },
          { id: "voice-mensagens",  label: "Arquitetura de mensagens", sectionId: "voice" },
          { id: "voice-microcopy",  label: "Microcopy",                sectionId: "voice" },
          { id: "voice-inteligencia", label: "Inteligência e dados",   sectionId: "voice" },
          { id: "voice-estrutura",  label: "Estrutura da descoberta",  sectionId: "voice" },
          { id: "voice-exemplos",   label: "Evitar e preferir",        sectionId: "voice" },
          { id: "voice-revisao",    label: "Revisão do texto",         sectionId: "voice" },
        ],
      },
      { id: "states", label: "Estados de informação", icon: BadgeCheck,
        items: [
          { id: "states-lista",      label: "Os cinco estados", sectionId: "states" },
          { id: "states-componente", label: "Chip de status",   sectionId: "states" },
          { id: "states-publicacao", label: "Status de publicação", sectionId: "states" },
          { id: "states-regras",     label: "Nunca só cor",     sectionId: "states" },
          { id: "states-tokens",     label: "Tokens",           sectionId: "states" },
        ],
      },
    ],
  },
  {
    group: "Backgrounds",
    items: [
      { id: "backgrounds", label: "Backgrounds", icon: Image,
        items: [
          { id: "degrade-animado",   label: "Degradê animado",    sectionId: "backgrounds" },
          { id: "gradient-anim-bg",  label: "Gradient Animation", sectionId: "backgrounds" },
          { id: "vortex-bg",         label: "Vortex",             sectionId: "backgrounds" },
          { id: "bg-lines-bg",       label: "Background Lines",   sectionId: "backgrounds" },
          { id: "doodle-bg",         label: "Textura doodle",     sectionId: "backgrounds" },
          { id: "backgrounds-tokens",label: "Tokens",             sectionId: "backgrounds" },
        ],
      },
    ],
  },
  {
    group: "Motion",
    items: [
      { id: "motion", label: "Motion Design", icon: Wind,
        items: [
          { id: "enter-presets", label: "Enter & Exit Presets", sectionId: "motion" },
          { id: "easing",        label: "Easing Reference",     sectionId: "motion" },
          { id: "spring",        label: "Spring Physics",       sectionId: "motion" },
          { id: "stagger",       label: "Stagger & Sequences",  sectionId: "motion" },
          { id: "hover",         label: "Hover Interactions",   sectionId: "motion" },
          { id: "micro",         label: "Micro-interactions",   sectionId: "motion" },
          { id: "loaders",       label: "Loaders & Progress",   sectionId: "motion" },
          { id: "layout",          label: "Layout Transitions",   sectionId: "motion" },
          { id: "marquee",         label: "Marquee",              sectionId: "motion" },
          { id: "animated-list",   label: "Animated List",        sectionId: "motion" },
          { id: "orbiting-circles",label: "Orbiting Circles",     sectionId: "motion" },
          { id: "motion-tokens",   label: "Motion Tokens",        sectionId: "motion" },
        ],
      },
    ],
  },
  {
    group: "Templates",
    items: [
      { id: "templates", label: "Templates", icon: LayoutTemplate,
        items: [
          { id: "template-dashboard",  label: "Painel de gestão (protótipo)", sectionId: "templates" },
          { id: "template-auth",       label: "Auth",          sectionId: "templates" },
          { id: "template-landing",    label: "Landing Page",  sectionId: "templates" },
          { id: "template-flutuantes", label: "Botões flutuantes", sectionId: "templates" },
          { id: "templates-tokens",    label: "Tokens",        sectionId: "templates" },
        ],
      },
    ],
  },
  {
    group: "Components",
    items: [
      { id: "catalogo", label: "Component catalog", icon: LibraryBig,
        items: [
          { id: "catalogo-lista", label: "All components", sectionId: "catalogo" },
        ],
      },
      { id: "produto", label: "Product patterns", icon: Blocks,
        items: [
          { id: "produto-busca",     label: "Hero search",        sectionId: "produto" },
          { id: "produto-loja-mapa", label: "Store card and map", sectionId: "produto" },
          { id: "produto-cadastro",  label: "Store registration", sectionId: "produto" },
          { id: "produto-vitrine",   label: "Vitrine da loja",    sectionId: "produto" },
          { id: "produto-abertura-desempenho", label: "Abertura de página de desempenho", sectionId: "produto" },
          { id: "produto-termometro", label: "Thermometer, seal and report", sectionId: "produto" },
        ],
      },
      { id: "buttons", label: "Buttons", icon: MousePointer2,
        items: [
          { id: "buttons",        label: "Button Variants", sectionId: "buttons" },
          { id: "botao-principal", label: "Um botão principal", sectionId: "buttons" },
          { id: "botao-suave",    label: "Botão suave",     sectionId: "buttons" },
          { id: "botoes-alinhamento", label: "Alinhamento das ações", sectionId: "buttons" },
          { id: "inputs",         label: "Form Controls",   sectionId: "buttons" },
          { id: "password",       label: "Senha",           sectionId: "buttons" },
          { id: "cartoes-de-escolha", label: "Cartões de escolha", sectionId: "buttons" },
          { id: "segmented",      label: "Controle segmentado", sectionId: "buttons" },
          { id: "alternador-compacto", label: "Alternador compacto", sectionId: "buttons" },
          { id: "botao-dividido", label: "Botão dividido",      sectionId: "buttons" },
          { id: "seletor-periodo", label: "Seletor de período",  sectionId: "buttons" },
          { id: "botao-quebra", label: "Texto do botão: duas palavras", sectionId: "buttons" },
          { id: "mais-acoes",   label: "More actions",              sectionId: "buttons" },
          { id: "linha-interruptor", label: "Linha com interruptor", sectionId: "buttons" },
          { id: "grade-semanal",     label: "Grade semanal",         sectionId: "buttons" },
          { id: "selecao-em-grupos", label: "Seleção em grupos",     sectionId: "buttons" },
          { id: "lista-de-etapas",   label: "Lista de etapas",       sectionId: "buttons" },
          { id: "campo-de-valor",    label: "Campo de valor",        sectionId: "buttons" },
          { id: "buttons-tokens", label: "Tokens",          sectionId: "buttons" },
        ],
      },
      { id: "cards", label: "Cards", icon: Grid3X3,
        items: [
          { id: "card-mapa",           label: "Como esta página se organiza",    sectionId: "cards" },
          { id: "card-escolher",       label: "Como escolher",                  sectionId: "cards" },
          { id: "card-anatomy",        label: "Card Anatomy",                   sectionId: "cards" },
          { id: "card-divisor",        label: "O divisor",                       sectionId: "cards" },
          { id: "card-titulos",        label: "Títulos: até duas linhas",        sectionId: "cards" },
          { id: "card-icones",         label: "Ícones nos cards",                sectionId: "cards" },
          { id: "card-actions",        label: "Buttons in Cards",               sectionId: "cards" },
          { id: "card-acao",           label: "The action in the card",        sectionId: "cards" },
          { id: "card-ia",             label: "Arquitetura de informação",      sectionId: "cards" },
          { id: "card-uso",            label: "Uso com limite",                 sectionId: "cards" },
          { id: "card-andamento",      label: "Andamento de tarefa",            sectionId: "cards" },
          { id: "card-nested",         label: "Nested Cards",                   sectionId: "cards" },
          { id: "card-fundos",         label: "Por fundo",                      sectionId: "cards" },
          { id: "card-layout",         label: "Borda, sombra e raio",           sectionId: "cards" },
          { id: "card-glass",          label: "Vidro: acabamentos",             sectionId: "cards" },
          { id: "card-glass-fundos",   label: "Vidro por fundo",                sectionId: "cards" },
          { id: "card-glass-conteudo", label: "Vidro com conteúdo",             sectionId: "cards" },
          { id: "card-glass-escuro",   label: "Vidro no tema escuro",           sectionId: "cards" },
          { id: "card-glass-teste",    label: "Testar o vidro",                 sectionId: "cards" },
          { id: "card-variants",       label: "Foto e botão",                   sectionId: "cards" },
          { id: "card-partner",        label: "Card de convite ao parceiro",    sectionId: "cards" },
          { id: "card-publicacao",     label: "Publication card",              sectionId: "cards" },
          { id: "card-promocao",       label: "Card de promoção",                sectionId: "cards" },
          { id: "card-perfil-loja",    label: "Card de perfil da loja",          sectionId: "cards" },
          { id: "card-produto",        label: "Card de peça",                   sectionId: "cards" },
          { id: "card-plano",          label: "Card de plano",                  sectionId: "cards" },
          { id: "card-dica",           label: "Card de dica",                   sectionId: "cards" },
          { id: "card-mostrar-mais",   label: "Card com Mostrar mais",          sectionId: "cards" },
          { id: "faixa-beneficios",    label: "Faixa de benefícios",            sectionId: "cards" },
          { id: "card-graficos",       label: "Cards com gráfico",               sectionId: "cards" },
          { id: "card-states",         label: "Estados",                        sectionId: "cards" },
          { id: "card-carregando",     label: "Carregando (esqueleto)",          sectionId: "cards" },
          { id: "card-orientacao",     label: "Vertical e horizontal",          sectionId: "cards" },
          { id: "card-mesma-altura",   label: "Mesma altura ou um por linha",   sectionId: "cards" },
          { id: "card-responsivo",     label: "Responsividade",                  sectionId: "cards" },
          { id: "card-animacao",       label: "Animação",                       sectionId: "cards" },
          { id: "card-shine",          label: "Shine Border",                   sectionId: "cards" },
          { id: "card-guidelines",     label: "O que evitar",                   sectionId: "cards" },
          { id: "card-accessibility",  label: "Card Accessibility",             sectionId: "cards" },
          { id: "card-tokens",         label: "Card Tokens",                    sectionId: "cards" },
        ],
      },
      { id: "graficos", label: "Charts", icon: ChartNoAxesCombined,
        items: [
          { id: "graficos-escolher",       label: "Choosing a chart",    sectionId: "graficos" },
          { id: "graficos-cores",          label: "Chart colors",        sectionId: "graficos" },
          { id: "graficos-rosca",          label: "Donut chart",         sectionId: "graficos" },
          { id: "graficos-insight",        label: "Card de insight",     sectionId: "graficos" },
          { id: "graficos-recomendados",   label: "Recommended charts",  sectionId: "graficos" },
          { id: "graficos-comparacao",     label: "Comparação com referência", sectionId: "graficos" },
          { id: "graficos-catalogo",       label: "Full catalog",        sectionId: "graficos" },
          { id: "graficos-inteligencia",   label: "Intelligence design", sectionId: "graficos" },
          { id: "card-de-resultado",       label: "Result card",         sectionId: "graficos" },
          { id: "resumo-de-resultado",     label: "Result summary",      sectionId: "graficos" },
          { id: "graficos-componentes",    label: "Chart components",    sectionId: "graficos" },
          { id: "graficos-acessibilidade", label: "Chart accessibility", sectionId: "graficos" },
          { id: "barras-destaque-e-funil", label: "Escala em ordem e funil", sectionId: "graficos" },
          { id: "barras-com-link", label: "Barras ordenadas com link", sectionId: "graficos" },
        ],
      },
      { id: "data", label: "Data Display", icon: TableProperties,
        items: [
          { id: "charts",      label: "Charts",    sectionId: "data" },
          { id: "grafico-desempenho", label: "Gráfico de desempenho", sectionId: "data" },
          { id: "grafico-participacao", label: "Rosca, barras e mapa", sectionId: "data" },
          { id: "grafico-anel",       label: "Gráfico de anel",       sectionId: "data" },
          { id: "table",       label: "Table",     sectionId: "data" },
          { id: "linhas-colunas", label: "Rows with tags and actions", sectionId: "data" },
          { id: "tabela-produtos", label: "Tabela de produtos", sectionId: "data" },
          { id: "data-tokens", label: "Tokens",    sectionId: "data" },
          { id: "grade-de-miniaturas", label: "Grade de miniaturas", sectionId: "data" },
          { id: "mapa-com-faixas", label: "Mapa com faixas e números", sectionId: "data" },
          { id: "cartao-sobre-o-mapa", label: "Cartão sobre o mapa", sectionId: "data" },
          { id: "barras-horizontais-com-link", label: "Barras horizontais com link", sectionId: "data" },
        ],
      },
      { id: "feedback", label: "Feedback", icon: Bell,
        items: [
          { id: "tabs",              label: "Tabs",     sectionId: "feedback" },
          { id: "abas-contador",     label: "Abas com contador", sectionId: "feedback" },
          { id: "alerts",            label: "Alerts",   sectionId: "feedback" },
          { id: "titulo-e-descricao", label: "Mensagem do alerta", sectionId: "feedback" },
          { id: "alerta-com-acao",   label: "Alerta com ação", sectionId: "feedback" },
          { id: "banner-promocional", label: "Banner promocional", sectionId: "feedback" },
          { id: "nota",              label: "Nota",     sectionId: "feedback" },
          { id: "toasts",            label: "Toasts",   sectionId: "feedback" },
          { id: "progress",          label: "Progress", sectionId: "feedback" },
          { id: "lista-de-requisitos", label: "Lista de requisitos", sectionId: "feedback" },
          { id: "skeleton",          label: "Skeleton", sectionId: "feedback" },
          { id: "confete", label: "Confete na conquista", sectionId: "feedback" },
          { id: "avatar-decorativo", label: "Avatares de enfeite", sectionId: "feedback" },
          { id: "feedback-tokens",   label: "Tokens",   sectionId: "feedback" },
        ],
      },
      { id: "badges", label: "Labels", icon: Layers,
        items: [
          { id: "etiquetas",               label: "Etiquetas: os tipos",   sectionId: "badges" },
          { id: "etiqueta-com-marcador",   label: "Etiqueta com marcador", sectionId: "badges" },
          { id: "etiqueta-de-secao",       label: "Etiqueta de seção",     sectionId: "badges" },
          { id: "pilula-de-destaque-tipo", label: "Pílula de destaque",    sectionId: "badges" },
          { id: "etiqueta-de-tema",        label: "Etiqueta de tema",      sectionId: "badges" },
          { id: "etiqueta-de-estado",      label: "Etiqueta de estado",    sectionId: "badges" },
          { id: "badge-contador",          label: "Contadores (Badge)",    sectionId: "badges" },
          { id: "chips-filtraveis",        label: "Chips filtráveis",      sectionId: "badges" },
          { id: "avatar",        label: "Avatar",        sectionId: "badges" },
          { id: "avatar-circles", label: "Avatar Circles", sectionId: "badges" },
          { id: "empty-states",  label: "Empty States",  sectionId: "badges" },
          { id: "listas-painel", label: "Listas de atividade e ações", sectionId: "badges" },
          { id: "badges-tokens", label: "Tokens",        sectionId: "badges" },
        ],
      },
      { id: "icons", label: "Icons", icon: Shapes,
        items: [
          { id: "icon-sizes",   label: "Sizes & Colors", sectionId: "icons" },
          { id: "icon-base",    label: "Base do ícone",  sectionId: "icons" },
          { id: "icone-ilustrado", label: "Ícone ilustrado", sectionId: "icons" },
          { id: "icon-library", label: "Library",       sectionId: "icons" },
          { id: "icons-tokens", label: "Tokens",           sectionId: "icons" },
        ],
      },
      { id: "overlays", label: "Overlays", icon: Box,
        items: [
          { id: "breadcrumb",       label: "Breadcrumb", sectionId: "overlays" },
          { id: "pagination",       label: "Pagination", sectionId: "overlays" },
          { id: "tooltips",         label: "Tooltips",   sectionId: "overlays" },
          { id: "bloqueio-e-validacao", label: "Disabled button & errors", sectionId: "overlays" },
          { id: "dropdown",         label: "Dropdown",   sectionId: "overlays" },
          { id: "botao-de-acoes",   label: "Actions button", sectionId: "overlays" },
          { id: "dialogs",          label: "Dialogs",    sectionId: "overlays" },
          { id: "accordion",        label: "Accordion",  sectionId: "overlays" },
          { id: "overlays-tokens",  label: "Tokens",     sectionId: "overlays" },
          { id: "janelas-e-cabecalho", label: "Janela e busca de comandos", sectionId: "overlays" },
        ],
      },
      { id: "navegacao", label: "Navegação", icon: PanelTop,
        items: [
          { id: "header-global", label: "Header global", sectionId: "header-global" },
          { id: "menu-lateral",  label: "Menu lateral",  sectionId: "menu-lateral" },
        ],
      },
      { id: "estrutura-de-pagina", label: "Estrutura de página", icon: LayoutPanelTop,
        items: [
          { id: "cabecalho-interno", label: "Cabeçalho interno", sectionId: "cabecalho-interno" },
          { id: "hero",              label: "Hero",              sectionId: "hero" },
        ],
      },
      { id: "sobreposicoes", label: "Janelas e folhas", icon: SquareStack,
        items: [
          { id: "sobreposicoes", label: "Janelas e folhas", sectionId: "sobreposicoes" },
        ],
      },
      { id: "sidepanel", label: "Painel lateral", icon: PanelRight,
        items: [
          { id: "sidepanel-anatomy",  label: "Anatomia",                   sectionId: "sidepanel" },
          { id: "sidepanel-behavior", label: "Comportamento",              sectionId: "sidepanel" },
          { id: "sidepanel-store",    label: "Formulário em painel",       sectionId: "sidepanel" },
          { id: "sidepanel-faixas",   label: "Faixas do cabeçalho e da ação", sectionId: "sidepanel" },
          { id: "sidepanel-qual-usar", label: "Qual painel usar",         sectionId: "sidepanel" },
          { id: "sidepanel-a11y",     label: "Checklist de acessibilidade", sectionId: "sidepanel" },
          { id: "sidepanel-usage",    label: "Uso",                        sectionId: "sidepanel" },
          { id: "sidepanel-tokens",   label: "Tokens",                     sectionId: "sidepanel" },
        ],
      },
      { id: "timeline", label: "Linha do tempo", icon: Milestone,
        items: [
          { id: "timeline-demo",    label: "Demonstração",             sectionId: "timeline" },
          { id: "timeline-anatomy", label: "Anatomia",                 sectionId: "timeline" },
          { id: "timeline-motion",  label: "Movimento: Step Indicator", sectionId: "timeline" },
          { id: "timeline-usage",   label: "Uso",                      sectionId: "timeline" },
          { id: "lista-de-passos", label: "Lista de passos", sectionId: "timeline" },
          { id: "seletor-de-etapa", label: "Seletor de etapa", sectionId: "timeline" },
        ],
      },
      { id: "stepper", label: "Etapas (Stepper)", icon: ListOrdered,
        items: [
          { id: "stepper-demo",       label: "Visão geral",           sectionId: "stepper" },
          { id: "stepper-estados",    label: "Estados das etapas",    sectionId: "stepper" },
          { id: "stepper-modelos",    label: "Modelos",               sectionId: "stepper" },
          { id: "stepper-modelo-abas",     label: "Padrão: abas numeradas",       sectionId: "stepper" },
          { id: "stepper-modelo-icones",   label: "Modelo 1: trilha com ícones",  sectionId: "stepper" },
          { id: "stepper-modelo-barra",    label: "Modelo 2: barra de progresso", sectionId: "stepper" },
          { id: "stepper-modelo-lateral",  label: "Modelo 3: lista lateral",      sectionId: "stepper" },
          { id: "stepper-modelo-acordeao", label: "Modelo 4: acordeão",           sectionId: "stepper" },
          { id: "stepper-controles",  label: "Voltar e Continuar",    sectionId: "stepper" },
          { id: "stepper-conteudo",   label: "Área de conteúdo",      sectionId: "stepper" },
          { id: "stepper-a11y",       label: "Acessibilidade",        sectionId: "stepper" },
          { id: "stepper-usage",      label: "Uso",                   sectionId: "stepper" },
        ],
      },
      { id: "upload", label: "Upload", icon: UploadCloud,
        items: [
          { id: "upload-dropzone", label: "Área de soltar",            sectionId: "upload" },
          { id: "upload-list",     label: "Lista de arquivos",         sectionId: "upload" },
          { id: "upload-image",    label: "Imagem única",              sectionId: "upload" },
          { id: "upload-gallery",  label: "Fotos da peça (galeria)",   sectionId: "upload" },
          { id: "upload-sheet",    label: "Importar planilha",         sectionId: "upload" },
          { id: "upload-states",   label: "Estados e mensagens",       sectionId: "upload" },
          { id: "upload-a11y",     label: "Checklist de acessibilidade", sectionId: "upload" },
          { id: "upload-usage",    label: "Uso",                       sectionId: "upload" },
          { id: "recorte-de-foto", label: "Recorte de foto", sectionId: "upload" },
          { id: "upload-tokens",   label: "Tokens",                    sectionId: "upload" },
          { id: "imagem-enviando", label: "Imagem enviando e iniciais", sectionId: "upload" },
        ],
      },
      { id: "site", label: "Moldura do site", icon: AppWindow,
        items: [
          { id: "site-rodape",    label: "Rodapé do site",              sectionId: "site" },
          { id: "site-conta",     label: "Moldura das telas de conta",  sectionId: "site" },
          { id: "site-erro",      label: "Página de erro (404)",        sectionId: "site" },
          { id: "site-hero",      label: "Vantagens e prova social",    sectionId: "site" },
          { id: "site-beneficios", label: "Benefícios dos dois lados",  sectionId: "site" },
          { id: "site-card-com-luz", label: "Card com luz",              sectionId: "site" },
          { id: "site-logo",      label: "Logo",                        sectionId: "site" },
          { id: "site-links",     label: "Links de texto",              sectionId: "site" },
          { id: "site-prosa",     label: "Prosa (textos longos)",       sectionId: "site" },
          { id: "site-depoimentos", label: "Card de depoimento",         sectionId: "site" },
          { id: "site-carrossel-depoimentos", label: "Carrossel de depoimentos", sectionId: "site" },
          { id: "site-redes-sociais", label: "Links de redes sociais",   sectionId: "site" },
          { id: "site-botao-whatsapp", label: "Botão do WhatsApp",       sectionId: "site" },
          { id: "site-pilulas-destaque", label: "Pílulas de destaque",   sectionId: "site" },
        ],
      },
      { id: "navegacao-landing", label: "Navegação de landing page", icon: IconeNavegacaoLanding,
        items: [
          { id: "nav-exemplo",       label: "Página de exemplo",                sectionId: "navegacao-landing" },
          { id: "nav-curva",         label: "Curva entre seções",               sectionId: "navegacao-landing" },
          { id: "nav-parallax",      label: "Parallax",                         sectionId: "navegacao-landing" },
          { id: "nav-menu-ancoras",  label: "Menu de âncoras",                  sectionId: "navegacao-landing" },
          { id: "nav-progresso",     label: "Progresso de leitura",             sectionId: "navegacao-landing" },
          { id: "nav-secao-fixa",    label: "Seção fixa",                       sectionId: "navegacao-landing" },
          { id: "nav-surgir",        label: "Surgir ao rolar e voltar ao topo", sectionId: "navegacao-landing" },
          { id: "nav-classes",       label: "Classes de CSS puro",              sectionId: "navegacao-landing" },
        ],
      },
      { id: "campos", label: "Campos e formulários", icon: TextCursorInput,
        items: [
          { id: "campo-padrao",          label: "Campo (o campo padrão)",      sectionId: "campos" },
          { id: "espaco-entre-campos",   label: "Espaço entre campos",         sectionId: "campos" },
          { id: "campos-com-formato",    label: "Telefone, e-mail, site e CEP", sectionId: "campos" },
          { id: "campo-de-busca",        label: "Campo de busca",              sectionId: "campos" },
          { id: "campo-texto-longo",     label: "Texto longo com contador",    sectionId: "campos" },
          { id: "grupo-de-opcoes",       label: "Grupo de opções e interruptor", sectionId: "campos" },
          { id: "lista-de-opcoes",       label: "Lista de opções",             sectionId: "campos" },
          { id: "caixa-de-consentimento", label: "Caixa de consentimento",    sectionId: "campos" },
          { id: "campo-com-botao", label: "Campo com botão",          sectionId: "campos" },
          { id: "seletor-de-quantidade", label: "Seletor de quantidade",       sectionId: "campos" },
          { id: "caixa-de-codigo",       label: "Caixa de código",             sectionId: "campos" },
          { id: "botao-de-envio",        label: "Botão de envio",              sectionId: "campos" },
          { id: "campo-com-prefixo", label: "Prefixo, sufixo e desabilitado", sectionId: "campos" },
          { id: "escolha-ordenada", label: "Escolha ordenada", sectionId: "campos" },
          { id: "escala-de-notas", label: "Escala de notas", sectionId: "campos" },
          { id: "item-marcavel", label: "Item marcável", sectionId: "campos" },
        ],
      },
      { id: "chips-e-estados", label: "Chips e estados", icon: Tags,
        items: [
          { id: "chip-de-estado",     label: "Chip de estado",               sectionId: "chips-e-estados" },
          { id: "chips-filtro",       label: "Chips de filtro",              sectionId: "chips-e-estados" },
          { id: "etiquetas-tons",     label: "Etiquetas e bases por tom",    sectionId: "chips-e-estados" },
          { id: "alerta-tom",         label: "Alerta com tom",               sectionId: "chips-e-estados" },
          { id: "estado-vazio",       label: "Estado vazio",                 sectionId: "chips-e-estados" },
          { id: "avaliacao-e-grupos", label: "Avaliação e título de grupo",  sectionId: "chips-e-estados" },
        ],
      },
      { id: "painel-e-admin", label: "Quadro, conversa e tabela", icon: SquareKanban,
        items: [
          { id: "quadro",              label: "Quadro (kanban)",              sectionId: "painel-e-admin" },
          { id: "conversa",            label: "Conversa e celular",           sectionId: "painel-e-admin" },
          { id: "tabela-adaptavel",    label: "Tabela adaptável",             sectionId: "painel-e-admin" },
          { id: "card-indicador-link", label: "Card de indicador clicável",   sectionId: "painel-e-admin" },
          { id: "quadro-link-esticado", label: "Quadro com link esticado", sectionId: "painel-e-admin" },
          { id: "tabela-linha-atual", label: "Tabela com linha atual", sectionId: "painel-e-admin" },
          { id: "cartao-de-peca-do-painel", label: "Cartão de peça do painel", sectionId: "painel-e-admin" },
          { id: "campo-de-mensagem-fotos", label: "Campo de mensagem com fotos", sectionId: "painel-e-admin" },
        ],
      },
      { id: "demonstracoes", label: "Demonstrações animadas", icon: Sparkles,
        items: [
          { id: "surgir-ao-rolar",         label: "Entrada ao rolar",       sectionId: "demonstracoes" },
          { id: "numero-animado",          label: "Número animado",         sectionId: "demonstracoes" },
          { id: "cursor-de-demonstracao",  label: "Cursor de demonstração", sectionId: "demonstracoes" },
          { id: "miniatura-do-painel",     label: "Miniatura do painel",    sectionId: "demonstracoes" },
        ],
      },
    ],
  },
];

const groupIcons: Record<string, React.ElementType> = {
  Start: Rocket,
  Concepts: Lightbulb,
  Guidelines: Compass,
  Components: Layers,
};

const sectionComponents: Record<string, React.ReactNode> = {
  usability:     <UsabilityShowcase />,
  accessibility: <AccessibilityShowcase />,
  voice:     <VoiceShowcase />,
  states:    <StatesShowcase />,
  brand:     <BrandShowcase />,
  ilustracoes: <IllustrationsShowcase />,
  colors:    <FoundationShowcase />,
  tokens:      <TokensShowcase />,
  integration: <IntegrationShowcase />,
  catalogo:  <CatalogoShowcase />,
  produto:   <ProdutoShowcase />,
  buttons:   <FormShowcase />,
  cards:     <CardShowcase />,
  data:      <DataShowcase />,
  graficos:  <GraficosShowcase />,
  feedback:  <FeedbackShowcase parte="feedback" />,
  badges:    <FeedbackShowcase parte="rotulos" />,
  icons:     <IconsShowcase />,
  overlays:  <OverlaysShowcase />,
  grid:      <GridShowcase />,
  sobreposicoes: <SobreposicoesShowcase />,
  sidepanel: <SidePanelShowcase />,
  timeline:  <TimelineShowcase />,
  stepper:   <StepperShowcase />,
  upload:    <UploadShowcase />,
  motion:      <MotionShowcase />,
  backgrounds: <BackgroundsShowcase />,
  templates:   <TemplatesShowcase />,
  site:        <SiteShowcase />,
  "navegacao-landing": <NavegacaoLandingShowcase />,
  "menu-lateral": <MenuLateralShowcase />,
  "cabecalho-interno": <CabecalhoInternoShowcase />,
  hero: <HeroShowcase />,
  campos:      <CamposShowcase />,
  "chips-e-estados": <ChipsEstadosShowcase />,
  "painel-e-admin":  <PainelAdminShowcase />,
  demonstracoes:     <DemonstracoesShowcase />,
};

const sectionLabels: Record<string, string> = {
  overview:  "Home",
  "get-started": "Get Started",
  principles: "Design Principles",
  develop:   "Develop",
  usability:     "Usability",
  accessibility: "Accessibility",
  voice:     "Tom de voz",
  states:    "Estados de informação",
  brand:     "Brand Identity",
  ilustracoes: "Mascote & Ilustrações",
  colors:    "Foundation",
  tokens:    "Design Tokens",
  integration: "Integration",
  catalogo:  "Component catalog",
  produto:   "Product patterns",
  buttons:   "Buttons",
  cards:     "Cards",
  data:      "Data Display",
  graficos:  "Charts",
  feedback:  "Feedback",
  badges:    "Labels",
  icons:     "Icons",
  overlays:  "Overlays",
  "header-global": "Header global",
  "menu-lateral": "Menu lateral",
  "cabecalho-interno": "Cabeçalho interno",
  hero: "Hero",
  grid:      "Grid e espaçamento",
  sobreposicoes: "Janelas e folhas",
  sidepanel: "Painel lateral",
  timeline:  "Linha do tempo",
  stepper:   "Etapas (Stepper)",
  upload:    "Upload",
  motion:      "Motion Design",
  backgrounds: "Backgrounds",
  templates:   "Templates",
  site:        "Moldura do site",
  "navegacao-landing": "Navegação de landing page",
  campos:      "Campos e formulários",
  "chips-e-estados": "Chips e estados",
  "painel-e-admin":  "Quadro, conversa e tabela",
  demonstracoes:     "Demonstrações animadas",
};

/**
 * Seções que mudaram de página: um link antigo (página + âncora) continua levando ao lugar certo. Os cabeçalhos e os
 * menus ficam nas páginas de Navegação (Header global, Menu lateral) e de Estrutura de página (Cabeçalho interno, Hero),
 * com as mesmas âncoras (a tabela fica em shared/RotasDaNavegacao.ts); "Mais ações" fica em Botões e o menu de âncoras,
 * em Navegação de landing page.
 */
function destinoAtual(pagina: string, ancora?: string): { pagina: string; ancora?: string } {
  if (ancora === "mais-acoes" && pagina !== "buttons") return { pagina: "buttons", ancora };
  if (ancora === "nav-menu-ancoras" && pagina !== "navegacao-landing") return { pagina: "navegacao-landing", ancora };
  // Âncora que é o nome de uma página antiga: vale a página nova, do topo.
  const ancoraValida = ancora && PAGINAS_ANTIGAS[ancora] ? undefined : ancora;
  const daAncora = paginaDaAncoraDeNavegacao(ancoraValida);
  if (daAncora && pagina !== daAncora) return { pagina: daAncora, ancora: ancoraValida };
  if (PAGINAS_ANTIGAS[pagina]) return { pagina: PAGINAS_ANTIGAS[pagina], ancora: ancoraValida };
  return { pagina, ancora };
}

function AppShell() {
  const { lang, t } = useI18n();
  const tl = (label: string) => (lang === "pt" ? ptLabels[label] ?? label : label);
  const [dark, setDark] = useState(false); // FindLook: o modo claro é o oficial; o DS abre no claro
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarExpanded, setSidebarExpanded] = useState<Record<string, boolean>>({
    brand:     false,
    ilustracoes: false,
    voice:     false,
    states:    false,
    usability: false,
    accessibility: false,
    tokens:    false,
    templates: false,
    colors:    false,
    buttons:   false,
    cards:     false,
    data:      false,
    graficos:  false,
    feedback:  false,
    badges:    false,
    icons:     false,
    overlays:  false,
    grid:      false,
    sobreposicoes: false,
    sidepanel: false,
    upload:    false,
    produto:   false,
    motion:      false,
    backgrounds: false,
  });
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // Menu lateral do site: o botão "≡ Menu" recolhe e expande; expandido, o
  // menu empurra o conteúdo (nunca fica por cima dele). A escolha fica guardada neste navegador.
  const [menuRecolhido, setMenuRecolhidoState] = useState<boolean>(() => {
    try { return window.localStorage.getItem("findlook-ds:site:menu-recolhido") === "1"; } catch { return false; }
  });
  const setMenuRecolhido = (v: boolean) => {
    setMenuRecolhidoState(v);
    try { window.localStorage.setItem("findlook-ds:site:menu-recolhido", v ? "1" : "0"); } catch { /* sem armazenamento: vale só nesta visita */ }
  };
  const collapsed = menuRecolhido;
  // Anchor to scroll to after a section switch
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(open => !open);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };

    document.addEventListener("keydown", handleSearchShortcut);
    return () => document.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  // After activeSection changes and the new content renders, scroll to the pending anchor
  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(pendingAnchor);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setPendingAnchor(null);
    }, 60);
    return () => clearTimeout(timer);
  }, [pendingAnchor, activeSection]);

  // Click on a parent nav item: toggle expand + switch section
  const handleParentClick = (id: string) => {
    setSidebarExpanded(prev => ({ [id]: !prev[id] }));
    const owner = navGroups.find(g => g.items.some(i => i.id === id));
    if (owner && owner.items.length === 1) setOpenGroups({});
    // Item que só agrupa páginas (Navegação, Estrutura de página): abre a primeira delas.
    const item = owner?.items.find(i => i.id === id);
    const temPaginaPropria = id in sectionLabels;
    setActiveSection(temPaginaPropria ? id : item?.items?.[0]?.sectionId ?? id);
    setPendingAnchor(null);
    setMobileSidebarOpen(false);
    // Scroll main area back to top when switching sections
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Click on a sub-item: switch to its parent section then scroll to anchor
  const handleSubItemClick = (secaoPedida: string, ancoraPedida: string) => {
    const { pagina: sectionId, ancora } = destinoAtual(secaoPedida, ancoraPedida);
    const anchorId = ancora ?? ancoraPedida;
    setMobileSidebarOpen(false);
    // Subitem que é uma página inteira (o id é o da própria página): abre do topo, sem âncora.
    if (anchorId === sectionId) {
      setActiveSection(sectionId);
      setPendingAnchor(null);
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      return;
    }
    if (activeSection !== sectionId) {
      // Section needs to switch first; scroll happens via useEffect
      setActiveSection(sectionId);
      setPendingAnchor(anchorId);
    } else {
      // Already on the right section: the page may need to show the part first (Header global), so the scroll
      // also goes through the pending anchor.
      setPendingAnchor(anchorId);
    }
  };

  const navigateTo = (idPedido: string, ancoraPedida?: string) => {
    const { pagina: id, ancora: anchor } = destinoAtual(idPedido, ancoraPedida);
    // A página pode ser um item do menu ou um subitem que é página inteira (Header global, Hero…).
    const ehPaginaDoSubitem = (i: NavItem) => !!i.items?.some(s => s.id === id && s.sectionId === id);
    const owner = navGroups.find(g => g.items.some(i => i.id === id || ehPaginaDoSubitem(i)));
    const target = owner?.items.find(i => i.id === id) ?? owner?.items.find(ehPaginaDoSubitem);
    setOpenGroups(owner && owner.items.length > 1 ? { [owner.group]: true } : {});
    setSidebarExpanded(target?.items ? { [target.id]: true } : {});
    setActiveSection(id);
    setPendingAnchor(anchor ?? null);
    setMobileSidebarOpen(false);
    if (!anchor) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Trilha do topo. A marca: a página inicial do DS (Ctrl/Cmd + clique abre em outra aba, como um link comum).
  // A página atual: volta ao topo dela. Nos dois casos o foco vai para o começo do conteúdo, para o teclado e o
  // leitor de tela continuarem dali.
  const conteudoRef = useRef<HTMLDivElement>(null);
  const focarConteudo = () => setTimeout(() => conteudoRef.current?.focus({ preventScroll: true }), 0);
  // Página inicial do DS, pelo logo do cabeçalho e pela marca da trilha: a mesma navegação do menu lateral (navigateTo,
  // que troca a página, fecha a gaveta do celular e marca o item "Início"), volta ao topo e põe o foco no começo do
  // conteúdo. São links de verdade (href da raiz do site): Ctrl/Cmd + clique, clique do meio e Shift abrem como um
  // link comum, em outra aba ou janela.
  const irParaInicio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateTo("overview");
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    focarConteudo();
  };
  const irAoTopo = () => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    focarConteudo();
  };

  // Links entre páginas (ex.: "Ver em Cards"): os showcases pedem a navegação por evento
  useEffect(() => {
    const ouvir = (e: Event) => {
      const d = (e as CustomEvent<{ secao: string; ancora?: string }>).detail;
      if (d?.secao) navigateTo(d.secao, d.ancora);
    };
    window.addEventListener("ds:navegar", ouvir);
    return () => window.removeEventListener("ds:navegar", ouvir);
  });

  const currentContent =
    activeSection === "get-started"
      ? <GetStartedShowcase onNavigate={navigateTo} />
      : activeSection === "principles"
      ? <PrinciplesShowcase onNavigate={navigateTo} />
      : activeSection === "develop"
      ? <DevelopShowcase onNavigate={navigateTo} />
      : activeSection === "overview"
        ? <HomeShowcase onNavigate={navigateTo} />
      : activeSection === "header-global"
        ? <HeaderGlobalShowcase ancora={pendingAnchor} />
        : sectionComponents[activeSection];
  const currentLabel = tl(sectionLabels[activeSection]);

  return (
    <div className="min-h-screen bg-graphite-50 dark:bg-background flex flex-col">
      {/* Estrutura igual à do DS Dani Moscatelli: o fundo da página e a faixa da
          trilha ficam no cinza da página (--graphite-50, #F6F6F7; no DM, o --background #EDF0F5), com os cards brancos
          por cima. O --background da FindLook continua branco (é o fundo dos campos e dos botões de contorno). */}
      {/* ── TOP NAV ── */}
      <header className="fixed top-0 inset-x-0 z-40 h-16 bg-card/80 backdrop-blur-xl border-b border-border flex items-center px-4 gap-3" style={{ boxShadow: "var(--shadow-sm)" }}>
        {/* Menu toggle: collapses the sidebar on desktop, opens the drawer on mobile */}
        <button
          type="button"
          className="lg:hidden h-9 w-9 rounded-sm flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors shrink-0"
          onClick={() => setMobileSidebarOpen(v => !v)}
          aria-label={t("Toggle menu", "Abrir/fechar menu")}
          title={t("Toggle menu", "Abrir/fechar menu")}
        >
          <svg style={{ height: "18px", width: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
        </button>

        {/* Logo + wordmark */}
        <style>{`
          @keyframes ds-shimmer {
            from { background-position: 0% 50%; }
            to   { background-position: 200% 50%; }
          }
          .ds-wordmark { color: var(--graphite-950); }
          .dark .ds-wordmark { color: #ffffff; }
          .ds-shimmer {
            display: inline-block;
            line-height: 1.4;
            padding-bottom: 0.12em;
            background-image: linear-gradient(
              90deg,
              #888896 0%,
              #B3B3BC 25%,
              #D4D4D9 50%,
              #B3B3BC 75%,
              #888896 100%
            );
            background-size: 200% 100%;
            background-repeat: repeat-x;
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            animation: ds-shimmer 5.5s linear infinite;
          }
          html:not(.dark) .ds-shimmer {
            background-image: linear-gradient(90deg, #696977 0%, #696977 30%, var(--primary) 50%, #696977 70%, #696977 100%);
          }
          @media (prefers-reduced-motion: reduce) { .ds-shimmer { animation: none; } }
          /* Busca e menu (30/11/2026): a seção aberta por âncora para abaixo do cabeçalho e da trilha fixos (como o scroll-mt-32 das seções novas) */
          main section[id] { scroll-margin-top: 8rem; }
        `}</style>
        {/* Logo do cabeçalho: link para a página inicial do DS (a mesma navegação da marca da trilha). 44 px de altura para o
            toque, sem mudar o cabeçalho (64 px); anel de foco do DS. */}
        <a
          href={import.meta.env.BASE_URL}
          onClick={irParaInicio}
          aria-label={t("FindLook Design System, página inicial", "FindLook Design System, página inicial")}
          className="flex min-h-11 items-center gap-2 min-w-0 text-left rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
        >
          <img src={logoSimbolo} alt="" className="h-[34px] w-auto object-contain shrink-0" />
          {/* Celular: abaixo de 640 px, só o símbolo, como no DS Dani Moscatelli;
              o nome e "| Design System" aparecem a partir de 640 px (não encostam na busca em nenhuma largura). */}
          <div className="hidden sm:flex items-center gap-0">
            <span
              className="ds-wordmark text-subtitle font-extrabold tracking-[-0.03em] whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Find<span className="text-primary">Look</span>
            </span>
            <span
              className="mx-2 text-body-lg font-light hidden sm:inline"
              style={{ color: "#888896", opacity: 0.4 }}
            >
              |
            </span>
            {/* O .ds-shimmer define display: inline-block e venceria o "hidden"; o invólucro esconde no celular. */}
            <span className="hidden sm:inline">
              <span
                className="text-body-lg font-normal tracking-tight whitespace-nowrap ds-shimmer"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Design System
              </span>
            </span>
          </div>
        </a>

        <div className="flex-1" />

        {/* Global search */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label={t("Search the design system", "Buscar no design system")}
          className="hidden md:flex items-center gap-2 h-7 px-3 rounded-sm border border-border bg-background/60 text-muted-foreground text-label hover:border-[var(--border-strong)] hover:bg-background transition-colors"
        >
          <Search className="h-3 w-3" />
          <span>{t("Search", "Buscar")}</span>
          <kbd className="ml-1 px-1 py-1 text-caption rounded-sm bg-muted font-medium border border-border tracking-wide">⌘K</kbd>
        </button>


        {/* Tema: o AlternadorCompacto do DS, o mesmo desenho do seletor feito à mão antes */}
        <AlternadorCompacto
          aria-label={t("Theme", "Tema")}
          value={dark ? "escuro" : "claro"}
          onValueChange={(v) => setDark(v === "escuro")}
          rotuloVisivel="sm"
          options={[
            { value: "claro", label: t("Light", "Claro"), icon: <Sun /> },
            { value: "escuro", label: t("Dark", "Escuro"), icon: <Moon /> },
          ]}
        />
      </header>

      <div className="flex flex-1 pt-16">
        {/* ── SIDEBAR ── */}
        <>
          {/* Mobile overlay */}
          {mobileSidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-foreground/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
          )}

          <aside
            id="ds-menu-lateral"
            className={`fixed top-16 bottom-0 z-40 w-60 ${collapsed ? "lg:w-16" : ""} border-r border-border bg-sidebar flex flex-col transition-[transform,width] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none
              ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
          >
            <div className={`hidden lg:flex h-12 shrink-0 items-center px-3 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}>
              <button
                type="button"
                onClick={() => setMenuRecolhido(!menuRecolhido)}
                aria-expanded={!collapsed}
                aria-controls="ds-menu-lateral"
                aria-label={collapsed ? t("Expand menu", "Expandir menu") : t("Collapse menu", "Recolher menu")}
                title={collapsed ? t("Expand menu", "Expandir menu") : undefined}
                className={`flex items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${collapsed ? "" : "w-full pr-2"}`}
              >
                <span className="h-9 w-9 flex items-center justify-center shrink-0">
                  <svg aria-hidden style={{ height: "18px", width: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
                </span>
                <span aria-hidden className={`text-label leading-4 font-medium uppercase tracking-wider whitespace-nowrap ${collapsed ? "lg:hidden" : ""}`}>{t("Menu", "Menu")}</span>
              </button>
            </div>
            {/* Celular (30/11/2026): abaixo de 768 px o cabeçalho não tem espaço para a busca; ela abre do topo do menu */}
            <div className="md:hidden shrink-0 px-3 pt-4">
              <Button
                variant="secondary"
                aria-label={t("Search the design system", "Buscar no design system")}
                className="w-full justify-start font-medium text-muted-foreground"
                onClick={() => { setMobileSidebarOpen(false); setSearchOpen(true); }}
              >
                <Search aria-hidden />
                {t("Search", "Buscar")}
              </Button>
            </div>
            <div className={`flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 ${collapsed ? "lg:px-2" : ""}`}>
              {navGroups.map(group => {
                const single = group.items.length === 1;
                const GroupIcon = groupIcons[group.group] ?? Layers;
                const groupOpen = !!openGroups[group.group];
                const groupActive = group.items.some(i => i.id === activeSection || i.items?.some(s => s.sectionId === activeSection));
                const renderItem = (item: NavItem, label: string, nested: boolean) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id || !!item.items?.some(s => s.id === s.sectionId && s.sectionId === activeSection && s.id !== item.id);
                  const isExpanded = sidebarExpanded[item.id];
                  return (
                    <div key={item.id}>
                      <button
                        onClick={() => handleParentClick(item.id)}
                        title={collapsed ? tl(label) : undefined}
                        aria-label={tl(label)}
                        aria-expanded={item.items ? !!isExpanded : undefined}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-body-sm font-medium transition-all duration-150 mb-1
                          ${collapsed ? "lg:justify-center lg:px-0" : ""}
                          ${isActive ? "bg-[var(--primary-suave)] text-primary-text" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className={`whitespace-nowrap truncate ${collapsed ? "lg:hidden" : ""}`}>{tl(label)}</span>
                        </span>
                        {item.items && (
                          <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${isExpanded ? "rotate-90" : ""} ${collapsed ? "lg:hidden" : ""}`} />
                        )}
                      </button>

                      {item.items && isExpanded && (
                        <div className={`mb-1 space-y-1 ${nested ? "ml-9" : "ml-3 pl-2 border-l border-border"} ${collapsed ? "lg:hidden" : ""}`}>
                          {item.items.map(sub => {
                            const isSubActive =
                              activeSection === sub.sectionId &&
                              (pendingAnchor === sub.id || (!pendingAnchor && (sub.id === item.id || sub.id === sub.sectionId)));
                            return (
                              <button
                                key={sub.id}
                                onClick={() => handleSubItemClick(sub.sectionId, sub.id)}
                                className={`w-full text-left px-3 py-1 rounded-sm text-body-sm transition-colors
                                  ${isSubActive
                                    ? "text-primary-text font-medium bg-[var(--primary-suave)]"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent font-normal"
                                  }`}
                              >
                                {tl(sub.label)}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                };

                if (single) {
                  return <div key={group.group} className="mb-1">{renderItem(group.items[0], group.group, false)}</div>;
                }

                return (
                  <div key={group.group} className="mb-1">
                    <button
                      onClick={() => {
                        // Recolhido: o grupo expande o menu (empurrando o conteúdo) e abre.
                        if (collapsed && window.matchMedia("(min-width: 1024px)").matches) {
                          setMenuRecolhido(false);
                          setOpenGroups({ [group.group]: true });
                          setSidebarExpanded({});
                          return;
                        }
                        setOpenGroups(prev => ({ [group.group]: !prev[group.group] }));
                        setSidebarExpanded({});
                      }}
                      title={collapsed ? tl(group.group) : undefined}
                      aria-label={tl(group.group)}
                      aria-expanded={groupOpen}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-body-sm font-medium transition-all duration-150 mb-1
                        ${collapsed ? "lg:justify-center lg:px-0" : ""}
                        ${groupActive && !groupOpen ? "bg-[var(--primary-suave)] text-primary-text" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <GroupIcon className="h-4 w-4 shrink-0" />
                        <span className={`whitespace-nowrap truncate ${collapsed ? "lg:hidden" : ""}`}>{tl(group.group)}</span>
                      </span>
                      <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${groupOpen ? "rotate-90" : ""} ${collapsed ? "lg:hidden" : ""}`} />
                    </button>
                    {groupOpen && (
                      <div className={`ml-3 pl-2 border-l border-border ${collapsed ? "lg:hidden" : ""}`}>
                        {group.items.map(item => renderItem(item, item.label, true))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </aside>
        </>

        {/* ── MAIN CONTENT ── */}
        {/* O conteúdo acompanha a largura do menu: expandido, o menu empurra o conteúdo (nunca o cobre). */}
        <main className={`flex-1 ${collapsed ? "lg:ml-16" : "lg:ml-60"} min-w-0 flex flex-col transition-[margin] duration-[var(--duration-normal)] ease-[var(--ease-snappy)] motion-reduce:transition-none`}>
          {/* Section header bar */}
          <div className="sticky top-16 z-20 bg-graphite-50 dark:bg-background border-b border-border px-6 md:px-10 py-3 toque:py-0">
            {/* Trilha do topo: a marca leva à página inicial do DS e a página atual volta ao topo dela. Peças do
                Breadcrumb do DS; no toque, cada item tem 44 px de altura e a faixa mantém a mesma altura. */}
            <Breadcrumb className="max-w-5xl mx-auto w-full">
              <BreadcrumbList className="flex-nowrap">
                <BreadcrumbItem className="shrink-0">
                  <BreadcrumbLink asChild>
                    <a href={import.meta.env.BASE_URL} onClick={irParaInicio} className="inline-flex items-center gap-1 hover:underline underline-offset-4 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0">
                      <img src={logoSimbolo} alt="" className="h-4 w-auto object-contain" />
                      FindLook
                    </a>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbLink asChild>
                    <button type="button" aria-current="page" onClick={irAoTopo} title={t("Voltar ao topo desta página", "Voltar ao topo desta página")} className="min-w-0 max-w-full font-medium text-foreground hover:underline underline-offset-4 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0">
                      <span className="block truncate">{currentLabel}</span>
                    </button>
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="px-6 md:px-10 py-10 w-full flex-1">
            <div ref={conteudoRef} tabIndex={-1} className="max-w-5xl mx-auto w-full outline-none">
              {currentContent}
            </div>
          </div>

          <footer className="relative z-10 border-t border-border px-6 md:px-10 py-6">
            <div className="max-w-5xl mx-auto flex items-center justify-center text-center">
              <p className="text-body-sm leading-relaxed text-muted-foreground">
                © 2026{" "}
                <a
                  href="https://www.danimoscatelli.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-text hover:decoration-primary"
                >
                  Dani Moscatelli <span aria-hidden className="mx-1 text-muted-foreground/60">•</span> Experience Design Studio
                </a>
                . Todos os direitos reservados.
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Busca do site (30/11/2026): mesma busca nos dois DS, em BuscaDoSite.tsx (janela e paleta de comandos do DS) */}
      <BuscaDoSite
        aberta={searchOpen}
        aoMudar={setSearchOpen}
        menu={navGroups}
        tl={tl}
        ptLabels={ptLabels}
        aoEscolher={(secao, ancora) => navigateTo(secao, ancora)}
      />

      {/* ── DARK MODE BG EFFECT ── */}
      {dark && (
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
          <div
            className="absolute top-0 right-1/4 w-[600px] h-[400px] rounded-full opacity-[0.03]"
            style={{ background: "var(--primary)", filter: "blur(80px)" }}
          />
          <div
            className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full opacity-[0.02]"
            style={{ background: "var(--graphite-400)", filter: "blur(100px)" }}
          />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
      <Toaster />
    </I18nProvider>
  );
}
