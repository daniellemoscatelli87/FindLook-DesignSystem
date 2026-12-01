import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";
import { CardDeFrente, GradeDeFrentes, htmlDoCardDeFrente } from "../../ui/card-frente";
import { LuzDoCursor, useLuzDoCursor } from "../../ui/luz-do-cursor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";

/*
 * Documentação do card com luz (CardDeFrente + LuzDoCursor), 30/11/2026. Arquivo igual nos dois DS: cada página passa
 * o próprio exemplo (no Dani Moscatelli, as frentes reais do Projeto Piloto; no FindLook, um exemplo identificado como
 * tal) e o contraste medido no próprio DS. Segue o padrão de documentação de componente do DS (SectionBlock).
 */

export type ExemploDeFrente = {
  numero: string;
  icone: React.ReactNode;
  titulo: string;
  subtitulo: string;
  descricao: string;
  temas: string[];
};

/** Contraste medido com a luz no ponto mais forte (texto mais fraco do card: o texto corrido). */
export type ContrasteMedido = { claro: string; escuro: string };

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

/** A luz sozinha num Card comum do DS: a classe e o onPointerMove vêm do useLuzDoCursor. */
function CardSoComLuz({ titulo, texto }: { titulo: string; texto: string }) {
  const luz = useLuzDoCursor<HTMLDivElement>();
  return (
    <Card className={`${luz.className} h-full`} onPointerMove={luz.onPointerMove}>
      <LuzDoCursor />
      <CardHeader className="relative">
        <CardTitle>{titulo}</CardTitle>
        <CardDescription>{texto}</CardDescription>
      </CardHeader>
      <CardContent className="relative" />
    </Card>
  );
}

export function CardComLuzDocs({
  id,
  exemplos,
  ficticio = false,
  contraste,
}: {
  id: string;
  /** Três ou mais frentes de exemplo (as três primeiras aparecem nas demonstrações). */
  exemplos: ExemploDeFrente[];
  ficticio?: boolean;
  contraste: ContrasteMedido;
}) {
  const { t } = useI18n();
  const sufixo = ficticio ? t(" · example", " · exemplo") : "";
  const tres = exemplos.slice(0, 3);
  const [a, b, c] = tres;
  const rotuloTemas = t("Topics", "Temas");
  const cards = (tom?: "escuro") =>
    tres.map((f) => (
      <CardDeFrente key={f.numero} tom={tom} icone={f.icone} titulo={f.titulo} subtitulo={f.subtitulo} descricao={f.descricao} temas={f.temas} rotuloTemas={rotuloTemas} nivelTitulo="h3" />
    ));
  const html = htmlDoCardDeFrente({
    id: "frente-1",
    svgDoIcone: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">…</svg>`,
    titulo: a.titulo,
    subtitulo: a.subtitulo,
    descricao: a.descricao,
    temas: a.temas,
  });

  return (
    <SectionBlock
      id={id}
      titulo={t("Card with light", "Card com luz")}
      quando={t(
        "Use it for three to six items of the same kind that a page presents side by side: areas of work, services, the steps or pillars of a programme. On a computer, a soft light in the brand colour follows the mouse inside the card and the border lights up a little; the card lifts and the icon swings. It works on light pages (white card) and inside dark sections (light glass). The light alone (LuzDoCursor) can go on any other DS card. Don't use it for clickable cards (use the CardDeNavegacao), for lists with many items, or for content with numbers or actions (use the Card of the DS).",
        "Use para três a seis itens do mesmo tipo que a página apresenta lado a lado: frentes de atuação, serviços, as etapas ou os eixos de um programa. No computador, uma luz suave na cor da marca segue o mouse por dentro do card e o contorno acende de leve; o card sobe e o ícone dá um balanço. Funciona em páginas claras (card branco) e dentro de seções escuras (vidro claro). A luz sozinha (LuzDoCursor) pode ir em qualquer outro card do DS. Não use em card clicável (use o CardDeNavegacao), em listas com muitos itens nem para conteúdo com números ou ações (use o Card do DS).",
      )}
      arquivo="ui/card-frente.tsx · ui/luz-do-cursor.tsx · ui/ligar-luz-do-cursor.ts · styles/theme.css (.ds-card-frente, .ds-com-luz)"
      nomes={["CardDeFrente", "GradeDeFrentes", "LuzDoCursor", "useLuzDoCursor", "ligarLuzDoCursor", "htmlDoCardDeFrente"]}
      api={`import { CardDeFrente, GradeDeFrentes } from "@/app/components/ui/card-frente";
import { Search } from "lucide-react";

<GradeDeFrentes rotulo="${t("Areas of work", "Frentes de atuação")}">
  <CardDeFrente
    icone={<Search />}
    titulo="${a.titulo}"
    subtitulo="${a.subtitulo}"
    descricao="…"
    temas={${JSON.stringify(a.temas)}}
  />
  …
</GradeDeFrentes>

// Numa seção escura de uma página clara: tom="escuro" (ou a classe dark na seção).
// A luz sozinha em outro card do DS:
import { LuzDoCursor, useLuzDoCursor } from "@/app/components/ui/luz-do-cursor";

const luz = useLuzDoCursor();                          // useLuzDoCursor(undefined, { contorno: false }): só a luz, sem contorno aceso
<Card className={luz.className} onPointerMove={luz.onPointerMove}>
  <LuzDoCursor />
  <CardHeader className="relative">…</CardHeader>   {/* o conteúdo fica acima da luz */}
</Card>`}
      faca={[
        t("Three to six cards of the same kind, with short topics (one or two words).", "De três a seis cards do mesmo tipo, com temas curtos (uma ou duas palavras)."),
        t("Inside a dark section, put the class dark on the section (or tom=\"escuro\" on the card): the card becomes glass and the light uses the dark strength.", "Numa seção escura, ponha a classe dark na seção (ou tom=\"escuro\" no card): o card vira vidro e a luz usa a força do escuro."),
        t("Use the GradeDeFrentes: one card under the other on phones, two or three columns with the same height.", "Use a GradeDeFrentes: um card embaixo do outro no celular, duas ou três colunas com a mesma altura."),
      ]}
      naoFaca={[
        t("Don't make the light stronger or white: the text must stay at 4.5:1 or more under the light.", "Não deixe a luz mais forte nem branca: o texto tem de ficar com 4,5:1 ou mais debaixo da luz."),
        t("Don't put a button or link that looks like the whole card's action: this card only informs.", "Não ponha botão ou link que pareça a ação do card inteiro: este card só informa."),
        t("Don't invent topics or areas of work: the content comes from the product.", "Não invente temas nem frentes: o conteúdo vem do produto."),
      ]}
    >
      <ShowcaseCard rotulo={t("Live: in the page's theme (switch the theme at the top)", "Ao vivo: no tema da página (troque o tema no alto)") + sufixo}>
        <div className="rounded-lg bg-background p-4 sm:p-6">
          <GradeDeFrentes rotulo={t("Areas of work", "Frentes de atuação")} className="lg:max-w-none">{cards()}</GradeDeFrentes>
        </div>
      </ShowcaseCard>
      <ShowcaseCard rotulo={t("Live: inside a dark section", "Ao vivo: dentro de uma seção escura") + sufixo}>
        <div className="dark rounded-lg bg-background p-4 sm:p-6">
          <GradeDeFrentes rotulo={t("Areas of work, dark section", "Frentes de atuação, seção escura")} className="lg:max-w-none">{cards("escuro")}</GradeDeFrentes>
        </div>
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          "Light theme: white card with the DS border, the light is the brand colour at 8%. Dark theme: light glass over the dark background (white at 4%, border at 12%, blur), the light is the brand colour at 22%. In both, the border lights up with --primary-text at 35%. In dark, the subtitle and the body text are a little lighter than the theme default (--primary-text and --muted-foreground mixed with white and --foreground), so they stay at 4.5:1 or more when the light passes over them on a coloured section. Optional: the large number in the corner and the bar that grows at the top (mostrarNumero, barra), and the topics (without topics, the divider goes too). The light alone (LuzDoCursor) on any DS card. Without the lit border: useLuzDoCursor(onPointerMove, { contorno: false }), or the class .ds-com-luz--sem-contorno in plain HTML (the testimonial card uses it).",
          "Tema claro: card branco com a borda do DS, a luz é a cor da marca a 8%. Tema escuro: vidro claro sobre o fundo escuro (branco a 4%, borda a 12%, desfoque), a luz é a cor da marca a 22%. Nos dois, o contorno acende com --primary-text a 35%. No escuro, o subtítulo e o texto corrido ficam um pouco mais claros que o padrão do tema (--primary-text e --muted-foreground misturados com branco e --foreground), para continuarem com 4,5:1 ou mais quando a luz passa por cima deles numa seção de fundo colorido. Opcionais: o número grande no canto e a barra que cresce no topo (mostrarNumero, barra), e os temas (sem temas, o divisor também sai). A luz sozinha (LuzDoCursor) em qualquer card do DS. Sem o contorno aceso: useLuzDoCursor(onPointerMove, { contorno: false }), ou a classe .ds-com-luz--sem-contorno em HTML puro (o card de depoimento usa assim).",
        )}</Apoio>
      </div>
      {/* Uma variação por linha: os conteúdos são diferentes (com e sem temas, só a luz), então não ficam lado a lado. */}
      <div className="space-y-4">
        <ShowcaseCard rotulo={t("With number and bar", "Com número e barra") + sufixo}>
          <div className="max-w-md">
            <CardDeFrente numero={b.numero} mostrarNumero barra icone={b.icone} titulo={b.titulo} subtitulo={b.subtitulo} descricao={b.descricao} temas={b.temas} rotuloTemas={rotuloTemas} nivelTitulo="h3" />
          </div>
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Without topics", "Sem temas") + sufixo}>
          <div className="max-w-md">
            <CardDeFrente icone={c.icone} titulo={c.titulo} subtitulo={c.subtitulo} descricao={c.descricao} temas={[]} nivelTitulo="h3" />
          </div>
        </ShowcaseCard>
        <ShowcaseCard rotulo={t("Only the light, on a DS Card", "Só a luz, num Card do DS") + sufixo}>
          <div className="max-w-md">
            <CardSoComLuz titulo={a.titulo} texto={a.descricao} />
          </div>
        </ShowcaseCard>
      </div>

      <div className="space-y-2">
        <Subtitulo>{t("States", "Estados")}</Subtitulo>
      </div>
      <DataTable
        head={[t("State", "Estado"), t("What happens", "O que acontece")]}
        rows={[
          [t("Rest", "Repouso"), t("No light, no shadow (cards are border-only), thin border. Light: icon on the light brand base. Dark: glass with a line of light at the top, icon in glass.", "Sem luz e sem sombra (card só de borda), borda fina. Claro: ícone na base clara da marca. Escuro: vidro com o filete de luz no topo, ícone no vidro.")],
          [t("Hover (mouse)", "Hover (mouse)"), t("The light appears and follows the mouse; the border lights up (--primary-text at 35%); the card lifts 6 px with --shadow-xl; the icon swings. Light: the icon base fills with the brand colour. Dark: the icon stays in glass (the card is not clickable). Number and bar, when on: the number turns to the highlight colour and the bar grows.", "A luz aparece e segue o mouse; o contorno acende (--primary-text a 35%); o card sobe 6 px com a --shadow-xl; o ícone dá um balanço. Claro: a base do ícone fica cheia na cor da marca. Escuro: o ícone continua no vidro (o card não é clicável). Número e barra, quando ligados: o número ganha a cor de destaque e a barra cresce.")],
          [t("Keyboard focus inside", "Foco do teclado dentro"), t("If the card holds a link or button, its keyboard focus turns the light on (still) and lights the border.", "Se o card tiver um link ou botão, o foco do teclado nele acende a luz (parada) e o contorno.")],
          [t("Reduced motion", "Menos movimento"), t("The card does not lift, the icon does not swing and the light does not follow the mouse: it appears still, coming from the top of the card.", "O card não sobe, o ícone não balança e a luz não segue o mouse: ela aparece parada, vinda do alto do card.")],
          [t("Touch", "Toque"), t("No light, no lit border, no lift: a tap does nothing, because the card is not clickable.", "Sem luz, sem contorno aceso e sem subir: o toque não faz nada, porque o card não é clicável.")],
          [t("Reduced transparency", "Menos transparência"), t("Dark theme: the glass becomes a solid background (--secondary).", "Tema escuro: o vidro vira fundo sólido (--secondary).")],
        ]}
      />

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>icone, titulo, subtitulo, descricao</Mono>, t("Content. The icon is decorative (Lucide or a stroke-2 SVG).", "Conteúdo. O ícone é decorativo (Lucide ou SVG de traço 2).")],
          [<Mono>temas, rotuloTemas</Mono>, t("Topics in EtiquetaDeTema (a list named \"Temas\"). Empty: no topics and no divider.", "Temas em EtiquetaDeTema (uma lista com o nome \"Temas\"). Vazio: sem temas e sem divisor.")],
          [<Mono>tom</Mono>, t("\"auto\" (default): follows the theme where the card is. \"escuro\": always the dark glass.", "\"auto\" (padrão): segue o tema de onde o card está. \"escuro\": sempre o vidro do escuro.")],
          [<Mono>numero + mostrarNumero</Mono>, t("Large decorative number in the top right corner (hidden from screen readers).", "Número grande decorativo no canto superior direito (oculto para leitores de tela).")],
          [<Mono>barra</Mono>, t("Brand-colour bar that grows at the top on hover.", "Barra na cor da marca que cresce no topo no hover.")],
          [<Mono>nivelTitulo</Mono>, t("Heading level of the title (h3 by default).", "Nível do título (h3 por padrão).")],
          [<Mono>GradeDeFrentes rotulo</Mono>, t("The grid: one column up to 767 px, two from 768 px, three from 1024 px; a named region.", "A grade: uma coluna até 767 px, duas a partir de 768 px, três a partir de 1024 px; uma região com nome.")],
          [<Mono>LuzDoCursor, useLuzDoCursor()</Mono>, t("The light alone: the layer (first child of the card) and the card props (class ds-com-luz and onPointerMove).", "A luz sozinha: a camada (primeiro filho do card) e as props do card (classe ds-com-luz e onPointerMove).")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</Subtitulo>
        <Apoio>{t(
          "The same classes, from theme.css (block @ds-css-puro:card-com-luz). The light needs a tiny script that tells each card where the mouse is: import ligarLuzDoCursor from ui/ligar-luz-do-cursor.ts and call it once after the cards are on the page. Without the script the card still works, with the light still. In a dark section, the class dark on the section. htmlDoCardDeFrente gives the HTML of one card.",
          "As mesmas classes, do theme.css (bloco @ds-css-puro:card-com-luz). A luz precisa de um script pequeno, que conta a cada card onde o mouse está: importe ligarLuzDoCursor de ui/ligar-luz-do-cursor.ts e chame uma vez, depois que os cards estiverem na página. Sem o script, o card continua funcionando, com a luz parada. Numa seção escura, a classe dark na seção. O htmlDoCardDeFrente dá o HTML de um card.",
        )}</Apoio>
        <CodeBlock>{`<section class="dark">   <!-- só numa seção escura -->
  <div class="ds-grade-frentes" role="region" aria-label="${t("Areas of work", "Frentes de atuação")}">
${html.split("\n").map((l) => "    " + l).join("\n")}
    …
  </div>
</section>

<script type="module">
  import { ligarLuzDoCursor } from "…/components/ui/ligar-luz-do-cursor";
  ligarLuzDoCursor();   // todos os .ds-com-luz da página
</script>`}</CodeBlock>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        {t(
          `Each card is an article named by its title (aria-labelledby); the topics are a list named "Temas". The icon, the light, the number and the bar are decorative (aria-hidden). Contrast measured with the light at its strongest point, on the weakest text of the card (the body text): ${contraste.claro} in the light theme and ${contraste.escuro} in the dark theme; title and subtitle stay higher. Nothing depends on the hover: it only decorates. Reduced motion: no lift, no swing and the light stays still. Touch: no hover effects.`,
          `Cada card é um article nomeado pelo título (aria-labelledby); os temas são uma lista com o nome "Temas". O ícone, a luz, o número e a barra são decorativos (aria-hidden). Contraste medido com a luz no ponto mais forte, no texto mais fraco do card (o texto corrido): ${contraste.claro} no tema claro e ${contraste.escuro} no escuro; título e subtítulo ficam acima disso. Nada depende do hover: ele só enfeita. Menos movimento: sem subir, sem balanço e a luz parada. Toque: sem efeitos de hover.`,
        )}
      </Callout>
    </SectionBlock>
  );
}
