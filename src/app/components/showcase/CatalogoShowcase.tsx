import React, { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useI18n } from "../../i18n";
import { PageHeader } from "./GetStartedShowcase";
import { navegarPara } from "./shared/VejaEm";
import { Input } from "../ui/input";

/* Catálogo de todos os componentes de ui/: para que servem, como importar e onde ver a demonstração.
   A lista é filtrada pelos arquivos que existem de fato neste DS (import.meta.glob). */

const arquivos = Object.keys(import.meta.glob("../ui/*.{ts,tsx}")).map(k => k.replace("../ui/", "").replace(/\.(tsx|ts)$/, ""));

type Item = { nome: string; en: string; pt: string; pagina?: { secao: string; ancora?: string; rotulo: [string, string] } };

const P = {
  form: { secao: "buttons", rotulo: ["Botões", "Botões"] as [string, string] },
  feedback: { secao: "feedback", rotulo: ["Feedback", "Feedback"] as [string, string] },
  rotulos: { secao: "badges", rotulo: ["Rótulos", "Rótulos"] as [string, string] },
  overlays: { secao: "overlays", rotulo: ["Sobreposições", "Sobreposições"] as [string, string] },
  cabecalho: { secao: "cabecalho-interno", rotulo: ["Cabeçalho interno", "Cabeçalho interno"] as [string, string] },
  areaLogada: { secao: "menu-lateral", rotulo: ["Menu lateral", "Menu lateral"] as [string, string] },
  cards: { secao: "cards", rotulo: ["Cards", "Cards"] as [string, string] },
  dados: { secao: "data", rotulo: ["Exibição de dados", "Exibição de dados"] as [string, string] },
  icones: { secao: "icons", rotulo: ["Icons", "Ícones"] as [string, string] },
  movimento: { secao: "motion", rotulo: ["Motion", "Movimento"] as [string, string] },
  fundos: { secao: "backgrounds", rotulo: ["Backgrounds", "Fundos"] as [string, string] },
  templates: { secao: "templates", rotulo: ["Templates", "Templates"] as [string, string] },
  estados: { secao: "states", rotulo: ["Information states", "Estados de informação"] as [string, string] },
  fundamentos: { secao: "colors", rotulo: ["Foundation", "Fundamentos"] as [string, string] },
  linha: { secao: "timeline", rotulo: ["Timeline", "Linha do tempo"] as [string, string] },
  etapas: { secao: "stepper", rotulo: ["Etapas (Stepper)", "Etapas (Stepper)"] as [string, string] },
  upload: { secao: "upload", rotulo: ["Upload", "Upload"] as [string, string] },
  janelas: { secao: "sobreposicoes", rotulo: ["Janelas e folhas", "Janelas e folhas"] as [string, string] },
  painel: { secao: "sidepanel", rotulo: ["Side panel", "Painel lateral"] as [string, string] },
  site: { secao: "site", rotulo: ["Site frame", "Moldura do site"] as [string, string] },
  produto: { secao: "produto", rotulo: ["Product patterns", "Padrões do produto"] as [string, string] },
};
const produto = (ancora: string) => ({ ...P.produto, ancora });

const itens: Item[] = [
  { nome: "accordion", en: "Expandable sections with a title; one or several open at a time.", pt: "Seções que abrem e fecham pelo título; uma ou várias abertas ao mesmo tempo.", pagina: P.overlays },
  { nome: "alert-dialog", en: "Confirmation dialog for important or destructive actions; requires an answer.", pt: "Diálogo de confirmação para ações importantes ou destrutivas; exige uma resposta.", pagina: P.overlays },
  { nome: "alert", en: "Inline message with icon, title and text, in success, info, warning and error variants; accordion with “Learn more” only for long errors; links in the colour of the alert.", pt: "Mensagem no meio da página com ícone, título e texto, nas variantes sucesso, informação, aviso e erro; acordeão com “Saiba mais” só para erros longos; links na cor do alerta.", pagina: P.feedback },
  { nome: "aspect-ratio", en: "Keeps an image or video in a fixed proportion (for example 4:5).", pt: "Mantém imagem ou vídeo numa proporção fixa (por exemplo 4:5)." },
  { nome: "avatar-circles", en: "Row of overlapping avatars with a counter.", pt: "Fileira de avatares sobrepostos com contador.", pagina: P.rotulos },
  { nome: "avatar", en: "Photo or initials of a person or store.", pt: "Foto ou iniciais de uma pessoa ou loja.", pagina: P.rotulos },
  { nome: "badge", en: "Counter: numbers in tabs and lists, neutral (variant=\"secondary\"). Not a tag.", pt: "Contador: números em abas e listas, neutro (variant=\"secondary\"). Não é etiqueta.", pagina: { ...P.rotulos, ancora: "badge-contador" } },
  { nome: "etiqueta", en: "The tag types: EtiquetaComMarcador (opening of a page, highlight over a photo), EtiquetaDeSecao (above a section title) and EtiquetaDeTema (area, segment, subject).", pt: "Os tipos de etiqueta: EtiquetaComMarcador (abertura de página, destaque sobre foto), EtiquetaDeSecao (acima do título de seção) e EtiquetaDeTema (área, segmento, assunto).", pagina: { ...P.rotulos, ancora: "etiquetas" } },
  { nome: "barra-fixa-celular", en: "Phone fixed action bar (56 px pill) that opens a drawer.", pt: "Barra de ação fixa do celular (pílula de 56 px) que abre uma gaveta.", pagina: produto("produto-busca") },
  { nome: "botao-whatsapp", en: "Floating WhatsApp button with a ready message and the notice beside it, AvisoDoWhatsApp (same API as the Dani Moscatelli DS).", pt: "Botão flutuante do WhatsApp com mensagem pronta e o aviso ao lado dele, AvisoDoWhatsApp (mesma API do DS Dani Moscatelli).", pagina: { ...P.site, ancora: "site-botao-whatsapp" } },
  { nome: "breadcrumb", en: "Trail with the pages above the current one, only on pages reached from another page (Trilha: never repeats the title, long middle items cut, arrow and page above below 1280 px).", pt: "Trilha com as páginas acima da atual, só em páginas abertas a partir de outra (Trilha: nunca repete o título, itens longos do meio cortados, seta e página de cima abaixo de 1280 px).", pagina: P.overlays },
  { nome: "busca-pecas", en: "Hero search box (description, photo, item condition) and the phone search drawer.", pt: "Caixa de busca do hero (descrição, foto, condição da peça) e a gaveta de busca do celular.", pagina: produto("produto-busca") },
  { nome: "button", en: "Action button: 40 px, variants primary (default), secondary with an outline (\"outline\" is an alias of the same button), ghost, link and destructive.", pt: "Botão de ação: 40 px, variantes principal (default), secundário de contorno (secondary; \"outline\" é apelido do mesmo botão), ghost, link e destrutivo.", pagina: P.form },
  { nome: "cadastro-lojista", en: "Store registration: “Shall we present your store?” drawer, step frame and layout, action bar and review blocks.", pt: "Cadastro do lojista: gaveta “Vamos apresentar sua loja?”, moldura e layout das etapas, barra de ações e blocos de revisão.", pagina: produto("produto-cadastro") },
  { nome: "calendar", en: "Month calendar to pick a date or a range.", pt: "Calendário mensal para escolher uma data ou um intervalo." },
  { nome: "card-de-depoimento", en: "Card de depoimento: aspas, divisor e a pessoa embaixo (neste DS: perfil, loja e nota).", pt: "Card de depoimento: aspas, divisor e a pessoa embaixo (neste DS: perfil, loja e nota).", pagina: { ...P.site, ancora: "site-depoimentos" } },
  { nome: "card-de-resultado", en: "Result card: the result of one question (header, summary in a CardIndicador, bars with the top answer highlighted, notes and See numbers) and the summary on its own.", pt: "Card de resultado: o resultado de uma pergunta (cabeçalho, resumo num CardIndicador, barras com a mais escolhida em destaque, notas e Ver números) e o resumo sozinho.", pagina: { secao: "graficos", rotulo: ["Charts", "Gráficos"], ancora: "card-de-resultado" } },
  { nome: "card", en: "Base card with header, content and footer.", pt: "Card base com cabeçalho, conteúdo e rodapé.", pagina: P.cards },
  { nome: "card-loja", en: "Store card (name, style · neighborhood, action) and store list item for the map.", pt: "Card de loja (nome, estilo · bairro, ação) e item da lista de lojas do mapa.", pagina: produto("produto-loja-mapa") },
  { nome: "carousel", en: "Horizontal list that slides, with previous and next buttons.", pt: "Lista horizontal que desliza, com botões de anterior e próximo." },
  { nome: "chip-de-estado", en: "Status tag: the state of an item, always with an icon; \"novo\" is the only filled one.", pt: "Etiqueta de estado: o estado de um item, sempre com ícone; \"novo\" é a única preenchida.", pagina: { ...P.rotulos, ancora: "etiqueta-de-estado" } },
  { nome: "chart", en: "Wrapper for Recharts charts with DS colors and tooltip.", pt: "Base para gráficos (Recharts) com as cores e a dica do DS.", pagina: P.dados },
  { nome: "checkbox", en: "Checkbox for independent choices.", pt: "Caixa de seleção para escolhas independentes.", pagina: P.form },
  { nome: "collapsible", en: "Shows and hides a block of content.", pt: "Mostra e esconde um bloco de conteúdo." },
  { nome: "command", en: "Command palette with search (Ctrl+K).", pt: "Paleta de comandos com busca (Ctrl+K).", pagina: P.templates },
  { nome: "context-menu", en: "Menu opened with the right button.", pt: "Menu aberto com o botão direito." },
  { nome: "contrast", en: "Helpers to compute contrast between colors.", pt: "Funções para calcular o contraste entre cores.", pagina: P.cards },
  { nome: "dialog", en: "Modal window for focused tasks.", pt: "Janela modal para tarefas que pedem foco.", pagina: P.overlays },
  { nome: "doodle-texture", en: "Brand texture used as a background.", pt: "Textura da marca usada como fundo.", pagina: P.fundos },
  { nome: "drawer", en: "Panel that slides up from the bottom (mobile).", pt: "Painel que sobe da parte de baixo da tela (celular)." },
  { nome: "dropdown-menu", en: "Menu of actions opened by a button.", pt: "Menu de ações aberto por um botão.", pagina: P.overlays },
  { nome: "faixa-parceiros", en: "Partners logo strip with “Your store here” invitations, pause button and reduced motion.", pt: "Faixa de logos de parceiros com convites “Sua loja aqui”, botão pausar e menos movimento.", pagina: produto("produto-loja-mapa") },
  { nome: "fashion-icons", en: "Fashion icons (garments) that Lucide does not have.", pt: "Ícones de moda (peças) que o Lucide não tem.", pagina: P.icones },
  { nome: "form", en: "Form helpers (react-hook-form) with label, message and errors.", pt: "Base de formulário (react-hook-form) com rótulo, mensagem e erros." },
  { nome: "graficos", en: "Charts from the market intelligence: donut, horizontal bars (simple or stacked) and choropleth map.", pt: "Gráficos da Central de Inteligência: rosca, barras horizontais (simples ou empilhadas) e mapa coroplético.", pagina: P.dados },
  { nome: "graficos-catalogo", en: "Full chart catalog: grouped and stacked bars, lollipop, stacked area, streamgraph, timeline, calendar heat map, candlestick, pie, waffle, pyramid, scatter, correlation matrix, radar, parallel coordinates, Sankey, network, histogram, box plot, violin, density, and schematic point and bubble maps.", pt: "Catálogo completo de gráficos: barras agrupadas e empilhadas, pirulito, área empilhada, streamgraph, linha do tempo, calendário de calor, velas, pizza, waffle, pirâmide, dispersão, matriz de correlação, radar, coordenadas paralelas, sankey, rede, histograma, box plot, violino, densidade e mapas esquemáticos de pontos e de bolhas.", pagina: { secao: "graficos", rotulo: ["Charts", "Gráficos"] } },
  { nome: "graficos-inteligencia", en: "Charts: donut, ranked bars, regional heat map, dumbbell, lines, slope, treemap, 100% bars, bubbles, matrix heat map, bump chart, funnel and the discovery card.", pt: "Gráficos: rosca, barras ordenadas, mapa de calor por região, halteres, linhas, inclinação, mosaico, barras 100%, bolhas, mapa de calor em matriz, ranking, funil e o card de descoberta.", pagina: { secao: "graficos", rotulo: ["Charts", "Gráficos"] } },
  { nome: "glass-card", en: "Glass card in the approved finishes.", pt: "Card de vidro nos acabamentos aprovados.", pagina: P.cards },
  { nome: "heading", en: "Title with the highlighted word in the brand color.", pt: "Título com a palavra de destaque na cor da marca.", pagina: P.fundamentos },
  { nome: "hover-card", en: "Preview card that opens when hovering a link.", pt: "Card de prévia que abre ao passar o mouse num link." },
  { nome: "icones-complementares", en: "Simple signs drawn in the DS in the Lucide stroke, such as the exclamation mark alone (ExclamationMark).", pt: "Sinais simples desenhados no DS no traço da Lucide, como o ponto de exclamação sozinho (ExclamationMark).", pagina: P.icones },
  { nome: "icones-preservados", en: "Brand icons kept as files (for example social networks).", pt: "Ícones de marcas guardados como arquivo (por exemplo redes sociais).", pagina: P.icones },
  { nome: "input-otp", en: "Field for verification codes, one box per digit.", pt: "Campo de código de verificação, uma caixa por dígito." },
  { nome: "input", en: "Text field: 40 px, visible border and focus ring.", pt: "Campo de texto: 40 px, borda visível e anel de foco.", pagina: P.form },
  { nome: "label", en: "Field label linked to the field.", pt: "Rótulo de campo, ligado ao campo." },
  { nome: "link-de-rede-social", en: "White pill link to a social network: brand icon in its official colour, text and soft shadow; group centred.", pt: "Link em pílula branca para uma rede social: ícone da marca na cor oficial, texto e sombra suave; grupo centralizado.", pagina: { ...P.site, ancora: "site-redes-sociais" } },
  { nome: "lucide-catalogo", en: "Searchable list of Lucide icons.", pt: "Lista pesquisável dos ícones Lucide.", pagina: P.icones },
  { nome: "luzes-difusas", en: "Soft animated lights for dark backgrounds.", pt: "Luzes suaves e animadas para fundos escuros.", pagina: P.cards },
  { nome: "mapa-lojas", en: "Stores map block (map slot + list), illustrative map and the “Is your store not on the map?” invitation.", pt: "Bloco do mapa de lojas (slot do mapa + lista), mapa ilustrativo e o convite “Sua loja não está no mapa?”.", pagina: produto("produto-loja-mapa") },
  { nome: "mais-acoes", en: "More actions: the button with the three dots that opens the window of the page actions, in the style of the search.", pt: "Mais ações: o botão com os três pontinhos que abre a janela de ações da página, no estilo da busca.", pagina: { secao: "buttons", ancora: "mais-acoes", rotulo: ["Buttons", "Botões"] } },
  { nome: "menubar", en: "Horizontal menu bar, like desktop apps.", pt: "Barra de menus horizontal, como em programas de computador." },
  { nome: "navigation-menu", en: "Site navigation with submenus.", pt: "Navegação de site com submenus." },
  { nome: "pagination", en: "Page navigation with active page in the primary color.", pt: "Navegação entre páginas, com a ativa na cor primária.", pagina: P.overlays },
  { nome: "painel-cabecalho", en: "Cabeçalho das telas do painel: trilha, pré-título, título, descrição, até duas ações com \"Mais ações\" e as abas sublinhadas (AbasDaPagina); barra de ações flutuante no celular e no tablet. Também o seletor de período, o botão dividido e o aviso promocional.", pt: "Cabeçalho das telas do painel: trilha, pré-título, título, descrição, até duas ações com \"Mais ações\" e as abas sublinhadas (AbasDaPagina); barra de ações flutuante no celular e no tablet. Também o seletor de período, o botão dividido e o aviso promocional.", pagina: P.cabecalho },
  { nome: "painel-dados", en: "Indicadores do painel: card de KPI, gráfico, anel de pontuação e checklist. CardComCabecalho: card com cabeçalho de ícone, separado do conteúdo pelo DivisorSuave.", pt: "Indicadores do painel: card de KPI, gráfico, anel de pontuação e checklist. CardComCabecalho: card com cabeçalho de ícone, separado do conteúdo pelo DivisorSuave.", pagina: P.dados },
  { nome: "painel-produtos", en: "Tabela de produtos com abas, ações em lote e desempenho. Abas também no estilo da página.", pt: "Tabela de produtos com abas, ações em lote e desempenho. Abas também no estilo da página.", pagina: P.dados },
  { nome: "painel-shell", en: "Moldura do painel: seletor de loja, menu lateral recolhível (só ícones), busca, notificações e conta.", pt: "Moldura do painel: seletor de loja, menu lateral recolhível (só ícones), busca, notificações e conta.", pagina: P.areaLogada },
  { nome: "partner-card", en: "Invitation card with highlight, main action and secondary link.", pt: "Card de convite com destaque, ação principal e link secundário.", pagina: P.cards },
  { nome: "password-field", en: "Password with show/hide, strength and requirements.", pt: "Senha com mostrar/ocultar, força e requisitos.", pagina: P.form },
  { nome: "pilula-de-destaque", en: "Highlight pill that is not clickable (numbers, qualities): light grey, thin border, red Lucide icon; list centred.", pt: "Pílula de destaque que não é clicável (números, qualidades): cinza claro, borda fina, ícone Lucide vermelho; lista centralizada.", pagina: { ...P.site, ancora: "site-pilulas-destaque" } },
  { nome: "popover", en: "Floating panel anchored to a button.", pt: "Painel flutuante preso a um botão." },
  { nome: "product-card", en: "Item card with photo, price and condition.", pt: "Card de peça com foto, preço e condição.", pagina: P.cards },
  { nome: "progress", en: "Progress bar.", pt: "Barra de progresso.", pagina: P.feedback },
  { nome: "radio-group", en: "Single choice among a few options.", pt: "Escolha única entre poucas opções.", pagina: P.form },
  { nome: "resizable", en: "Panels with a handle to resize.", pt: "Painéis com alça para redimensionar." },
  { nome: "scroll-area", en: "Area with a styled scrollbar.", pt: "Área com barra de rolagem estilizada." },
  { nome: "segmented-control", en: "Segmented control to switch between options or views.", pt: "Controle segmentado para alternar opções ou visualizações.", pagina: P.form },
  { nome: "select", en: "Selection list in a 40 px field.", pt: "Lista de seleção em campo de 40 px.", pagina: P.form },
  { nome: "selo-secao", en: "Obsolete: draws the EtiquetaDeSecao. Use EtiquetaDeSecao.", pt: "Obsoleto: desenha a EtiquetaDeSecao. Use a EtiquetaDeSecao.", pagina: { ...P.rotulos, ancora: "etiqueta-de-secao" } },
  { nome: "selo", en: "Obsolete: draws the EtiquetaComMarcador. Use EtiquetaComMarcador.", pt: "Obsoleto: desenha a EtiquetaComMarcador. Use a EtiquetaComMarcador.", pagina: { ...P.rotulos, ancora: "etiqueta-com-marcador" } },
  { nome: "separator", en: "Horizontal or vertical divider line.", pt: "Linha divisória horizontal ou vertical." },
  { nome: "sheet", en: "Side panel over the content; traps focus and closes with Esc.", pt: "Painel lateral sobre o conteúdo; prende o foco e fecha com Esc.", pagina: P.overlays },
  { nome: "shine-border", en: "Light that travels around the border of a highlighted card.", pt: "Luz que dá a volta na borda de um card em destaque.", pagina: P.cards },
  { nome: "sobreposicao", en: "Quatro modelos de janela sobre a página: janela grande, tela cheia, painel lateral e folha inferior.", pt: "Quatro modelos de janela sobre a página: janela grande, tela cheia, painel lateral e folha inferior.", pagina: P.janelas },
  { nome: "side-panel", en: "Side form panel (contact, registration).", pt: "Painel lateral de formulário (contato, cadastro).", pagina: P.painel },
  { nome: "sidebar", en: "Collapsible side navigation for apps.", pt: "Navegação lateral recolhível para aplicativos." },
  { nome: "skeleton", en: "Loading placeholder in the shape of the content.", pt: "Espaço de carregamento no formato do conteúdo.", pagina: P.feedback },
  { nome: "slider", en: "Slider to choose a value or a range.", pt: "Controle deslizante para escolher um valor ou intervalo.", pagina: P.cards },
  { nome: "sonner", en: "Toast notifications. Mount <Toaster /> once and call toast().", pt: "Notificações (toast). Monte <Toaster /> uma vez e chame toast().", pagina: P.feedback },
  { nome: "status-chip", en: "Information state chip: icon and text always together.", pt: "Selo de estado de informação: ícone e texto sempre juntos.", pagina: P.estados },
  { nome: "stepper", en: "Steps of a process with the current step.", pt: "Etapas de um processo, com a etapa atual.", pagina: P.etapas },
  { nome: "switch", en: "On/off switch with immediate effect.", pt: "Chave liga/desliga com efeito imediato.", pagina: P.form },
  { nome: "table", en: "Data table with header and rows.", pt: "Tabela de dados com cabeçalho e linhas.", pagina: P.dados },
  { nome: "tabs", en: "Tabs that switch content in the same place.", pt: "Abas que trocam o conteúdo no mesmo lugar.", pagina: P.feedback },
  { nome: "textarea", en: "Multi-line text field.", pt: "Campo de texto com várias linhas.", pagina: P.form },
  { nome: "timeline", en: "Steps in a vertical line, with marker and card.", pt: "Etapas numa linha vertical, com marcador e card.", pagina: P.linha },
  { nome: "toggle-group", en: "Group of toggle buttons.", pt: "Grupo de botões que ligam e desligam." },
  { nome: "toggle", en: "Button that stays pressed (on/off).", pt: "Botão que fica pressionado (liga/desliga)." },
  { nome: "tooltip", en: "Short hint on hover or focus.", pt: "Dica curta ao passar o mouse ou focar.", pagina: P.overlays },
  { nome: "upload", en: "Photo and file upload with preview and validation.", pt: "Envio de fotos e arquivos com prévia e validação.", pagina: P.upload },
  { nome: "voltar-ao-topo", en: "Round button that takes the person back to the top of the page.", pt: "Botão redondo que leva de volta ao topo da página.", pagina: P.templates },
  { nome: "use-mobile", en: "Hook that tells whether the screen is mobile size.", pt: "Hook que diz se a tela tem tamanho de celular." },
  { nome: "card-frente", en: "Card com luz (ícone, título, subtítulo na cor da marca, texto e temas) e a grade dele.", pt: "Card com luz (ícone, título, subtítulo na cor da marca, texto e temas) e a grade dele.", pagina: { ...P.site, ancora: "site-card-com-luz" } },
  { nome: "luz-do-cursor", en: "LuzDoCursor e useLuzDoCursor: a luz suave na cor da marca que segue o mouse dentro de qualquer card, com o contorno aceso.", pt: "LuzDoCursor e useLuzDoCursor: a luz suave na cor da marca que segue o mouse dentro de qualquer card, com o contorno aceso.", pagina: { ...P.site, ancora: "site-card-com-luz" } },
  { nome: "ligar-luz-do-cursor", en: "ligarLuzDoCursor(): o script pequeno da luz para páginas de HTML puro.", pt: "ligarLuzDoCursor(): o script pequeno da luz para páginas de HTML puro.", pagina: { ...P.site, ancora: "site-card-com-luz" } },
  { nome: "utils", en: "cn() helper to combine classes.", pt: "Função cn() para combinar classes." },
];

export function CatalogoShowcase() {
  const { t } = useI18n();
  const [busca, setBusca] = useState("");
  const lista = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return itens
      .filter(i => arquivos.includes(i.nome))
      .filter(i => !termo || i.nome.includes(termo) || t(i.en, i.pt).replace(/\u00A0/g, " ").toLowerCase().includes(termo));
  }, [busca, t]);
  const semPagina = itens.filter(i => arquivos.includes(i.nome) && !i.pagina).length;
  const total = itens.filter(i => arquivos.includes(i.nome)).length;

  return (
    <div className="space-y-10 min-w-0">
      <PageHeader
        eyebrow={t("Components", "Componentes")}
        title={t("Component **catalog**", "Catálogo de **componentes**")}
        description={t(`All ${total} files in ui/: what each one does, how to import it and where to see it working. ${semPagina} still have no demonstration page and are marked as such.`, `Todos os ${total} arquivos de ui/: o que cada um faz, como importar e onde ver funcionando. ${semPagina} ainda não têm página de demonstração e aparecem marcados assim.`)}
      />

      <section id="catalogo-lista" className="scroll-mt-32 space-y-4">
        <div className="relative max-w-md">
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <label htmlFor="catalogo-busca" className="sr-only">{t("Search components", "Buscar componentes")}</label>
          <Input id="catalogo-busca" value={busca} onChange={e => setBusca(e.target.value)} placeholder={t("Search by name or purpose", "Buscar por nome ou uso")} className="pl-9" />
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="hidden grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)_minmax(0,0.9fr)] border-b border-border bg-muted/30 px-5 py-3 text-label font-semibold uppercase tracking-wider text-muted-foreground md:grid">
            <span>{t("Component", "Componente")}</span><span>{t("What it does", "Para que serve")}</span><span>{t("Where to see", "Onde ver")}</span>
          </div>
          {lista.map((i, n) => (
            <div key={i.nome} className={`grid grid-cols-1 gap-1 px-5 py-3 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)_minmax(0,0.9fr)] md:gap-4 ${n < lista.length - 1 ? "border-b border-border" : ""}`}>
              <div className="min-w-0">
                <p className="text-body font-semibold text-foreground">{i.nome}</p>
                <code className="block text-caption text-muted-foreground [overflow-wrap:anywhere]">ui/{i.nome}</code>
              </div>
              <p className="text-body-sm leading-relaxed text-muted-foreground">{t(i.en, i.pt)}</p>
              <div className="flex items-start">
                {i.pagina ? (
                  <button type="button" onClick={() => navegarPara(i.pagina!.secao, i.pagina!.ancora)} className="inline-flex items-center gap-1 rounded-sm text-body-sm font-semibold text-[var(--primary-text,var(--primary))] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    {t(i.pagina.rotulo[0], i.pagina.rotulo[1])} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="inline-flex h-6 items-center rounded-full border border-border bg-muted px-2 text-caption font-semibold text-muted-foreground">{t("Code only, no demo yet", "Só no código, sem demonstração")}</span>
                )}
              </div>
            </div>
          ))}
          {lista.length === 0 && <p className="px-5 py-6 text-body-sm text-muted-foreground">{t("No component matches this search.", "Nenhum componente com essa busca.")}</p>}
        </div>
      </section>
    </div>
  );
}
