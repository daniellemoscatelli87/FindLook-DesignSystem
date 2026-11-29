import React from "react";
import { Archive, ArrowRight, Bell, CircleCheck, CircleX, Hourglass, Info, Sparkles } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionHeader } from "./SectionHeader";
import { DataTable, DoDont, Mono } from "./Guidance";
import { navegarPara } from "./VejaEm";
import { GradeDeCards } from "../../ui/grade-de-cards";
import { Card, CardContent, CardFooter } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { EtiquetaComMarcador, EtiquetaDeSecao, EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "../../ui/etiqueta";
import { GrupoDePilulasDeDestaque, PilulaDeDestaque } from "../../ui/pilula-de-destaque";
import { ChipDeEstado, type TomDoChip } from "../../ui/chip-de-estado";
import { BotaoDeNotificacoes } from "../../ui/painel-shell";
import type { LucideIcon } from "lucide-react";

/* Etiquetas: os tipos (decisões da dona do produto, 28 e 29/11/2026). A mesma documentação nos dois design systems;
   cada DS passa os seus exemplos (textos reais dos seus sites e painéis). Não é componente do DS (andaime de
   documentação). */

export type EstadoDeExemplo = { estado: string; tom: TomDoChip; icone?: LucideIcon; nomeDoIcone?: string; ponto?: "aceso" | "apagado" };

export type ExemplosDeEtiquetas = {
  /** Etiqueta de abertura do topo de uma página (hero). */
  abertura: { texto: string; icone?: LucideIcon };
  /** Etiqueta de abertura sobre fundo escuro (variante contorno). */
  aberturaEscura: { texto: string; icone?: LucideIcon };
  /** Destaque sobre a foto de um card. */
  sobreFoto: { texto: string; foto?: string; alt: string; ilustracao?: React.ReactNode };
  /** Etiquetas de seção e o título de exemplo da primeira. */
  secoes: string[];
  tituloDaSecao: string;
  /** Temas de um item. */
  temas: string[];
  /** Pílulas de destaque (credenciais, prova social). */
  pilulas: { icone: LucideIcon; texto: string }[];
  /** Estados do painel, já com tom e ícone. */
  estados: EstadoDeExemplo[];
  /** De onde vêm os estados da tabela (estados reais do painel, ou exemplos). */
  origemDosEstados: string;
};

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-hidden whitespace-pre-wrap break-words rounded-md border border-border bg-muted p-4 font-[family-name:var(--font-mono)] text-label leading-relaxed text-foreground">
      {children}
    </pre>
  );
}

function Tipo({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-32 space-y-6 border-t border-border pt-12">
      <h3 className="font-[family-name:var(--font-display)] text-h4 font-bold tracking-[-0.01em] text-foreground [text-wrap:pretty]">{titulo}</h3>
      {children}
    </div>
  );
}

function Paragrafo({ children }: { children: React.ReactNode }) {
  return <p className="max-w-3xl text-body leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h4 className="text-body font-semibold text-foreground">{children}</h4>;
}

/** Duas molduras lado a lado: o tema da página e o escuro (a classe .dark troca os tokens só dentro dela). */
function ClaroEscuro({ children, centro = false }: { children: React.ReactNode; centro?: boolean }) {
  const { t } = useI18n();
  const caixa = `flex min-h-28 flex-wrap items-center gap-3 rounded-xl border border-border p-6 ${centro ? "justify-center" : ""}`;
  return (
    <GradeDeCards className="gap-4 md:grid-cols-2" layout="grade">
      <div>
        <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Page theme (light or dark, as chosen at the top)", "Tema da página (claro ou escuro, como escolhido no topo)")}</p>
        <div className={`${caixa} bg-card`}>{children}</div>
      </div>
      <div>
        <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Always dark", "Sempre escuro")}</p>
        <div className={`dark ${caixa} bg-background text-foreground`}>{children}</div>
      </div>
    </GradeDeCards>
  );
}

export function SecaoEtiquetas({ exemplos: ex }: { exemplos: ExemplosDeEtiquetas }) {
  const { t } = useI18n();
  const IconeAbertura = ex.abertura.icone;
  const IconeEscura = ex.aberturaEscura.icone;
  const ir = (ancora: string) => navegarPara("badges", ancora);

  const tipos = [
    {
      id: "etiqueta-com-marcador",
      nome: t("Tag with marker", "Etiqueta com marcador"),
      para: t("Opens a page (hero) or highlights a card's photo.", "Abre uma página (hero) ou destaca a foto de um card."),
      quantas: t("One per page · one per card", "Uma por página · uma por card"),
      exemplo: <EtiquetaComMarcador>{ex.sobreFoto.texto}</EtiquetaComMarcador>,
    },
    {
      id: "etiqueta-de-secao",
      nome: t("Section tag", "Etiqueta de seção"),
      para: t("Names the subject of a section, above its title.", "Nomeia o assunto de uma seção, acima do título."),
      quantas: t("One per section", "Uma por seção"),
      exemplo: <EtiquetaDeSecao>{[...ex.secoes].sort((a, b) => a.length - b.length)[0]}</EtiquetaDeSecao>,
    },
    {
      id: "pilula-de-destaque-tipo",
      nome: t("Highlight pill", "Pílula de destaque"),
      para: t("Credentials and social proof: icon and a short phrase.", "Credenciais e prova social: ícone e uma frase curta."),
      quantas: t("Two to four, in a group", "De duas a quatro, em grupo"),
      exemplo: (
        <GrupoDePilulasDeDestaque alinhamento="inicio" aria-label={t("Highlight example", "Exemplo de destaque")}>
          <PilulaDeDestaque icone={ex.pilulas[0].icone}>{ex.pilulas[0].texto}</PilulaDeDestaque>
        </GrupoDePilulasDeDestaque>
      ),
    },
    {
      id: "etiqueta-de-tema",
      nome: t("Topic tag", "Etiqueta de tema"),
      para: t("The area, segment or subject of an item.", "A área, o segmento ou o assunto de um item."),
      quantas: t("Several per item", "Várias por item"),
      exemplo: (
        <GrupoDeEtiquetasDeTema aria-label={t("Topics example", "Exemplo de temas")}>
          {ex.temas.slice(0, 2).map(tema => <EtiquetaDeTema key={tema}>{tema}</EtiquetaDeTema>)}
        </GrupoDeEtiquetasDeTema>
      ),
    },
    {
      id: "etiqueta-de-estado",
      nome: t("Status tag", "Etiqueta de estado"),
      para: t("The state of an item, always with an icon.", "O estado de um item, sempre com ícone."),
      quantas: t("One per item", "Uma por item"),
      exemplo: (
        <span className="flex flex-wrap gap-2">
          {ex.estados.filter(e => e.tom === "novo" || e.tom === "sucesso").slice(0, 2).map(e => {
            const I = e.icone;
            return <ChipDeEstado key={e.estado} tom={e.tom} ponto={e.ponto} icone={I ? <I /> : undefined}>{e.estado}</ChipDeEstado>;
          })}
        </span>
      ),
    },
    {
      id: "badge-contador",
      nome: t("Not a tag: counter", "Não é etiqueta: contador"),
      para: t("Numbers in tabs and lists (Badge); the bell keeps the brand colour.", "Números em abas e listas (Badge); o sino fica na cor da marca."),
      quantas: t("Next to what it counts", "Junto do que conta"),
      exemplo: <span className="flex items-center gap-3"><span className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground">{t("Messages", "Mensagens")} <Badge variant="secondary">12</Badge></span></span>,
    },
  ];

  const linhasDeEstado = ex.estados.map(e => {
    const I = e.icone;
    return [
      <ChipDeEstado tom={e.tom} ponto={e.ponto} icone={I ? <I /> : undefined}>{e.estado}</ChipDeEstado>,
      <Mono>{e.tom}</Mono>,
      e.ponto ? t(`dot (${e.ponto})`, `ponto (${e.ponto})`) : <Mono>{e.nomeDoIcone ?? ""}</Mono>,
    ];
  });

  return (
    <section id="etiquetas" className="scroll-mt-32 space-y-10">
      <SectionHeader
        title={t("Tags: the types", "Etiquetas: os tipos")}
        description={t(
          "Five kinds of tag, each with one job, one drawing and the situations where it is used: a model to replicate on any page, in any product. The owner's decision (28 and 29/11/2026): \"we won't take, for example, the hero tag; we will take types ... and explain in which situations they are used, that is, creating a model to be replicated.\"",
          "Cinco tipos de etiqueta, cada um com um papel só, um desenho só e as situações em que é usado: um modelo para replicar em qualquer página, em qualquer produto. Decisão da dona do produto (28 e 29/11/2026): \"a gente não vai levar por exemplo tag do Hero, a gente vai levar tipos ... e explicar em que situações eles são usados, ou seja criando um modelo a ser replicado.\"",
        )}
      />

      <GradeDeCards className="gap-4 md:grid-cols-2 lg:grid-cols-3" data-demo="etiquetas-tipos">
        {tipos.map(tp => (
          <Card key={tp.id} className="gap-0">
            <CardContent className="flex flex-1 flex-col gap-4 pb-6 pt-6">
              <div className="flex min-h-16 items-center rounded-lg bg-muted/50 px-4 py-3">{tp.exemplo}</div>
              <div className="space-y-1">
                <h3 className="text-body font-bold text-foreground">{tp.nome}</h3>
                <p className="text-body-sm leading-relaxed text-muted-foreground">{tp.para}</p>
                <p className="text-label font-medium text-foreground">{tp.quantas}</p>
              </div>
            </CardContent>
            <CardFooter className="mt-auto justify-end border-t border-border pt-4 pb-4">
              <Button type="button" variant="outline" size="sm" onClick={() => ir(tp.id)} aria-label={`${t("See details", "Ver detalhes")}: ${tp.nome}`}>
                {t("See details", "Ver detalhes")} <ArrowRight aria-hidden />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </GradeDeCards>

      <DataTable
        head={[t("Type", "Tipo"), t("Shape and colour", "Forma e cor"), t("Use it for", "Use para"), t("Not for", "Não use para")]}
        rows={[
          [t("Tag with marker", "Etiqueta com marcador"), t("White pill, dot or icon in the brand colour, uppercase", "Pílula branca, ponto ou ícone na cor da marca, caixa alta"), t("The opening of a page; the highlight over a card's photo", "A abertura de uma página; o destaque sobre a foto de um card"), t("Sections, states, counts", "Seções, estados, contagens")],
          [t("Section tag", "Etiqueta de seção"), t("Light brand pill, no dot, uppercase", "Pílula no tom claro da marca, sem ponto, caixa alta"), t("The subject of a section, above the title", "O assunto de uma seção, acima do título"), t("The top of the page (hero); clicks", "O topo da página (hero); cliques")],
          [t("Highlight pill", "Pílula de destaque"), t("Light grey pill, icon in the brand colour, normal case", "Pílula cinza clara, ícone na cor da marca, como escrito"), t("Credentials and social proof", "Credenciais e prova social"), t("Actions, states", "Ações, estados")],
          [t("Topic tag", "Etiqueta de tema"), t("Grey rectangle, normal case", "Retângulo cinza, como escrito"), t("Area, segment, subject; several per item", "Área, segmento, assunto; várias por item"), t("Filters (use the filter chip), states", "Filtros (use o chip filtrável), estados")],
          [t("Status tag", "Etiqueta de estado"), t("Pill in the state's tone, always with an icon; \"new\" is the only filled one", "Pílula no tom do estado, sempre com ícone; \"novo\" é a única preenchida"), t("The state of an item", "O estado de um item"), t("Topics, counts", "Temas, contagens")],
        ]}
      />

      {/* 1. Etiqueta com marcador */}
      <Tipo id="etiqueta-com-marcador" titulo={t("1. Tag with marker", "1. Etiqueta com marcador")}>
        <Paragrafo>
          {t(
            "White background, thin graphite-200 border, a small shadow, graphite-700 text in bold uppercase with wide letter spacing, and a marker before the text: the 8 px dot in the brand colour (default, always still, it never blinks) or a Lucide icon. It replaces the old hero tag (Selo) and the old highlight seal over photos. The owner's decision: \"Standardise the hero tags so that all have the same type size, height and colour.\"",
            "Fundo branco, borda fina graphite-200, sombra pequena, texto graphite-700 em negrito, caixa alta e espaçamento largo, e um marcador antes do texto: o ponto de 8 px na cor da marca (padrão, sempre parado, nunca pisca) ou um ícone Lucide. Substitui o antigo Selo (tag do hero) e o antigo selo de destaque sobre fotos. Decisão da dona do produto: \"Padronize as etiquetas do Hero para que todas tenham o mesmo tamanho de tipografia altura cor.\"",
          )}
        </Paragrafo>
        <DataTable
          head={[t("Situation", "Situação"), t("How", "Como")]}
          rows={[
            [t("a) Opening tag at the top of a page (hero)", "a) Etiqueta de abertura no topo de uma página (hero)"), t("One per page, right above the title. Automatic size.", "Uma por página, logo acima do título. Tamanho automático.")],
            [t("b) Highlight over a card's photo", "b) Destaque sobre a foto de um card"), t("At most one per card, in the top left corner of the photo, always in the phone size (tamanho=\"pequena\").", "No máximo uma por card, no canto superior esquerdo da foto, sempre no tamanho do celular (tamanho=\"pequena\").")],
            [t("On a dark background", "Sobre fundo escuro"), t("variante=\"contorno\": only the light border and the text, no background or shadow.", "variante=\"contorno\": só a borda clara e o texto, sem fundo nem sombra.")],
          ]}
        />
        <ClaroEscuro>
          <EtiquetaComMarcador>{ex.abertura.texto}</EtiquetaComMarcador>
          {IconeAbertura && <EtiquetaComMarcador marcador={<IconeAbertura />}>{ex.abertura.texto}</EtiquetaComMarcador>}
          <EtiquetaComMarcador tamanho="pequena">{ex.sobreFoto.texto}</EtiquetaComMarcador>
        </ClaroEscuro>
        <GradeDeCards className="gap-4 md:grid-cols-2" layout="grade">
          <div>
            <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Over a card's photo", "Sobre a foto de um card")}</p>
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
              {ex.sobreFoto.foto ? <img src={ex.sobreFoto.foto} alt={ex.sobreFoto.alt} className="absolute inset-0 size-full object-cover" loading="lazy" /> : <span className="absolute inset-0 flex items-center justify-center text-muted-foreground">{ex.sobreFoto.ilustracao}</span>}
              <EtiquetaComMarcador tamanho="pequena" className="absolute left-4 top-4">{ex.sobreFoto.texto}</EtiquetaComMarcador>
            </div>
          </div>
          <div>
            <p className="mb-2 text-label font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("Outline, on a dark background", "Contorno, sobre fundo escuro")}</p>
            <div className="dark flex aspect-[16/9] flex-col items-start justify-center gap-3 rounded-xl border border-border bg-background p-6 text-foreground">
              <EtiquetaComMarcador variante="contorno" marcador={IconeEscura ? <IconeEscura /> : "ponto"}>{ex.aberturaEscura.texto}</EtiquetaComMarcador>
              <span aria-hidden className="h-3 w-3/4 rounded-full bg-muted" />
              <span aria-hidden className="h-3 w-1/2 rounded-full bg-muted" />
            </div>
          </div>
        </GradeDeCards>
        <DataTable
          head={[t("Measure", "Medida"), t("Phone (up to 639 px)", "Celular (até 639 px)"), t("Computer (640 px or more)", "Computador (640 px ou mais)")]}
          rows={[
            [t("Height", "Altura"), "28 px", "32 px"],
            [t("Text", "Texto"), t("11 px, bold, uppercase, 0.18em", "11 px, negrito, caixa alta, 0,18em"), t("12 px, bold, uppercase, 0.2em", "12 px, negrito, caixa alta, 0,2em")],
            [t("Side padding", "Respiro dos lados"), "12 px", "16 px"],
            [t("Marker", "Marcador"), t("8 px dot or 14 px icon, 8 px from the text", "ponto de 8 px ou ícone de 14 px, a 8 px do texto"), t("the same", "o mesmo")],
            [t("Over a photo (pequena)", "Sobre foto (pequena)"), t("28 px at every width", "28 px em qualquer largura"), "—"],
          ]}
        />
        <Subtitulo>{t("React and plain HTML", "React e HTML puro")}</Subtitulo>
        <CodeBlock>{`import { EtiquetaComMarcador } from "@/app/components/ui/etiqueta";

<EtiquetaComMarcador>${ex.abertura.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador marcador={<MapPin />}>${ex.abertura.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador tamanho="pequena">${ex.sobreFoto.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador variante="contorno" marcador={<Store />}>${ex.aberturaEscura.texto}</EtiquetaComMarcador>`}</CodeBlock>
        <CodeBlock>{`<span class="ds-etiqueta-marcador"><span class="ds-etiqueta-marcador__ponto" aria-hidden="true"></span><span class="ds-etiqueta__texto">${ex.abertura.texto}</span></span>
<!-- ícone no lugar do ponto: <svg class="ds-etiqueta-marcador__icone" aria-hidden="true" …>…</svg> -->
<!-- sobre foto: class="ds-etiqueta-marcador ds-etiqueta-marcador--pequena" · fundo escuro: ds-etiqueta-marcador--contorno -->`}</CodeBlock>
        <DataTable
          head={[t("Prop or class", "Prop ou classe"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>marcador</Mono>, t("\"ponto\" (default) or a Lucide icon (marcador={<MapPin />}), in the brand colour. One marker only.", "\"ponto\" (padrão) ou um ícone Lucide (marcador={<MapPin />}), na cor da marca. Um marcador só.")],
            [<Mono>variante</Mono>, t("\"clara\" (default) or \"contorno\" for dark backgrounds.", "\"clara\" (padrão) ou \"contorno\" para fundo escuro.")],
            [<Mono>tamanho</Mono>, t("\"auto\" (default: 28 px on phones, 32 px from 640 px) or \"pequena\" (always 28 px, over photos).", "\"auto\" (padrão: 28 px no celular, 32 px a partir de 640 px) ou \"pequena\" (sempre 28 px, sobre fotos).")],
            [<Mono>.ds-etiqueta-marcador · __ponto · __icone · --pequena · --contorno</Mono>, t("The same drawing in plain HTML pages (theme.css, block \"@ds-css-puro\"); ready HTML from htmlDaEtiquetaComMarcador.", "O mesmo desenho nas páginas de HTML puro (theme.css, bloco \"@ds-css-puro\"); HTML pronto em htmlDaEtiquetaComMarcador.")],
            [<Mono>Selo</Mono>, t("Obsolete: it still works and draws this tag, so nothing breaks. Use EtiquetaComMarcador in new work.", "Obsoleto: continua funcionando e desenha esta etiqueta, para nada quebrar. Em trabalho novo, use a EtiquetaComMarcador.")],
          ]}
        />
        <DoDont
          dos={[
            t("One opening tag per page, right above the title.", "Uma etiqueta de abertura por página, logo acima do título."),
            t("Two to four words; the component puts them in uppercase.", "De duas a quatro palavras; o componente põe em caixa alta."),
            t("Over a photo, the small size, in the top left corner.", "Sobre foto, o tamanho pequeno, no canto superior esquerdo."),
          ]}
          donts={[
            t("Don't make the dot blink: blinking means \"live\" (the Online status tag).", "Não faça o ponto piscar: piscar quer dizer \"ao vivo\" (a etiqueta de estado Online)."),
            t("Don't use a dot and an icon together, or change the colours.", "Não use ponto e ícone juntos, nem mude as cores."),
            t("Don't use it above section titles: that is the section tag.", "Não use acima de título de seção: isso é a etiqueta de seção."),
          ]}
        />
      </Tipo>

      {/* 2. Etiqueta de seção */}
      <Tipo id="etiqueta-de-secao" titulo={t("2. Section tag", "2. Etiqueta de seção")}>
        <Paragrafo>
          {t(
            "Above a section title, naming its subject. One per section, not clickable, no dot. The model is the \"PROVA SOCIAL & RECONHECIMENTO\" tag of the Dani Moscatelli home page: the light tone of the brand in the background and border, the brand text colour, bold uppercase with 0.2em letter spacing.",
            "Acima do título de uma seção, nomeando o assunto dela. Uma por seção, sem clique, sem ponto. O modelo é a etiqueta \"PROVA SOCIAL & RECONHECIMENTO\" da página inicial do site Dani Moscatelli: o tom claro da marca no fundo e na borda, o texto na cor de texto da marca, negrito, caixa alta e espaçamento de 0,2em.",
          )}
        </Paragrafo>
        <div className="rounded-xl border border-border bg-card px-6 py-10 text-center">
          <EtiquetaDeSecao className="mb-4">{ex.secoes[0]}</EtiquetaDeSecao>
          <p className="mx-auto max-w-[32ch] font-[family-name:var(--font-display)] text-h3 font-bold leading-tight tracking-[-0.02em] text-foreground [text-wrap:balance]">{ex.tituloDaSecao}</p>
        </div>
        <ClaroEscuro centro>
          {ex.secoes.map(s => <EtiquetaDeSecao key={s}>{s}</EtiquetaDeSecao>)}
        </ClaroEscuro>
        <DataTable
          head={[t("Measure", "Medida"), t("Phone (up to 639 px)", "Celular (até 639 px)"), t("Computer (640 px or more)", "Computador (640 px ou mais)")]}
          rows={[
            [t("Height", "Altura"), "25 px", "30 px"],
            [t("Text", "Texto"), t("11 px, bold, uppercase, 0.18em", "11 px, negrito, caixa alta, 0,18em"), t("12 px, bold, uppercase, 0.2em", "12 px, negrito, caixa alta, 0,2em")],
            [t("Side padding", "Respiro dos lados"), "12 px", "16 px"],
            [t("Colours, light", "Cores, claro"), t("background brand 50, border brand 100, text --primary-text", "fundo tom 50 da marca, borda tom 100, texto --primary-text"), t("the same", "as mesmas")],
            [t("Colours, dark", "Cores, escuro"), t("background brand at 15%, border brand 300 at 35%, text brand 300", "fundo marca a 15%, borda tom 300 a 35%, texto tom 300"), t("the same", "as mesmas")],
          ]}
        />
        <Subtitulo>{t("React and plain HTML", "React e HTML puro")}</Subtitulo>
        <CodeBlock>{`import { EtiquetaDeSecao } from "@/app/components/ui/etiqueta";

<EtiquetaDeSecao>${ex.secoes[0]}</EtiquetaDeSecao>
<h2>…</h2>

<span class="ds-etiqueta-secao"><span class="ds-etiqueta__texto">${ex.secoes[0]}</span></span>`}</CodeBlock>
        <DataTable
          head={[t("Prop or class", "Prop ou classe"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>children</Mono>, t("The subject, one to three words; the component puts it in uppercase.", "O assunto, de uma a três palavras; o componente põe em caixa alta.")],
            [<Mono>.ds-etiqueta-secao</Mono>, t("The same drawing in plain HTML; tokens --etiqueta-secao-fundo and --etiqueta-secao-borda change by theme. Ready HTML from htmlDaEtiquetaDeSecao.", "O mesmo desenho em HTML puro; os tokens --etiqueta-secao-fundo e --etiqueta-secao-borda mudam com o tema. HTML pronto em htmlDaEtiquetaDeSecao.")],
            [<Mono>SeloSecao</Mono>, t("Obsolete: it still works and draws this tag (without the icon). Use EtiquetaDeSecao in new work.", "Obsoleto: continua funcionando e desenha esta etiqueta (sem o ícone). Em trabalho novo, use a EtiquetaDeSecao.")],
          ]}
        />
        <DoDont
          dos={[t("One per section, centred when the title is centred.", "Uma por seção, centralizada quando o título é centralizado."), t("Name the subject in one to three words.", "Nomeie o assunto em uma a três palavras.")]}
          donts={[t("Don't use it at the top of the page: that is the tag with marker.", "Não use no topo da página: isso é a etiqueta com marcador."), t("Don't add a dot, an icon or a click.", "Não ponha ponto, ícone nem clique.")]}
        />
      </Tipo>

      {/* 3. Pílula de destaque */}
      <Tipo id="pilula-de-destaque-tipo" titulo={t("3. Highlight pill", "3. Pílula de destaque")}>
        <Paragrafo>
          {t(
            "Credentials and social proof: a Lucide icon in the brand text colour and a short phrase, in a light grey pill with a thin border. Not clickable (no hover, no focus). Two to four in a centred group. It already exists as PilulaDeDestaque; its full page is in Site sections.",
            "Credenciais e prova social: um ícone Lucide na cor de texto da marca e uma frase curta, numa pílula cinza clara com borda fina. Não é clicável (sem hover, sem foco). De duas a quatro, num grupo centralizado. Já existe como PilulaDeDestaque; a página completa fica em Seções do site.",
          )}
        </Paragrafo>
        <ClaroEscuro centro>
          <GrupoDePilulasDeDestaque aria-label={t("Highlights", "Destaques")}>
            {ex.pilulas.map(p => <PilulaDeDestaque key={p.texto} icone={p.icone}>{p.texto}</PilulaDeDestaque>)}
          </GrupoDePilulasDeDestaque>
        </ClaroEscuro>
        <DataTable
          head={[t("Measure", "Medida"), t("Phone (up to 767 px)", "Celular (até 767 px)"), t("Computer (768 px or more)", "Computador (768 px ou mais)")]}
          rows={[
            [t("Text", "Texto"), t("12 px, medium, as written", "12 px, médio, como escrito"), t("14 px, medium, as written", "14 px, médio, como escrito")],
            [t("Icon and padding", "Ícone e respiro"), t("18 px icon; 8 × 16 px", "ícone de 18 px; 8 × 16 px"), t("the same", "os mesmos")],
          ]}
        />
        <CodeBlock>{`<GrupoDePilulasDeDestaque aria-label="Destaques">
  <PilulaDeDestaque icone={CircleCheck}>${ex.pilulas[0].texto}</PilulaDeDestaque>
</GrupoDePilulasDeDestaque>`}</CodeBlock>
        <DoDont
          dos={[t("Only real numbers and facts.", "Só números e fatos reais."), t("Each pill with its own Lucide icon.", "Cada pílula com o seu ícone Lucide.")]}
          donts={[t("Don't make it a link or a button.", "Não transforme em link ou botão."), t("Don't use it for a state: that is the status tag.", "Não use para um estado: isso é a etiqueta de estado.")]}
        />
      </Tipo>

      {/* 4. Etiqueta de tema */}
      <Tipo id="etiqueta-de-tema" titulo={t("4. Topic tag", "4. Etiqueta de tema")}>
        <Paragrafo>
          {t(
            "The area, segment or subject of an item. Grey (--muted background, --border border, --foreground text), 12 px medium, written as is (no uppercase), no dot, several per item, not clickable. A rectangle with 8 px corners: the pill shape stays for states and filters, so the two are told apart by shape too. There was no component for it (the old \"Tags\" demo was hand-made, and the Badge is kept for counters), so it was created.",
            "A área, o segmento ou o assunto de um item. Cinza (fundo --muted, borda --border, texto --foreground), 12 px em peso médio, como escrito (sem caixa alta), sem ponto, várias por item, sem clique. Retângulo de cantos de 8 px: a pílula fica para estado e filtro, então os dois também se separam pela forma. Não havia componente para isso (a antiga demonstração \"Tags\" era feita à mão, e o Badge fica para contadores), por isso foi criado.",
          )}
        </Paragrafo>
        <ClaroEscuro>
          <GrupoDeEtiquetasDeTema aria-label={t("Topics", "Temas")}>
            {ex.temas.map(tema => <EtiquetaDeTema key={tema}>{tema}</EtiquetaDeTema>)}
          </GrupoDeEtiquetasDeTema>
        </ClaroEscuro>
        <DataTable
          head={[t("Measure", "Medida"), t("Every width", "Qualquer largura")]}
          rows={[
            [t("Height", "Altura"), "24 px"],
            [t("Text", "Texto"), t("12 px, medium, as written", "12 px, médio, como escrito")],
            [t("Side padding and gap", "Respiro dos lados e espaço entre elas"), "8 px · 8 px"],
            [t("Corners", "Cantos"), "8 px"],
          ]}
        />
        <CodeBlock>{`import { EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "@/app/components/ui/etiqueta";

<GrupoDeEtiquetasDeTema aria-label="Temas">
${ex.temas.map(tema => `  <EtiquetaDeTema>${tema}</EtiquetaDeTema>`).join("\n")}
</GrupoDeEtiquetasDeTema>

<ul class="ds-grupo-etiquetas-tema" aria-label="Temas"><li class="ds-etiqueta-tema">${ex.temas[0]}</li>…</ul>`}</CodeBlock>
        <DoDont
          dos={[t("Several per item, in a list with a name (aria-label).", "Várias por item, numa lista com nome (aria-label)."), t("A single topic inside a text: the class .ds-etiqueta-tema on a span.", "Um tema sozinho no meio de um texto: a classe .ds-etiqueta-tema num span.")]}
          donts={[
            t("Don't make it clickable: to filter, use the filter chip (ChipFiltravel, in Labels).", "Não torne clicável: para filtrar, use o chip filtrável (ChipFiltravel, em Rótulos)."),
            t("Don't use it for a state or a count.", "Não use para estado nem contagem."),
          ]}
        />
      </Tipo>

      {/* 5. Etiqueta de estado */}
      <Tipo id="etiqueta-de-estado" titulo={t("5. Status tag (ChipDeEstado)", "5. Etiqueta de estado (ChipDeEstado)")}>
        <Paragrafo>
          {t(
            "The state of an item, always in words and always with an icon: one icon per state, the icon says what the state means (Lucide only). Online and Offline keep the dot instead of an icon (lit and pulsing; grey and still). The colours are the same as the alert boxes, with the same meaning everywhere. \"New / needs action\" is the only filled tag, in the brand colour with white text, the strongest form, like the bell counter: so it is told apart from a soft red error by its shape, not only its colour.",
            "O estado de um item, sempre em palavras e sempre com ícone: um ícone por estado, e o ícone diz o que o estado significa (só Lucide). Online e Offline ficam com o ponto no lugar do ícone (aceso e pulsando; cinza e parado). As cores são as mesmas das caixas de alerta, com o mesmo sentido em todo lugar. \"Novo / pede ação\" é a única etiqueta preenchida, na cor da marca com texto branco, a forma mais forte, como o contador do sino: assim ela se separa do erro em vermelho suave pela forma, não só pela cor.",
          )}
        </Paragrafo>
        <DataTable
          head={[t("Tone", "Tom"), t("Colour", "Cor"), t("Meaning", "Sentido")]}
          rows={[
            [<ChipDeEstado tom="novo" icone={<Sparkles />}>{t("New", "Novo")}</ChipDeEstado>, t("brand colour, filled, white text (the only filled one)", "cor da marca, preenchida, texto branco (a única preenchida)"), t("new, needs action", "novo, pede ação")],
            [<ChipDeEstado tom="sucesso" icone={<CircleCheck />}>{t("Success", "Sucesso")}</ChipDeEstado>, t("soft green, like the success alert", "verde suave, como o alerta de sucesso"), t("it worked", "deu certo")],
            [<ChipDeEstado tom="aviso" icone={<Hourglass />}>{t("Warning", "Aviso")}</ChipDeEstado>, t("soft yellow, like the warning alert", "amarelo suave, como o alerta de aviso"), t("attention, in progress, waiting", "atenção, em andamento, aguardando")],
            [<ChipDeEstado tom="erro" icone={<CircleX />}>{t("Error", "Erro")}</ChipDeEstado>, t("soft red, like the error alert", "vermelho suave, como o alerta de erro"), t("error, refused", "erro, recusado")],
            [<ChipDeEstado tom="neutro" icone={<Archive />}>{t("Neutral", "Neutro")}</ChipDeEstado>, t("grey", "cinza"), t("record, resolved", "registro, resolvido")],
            [<ChipDeEstado tom="info" icone={<Info />}>{t("Information", "Informação")}</ChipDeEstado>, t("soft blue, like the info alert", "azul suave, como o alerta de informação"), t("information (mostly in alert boxes)", "informação (mais nas caixas de alerta)")],
          ]}
        />
        <Subtitulo>{t("State → tone → icon", "Estado → tom → ícone")}</Subtitulo>
        <Paragrafo>{ex.origemDosEstados}</Paragrafo>
        <DataTable head={[t("State", "Estado"), t("Tone", "Tom"), t("Icon", "Ícone")]} rows={linhasDeEstado} />
        <ClaroEscuro>
          {ex.estados.map(e => {
            const I = e.icone;
            return <ChipDeEstado key={e.estado} tom={e.tom} ponto={e.ponto} icone={I ? <I /> : undefined}>{e.estado}</ChipDeEstado>;
          })}
        </ClaroEscuro>
        <DataTable
          head={[t("Measure", "Medida"), "sm (" + t("default, lists", "padrão, listas") + ")", "md"]}
          rows={[
            [t("Height", "Altura"), "24 px", "28 px"],
            [t("Icon or dot", "Ícone ou ponto"), t("14 px icon · 8 px dot", "ícone de 14 px · ponto de 8 px"), t("16 px icon · 8 px dot", "ícone de 16 px · ponto de 8 px")],
          ]}
        />
        <CodeBlock>{`import { ChipDeEstado } from "@/app/components/ui/chip-de-estado";
import { Mail, Hourglass, CircleCheck } from "lucide-react";

<ChipDeEstado tom="novo" icone={<Mail />}>Não lida</ChipDeEstado>
<ChipDeEstado tom="aviso" icone={<Hourglass />}>Aguardando resposta</ChipDeEstado>
<ChipDeEstado tom="sucesso" icone={<CircleCheck />}>Completa</ChipDeEstado>
<ChipDeEstado tom="sucesso" ponto="aceso">Online</ChipDeEstado>
<ChipDeEstado tom="neutro" ponto="apagado">Offline</ChipDeEstado>`}</CodeBlock>
        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>tom</Mono>, t("novo (filled) · sucesso · aviso · erro · neutro (default) · info. \"marca\" still works and is the same as \"novo\".", "novo (preenchido) · sucesso · aviso · erro · neutro (padrão) · info. \"marca\" continua funcionando e é o mesmo que \"novo\".")],
            [<Mono>icone</Mono>, t("The state's Lucide icon. The rule is: always. It stays optional in the code only so that older uses without an icon do not break.", "O ícone Lucide do estado. A regra é: sempre. No código, continua opcional só para os usos antigos sem ícone não quebrarem.")],
            [<Mono>ponto</Mono>, t("\"aceso\" (Online: dot in the tone with a pulsing halo, still with reduced motion) · \"apagado\" (Offline: grey dot, still).", "\"aceso\" (Online: ponto no tom com halo pulsando, parado com menos movimento) · \"apagado\" (Offline: ponto cinza, parado).")],
            [<Mono>tamanho</Mono>, t("\"sm\" (24 px, lists) · \"md\" (28 px).", "\"sm\" (24 px, listas) · \"md\" (28 px).")],
          ]}
        />
        <DoDont
          dos={[
            t("Always text and icon; the same icon and tone for the same state on every screen.", "Sempre texto e ícone; o mesmo ícone e o mesmo tom para o mesmo estado em todas as telas."),
            t("Filled brand colour only for what is new or needs action.", "Cor da marca preenchida só para o que é novo ou pede ação."),
            t("In a list row, in the end column (on phones, on its own line under the text).", "Na linha da lista, na coluna do fim (no celular, numa linha própria embaixo do texto)."),
          ]}
          donts={[
            t("Don't show a state by colour or icon alone, without the word.", "Não mostre estado só pela cor ou pelo ícone, sem a palavra."),
            t("Don't use red for something new: red is error; new is the filled tag.", "Não use vermelho para o que é novo: vermelho é erro; novo é a etiqueta preenchida."),
            t("Don't make the dot blink outside live states (Online).", "Não faça o ponto piscar fora de estados ao vivo (Online)."),
          ]}
        />
      </Tipo>

      {/* Fronteira: contador não é etiqueta */}
      <Tipo id="badge-contador" titulo={t("Not a tag: counters (Badge)", "Não é etiqueta: contadores (Badge)")}>
        <Paragrafo>
          {t(
            "Numbers in tabs and lists (\"12\" next to \"Messages\") are counters, not tags: they stay in the Badge, neutral (variant=\"secondary\"). The exception is the panel's bell (and menu) counter, ContadorDoPainel, in the brand colour, because it calls for action, like the \"new\" status tag.",
            "Números em abas e listas (\"12\" ao lado de \"Mensagens\") são contadores, não etiquetas: ficam no Badge, neutro (variant=\"secondary\"). A exceção é o contador do sino (e do menu) do painel, o ContadorDoPainel, na cor da marca, porque chama para uma ação, como a etiqueta de estado \"novo\".",
          )}
        </Paragrafo>
        <div className="flex flex-wrap items-center gap-6 rounded-xl border border-border bg-card p-6">
          <span className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground">{t("Messages", "Mensagens")} <Badge variant="secondary">12</Badge></span>
          <span className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground">{t("Archived", "Arquivadas")} <Badge variant="secondary">48</Badge></span>
          <BotaoDeNotificacoes naoLidas={3} indicador="numero" />
        </div>
        <DoDont
          dos={[t("A count next to what it counts, in the neutral Badge.", "Uma contagem junto do que ela conta, no Badge neutro."), t("The brand colour only on the bell counter (ContadorDoPainel).", "A cor da marca só no contador do sino (ContadorDoPainel).")]}
          donts={[t("Don't use a tag to show a number.", "Não use etiqueta para mostrar número."), t("Don't put a counter in the brand colour in every tab.", "Não ponha contador na cor da marca em toda aba.")]}
        />
      </Tipo>
    </section>
  );
}
