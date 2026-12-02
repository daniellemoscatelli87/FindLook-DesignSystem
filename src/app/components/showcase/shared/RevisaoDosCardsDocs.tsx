import React from "react";
import { BarChart3, BookOpen, Check, Clock, Footprints, Gem, Layers, MapPin, Shirt, ShoppingBag, Sparkles, Store, Ticket, X } from "lucide-react";
import { useI18n } from "../../../i18n";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardMidia, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { AcoesDoCard } from "../../ui/acoes-do-card";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { CardIndicador, DivisorSuave, IconeComBase } from "../../ui/painel-dados";
import { MiniGrafico } from "../../ui/mini-grafico";
import { EsqueletoDoCard } from "../../ui/esqueleto-do-card";
import { CardDePromocao, type ProdutoDaPromocao } from "../../ui/card-de-promocao";
import { BarrasOrdenadas, GraficoDeRosca } from "../../ui/graficos-inteligencia";
import { SegmentedControl } from "../../ui/segmented-control";
import { PartnerCard } from "../../ui/partner-card";
import { cn } from "../../ui/utils";
import { SectionHeader } from "./SectionHeader";
import { Callout, DataTable, DoDont, Mono, display } from "./Guidance";

/*
 * Documentação da revisão dos cards: tipos, divisores, títulos, ícones, promoção, cards com gráfico, carregamento e
 * responsividade. O mesmo arquivo nos dois design systems; a marca escolhe os exemplos (estúdio ou FindLook). Os
 * exemplos são fictícios: nenhum nome de loja, preço ou dado real.
 */
export type Marca = "dm" | "fl";

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

function SeloCerto({ certo }: { certo: boolean }) {
  const { t } = useI18n();
  return (
    <Badge variant="outline" className={cn("mb-3 gap-1 px-2 py-1", certo ? "text-[var(--success-text,var(--success))]" : "text-[var(--error-text,var(--destructive))]")}>
      {certo ? <Check aria-hidden /> : <X aria-hidden />}
      {certo ? t("Do", "Faça") : t("Don't", "Não faça")}
    </Badge>
  );
}

function Codigo({ children }: { children: string }) {
  return (
    <pre className="overflow-hidden whitespace-pre-wrap break-words rounded-md border border-border bg-muted p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground">
      {children}
    </pre>
  );
}

/* ── Tipos de card ─────────────────────────────────────────────────────────────────────────────────────────────── */

/** Mapa da página: o que é tipo (cenário), modelo visual, estado, comportamento e animação. */
export function SecaoMapaDosCards({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const tipos = marca === "fl"
    ? "Informação, tarefa, indicador (com ou sem minigráfico), uso com limite, andamento de tarefa, convite, publicação, promoção, perfil da loja, peça, plano, dica, mostrar mais, faixa de benefícios."
    : t("Information, task, indicator (with or without a mini chart), invitation, publication, promotion, chart card.", "Informação, tarefa, indicador (com ou sem minigráfico), convite, publicação, promoção, card com gráfico.");
  return (
    <section id="card-mapa" className="scroll-mt-32">
      <SectionHeader
        title={t("How this page is organised", "Como esta página se organiza")}
        description={t(
          "Five questions, in this order. Each one has its own part of the page, so a rule is never mixed with an example of another kind.",
          "Cinco perguntas, nesta ordem. Cada uma tem a sua parte da página, para uma regra nunca se misturar com um exemplo de outro tipo.",
        )}
      />
      <DataTable
        head={[t("Question", "Pergunta"), t("Part", "Parte"), t("What you find there", "O que tem lá")]}
        rows={[
          [t("What is common to every card?", "O que vale para todo card?"), t("1. Foundations", "1. Fundamentos"), t("Anatomy, divider, title, icons, actions and information architecture.", "Anatomia, divisor, título, ícones, ações e arquitetura de informação.")],
          [t("What does it look like?", "Como ele se parece?"), t("2. Visual models", "2. Modelos visuais"), t("Solid (default) and glass: background, border, shadow and radius.", "Sólido (padrão) e vidro: fundo, borda, sombra e raio.")],
          [t("What is it for?", "Para que ele serve?"), t("3. Card types", "3. Tipos de card"), tipos],
          [t("What can happen to it?", "O que pode acontecer com ele?"), t("4. States", "4. Estados"), t("Resting, hover, focus, selected, loading and disabled.", "Parado, hover, foco, selecionado, carregando e desabilitado.")],
          [t("How does it adapt and move?", "Como ele se adapta e se move?"), t("5. Behaviours and 6. Animations", "5. Comportamentos e 6. Animações"), t("Orientation, same height, responsiveness, entry and hover.", "Orientação, mesma altura, responsividade, entrada e hover.")],
        ]}
      />
    </section>
  );
}

/* ── Divisor ─────────────────────────────────────────────────────────────────────────────────────────────────── */

export function SecaoDivisorDoCard() {
  const { t } = useI18n();
  return (
    <section id="card-divisor" className="scroll-mt-32">
      <SectionHeader
        title={t("The divider", "O divisor")}
        description={t(
          "Every divider inside a card is the soft divider: a 1 px line whose ends fade out before reaching the sides of the card. The edges stay open, so the line separates two parts without closing a box.",
          "Todo divisor dentro de um card é o divisor suave: uma linha de 1 px cujas pontas somem antes de chegar às laterais do card. As margens ficam vazadas, e a linha separa duas partes sem fechar uma caixa.",
        )}
      />
      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-2">
        <div className="min-w-0">
          <SeloCerto certo />
          <Card className="gap-0 border-border">
            <CardHeader className="pb-4">
              <CardTitle className={`${display} text-body font-semibold`}>{t("Soft divider", "Divisor suave")}</CardTitle>
              <CardDescription className="text-body-sm">{t("The line fades in the last ~18% of each side.", "A linha some nos últimos ~18% de cada lado.")}</CardDescription>
            </CardHeader>
            <CardContent>
              <AcoesDoCard><Button size="sm">{t("Continue", "Continuar")}</Button></AcoesDoCard>
            </CardContent>
          </Card>
        </div>
        <div className="min-w-0" data-cards-ignorar data-acao-ignorar>
          <SeloCerto certo={false} />
          <Card className="gap-0 border-border">
            <CardHeader className="pb-4">
              <CardTitle className={`${display} text-body font-semibold`}>{t("Line from edge to edge", "Linha de ponta a ponta")}</CardTitle>
              <CardDescription className="text-body-sm">{t("It touches the border and cuts the card in two boxes.", "Encosta na borda e corta o card em duas caixas.")}</CardDescription>
            </CardHeader>
            <div className="flex justify-end border-t border-border px-6 pb-6 pt-4"><Button size="sm">{t("Continue", "Continuar")}</Button></div>
          </Card>
        </div>
      </div>
      <div className="mt-6">
        <DataTable
          head={[t("Where", "Onde"), t("Which divider", "Qual divisor")]}
          rows={[
            [t("Above the actions", "Acima das ações"), t("AcoesDoCard and CardFooter draw it on their own (the .ds-acoes-do-card class in plain HTML).", "AcoesDoCard e CardFooter desenham sozinhos (a classe .ds-acoes-do-card no HTML puro).")],
            [t("Between parts of the content", "Entre partes do conteúdo"), <><Mono>DivisorSuave</Mono>{t(" (or DivisorDoCard, which wraps it).", " (ou DivisorDoCard, que o envolve).")}</>],
            [t("Horizontal card with a photo", "Card horizontal com foto"), t("Only in the text column: the photo takes the whole height and the line never crosses it.", "Só na coluna do texto: a foto ocupa a altura inteira e a linha nunca a atravessa.")],
            [t("Dark card in the light theme", "Card escuro no tema claro"), t("The same line, with the colour in --ds-divisor-cor (light at 16%).", "A mesma linha, com a cor em --ds-divisor-cor (claro a 16%).")],
          ]}
        />
      </div>
    </section>
  );
}

/* ── Título: até duas linhas ─────────────────────────────────────────────────────────────────────────────────── */

export function SecaoTituloDoCard({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const longo = marca === "fl"
    ? "Vestido midi floral com mangas bufantes, cinto de amarrar e forro de algodão (exemplo de nome longo)"
    : t("Service blueprint of the reception journey, with the two hypotheses still open and the next test (long title example)", "Blueprint do serviço da jornada da recepção, com as duas hipóteses ainda abertas e o próximo teste (exemplo de título longo)");
  return (
    <section id="card-titulos" className="scroll-mt-32">
      <SectionHeader
        title={t("Titles: up to two lines", "Títulos: até duas linhas")}
        description={t(
          "Titles, product names, store names and any equivalent name take at most two lines. What goes beyond ends with an ellipsis; the whole text stays available to screen readers and in the tooltip of the mouse (title).",
          "Títulos, nomes de produtos, nomes de lojas e qualquer nome equivalente ocupam no máximo duas linhas. O que passar termina em reticências; o texto inteiro continua disponível para leitores de tela e na dica do mouse (title).",
        )}
      />
      <GradeDeCards colunas={{ base: 1, md: 2, xl: 3 }} className="gap-5">
        <Card className="border-border">
          <CardHeader>
            <CardTitle title={longo} className={`${display} text-body font-semibold`}>{longo}</CardTitle>
            <CardDescription className="text-body-sm">{t("CardTitle cuts at the second line by itself.", "O CardTitle corta na segunda linha sozinho.")}</CardDescription>
          </CardHeader>
          <CardFooter><Button size="sm">{t("Open", "Abrir")}</Button></CardFooter>
        </Card>
        <Card className="border-border">
          <CardHeader>
            <CardTitle className={`${display} text-body font-semibold`}>{t("Short title", "Título curto")}</CardTitle>
            <CardDescription className="text-body-sm">{t("One line: the card keeps the same rhythm.", "Uma linha: o card mantém o mesmo ritmo.")}</CardDescription>
          </CardHeader>
          <CardFooter><Button size="sm">{t("Open", "Abrir")}</Button></CardFooter>
        </Card>
        <Card className="border-border">
          <CardHeader>
            <CardTitle className={`${display} text-body font-semibold`}>{t("Supporting lines", "Linhas de apoio")}</CardTitle>
            <CardDescription className="line-clamp-2 text-body-sm">{t("Descriptions and summaries have their own limit (2 or 3 lines, as each component says); a metadata line (store · style, category · date) takes one line.", "Descrições e resumos têm o próprio limite (2 ou 3 linhas, como diz cada componente); uma linha de metadados (loja · estilo, categoria · data) ocupa uma linha.")}</CardDescription>
          </CardHeader>
          <CardFooter><Button size="sm">{t("Open", "Abrir")}</Button></CardFooter>
        </Card>
      </GradeDeCards>
      <div className="mt-6">
        <DataTable
          head={[t("Text", "Texto"), t("Limit", "Limite"), t("Where it is already applied", "Onde já vale")]}
          rows={[
            [t("Card title", "Título do card"), t("2 lines + ellipsis", "2 linhas + reticências"), <Mono key="a">CardTitle</Mono>],
            [t("Product, item or store name", "Nome de produto, peça ou loja"), t("2 lines + ellipsis", "2 linhas + reticências"), marca === "fl" ? <Mono key="b">ProductCard · CardDeLoja · CardDePromocao</Mono> : <Mono key="b">CardDePromocao</Mono>],
            [t("Publication title", "Título da publicação"), t("Balanced, 2 lines in lists", "Equilibrado, 2 linhas em listas"), <Mono key="c">CardDePublicacao</Mono>],
            [t("Metadata line", "Linha de metadados"), t("1 line + ellipsis", "1 linha + reticências"), t("store · style, category · date", "loja · estilo, categoria · data")],
          ]}
        />
      </div>
    </section>
  );
}

/* ── Ícones nos cards ────────────────────────────────────────────────────────────────────────────────────────── */

export function SecaoIconesNoCard({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const tamanhos = marca === "fl" ? ["32", "36", "44"] : ["32", "40", "48"];
  return (
    <section id="card-icones" className="scroll-mt-32">
      <SectionHeader
        title={t("Icons in cards", "Ícones nos cards")}
        description={t(
          "An icon in a card always has a job: identify the subject, show that the card leads somewhere, or support a short piece of information. Without a job, no icon. The base follows the rule of Icons › Icon base.",
          "Um ícone no card sempre tem uma função: identificar o assunto, mostrar que o card leva a algum lugar ou apoiar uma informação curta. Sem função, sem ícone. A base segue a regra de Ícones › Base do ícone.",
        )}
      />
      <GradeDeCards colunas={{ base: 1, md: 3 }} className="gap-5">
        <ItemDaGrade>
          <Rotulo>{t("Informative: identifies", "Informativo: identifica")}</Rotulo>
          <Card className="h-full gap-4 border-border p-6">
            <div className="flex items-start gap-3">
              <IconeComBase tom="informativo"><BarChart3 /></IconeComBase>
              <div className="min-w-0">
                <p className={`${display} line-clamp-2 text-body font-semibold leading-snug`}>{t("Monthly summary", "Resumo do mês")}</p>
                <p className="mt-1 text-body-sm text-muted-foreground">{t("Grey base, coloured icon: the card is not touched.", "Base cinza, ícone colorido: o card não se toca.")}</p>
              </div>
            </div>
          </Card>
        </ItemDaGrade>
        <ItemDaGrade>
          <Rotulo>{t("Clickable: leads somewhere", "Clicável: leva a algum lugar")}</Rotulo>
          <a href="#card-icones" className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Card className="h-full gap-4 border-border p-6 transition-colors duration-[var(--duration-fast)] group-hover:border-primary/30 group-hover:bg-[var(--primary-muted)] motion-reduce:transition-none">
              <div className="flex items-start gap-3">
                <IconeComBase tom="clicavel"><Layers /></IconeComBase>
                <div className="min-w-0">
                  <p className={`${display} line-clamp-2 text-body font-semibold leading-snug`}>{t("Open the reports", "Abrir os relatórios")}</p>
                  <p className="mt-1 text-body-sm text-muted-foreground">{t("Pink base: the whole card is the link.", "Base rosa: o card inteiro é o link.")}</p>
                </div>
              </div>
            </Card>
          </a>
        </ItemDaGrade>
        <ItemDaGrade>
          <Rotulo>{t("Disabled: unavailable", "Desabilitado: indisponível")}</Rotulo>
          <Card className="h-full gap-4 border-border p-6">
            <div className="flex items-start gap-3">
              <IconeComBase tom="desabilitado"><Clock /></IconeComBase>
              <div className="min-w-0">
                <p className={`${display} line-clamp-2 text-body font-semibold leading-snug text-muted-foreground`}>{t("Paused", "Pausado")}</p>
                <p className="mt-1 text-body-sm text-muted-foreground">{t("Grey base, grey icon, and the word says why.", "Base cinza, ícone cinza, e a palavra diz por quê.")}</p>
              </div>
            </div>
          </Card>
        </ItemDaGrade>
      </GradeDeCards>
      <div className="mt-6">
        <DataTable
          head={[t("Topic", "Assunto"), t("Rule", "Regra")]}
          rows={[
            [t("When", "Quando"), t("To identify the subject of the card (title icon or indicator icon), to show it is clickable, or before a short metadata (place, time). Never as decoration only, and never more than one icon per line of text.", "Para identificar o assunto do card (ícone do título ou do indicador), para mostrar que ele é clicável, ou antes de um metadado curto (lugar, horário). Nunca só como enfeite, e nunca mais de um ícone por linha de texto.")],
            [t("Base", "Base"), t("Informative (grey base, coloured icon) is the default of cards that are not touched; clickable (pink base, coloured icon) only when the card leads somewhere; disabled (grey base, grey icon) for unavailable. Never a pink base with a grey icon.", "Informativo (base cinza, ícone colorido) é o padrão dos cards que não se tocam; clicável (base rosa, ícone colorido) só quando o card leva a algum lugar; desabilitado (base cinza, ícone cinza) para o indisponível. Nunca base rosa com ícone cinza.")],
            [t("Size", "Tamanho"), t(`Base of ${tamanhos[0]} px in compact cards and lists, ${tamanhos[1]} px in the default card and indicators, ${tamanhos[2]} px in highlight cards. Inline icon (no base): 14 to 16 px, next to the text.`, `Base de ${tamanhos[0]} px em cards compactos e listas, ${tamanhos[1]} px no card padrão e nos indicadores, ${tamanhos[2]} px em cards de destaque. Ícone inline (sem base): 14 a 16 px, ao lado do texto.`)],
            [t("Position and alignment", "Posição e alinhamento"), t("Title icon: on the left, aligned to the top of the title (first line), 12 px from the text. Indicator icon: top right corner. In a horizontal card, aligned to the top of the first element (tag or title), never centred on the height.", "Ícone do título: à esquerda, alinhado ao topo do título (primeira linha), a 12 px do texto. Ícone do indicador: canto superior direito. No card horizontal, alinhado ao topo do primeiro elemento (etiqueta ou título), nunca centralizado na altura.")],
            [t("Colour and style", "Cor e estilo"), t("Lucide icons, outline, 1.5 to 2 px stroke, all from the same family and size in the same row of cards. Brand text colour for the icon; inline metadata icon in the colour of the text it goes with.", "Ícones Lucide, de contorno, traço de 1,5 a 2 px, todos da mesma família e do mesmo tamanho na mesma linha de cards. Cor de texto da marca no ícone; ícone inline de metadado na cor do texto que acompanha.")],
            [t("Meaning", "Significado"), t("The same icon always means the same thing on the screen (a pin is always a place, a clock is always time).", "O mesmo ícone significa sempre a mesma coisa na tela (o pino é sempre lugar, o relógio é sempre tempo).")],
          ]}
        />
      </div>
      <p className="mt-3 text-body-sm text-muted-foreground"><Mono>IconeComBase</Mono> · <Mono>CardMidia tipo="icone"</Mono> · {t("Full rule: Icons › Icon base.", "Regra completa: Ícones › Base do ícone.")}</p>
    </section>
  );
}

/* ── Card de promoção ────────────────────────────────────────────────────────────────────────────────────────── */

function usePromocoes(marca: Marca, foto: string, alt: string) {
  const { t } = useI18n();
  if (marca === "fl") {
    const varios: ProdutoDaPromocao[] = [
      { nome: "Jaqueta jeans (exemplo)", preco: 189.9, precoAntigo: 249.9, icone: <Shirt /> },
      { nome: "Tênis branco minimal (exemplo)", preco: 279.9, precoAntigo: 349.9, icone: <Footprints /> },
      { nome: "Bolsa de couro com alça longa (exemplo)", preco: 159.9, icone: <ShoppingBag /> },
    ];
    return {
      um: { titulo: "Título de exemplo: semana do jeans", descricao: "Uma frase de exemplo que diz o que está em promoção.", prazo: "Até 15/12 (exemplo)", produtos: [{ nome: "Calça jeans wide leg (exemplo)", preco: 129.9, precoAntigo: 189.9, imagem: { src: foto, alt } }], acao: { rotulo: "Ver peça", href: "#card-promocao" } },
      varios: { titulo: "Título de exemplo: peças com desconto nesta loja", prazo: "Até 20/12 (exemplo)", produtos: varios, acao: { rotulo: "Ver todas", href: "#card-promocao" }, secundaria: { rotulo: "Regras", href: "#card-promocao" } },
      muitos: { titulo: "Título de exemplo: liquidação de verão", prazo: "Até 31/12 (exemplo)", produtos: [...varios, { nome: "Anel dourado (exemplo)", preco: 49.9, precoAntigo: 69.9, icone: <Gem /> }, { nome: "Camisa de linho (exemplo)", preco: 99.9, icone: <Shirt /> }, { nome: "Sandália (exemplo)", preco: 89.9, icone: <Footprints /> }], acao: { rotulo: "Ver as 6 peças", href: "#card-promocao" } },
    };
  }
  const varios: ProdutoDaPromocao[] = [
    { nome: t("Interview guide (example)", "Guia de entrevistas (exemplo)"), preco: 89, precoAntigo: 129, icone: <BookOpen /> },
    { nome: t("Journey map template (example)", "Modelo de mapa da jornada (exemplo)"), preco: 69, precoAntigo: 99, icone: <Layers /> },
    { nome: t("Workshop ticket (example)", "Ingresso para oficina (exemplo)"), preco: 240, icone: <Ticket /> },
  ];
  return {
    um: { titulo: t("Example title: mentoring month", "Título de exemplo: mês da mentoria"), descricao: t("An example sentence that says what is on promotion.", "Uma frase de exemplo que diz o que está em promoção."), prazo: t("Until 15/12 (example)", "Até 15/12 (exemplo)"), produtos: [{ nome: t("Mentoring session, 90 minutes (example)", "Sessão de mentoria, 90 minutos (exemplo)"), preco: 190, precoAntigo: 260, imagem: { src: foto, alt } }], acao: { rotulo: t("See product", "Ver produto"), href: "#card-promocao" } },
    varios: { titulo: t("Example title: materials for your project", "Título de exemplo: materiais para o seu projeto"), prazo: t("Until 20/12 (example)", "Até 20/12 (exemplo)"), produtos: varios, acao: { rotulo: t("See all", "Ver todos"), href: "#card-promocao" }, secundaria: { rotulo: t("Rules", "Regras"), href: "#card-promocao" } },
    muitos: { titulo: t("Example title: end of year", "Título de exemplo: fim de ano"), prazo: t("Until 31/12 (example)", "Até 31/12 (exemplo)"), produtos: [...varios, { nome: t("Canvas (example)", "Canvas (exemplo)"), preco: 39, icone: <Sparkles /> }, { nome: t("Mentoring hour (example)", "Hora de mentoria (exemplo)"), preco: 180, icone: <Clock /> }], acao: { rotulo: t("See the 5 products", "Ver os 5 produtos"), href: "#card-promocao" } },
  };
}

export function SecaoCardDePromocao({ marca, foto, alt }: { marca: Marca; foto: string; alt: string }) {
  const { t } = useI18n();
  const p = usePromocoes(marca, foto, alt);
  return (
    <section id="card-promocao" className="scroll-mt-32">
      <SectionHeader
        title={t("Ready-made component: promotion card", "Componente pronto: card de promoção")}
        description={t(
          "Its own category for the commercial presentation of one or more products. A publication tells news and leads to a text; a promotion shows what is for sale, the price and the deadline, and leads to the purchase or the list of products.",
          "Categoria própria para a apresentação comercial de um ou mais produtos. A publicação conta uma novidade e leva a um texto; a promoção mostra o que está à venda, o preço e o prazo, e leva à compra ou à lista de produtos.",
        )}
      />
      <div className="space-y-6">
        <GradeDeCards colunas={{ base: 1, md: 2, xl: 3 }} className="gap-6">
          <ItemDaGrade>
            <Rotulo>{t("One product: large photo", "Um produto: foto grande")}</Rotulo>
            <CardDePromocao {...p.um} />
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("2 to 4 products: thumbnails", "De 2 a 4 produtos: miniaturas")}</Rotulo>
            <CardDePromocao {...p.varios} />
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("More than 4: the first 4 and the count", "Mais de 4: os 4 primeiros e a contagem")}</Rotulo>
            <CardDePromocao {...p.muitos} />
          </ItemDaGrade>
        </GradeDeCards>
        <DataTable
          head={[t("Part", "Parte"), t("Required?", "Obrigatória?"), t("Rule", "Regra")]}
          rows={[
            [t("Promotion tag", "Selo da promoção"), t("Yes", "Sim"), t("Tag with a price-tag icon (\"Promotion\" by default). One per card.", "Etiqueta com ícone de etiqueta de preço (\"Promoção\" por padrão). Uma por card.")],
            [t("Deadline", "Prazo"), t("Recommended", "Recomendado"), t("Clock icon + text. Never colour alone.", "Ícone de relógio + texto. Nunca só a cor.")],
            [t("Title and sentence", "Título e frase"), t("Title yes; sentence optional", "Título sim; frase opcional"), t("Up to 2 lines each, then ellipsis.", "Até 2 linhas cada, depois reticências.")],
            [t("Products", "Produtos"), t("Yes (1 or more)", "Sim (1 ou mais)"), t("1: large photo with the discount in the corner. 2 to 4: thumbnails, 2 per row from 22rem of card (1 per row below). More than 4: the first 4 and \"and N more\".", "1: foto grande com o desconto no canto. 2 a 4: miniaturas, 2 por linha a partir de 22rem de card (1 por linha abaixo). Mais de 4: os 4 primeiros e \"e mais N\".")],
            [t("Price", "Preço"), t("Yes", "Sim"), t("Current price in bold; old price struck through before it, read as \"From … to …\"; discount calculated by the component.", "Preço atual em negrito; o antigo riscado antes, lido \"De … por …\"; desconto calculado pelo componente.")],
            [t("Action line", "Linha da ação"), t("Yes", "Sim"), t("Soft divider, the main pill at the right; an optional link button before it. Never two links.", "Divisor suave, a pílula principal à direita; um botão link opcional antes. Nunca dois links.")],
          ]}
        />
        <DoDont
          dos={[
            t("Use the promotion card for what is for sale, with price and deadline.", "Use o card de promoção para o que está à venda, com preço e prazo."),
            t("Show the real deadline and the conditions in the destination page.", "Mostre o prazo real e as condições na página de destino."),
            t("Keep one promotion per card.", "Mantenha uma promoção por card."),
          ]}
          donts={[
            t("Use the publication card to sell a product.", "Usar o card de publicação para vender um produto."),
            t("A discount without the old price, or a price without the currency.", "Desconto sem o preço antigo, ou preço sem a moeda."),
            t("More than one filled button, or two link buttons.", "Mais de um botão cheio, ou dois botões link."),
          ]}
        />
        <Codigo>{`import { CardDePromocao } from "@/app/components/ui/card-de-promocao";

<CardDePromocao
  titulo="…" descricao="…" prazo="Até 15/12" selo="Promoção"
  produtos={[{ nome: "…", preco: 129.9, precoAntigo: 189.9, imagem: { src: "…", alt: "…" } }]}
  acao={{ rotulo: "Ver", href: "…" }}
  secundaria={{ rotulo: "Regras", href: "…" }}   // opcional: botão link
/>`}</Codigo>
      </div>
    </section>
  );
}

/* ── Cards com gráfico ───────────────────────────────────────────────────────────────────────────────────────── */

export function SecaoCardsComGrafico({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const [tipo, setTipo] = React.useState<"linha" | "area" | "barras">("linha");
  const [chave, setChave] = React.useState(0);
  const serie = [42, 55, 48, 70, 63, 88, 75, 92, 110, 98, 125, 140];
  const partes = marca === "fl"
    ? [{ rotulo: "Novas", valor: 58 }, { rotulo: "Segunda mão", valor: 31 }, { rotulo: "Outros", valor: 11, neutro: true }]
    : [{ rotulo: t("Interviews", "Entrevistas"), valor: 46 }, { rotulo: t("Observation", "Observação"), valor: 32 }, { rotulo: t("Others", "Outros"), valor: 22, neutro: true }];
  const barras = marca === "fl"
    ? [{ rotulo: "Centro", valor: 128 }, { rotulo: "Batel", valor: 96 }, { rotulo: "Água Verde", valor: 74 }, { rotulo: "Bigorrilho", valor: 52 }]
    : [{ rotulo: t("Waiting time", "Tempo de espera"), valor: 31 }, { rotulo: t("Signage", "Sinalização"), valor: 22 }, { rotulo: t("Reception", "Recepção"), valor: 17 }, { rotulo: t("Parking", "Estacionamento"), valor: 9 }];
  return (
    <section id="card-graficos" className="scroll-mt-32">
      <SectionHeader
        title={t("Cards with charts", "Cards com gráfico")}
        description={t(
          "The chart is one part of the card, never the whole card. Always in this order: what is measured (title or label), the number or the answer, the chart, and what to do (action). Only the official charts of the Charts page, with the chart tokens.",
          "O gráfico é uma parte do card, nunca o card inteiro. Sempre nesta ordem: o que se mede (título ou rótulo), o número ou a resposta, o gráfico e o que fazer (ação). Só os gráficos oficiais da página Gráficos, com os tokens de gráfico.",
        )}
      />
      <div className="space-y-8">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Rotulo>{t("Indicator with mini chart (MiniGrafico)", "Indicador com minigráfico (MiniGrafico)")}</Rotulo>
            <div className="flex flex-wrap items-center gap-2">
              <SegmentedControl size="sm" aria-label={t("Chart type", "Tipo de gráfico")} value={tipo} onValueChange={(v) => { setTipo(v as typeof tipo); setChave(k => k + 1); }} options={[{ value: "linha", label: t("Line", "Linha") }, { value: "area", label: t("Area", "Área") }, { value: "barras", label: t("Bars", "Barras") }]} />
              <Button size="sm" variant="outline" onClick={() => setChave(k => k + 1)}>{t("Play again", "Ver de novo")}</Button>
            </div>
          </div>
          <GradeDeCards key={chave} className="gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <CardIndicador icone={<BarChart3 />} valor={140} rotulo={t("Visits this month", "Visitas no mês")} variacao={14.3} comparacao={t("vs. last month", "vs. mês passado")} grafico={<MiniGrafico valores={serie} tipo={tipo} />} />
            <CardIndicador icone={<MapPin />} valor={48} total={75} rotulo={t("Places covered", "Locais cobertos")} variacao={6.1} comparacao={t("vs. last month", "vs. mês passado")} grafico={<MiniGrafico valores={[20, 24, 26, 30, 31, 35, 38, 41, 44, 46, 47, 48]} tipo={tipo} />} />
            <CardIndicador icone={<Store />} valor={12} rotulo={t("Cancellations", "Cancelamentos")} variacao={-4} comparacao={t("vs. last month", "vs. mês passado")} grafico={<MiniGrafico valores={[18, 17, 19, 16, 15, 16, 14, 15, 13, 14, 12, 12]} tipo={tipo} tom="contexto" />} />
          </GradeDeCards>
        </div>
        <GradeDeCards colunas={{ base: 1, lg: 2 }} className="gap-5">
          <ItemDaGrade>
            <Rotulo>{t("Share of a whole: donut", "Partes de um todo: rosca")}</Rotulo>
            <Card className="h-full gap-0 border-border">
              <CardHeader className="pb-2">
                <div className="flex items-start gap-3">
                  <IconeComBase tom="informativo"><BarChart3 /></IconeComBase>
                  <div className="min-w-0">
                    <CardTitle className={`${display} text-body font-semibold`}>{marca === "fl" ? "Peças por condição" : t("Evidence by source", "Evidências por origem")}</CardTitle>
                    <CardDescription className="mt-1 text-body-sm">{t("Example data. The largest part comes first.", "Dados de exemplo. A maior parte vem primeiro.")}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="py-4"><GraficoDeRosca partes={partes} centro={{ valor: "100", rotulo: marca === "fl" ? "peças" : t("records", "registros") }} rotulo={t("Example donut chart", "Gráfico de rosca de exemplo")} tamanho={180} /></CardContent>
              <CardFooter><Button size="sm" variant="link">{t("See data", "Ver dados")}</Button><Button size="sm">{t("Open report", "Abrir relatório")}</Button></CardFooter>
            </Card>
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("Ranking: ordered bars", "Ranking: barras ordenadas")}</Rotulo>
            <Card className="h-full gap-0 border-border">
              <CardHeader className="pb-2">
                <div className="flex items-start gap-3">
                  <IconeComBase tom="informativo"><Layers /></IconeComBase>
                  <div className="min-w-0">
                    <CardTitle className={`${display} text-body font-semibold`}>{marca === "fl" ? "Buscas por bairro" : t("Most cited problems", "Problemas mais citados")}</CardTitle>
                    <CardDescription className="mt-1 text-body-sm">{t("Example data. The value is written at the end of each bar.", "Dados de exemplo. O valor fica escrito no fim de cada barra.")}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="py-4"><BarrasOrdenadas itens={barras} rotulo={t("Example ordered bars", "Barras ordenadas de exemplo")} /></CardContent>
              <CardFooter><Button size="sm">{t("Open report", "Abrir relatório")}</Button></CardFooter>
            </Card>
          </ItemDaGrade>
        </GradeDeCards>
        <DataTable
          head={[t("Chart", "Gráfico"), t("When", "Quando"), t("Size in the card", "Tamanho no card"), t("On phones", "No celular")]}
          rows={[
            [<Mono key="1">MiniGrafico</Mono>, t("Trend of one number (line), accumulated volume (area), periods one by one (bars).", "Tendência de um número (linha), volume acumulado (área), períodos um a um (barras)."), t("Full width of the card, 48 px high, between the number and the change.", "Largura toda do card, 48 px de altura, entre o número e a variação."), t("The same; with soNumeroNoCelular, hidden.", "O mesmo; com soNumeroNoCelular, some.")],
            [<Mono key="2">GraficoDeRosca</Mono>, t("Parts of a whole, up to 5 parts.", "Partes de um todo, até 5 partes."), t("160 to 220 px; the list beside it, or below when it does not fit.", "160 a 220 px; a lista ao lado, ou embaixo quando não cabe."), t("Donut on top, list below.", "Rosca em cima, lista embaixo.")],
            [<Mono key="3">BarrasOrdenadas</Mono>, t("Ranking of groups in one measure.", "Ranking de grupos numa medida."), t("Full width; name above the bar, value at the end.", "Largura toda; nome em cima da barra, valor no fim."), t("The same, one bar per line.", "O mesmo, uma barra por linha.")],
            [<Mono key="4">GraficoDeLinhas</Mono>, t("Evolution with axes, more than one series.", "Evolução com eixos, mais de uma série."), t("Full width, at least 200 px high; card of 2 columns or more.", "Largura toda, pelo menos 200 px de altura; card de 2 colunas ou mais."), t("Full width, labels at the end of the line.", "Largura toda, rótulos no fim da linha.")],
          ]}
        />
        <Callout title={t("Composition rules", "Regras de composição")}>
          <ol className="mt-1 list-decimal space-y-1 pl-5">
            <li>{t("One chart per card. Two charts are two cards.", "Um gráfico por card. Dois gráficos são dois cards.")}</li>
            <li>{t("The chart sits in the content, with the card padding (24 px); it never touches the border.", "O gráfico fica no conteúdo, com o respiro do card (24 px); nunca encosta na borda.")}</li>
            <li>{t("The number that matters is written (in the card or in the chart). The chart is never the only way to read it.", "O número que importa fica escrito (no card ou no gráfico). O gráfico nunca é a única forma de ler o dado.")}</li>
            <li>{t("Only the chart tokens (--chart-1 to --chart-N, --chart-neutral). The highlight in tone 1; context in grey.", "Só os tokens de gráfico (--chart-1 a --chart-N, --chart-neutral). O destaque no tom 1; o contexto em cinza.")}</li>
            <li>{t("Entry: the line draws itself, bars grow from the bottom; still with reduced motion.", "Entrada: a linha se desenha, as barras crescem de baixo; parado com menos movimento.")}</li>
            <li>{t("Action line at the bottom, like every card: the action on the right (with the soft divider when the card uses AcoesDoCard).", "Linha da ação embaixo, como todo card: a ação à direita (com o divisor suave quando o card usa o AcoesDoCard).")}</li>
          </ol>
        </Callout>
      </div>
    </section>
  );
}

/* ── Carregando (esqueleto) ──────────────────────────────────────────────────────────────────────────────────── */

export function SecaoCarregandoNoCard() {
  const { t } = useI18n();
  const [carregando, setCarregando] = React.useState(true);
  const recarregar = () => { setCarregando(true); window.setTimeout(() => setCarregando(false), 1800); };
  React.useEffect(() => { const id = window.setTimeout(() => setCarregando(false), 1800); return () => window.clearTimeout(id); }, []);
  return (
    <section id="card-carregando" className="scroll-mt-32">
      <SectionHeader
        title={t("Loading: the card skeleton", "Carregando: o esqueleto do card")}
        description={t(
          "While the content loads, the card already shows where each part will be: the same border, padding and order of the real card, in soft grey blocks. A gentle sheen crosses the blocks; with reduced motion they stay still.",
          "Enquanto o conteúdo carrega, o card já mostra onde cada parte vai ficar: a mesma borda, o mesmo respiro e a mesma ordem do card de verdade, em blocos cinza suaves. Um brilho leve atravessa os blocos; com menos movimento, eles ficam parados.",
        )}
      />
      <div className="space-y-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Rotulo>{t("Skeleton → content", "Esqueleto → conteúdo")}</Rotulo>
            <Button size="sm" variant="outline" onClick={recarregar} disabled={carregando}>{t("Load again", "Carregar de novo")}</Button>
          </div>
          <div aria-live="polite"><GradeDeCards colunas={{ base: 1, md: 2 }} className="gap-5">
            {carregando ? <EsqueletoDoCard modelo="padrao" /> : (
              <Card className="h-full border-border motion-safe:animate-in motion-safe:fade-in">
                <CardHeader>
                  <CardTitle className={`${display} text-body font-semibold`}>{t("Interview report", "Relatório das entrevistas")}</CardTitle>
                  <CardDescription className="text-body-sm">{t("What people said and what was observed, separated. Updated today.", "O que as pessoas disseram e o que foi observado, separados. Atualizado hoje.")}</CardDescription>
                </CardHeader>
                <CardFooter><Button size="sm">{t("Open report", "Abrir relatório")}</Button></CardFooter>
              </Card>
            )}
            {carregando ? <EsqueletoDoCard modelo="indicador" /> : (
              <CardIndicador className="motion-safe:animate-in motion-safe:fade-in" icone={<BarChart3 />} valor={140} rotulo={t("Visits this month", "Visitas no mês")} variacao={14.3} comparacao={t("vs. last month", "vs. mês passado")} grafico={<MiniGrafico valores={[42, 55, 48, 70, 63, 88, 75, 92, 110, 98, 125, 140]} />} />
            )}
          </GradeDeCards></div>
        </div>
        <div>
          <Rotulo>{t("One skeleton per card anatomy", "Um esqueleto por anatomia de card")}</Rotulo>
          {/* galeria de modelos: cada esqueleto tem uma altura, então a grade fica fixa (não vira lista) */}
          <GradeDeCards layout="grade" colunas={{ base: 1, md: 2, xl: 3 }} className="gap-5 items-start">
            <div><Rotulo>padrao</Rotulo><EsqueletoDoCard modelo="padrao" /></div>
            <div><Rotulo>indicador</Rotulo><EsqueletoDoCard modelo="indicador" /></div>
            <div><Rotulo>lista</Rotulo><EsqueletoDoCard modelo="lista" /></div>
            <div><Rotulo>midia</Rotulo><EsqueletoDoCard modelo="midia" /></div>
            <div><Rotulo>peca</Rotulo><EsqueletoDoCard modelo="peca" /></div>
            <div><Rotulo>horizontal</Rotulo><EsqueletoDoCard modelo="horizontal" /></div>
          </GradeDeCards>
        </div>
        <DoDont
          dos={[
            t("Pick the skeleton with the same anatomy as the card that will appear.", "Escolha o esqueleto com a mesma anatomia do card que vai aparecer."),
            t("Show as many skeletons as cards expected (or 3 when unknown).", "Mostre tantos esqueletos quantos cards são esperados (ou 3 quando não se sabe)."),
            t("Swap the skeleton for the card in the same place, without the page jumping.", "Troque o esqueleto pelo card no mesmo lugar, sem a página pular."),
          ]}
          donts={[
            t("Loose bars stuck together, with no spacing (they look like scribbles).", "Barras soltas e grudadas, sem respiro (parecem rabiscos)."),
            t("A spinner in the middle of an empty card.", "Um ícone girando no meio de um card vazio."),
            t("Blinking blocks or a fast sheen.", "Blocos piscando ou brilho rápido."),
          ]}
        />
        <Codigo>{`import { EsqueletoDoCard } from "@/app/components/ui/esqueleto-do-card";

{carregando ? <EsqueletoDoCard modelo="padrao" /> : <Card>…</Card>}
// modelo: "padrao" | "midia" | "horizontal" | "indicador" | "peca" | "lista"; linhas, comAcao, rotulo`}</Codigo>
      </div>
    </section>
  );
}

/* ── Responsividade ──────────────────────────────────────────────────────────────────────────────────────────── */

export function SecaoResponsividadeDosCards({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const [largura, setLargura] = React.useState<"360" | "560" | "880">("360");
  const linhasFl: React.ReactNode[][] = marca === "fl" ? [
    ["ProductCard", t("Vertical in grids (square photo); horizontal in lists, photo 2/5 (1/3 compact), 7 to 12rem.", "Vertical em grades (foto quadrada); horizontal em listas, foto 2/5 (1/3 no compacto), de 7 a 12rem."), t("Vertical, 1 or 2 per row; actions full width.", "Vertical, 1 ou 2 por linha; ações na largura toda.")],
    ["CardDeLoja", t("Compact (map pin) without photo; vertical or horizontal with photo.", "Compacto (pino do mapa) sem foto; vertical ou horizontal com foto."), t("Horizontal becomes vertical; action full width.", "O horizontal vira vertical; ação na largura toda.")],
  ] : [];
  return (
    <section id="card-responsivo" className="scroll-mt-32">
      <SectionHeader
        title={t("Responsiveness", "Responsividade")}
        description={t(
          "Each card adapts to the width it has, never with horizontal scroll. Some decisions follow the screen (phone under 640 px, tablet from 640 px, computer from 1024 px); others follow the width of the card itself, so a small card on a large screen behaves like a phone card.",
          "Cada card se adapta à largura que tem, nunca com rolagem horizontal. Algumas decisões seguem a tela (celular abaixo de 640 px, tablet a partir de 640 px, computador a partir de 1024 px); outras seguem a largura do próprio card, então um card pequeno numa tela grande se comporta como o card do celular.",
        )}
      />
      <div className="space-y-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Rotulo>{t("The action line follows the card width", "A linha da ação segue a largura do card")}</Rotulo>
            <SegmentedControl size="sm" aria-label={t("Card width", "Largura do card")} value={largura} onValueChange={(v) => setLargura(v as typeof largura)} options={[{ value: "360", label: "360 px" }, { value: "560", label: "560 px" }, { value: "880", label: "880 px" }]} />
          </div>
          <div className="rounded-xl border border-dashed border-border p-4">
            <div className="mx-auto w-full transition-[max-width] duration-[var(--duration-slow)] ease-[var(--ease-out)] motion-reduce:transition-none" style={{ maxWidth: `${largura}px` }}>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className={`${display} text-body font-semibold`}>{t("Proposal sent (example)", "Proposta enviada (exemplo)")}</CardTitle>
                  <CardDescription className="text-body-sm">{t("Up to 24rem of action line, the buttons take the whole width: side by side when the labels fit, one below the other when they do not.", "Até 24rem de linha da ação, os botões ocupam a largura toda: lado a lado quando os rótulos cabem, um embaixo do outro quando não cabem.")}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button size="sm" variant="outline">{t("Ask for changes", "Pedir ajustes")}</Button>
                  <Button size="sm">{t("Approve", "Aprovar")}</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
        <DataTable
          head={[t("Type or model", "Tipo ou modelo"), t("Tablet and computer", "Tablet e computador"), t("Phone (under 640 px)", "Celular (abaixo de 640 px)")]}
          rows={[
            [<Mono key="c">Card</Mono>, t("Vertical or horizontal (photo on the left, full height; footer in the text column).", "Vertical ou horizontal (foto à esquerda, na altura inteira; rodapé na coluna do texto)."), t("Always vertical; photo on top (160 px high), full width.", "Sempre vertical; foto em cima (160 px de altura), na largura toda.")],
            [t("Action line", "Linha da ação"), t("On the right, side by side; up to 24rem of card, the phone rule.", "À direita, lado a lado; até 24rem de card, a regra do celular."), t("Whole width: side by side when the labels fit, else one below the other, main on top; icon button beside the main one.", "Largura toda: lado a lado quando os rótulos cabem, senão um embaixo do outro, o principal em cima; o botão ícone ao lado do principal.")],
            [<Mono key="g">GradeDeCards</Mono>, t("Columns by the container; same height in the row; becomes a list when heights differ too much.", "Colunas pelo contêiner; mesma altura na linha; vira lista quando as alturas diferem demais."), t("One card per row.", "Um card por linha.")],
            [<Mono key="p">CardDePublicacao</Mono>, t("Highlight side by side from 48rem of card; horizontal from 26rem.", "Destaque lado a lado a partir de 48rem de card; horizontal a partir de 26rem."), t("Photo on top (16:10).", "Foto em cima (16:10).")],
            [<Mono key="pr">CardDePromocao</Mono>, t("Thumbnails 2 per row from 22rem of card.", "Miniaturas 2 por linha a partir de 22rem de card."), t("Thumbnails one per row, photo of 64 px on the left.", "Miniaturas uma por linha, foto de 64 px à esquerda.")],
            [<Mono key="i">CardIndicador</Mono>, t("4 side by side from 66rem of container; else 2 × 2.", "4 lado a lado a partir de 66rem de contêiner; senão 2 × 2."), t("1 per row (or 2 × 2 with soNumeroNoCelular).", "1 por linha (ou 2 × 2 com soNumeroNoCelular).")],
            ...linhasFl,
            [<Mono key="v">GlassCard</Mono>, t("Same anatomy as Card, 24 px padding.", "Mesma anatomia do Card, respiro de 24 px."), t("20 px padding; blur stays.", "Respiro de 20 px; o desfoque continua.")],
            [t("Spacing", "Espaçamento"), t("24 px inside the card; 16 to 24 px between cards.", "24 px dentro do card; 16 a 24 px entre cards."), t("20 to 24 px inside; 16 px between cards.", "20 a 24 px dentro; 16 px entre cards.")],
          ]}
        />
      </div>
    </section>
  );
}

/* ── Card de convite: ação em contorno rosa ──────────────────────────────────────────────────────────────────── */

export function ContornoRosaNoConvite({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const ex = marca === "fl"
    ? { eyebrow: "Mapa dos bairros", title: "Veja onde estão as **lojas da sua região**.", description: "Exemplo: um card de destaque numa área que já tem um botão cheio.", cta: "Ver no mapa", principal: "Cadastrar minha loja" }
    : { eyebrow: t("Partner Network", "Rede de Parceiros"), title: t("See who is **already in the network**.", "Veja quem **já está na rede**."), description: t("Example: a highlight card in an area that already has a filled button.", "Exemplo: um card de destaque numa área que já tem um botão cheio."), cta: t("See partners", "Ver parceiros"), principal: t("I want to take part", "Quero participar") };
  return (
    <div id="card-partner-contorno" className="scroll-mt-32 space-y-5">
      <div>
        <h3 className={`${display} text-body font-semibold text-foreground`}>{t("Action in pink outline", "Ação em contorno rosa")}</h3>
        <p className="mt-1 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{t(
          "When the area already has a filled button (one filled button per area), the invitation card keeps the brand colour in its action with the pink outline button: cta.variante=\"contorno-marca\". The grey outline is for a neutral action.",
          "Quando a área já tem um botão cheio (um só botão cheio por área), o card de convite mantém a cor da marca na ação com o botão de contorno rosa: cta.variante=\"contorno-marca\". O contorno cinza é para uma ação neutra.",
        )}</p>
      </div>
      <div className="rounded-xl border border-dashed border-border p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-body-sm font-semibold text-foreground">{t("Area with a filled button", "Área com um botão cheio")}</p>
          <Button size="sm">{ex.principal}</Button>
        </div>
        <GradeDeCards colunas={{ base: 1, md: 2 }} className="gap-5">
          <ItemDaGrade>
            <Rotulo>{t("Pink outline: brand highlight", "Contorno rosa: destaque da marca")}</Rotulo>
            <PartnerCard size="p" eyebrow={ex.eyebrow} title={ex.title} description={ex.description} cta={{ label: ex.cta, href: "#card-partner-contorno", variante: "contorno-marca" }} visual={<MapPin />} />
          </ItemDaGrade>
          <ItemDaGrade>
            <Rotulo>{t("Grey outline: neutral action", "Contorno cinza: ação neutra")}</Rotulo>
            <PartnerCard size="p" eyebrow={ex.eyebrow} title={ex.title} description={ex.description} cta={{ label: ex.cta, href: "#card-partner-contorno", variante: "secundaria" }} visual={<MapPin />} />
          </ItemDaGrade>
        </GradeDeCards>
      </div>
      <div>
        <Rotulo>{t("States of the pink outline button", "Estados do botão de contorno rosa")}</Rotulo>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
          <Button variant="contorno-marca">{t("Resting", "Parado")}</Button>
          <Button variant="contorno-marca" className="bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] dark:bg-[color-mix(in_srgb,var(--primary)_14%,transparent)]" tabIndex={-1} aria-hidden>{t("Hover", "Hover")}</Button>
          <Button variant="contorno-marca" className="ring-2 ring-ring ring-offset-2" tabIndex={-1} aria-hidden>{t("Focus", "Foco")}</Button>
          <Button variant="contorno-marca" className="bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] dark:bg-[color-mix(in_srgb,var(--primary)_22%,transparent)]" tabIndex={-1} aria-hidden>{t("Touch", "Toque")}</Button>
          <Button variant="contorno-marca" disabled>{t("Disabled", "Desabilitado")}</Button>
          <Button variant="contorno-marca" carregando>{t("Loading", "Carregando")}</Button>
        </div>
      </div>
      <DataTable
        head={[t("Button", "Botão"), t("When", "Quando"), t("Never", "Nunca")]}
        rows={[
          [t("Filled pill (default)", "Pílula cheia (padrão)"), t("The main action of the card, when nothing else in the area is filled.", "A ação principal do card, quando nada mais na área é cheio."), t("Two in the same area.", "Dois na mesma área.")],
          [t("Pink outline (contorno-marca)", "Contorno rosa (contorno-marca)"), t("The action of a brand highlight card (invitation, map, campaign) in an area that already has a filled button.", "A ação de um card de destaque da marca (convite, mapa, campanha) numa área que já tem um botão cheio."), t("Beside a filled pink pill in the same card; for deleting.", "Ao lado de uma pílula rosa cheia no mesmo card; para excluir.")],
          [t("Grey outline (secondary)", "Contorno cinza (secondary)"), t("A neutral action: cancel, go back, a second option beside the main one.", "Uma ação neutra: cancelar, voltar, uma segunda opção ao lado da principal."), t("As the only action of a highlight card.", "Como a única ação de um card de destaque.")],
        ]}
      />
      <p className="text-body-sm text-muted-foreground">{t("Contrast: text and border in --primary-text over the card, AA in the light and dark themes. Hover: the primary at 6% (14% in dark); touch: 12% (22% in dark). Focus, disabled and loading follow every button.", "Contraste: texto e borda em --primary-text sobre o card, AA no tema claro e no escuro. Hover: a primária a 6% (14% no escuro); toque: 12% (22% no escuro). Foco, desabilitado e carregando seguem todos os botões.")} <Mono>{`<Button variant="contorno-marca">`}</Mono> · <Mono>{`cta={{ …, variante: "contorno-marca" }}`}</Mono></p>
    </div>
  );
}
