import React from "react";
import { Archive, ArrowRight, CircleCheck, CircleX, Hourglass, Info, Sparkles } from "lucide-react";
import { useI18n } from "../../../i18n";
import { SectionHeader } from "./SectionHeader";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";
import { navegarPara } from "./VejaEm";
import { GradeDeCards, ItemDaGrade } from "../../ui/grade-de-cards";
import { Card, CardContent, CardFooter } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { EtiquetaComMarcador, EtiquetaDeSecao, EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "../../ui/etiqueta";
import { GrupoDePilulasDeDestaque, PilulaDeDestaque } from "../../ui/pilula-de-destaque";
import { ChipDeEstado, type TomDoChip } from "../../ui/chip-de-estado";
import { BotaoDeNotificacoes } from "../../ui/painel-shell";
import type { LucideIcon } from "lucide-react";

/* Etiquetas: os tipos. A mesma documentação nos dois design systems;
   cada DS passa os seus exemplos (textos reais dos seus sites e painéis) e o contraste medido nele. Cada tipo segue o
   padrão de documentação de componente do DS (SectionBlock): quando usar e quando não usar, arquivo,
   componentes, exemplo ao vivo, variações, estados, props, HTML puro, acessibilidade, como usar e faça/não faça.
   Não é componente do DS (andaime de documentação). */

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
  /**
   * Contraste medido no navegador em cada DS (texto sobre o fundo efetivo), da proposta
   * propostas/2026-11-29-tipos-de-etiqueta.md. Cada DS tem os seus números, porque as cores da marca são outras.
   */
  contraste: { marcador: string; secao: string; tema: string; pilula: string; estado: string };
};

/** Subtítulo dentro de um bloco de componente (o mesmo estilo do "Como usar" e do "HTML puro" do SectionBlock). */
function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

/** Texto de apoio dentro de um bloco. */
function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{children}</p>;
}

/** Duas molduras lado a lado: o tema da página e o escuro (a classe .dark troca os tokens só dentro dela). */
function ClaroEscuro({ children, centro = false }: { children: React.ReactNode; centro?: boolean }) {
  const { t } = useI18n();
  const dentro = `flex min-h-16 flex-wrap items-center gap-3 ${centro ? "justify-center" : ""}`;
  return (
    <GradeDeCards className="gap-4 md:grid-cols-2" layout="grade">
      <ItemDaGrade>
        <ShowcaseCard className="h-full" rotulo={t("Page theme (light or dark, as chosen at the top)", "Tema da página (claro ou escuro, como escolhido no topo)")}>
          <div className={dentro}>{children}</div>
        </ShowcaseCard>
      </ItemDaGrade>
      <ItemDaGrade>
        {/* O card do escuro é translúcido: o fundo da página escura vai embaixo dele. */}
        <div className="dark h-full rounded-xl bg-background text-foreground">
          <ShowcaseCard className="h-full" rotulo={t("Always dark", "Sempre escuro")}>
            <div className={dentro}>{children}</div>
          </ShowcaseCard>
        </div>
      </ItemDaGrade>
    </GradeDeCards>
  );
}

export function SecaoEtiquetas({ exemplos: ex }: { exemplos: ExemplosDeEtiquetas }) {
  const { t } = useI18n();
  const IconeAbertura = ex.abertura.icone;
  const IconeEscura = ex.aberturaEscura.icone;
  const ir = (ancora: string) => navegarPara("badges", ancora);
  const htmlPuro = t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)");
  const naoInterativa = t(
    "It is not interactive: no hover, focus, pressed or disabled state. What changes is the background it sits on (light or dark theme).",
    "Não é interativa: não tem hover, foco, pressionado nem desativado. O que muda é o fundo em que ela fica (tema claro ou escuro).",
  );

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
    <div className="space-y-20">
      {/* Visão geral: os cinco tipos lado a lado e a comparação. */}
      <section id="etiquetas" className="scroll-mt-32 space-y-10">
        <SectionHeader
          title={t("Tags: the types", "Etiquetas: os tipos")}
          description={t(
            "Five kinds of tag, each with one job, one drawing and the situations where it is used: a model to replicate on any page, in any product. The DS documents types, not the tags of a single page: each type comes with the situations where it is used.",
            "Cinco tipos de etiqueta, cada um com um papel só, um desenho só e as situações em que é usado: um modelo para replicar em qualquer página, em qualquer produto. O DS documenta tipos, e não as etiquetas de uma página: cada tipo vem com as situações em que é usado.",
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
      </section>

      {/* 1. Etiqueta com marcador */}
      <SectionBlock
        id="etiqueta-com-marcador"
        titulo={t("Tag with marker", "Etiqueta com marcador")}
        quando={t(
          "Use para a) a etiqueta de abertura no topo de uma página (hero), uma por página, logo acima do título; b) o destaque sobre a foto de um card, no máximo uma por card, no canto superior esquerdo. Fundo branco, borda fina graphite-200, sem sombra, texto graphite-700 em negrito, caixa alta e espaçamento largo, centralizado na altura, e um marcador antes do texto: o ponto de 8 px na cor da marca (padrão, sempre parado, nunca pisca) ou um ícone Lucide. Substitui o antigo Selo (tag do hero) e o antigo selo de destaque sobre fotos. Não use dentro de janelas e painéis (o título já diz onde a pessoa está), acima de título de seção (etiqueta de seção), para estado (etiqueta de estado) nem para contagem (Badge). Todas as etiquetas do hero têm o mesmo tamanho de texto, a mesma altura e a mesma cor.",
          "Use para a) a etiqueta de abertura no topo de uma página (hero), uma por página, logo acima do título; b) o destaque sobre a foto de um card, no máximo uma por card, no canto superior esquerdo. Fundo branco, borda fina graphite-200, sem sombra, texto graphite-700 em negrito, caixa alta e espaçamento largo, centralizado na altura, e um marcador antes do texto: o ponto de 8 px na cor da marca (padrão, sempre parado, nunca pisca) ou um ícone Lucide. Substitui o antigo Selo (tag do hero) e o antigo selo de destaque sobre fotos. Não use dentro de janelas e painéis (o título já diz onde a pessoa está), acima de título de seção (etiqueta de seção), para estado (etiqueta de estado) nem para contagem (Badge). Todas as etiquetas do hero têm o mesmo tamanho de texto, a mesma altura e a mesma cor.",
        )}
        arquivo="ui/etiqueta.tsx · styles/theme.css (.ds-etiqueta-marcador)"
        nomes={["EtiquetaComMarcador", "htmlDaEtiquetaComMarcador"]}
        api={`import { EtiquetaComMarcador } from "@/app/components/ui/etiqueta";

<EtiquetaComMarcador>${ex.abertura.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador marcador={<MapPin />}>${ex.abertura.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador tamanho="m">${ex.sobreFoto.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador tamanho="auto-p">${ex.abertura.texto}</EtiquetaComMarcador>
<EtiquetaComMarcador variante="contorno" marcador={<Store />}>${ex.aberturaEscura.texto}</EtiquetaComMarcador>`}
        faca={[
          t("One opening tag per page, right above the title.", "Uma etiqueta de abertura por página, logo acima do título."),
          t("Two to four words; the component puts them in uppercase.", "De duas a quatro palavras; o componente põe em caixa alta."),
          t("Over a photo, the small size, in the top left corner.", "Sobre foto, o tamanho pequeno, no canto superior esquerdo."),
        ]}
        naoFaca={[
          t("Don't make the dot blink: blinking means \"live\" (the Online status tag).", "Não faça o ponto piscar: piscar quer dizer \"ao vivo\" (a etiqueta de estado Online)."),
          t("Don't use a dot and an icon together, or change the colours.", "Não use ponto e ícone juntos, nem mude as cores."),
          t("Don't use it above section titles: that is the section tag.", "Não use acima de título de seção: isso é a etiqueta de seção."),
        ]}
      >
        <GradeDeCards className="gap-4 md:grid-cols-2" layout="grade">
          <ItemDaGrade>
            <ShowcaseCard className="h-full" rotulo={t("a) Opening of a page (hero)", "a) Abertura de uma página (hero)")}>
              <div className="flex flex-col items-start gap-3">
                <EtiquetaComMarcador>{ex.abertura.texto}</EtiquetaComMarcador>
                <span aria-hidden className="h-4 w-3/4 rounded-full bg-graphite-200" />
                <span aria-hidden className="h-3 w-1/2 rounded-full bg-graphite-100" />
              </div>
            </ShowcaseCard>
          </ItemDaGrade>
          <ItemDaGrade>
            <ShowcaseCard className="h-full" rotulo={t("b) Over a card's photo", "b) Sobre a foto de um card")}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted">
                {ex.sobreFoto.foto ? <img src={ex.sobreFoto.foto} alt={ex.sobreFoto.alt} className="absolute inset-0 size-full object-cover" loading="lazy" /> : <span className="absolute inset-0 flex items-center justify-center text-muted-foreground">{ex.sobreFoto.ilustracao}</span>}
                <EtiquetaComMarcador tamanho="pequena" className="absolute left-4 top-4">{ex.sobreFoto.texto}</EtiquetaComMarcador>
              </div>
            </ShowcaseCard>
          </ItemDaGrade>
        </GradeDeCards>

        <div className="space-y-2">

          <Subtitulo>{t("Variations", "Variações")}</Subtitulo>

          <Apoio>{t(
            "Marker: the dot (default) or a Lucide icon. Size: automatic (phone and computer) or small (always the phone size, over photos). Background: light (default) or outline, for a dark background: only the light border and the text, no background or shadow. The same tag in the light and dark themes.",
            "Marcador: o ponto (padrão) ou um ícone Lucide. Tamanho: automático (celular e computador) ou pequeno (sempre o do celular, sobre fotos). Fundo: claro (padrão) ou contorno, para fundo escuro: só a borda clara e o texto, sem fundo nem sombra. A mesma etiqueta nos temas claro e escuro.",
          )}</Apoio>

        </div>
        <ClaroEscuro>
          <EtiquetaComMarcador>{ex.abertura.texto}</EtiquetaComMarcador>
          {IconeAbertura && <EtiquetaComMarcador marcador={<IconeAbertura />}>{ex.abertura.texto}</EtiquetaComMarcador>}
          <EtiquetaComMarcador tamanho="pequena">{ex.sobreFoto.texto}</EtiquetaComMarcador>
        </ClaroEscuro>
        <div className="dark rounded-xl bg-background text-foreground">
          <ShowcaseCard rotulo={t("Outline, on a dark background", "Contorno, sobre fundo escuro")}>
            <div className="flex flex-col items-start gap-3">
              <EtiquetaComMarcador variante="contorno" marcador={IconeEscura ? <IconeEscura /> : "ponto"}>{ex.aberturaEscura.texto}</EtiquetaComMarcador>
              <span aria-hidden className="h-3 w-3/4 rounded-full bg-muted" />
              <span aria-hidden className="h-3 w-1/2 rounded-full bg-muted" />
            </div>
          </ShowcaseCard>
        </div>
        <Subtitulo>{t("Sizes", "Tamanhos")}</Subtitulo>
        <ShowcaseCard rotulo={t("P, M and G", "P, M e G")}>
          <div className="flex flex-wrap items-center gap-4">
            <EtiquetaComMarcador tamanho="p">{ex.abertura.texto}</EtiquetaComMarcador>
            <EtiquetaComMarcador tamanho="m">{ex.abertura.texto}</EtiquetaComMarcador>
            <EtiquetaComMarcador tamanho="g">{ex.abertura.texto}</EtiquetaComMarcador>
          </div>
        </ShowcaseCard>
        <DataTable
          head={[t("Measure", "Medida"), "P", "M", "G"]}
          rows={[
            [t("Height", "Altura"), "24 px", "28 px", "32 px"],
            [t("Text", "Texto"), t("11 px, bold, uppercase, 0.14em", "11 px, negrito, caixa alta, 0,14em"), t("11 px, bold, uppercase, 0.18em", "11 px, negrito, caixa alta, 0,18em"), t("12 px, bold, uppercase, 0.2em", "12 px, negrito, caixa alta, 0,2em")],
            [t("Side padding", "Respiro dos lados"), "8 px", "12 px", "16 px"],
            [t("Marker", "Marcador"), t("6 px dot or 12 px icon", "ponto de 6 px ou ícone de 12 px"), t("8 px dot or 14 px icon", "ponto de 8 px ou ícone de 14 px"), t("8 px dot or 14 px icon", "ponto de 8 px ou ícone de 14 px")],
            [t("Where", "Onde"), t("Compact headers, like a window's on the phone", "Cabeçalhos compactos, como o de uma janela no celular"), t("Phones; over the photo of a card", "Celular; sobre a foto de um card"), t("From 640 px", "A partir de 640 px")],
          ]}
        />
        <Apoio>{t(
          "Automatic sizes follow the screen: \"auto\" (the default) is M on phones and G from 640 px; \"auto-p\" is P on phones and M from 640 px, for the header of a window.",
          "Os tamanhos automáticos acompanham a tela: \"auto\" (o padrão) é M no celular e G a partir de 640 px; \"auto-p\" é P no celular e M a partir de 640 px, para o cabeçalho de uma janela.",
        )}</Apoio>

        <Subtitulo>{t("States", "Estados")}</Subtitulo>
        <DataTable
          head={[t("State", "Estado"), t("What happens", "O que acontece")]}
          rows={[
            [t("Interaction", "Interação"), naoInterativa],
            [t("Dark theme", "Tema escuro"), t("The tokens change by themselves: card background, stronger border (--border-strong) and graphite-200 text. The marker stays in --primary.", "Os tokens trocam sozinhos: fundo do card, borda mais forte (--border-strong) e texto graphite-200. O marcador continua em --primary.")],
            [t("Long text", "Texto longo"), t("One line only; if it does not fit, it ends in an ellipsis (last resort: write two to four words).", "Uma linha só; se não couber, termina em reticências (último recurso: escreva de duas a quatro palavras).")],
          ]}
        />

        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>marcador</Mono>, t("\"ponto\" (default) or a Lucide icon (marcador={<MapPin />}), in the brand colour. One marker only.", "\"ponto\" (padrão) ou um ícone Lucide (marcador={<MapPin />}), na cor da marca. Um marcador só.")],
            [<Mono>variante</Mono>, t("\"clara\" (default) or \"contorno\" for dark backgrounds.", "\"clara\" (padrão) ou \"contorno\" para fundo escuro.")],
            [<Mono>tamanho</Mono>, t("\"auto\" (default: M on phones, G from 640 px), \"auto-p\" (P on phones, M from 640 px), or fixed \"p\" (24 px), \"m\" (28 px, over photos) and \"g\" (32 px). \"pequena\" still works and is the same as \"m\".", "\"auto\" (padrão: M no celular, G a partir de 640 px), \"auto-p\" (P no celular, M a partir de 640 px), ou os fixos \"p\" (24 px), \"m\" (28 px, sobre fotos) e \"g\" (32 px). \"pequena\" continua valendo e é o mesmo que \"m\".")],
            [<Mono>Selo</Mono>, t("Obsolete: it still works and draws this tag, so nothing breaks. Use EtiquetaComMarcador in new work.", "Obsoleto: continua funcionando e desenha esta etiqueta, para nada quebrar. Em trabalho novo, use a EtiquetaComMarcador.")],
          ]}
        />

        <div className="space-y-2">
          <Subtitulo>{htmlPuro}</Subtitulo>
          <Apoio>{t(
            "The drawing lives in the classes of theme.css (block \"@ds-css-puro\"); the React component only applies them. Ready HTML from htmlDaEtiquetaComMarcador.",
            "O desenho mora nas classes do theme.css (bloco \"@ds-css-puro\"); o componente em React só as aplica. HTML pronto em htmlDaEtiquetaComMarcador.",
          )}</Apoio>
          <CodeBlock>{`<span class="ds-etiqueta-marcador"><span class="ds-etiqueta-marcador__ponto" aria-hidden="true"></span><span class="ds-etiqueta__texto">${ex.abertura.texto}</span></span>
<!-- ícone no lugar do ponto: <svg class="ds-etiqueta-marcador__icone" aria-hidden="true" …>…</svg> -->
<!-- tamanhos: ds-etiqueta-marcador--p · --m (sobre foto) · --g · --auto-p · fundo escuro: ds-etiqueta-marcador--contorno -->`}</CodeBlock>
          <DataTable
            head={[t("Class", "Classe"), t("What it does", "O que faz")]}
            rows={[
              [<Mono>.ds-etiqueta-marcador</Mono>, t("The tag (automatic size).", "A etiqueta (tamanho automático).")],
              [<Mono>__ponto · __icone</Mono>, t("The marker: the dot or the icon's svg (aria-hidden).", "O marcador: o ponto ou o svg do ícone (aria-hidden).")],
              [<Mono>--p · --m · --g · --auto-p</Mono>, t("Fixed sizes 24, 28 (over photos; --pequena is the old name) and 32 px · P on phones and M from 640 px.", "Tamanhos fixos de 24, 28 (sobre fotos; --pequena é o nome antigo) e 32 px · P no celular e M a partir de 640 px.")],
              [<Mono>--contorno</Mono>, t("Outline for dark backgrounds.", "Contorno para fundo escuro.")],
              [<Mono>.ds-etiqueta__texto</Mono>, t("The text, with the ellipsis as a last resort.", "O texto, com as reticências como último recurso.")],
            ]}
          />
        </div>

        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "The dot and the icon are aria-hidden: the text says everything. Uppercase comes from CSS, so screen readers read the text as written. It is a plain span: not focusable and not clickable, so there is no touch target. The dot never blinks. ",
            "O ponto e o ícone são aria-hidden: o texto diz tudo. A caixa alta vem do CSS, então o leitor de tela lê o texto como foi escrito. É um span simples: não recebe foco nem clique, então não há área de toque. O ponto nunca pisca. ",
          )}
          {ex.contraste.marcador}
        </Callout>
      </SectionBlock>

      {/* 2. Etiqueta de seção */}
      <SectionBlock
        id="etiqueta-de-secao"
        titulo={t("Section tag", "Etiqueta de seção")}
        quando={t(
          "Use it above a section title, naming its subject. One per section, not clickable, no dot. For example, a \"PROVA SOCIAL & RECONHECIMENTO\" tag: the light tone of the brand in the background and border, the brand text colour, bold uppercase with 0.2em letter spacing. Don't use it at the top of the page (that is the tag with marker), as a link or a filter.",
          "Use acima do título de uma seção, nomeando o assunto dela. Uma por seção, sem clique, sem ponto. Por exemplo, uma etiqueta \"PROVA SOCIAL & RECONHECIMENTO\": o tom claro da marca no fundo e na borda, o texto na cor de texto da marca, negrito, caixa alta e espaçamento de 0,2em. Não use no topo da página (isso é a etiqueta com marcador), como link nem como filtro.",
        )}
        arquivo="ui/etiqueta.tsx · styles/theme.css (.ds-etiqueta-secao)"
        nomes={["EtiquetaDeSecao", "htmlDaEtiquetaDeSecao"]}
        api={`import { EtiquetaDeSecao } from "@/app/components/ui/etiqueta";

<EtiquetaDeSecao>${ex.secoes[0]}</EtiquetaDeSecao>
<h2>…</h2>`}
        faca={[t("One per section, centred when the title is centred.", "Uma por seção, centralizada quando o título é centralizado."), t("Name the subject in one to three words.", "Nomeie o assunto em uma a três palavras.")]}
        naoFaca={[t("Don't use it at the top of the page: that is the tag with marker.", "Não use no topo da página: isso é a etiqueta com marcador."), t("Don't add a dot, an icon or a click.", "Não ponha ponto, ícone nem clique.")]}
      >
        <ShowcaseCard rotulo={t("Above a section title", "Acima do título de uma seção")}>
          <div className="px-2 py-6 text-center">
            <EtiquetaDeSecao className="mb-4">{ex.secoes[0]}</EtiquetaDeSecao>
            <p className="mx-auto max-w-[32ch] font-[family-name:var(--font-display)] text-h3 font-bold leading-tight tracking-[-0.02em] text-foreground">{ex.tituloDaSecao}</p>
          </div>
        </ShowcaseCard>

        <div className="space-y-2">

          <Subtitulo>{t("Variations", "Variações")}</Subtitulo>

          <Apoio>{t(
            "One drawing, in two sizes (phone and computer, automatic) and in the light and dark themes.",
            "Um desenho só, em dois tamanhos (celular e computador, automáticos) e nos temas claro e escuro.",
          )}</Apoio>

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

        <Subtitulo>{t("States", "Estados")}</Subtitulo>
        <DataTable
          head={[t("State", "Estado"), t("What happens", "O que acontece")]}
          rows={[
            [t("Interaction", "Interação"), naoInterativa],
            [t("Dark theme", "Tema escuro"), t("The tokens --etiqueta-secao-fundo and --etiqueta-secao-borda change by themselves.", "Os tokens --etiqueta-secao-fundo e --etiqueta-secao-borda trocam sozinhos.")],
            [t("Long text", "Texto longo"), t("One line only; if it does not fit, it ends in an ellipsis (last resort: one to three words).", "Uma linha só; se não couber, termina em reticências (último recurso: de uma a três palavras).")],
          ]}
        />

        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>children</Mono>, t("The subject, one to three words; the component puts it in uppercase.", "O assunto, de uma a três palavras; o componente põe em caixa alta.")],
            [<Mono>SeloSecao</Mono>, t("Obsolete: it still works and draws this tag (without the icon). Use EtiquetaDeSecao in new work.", "Obsoleto: continua funcionando e desenha esta etiqueta (sem o ícone). Em trabalho novo, use a EtiquetaDeSecao.")],
          ]}
        />

        <div className="space-y-2">
          <Subtitulo>{htmlPuro}</Subtitulo>
          <Apoio>{t("Ready HTML from htmlDaEtiquetaDeSecao.", "HTML pronto em htmlDaEtiquetaDeSecao.")}</Apoio>
          <CodeBlock>{`<span class="ds-etiqueta-secao"><span class="ds-etiqueta__texto">${ex.secoes[0]}</span></span>`}</CodeBlock>
          <DataTable
            head={[t("Class", "Classe"), t("What it does", "O que faz")]}
            rows={[
              [<Mono>.ds-etiqueta-secao</Mono>, t("The same drawing in plain HTML; tokens --etiqueta-secao-fundo and --etiqueta-secao-borda change by theme.", "O mesmo desenho em HTML puro; os tokens --etiqueta-secao-fundo e --etiqueta-secao-borda mudam com o tema.")],
              [<Mono>.ds-etiqueta__texto</Mono>, t("The text, with the ellipsis as a last resort.", "O texto, com as reticências como último recurso.")],
            ]}
          />
        </div>

        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "It is a plain span above the title (h2): the subject is read as text, and uppercase comes from CSS. Not focusable and not clickable, so there is no touch target. ",
            "É um span simples acima do título (h2): o assunto é lido como texto, e a caixa alta vem do CSS. Não recebe foco nem clique, então não há área de toque. ",
          )}
          {ex.contraste.secao}
        </Callout>
      </SectionBlock>

      {/* 3. Pílula de destaque */}
      <SectionBlock
        id="pilula-de-destaque-tipo"
        titulo={t("Highlight pill", "Pílula de destaque")}
        quando={t(
          "Use it for credentials and social proof: a Lucide icon in the brand text colour and a short phrase, in a light grey pill with a thin border. Two to four in a centred group. Not clickable (no hover, no focus). Don't use it for an action (Button) or a state (status tag). It already exists as PilulaDeDestaque; its full page is in Site sections.",
          "Use para credenciais e prova social: um ícone Lucide na cor de texto da marca e uma frase curta, numa pílula cinza clara com borda fina. De duas a quatro, num grupo centralizado. Não é clicável (sem hover, sem foco). Não use para uma ação (Button) nem para um estado (etiqueta de estado). Já existe como PilulaDeDestaque; a página completa fica em Seções do site.",
        )}
        arquivo="ui/pilula-de-destaque.tsx · styles/theme.css (.ds-pilula-destaque)"
        nomes={["PilulaDeDestaque", "GrupoDePilulasDeDestaque", "htmlDaPilulaDeDestaque"]}
        api={`<GrupoDePilulasDeDestaque aria-label="Destaques">
  <PilulaDeDestaque icone={CircleCheck}>${ex.pilulas[0].texto}</PilulaDeDestaque>
</GrupoDePilulasDeDestaque>`}
        faca={[t("Only real numbers and facts.", "Só números e fatos reais."), t("Each pill with its own Lucide icon.", "Cada pílula com o seu ícone Lucide.")]}
        naoFaca={[t("Don't make it a link or a button.", "Não transforme em link ou botão."), t("Don't use it for a state: that is the status tag.", "Não use para um estado: isso é a etiqueta de estado.")]}
      >
        <ShowcaseCard rotulo={t("In a centred group", "Num grupo centralizado")}>
          <GrupoDePilulasDeDestaque aria-label={t("Highlights", "Destaques")}>
            {ex.pilulas.map(p => <PilulaDeDestaque key={p.texto} icone={p.icone}>{p.texto}</PilulaDeDestaque>)}
          </GrupoDePilulasDeDestaque>
        </ShowcaseCard>

        <div className="space-y-2">

          <Subtitulo>{t("Variations", "Variações")}</Subtitulo>

          <Apoio>{t(
            "Two text sizes (phone and computer, automatic), the light and dark themes, and the group centred (default) or aligned to the left (alinhamento=\"inicio\").",
            "Dois tamanhos de texto (celular e computador, automáticos), os temas claro e escuro, e o grupo centralizado (padrão) ou alinhado à esquerda (alinhamento=\"inicio\").",
          )}</Apoio>

        </div>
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

        <div className="space-y-2">

          <Subtitulo>{t("States", "Estados")}</Subtitulo>

          <Apoio>{t(
            "It is not interactive: no hover, focus or click cursor. In the dark theme the tokens change by themselves.",
            "Não é interativa: não tem hover, foco nem cursor de clique. No tema escuro, os tokens trocam sozinhos.",
          )}</Apoio>

        </div>

        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>icone</Mono>, t("A Lucide icon, passed as a component: icone={Users}.", "Um ícone Lucide, passado como componente: icone={Users}.")],
            [<Mono>children</Mono>, t("The short phrase.", "A frase curta.")],
            [<Mono>GrupoDePilulasDeDestaque</Mono>, t("The list (ul/li), 12 px apart. alinhamento=\"centro\" (default) or \"inicio\".", "A lista (ul/li), 12 px entre as pílulas. alinhamento=\"centro\" (padrão) ou \"inicio\".")],
          ]}
        />

        <div className="space-y-2">
          <Subtitulo>{htmlPuro}</Subtitulo>
          <Apoio>{t("Ready HTML from htmlDaPilulaDeDestaque.", "HTML pronto em htmlDaPilulaDeDestaque.")}</Apoio>
          <CodeBlock>{`<ul class="ds-grupo-pilulas-destaque" aria-label="Destaques">
  <li class="ds-pilula-destaque"><svg class="ds-pilula-destaque__icone" aria-hidden="true" …>…</svg><span>${ex.pilulas[0].texto}</span></li>
</ul>`}</CodeBlock>
          <DataTable
            head={[t("Class", "Classe"), t("What it does", "O que faz")]}
            rows={[
              [<Mono>.ds-pilula-destaque</Mono>, t("The pill.", "A pílula.")],
              [<Mono>.ds-pilula-destaque__icone</Mono>, t("The icon's svg (aria-hidden), 18 px in --primary-text.", "O svg do ícone (aria-hidden), 18 px em --primary-text.")],
              [<Mono>.ds-grupo-pilulas-destaque (--inicio)</Mono>, t("The list, centred (or aligned to the left).", "A lista, centralizada (ou alinhada à esquerda).")],
            ]}
          />
        </div>

        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "Each pill is a list item (li) inside a list (ul): screen readers announce how many there are. Give the group an aria-label when there is no title nearby. The icon is aria-hidden. Not focusable and not clickable, so there is no touch target. ",
            "Cada pílula é um item (li) dentro de uma lista (ul): o leitor de tela diz quantas são. Dê um aria-label ao grupo quando não houver título perto. O ícone é aria-hidden. Não recebe foco nem clique, então não há área de toque. ",
          )}
          {ex.contraste.pilula}
        </Callout>
      </SectionBlock>

      {/* 4. Etiqueta de tema */}
      <SectionBlock
        id="etiqueta-de-tema"
        titulo={t("Topic tag", "Etiqueta de tema")}
        quando={t(
          "Use it for the area, segment or subject of an item, several per item. Grey (--muted background, --border border, --foreground text), 12 px medium, written as is (no uppercase), no dot, not clickable. A rectangle with 8 px corners: the pill shape stays for states and filters, so the two are told apart by shape too. Don't use it to filter (filter chip), for a state or for a count. There was no component for it (the old \"Tags\" demo was hand-made, and the Badge is kept for counters), so it was created.",
          "Use para a área, o segmento ou o assunto de um item, várias por item. Cinza (fundo --muted, borda --border, texto --foreground), 12 px em peso médio, como escrito (sem caixa alta), sem ponto, sem clique. Retângulo de cantos de 8 px: a pílula fica para estado e filtro, então os dois também se separam pela forma. Não use para filtrar (chip filtrável), para estado nem para contagem. Não havia componente para isso (a antiga demonstração \"Tags\" era feita à mão, e o Badge fica para contadores), por isso foi criado.",
        )}
        arquivo="ui/etiqueta.tsx · styles/theme.css (.ds-etiqueta-tema)"
        nomes={["EtiquetaDeTema", "GrupoDeEtiquetasDeTema", "htmlDasEtiquetasDeTema"]}
        api={`import { EtiquetaDeTema, GrupoDeEtiquetasDeTema } from "@/app/components/ui/etiqueta";

<GrupoDeEtiquetasDeTema aria-label="Temas">
${ex.temas.map(tema => `  <EtiquetaDeTema>${tema}</EtiquetaDeTema>`).join("\n")}
</GrupoDeEtiquetasDeTema>`}
        faca={[t("Several per item, in a list with a name (aria-label).", "Várias por item, numa lista com nome (aria-label)."), t("A single topic inside a text: the class .ds-etiqueta-tema on a span.", "Um tema sozinho no meio de um texto: a classe .ds-etiqueta-tema num span.")]}
        naoFaca={[
          t("Don't make it clickable: to filter, use the filter chip (ChipFiltravel, in Labels).", "Não torne clicável: para filtrar, use o chip filtrável (ChipFiltravel, em Rótulos)."),
          t("Don't use it for a state or a count.", "Não use para estado nem contagem."),
        ]}
      >
        <ShowcaseCard rotulo={t("The topics of an item", "Os temas de um item")}>
          <GrupoDeEtiquetasDeTema aria-label={t("Topics", "Temas")}>
            {ex.temas.map(tema => <EtiquetaDeTema key={tema}>{tema}</EtiquetaDeTema>)}
          </GrupoDeEtiquetasDeTema>
        </ShowcaseCard>

        <div className="space-y-2">

          <Subtitulo>{t("Variations", "Variações")}</Subtitulo>

          <Apoio>{t(
            "One size at every width, in the light and dark themes; in a list (GrupoDeEtiquetasDeTema) or alone inside a text (the class on a span).",
            "Um tamanho só em qualquer largura, nos temas claro e escuro; numa lista (GrupoDeEtiquetasDeTema) ou sozinha no meio de um texto (a classe num span).",
          )}</Apoio>

        </div>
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

        <div className="space-y-2">

          <Subtitulo>{t("States", "Estados")}</Subtitulo>

          <Apoio>{t(
            "It is not interactive: no hover, focus, pressed or disabled state. A topic that needs a click becomes the filter chip, which has those states. In the dark theme the tokens change by themselves.",
            "Não é interativa: não tem hover, foco, pressionado nem desativado. Tema que precisa de clique vira o chip filtrável, que tem esses estados. No tema escuro, os tokens trocam sozinhos.",
          )}</Apoio>

        </div>

        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>EtiquetaDeTema</Mono>, t("One topic, a list item (li). children: the text, as written.", "Um tema, item de lista (li). children: o texto, como escrito.")],
            [<Mono>GrupoDeEtiquetasDeTema</Mono>, t("The list (ul), wrapping with 8 px between topics. Give it an aria-label (\"Topics\", \"Areas\").", "A lista (ul), quebrando de linha com 8 px entre os temas. Dê um aria-label (\"Temas\", \"Áreas\").")],
          ]}
        />

        <div className="space-y-2">
          <Subtitulo>{htmlPuro}</Subtitulo>
          <Apoio>{t("Ready HTML from htmlDasEtiquetasDeTema.", "HTML pronto em htmlDasEtiquetasDeTema.")}</Apoio>
          <CodeBlock>{`<ul class="ds-grupo-etiquetas-tema" aria-label="Temas"><li class="ds-etiqueta-tema">${ex.temas[0]}</li>…</ul>
<!-- um tema sozinho no meio de um texto: <span class="ds-etiqueta-tema">${ex.temas[0]}</span> -->`}</CodeBlock>
          <DataTable
            head={[t("Class", "Classe"), t("What it does", "O que faz")]}
            rows={[
              [<Mono>.ds-etiqueta-tema</Mono>, t("One topic (li, or a span inside a text).", "Um tema (li, ou um span no meio de um texto).")],
              [<Mono>.ds-grupo-etiquetas-tema</Mono>, t("The list, wrapping, 8 px apart.", "A lista, quebrando de linha, 8 px entre os temas.")],
            ]}
          />
        </div>

        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "A list with a name (ul with aria-label, li per topic): screen readers say the name and how many topics there are. Not focusable and not clickable, so there is no touch target. ",
            "Uma lista com nome (ul com aria-label, um li por tema): o leitor de tela diz o nome e quantos temas são. Não recebe foco nem clique, então não há área de toque. ",
          )}
          {ex.contraste.tema}
        </Callout>
      </SectionBlock>

      {/* 5. Etiqueta de estado */}
      <SectionBlock
        id="etiqueta-de-estado"
        titulo={t("Status tag (ChipDeEstado)", "Etiqueta de estado (ChipDeEstado)")}
        quando={t(
          "Use it for the state of an item, always in words and always with an icon: one icon per state, the icon says what the state means (Lucide only). Online and Offline keep the dot instead of an icon (lit and pulsing; grey and still). The colours are the same as the alert boxes, with the same meaning everywhere. \"New / needs action\" is the only filled tag, in the brand colour with white text, the strongest form, like the bell counter: so it is told apart from a soft red error by its shape, not only its colour. Don't use it for topics (topic tag) or counts (Badge).",
          "Use para o estado de um item, sempre em palavras e sempre com ícone: um ícone por estado, e o ícone diz o que o estado significa (só Lucide). Online e Offline ficam com o ponto no lugar do ícone (aceso e pulsando; cinza e parado). As cores são as mesmas das caixas de alerta, com o mesmo sentido em todo lugar. \"Novo / pede ação\" é a única etiqueta preenchida, na cor da marca com texto branco, a forma mais forte, como o contador do sino: assim ela se separa do erro em vermelho suave pela forma, não só pela cor. Não use para temas (etiqueta de tema) nem para contagens (Badge).",
        )}
        arquivo="ui/chip-de-estado.tsx"
        nomes={["ChipDeEstado"]}
        api={`import { ChipDeEstado } from "@/app/components/ui/chip-de-estado";
import { Mail, Hourglass, CircleCheck } from "lucide-react";

<ChipDeEstado tom="novo" icone={<Mail />}>Não lida</ChipDeEstado>
<ChipDeEstado tom="aviso" icone={<Hourglass />}>Aguardando resposta</ChipDeEstado>
<ChipDeEstado tom="sucesso" icone={<CircleCheck />}>Completa</ChipDeEstado>
<ChipDeEstado tom="sucesso" ponto="aceso">Online</ChipDeEstado>
<ChipDeEstado tom="neutro" ponto="apagado">Offline</ChipDeEstado>`}
        faca={[
          t("Always text and icon; the same icon and tone for the same state on every screen.", "Sempre texto e ícone; o mesmo ícone e o mesmo tom para o mesmo estado em todas as telas."),
          t("Filled brand colour only for what is new or needs action.", "Cor da marca preenchida só para o que é novo ou pede ação."),
          t("In a list row, in the end column (on phones, on its own line under the text).", "Na linha da lista, na coluna do fim (no celular, numa linha própria embaixo do texto)."),
        ]}
        naoFaca={[
          t("Don't show a state by colour or icon alone, without the word.", "Não mostre estado só pela cor ou pelo ícone, sem a palavra."),
          t("Don't use red for something new: red is error; new is the filled tag.", "Não use vermelho para o que é novo: vermelho é erro; novo é a etiqueta preenchida."),
          t("Don't make the dot blink outside live states (Online).", "Não faça o ponto piscar fora de estados ao vivo (Online)."),
        ]}
      >
        <ShowcaseCard rotulo={t("The states of this DS's panel", "Os estados do painel deste DS")}>
          <div className="flex flex-wrap items-center gap-2">
            {ex.estados.map(e => {
              const I = e.icone;
              return <ChipDeEstado key={e.estado} tom={e.tom} ponto={e.ponto} icone={I ? <I /> : undefined}>{e.estado}</ChipDeEstado>;
            })}
          </div>
        </ShowcaseCard>

        <div className="space-y-2">

          <Subtitulo>{t("Variations", "Variações")}</Subtitulo>

          <Apoio>{t(
            "Six tones (the same colours and meanings as the alert boxes), two sizes (sm, the default in lists, and md), with an icon or with the dot (Online and Offline), in the light and dark themes.",
            "Seis tons (as mesmas cores e sentidos das caixas de alerta), dois tamanhos (sm, o padrão em listas, e md), com ícone ou com o ponto (Online e Offline), nos temas claro e escuro.",
          )}</Apoio>

        </div>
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

        <div className="space-y-2">

          <Subtitulo>{t("States: state → tone → icon", "Estados: estado → tom → ícone")}</Subtitulo>

          <Apoio>{ex.origemDosEstados}</Apoio>

        </div>
        <DataTable head={[t("State", "Estado"), t("Tone", "Tom"), t("Icon", "Ícone")]} rows={linhasDeEstado} />
        <ShowcaseCard rotulo={t("Live states: Online and Offline (dot)", "Estados ao vivo: Online e Offline (ponto)")}>
          <div className="flex flex-wrap items-center gap-2">
            <ChipDeEstado tom="sucesso" ponto="aceso">Online</ChipDeEstado>
            <ChipDeEstado tom="neutro" ponto="apagado">Offline</ChipDeEstado>
            <ChipDeEstado tom="sucesso" ponto="aceso" tamanho="md">Online</ChipDeEstado>
            <ChipDeEstado tom="neutro" ponto="apagado" tamanho="md">Offline</ChipDeEstado>
          </div>
        </ShowcaseCard>
        <Apoio>{t(
          "Lit (Online): a dot in the tone with a halo that pulses; with reduced motion the halo is not shown and the dot stays still. Off (Offline): a grey dot, still, with no halo, in the same size and place. The tag itself is not interactive: no hover, focus or click.",
          "Aceso (Online): ponto no tom com um halo que pulsa; com \"menos movimento\", o halo não aparece e o ponto fica parado. Apagado (Offline): ponto cinza, parado, sem halo, no mesmo tamanho e lugar. A etiqueta em si não é interativa: não tem hover, foco nem clique.",
        )}</Apoio>

        <DataTable
          head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
          rows={[
            [<Mono>tom</Mono>, t("novo (filled) · sucesso · aviso · erro · neutro (default) · info. \"marca\" still works and is the same as \"novo\".", "novo (preenchido) · sucesso · aviso · erro · neutro (padrão) · info. \"marca\" continua funcionando e é o mesmo que \"novo\".")],
            [<Mono>icone</Mono>, t("The state's Lucide icon. The rule is: always. It stays optional in the code only so that older uses without an icon do not break.", "O ícone Lucide do estado. A regra é: sempre. No código, continua opcional só para os usos antigos sem ícone não quebrarem.")],
            [<Mono>ponto</Mono>, t("\"aceso\" (Online: dot in the tone with a pulsing halo, still with reduced motion) · \"apagado\" (Offline: grey dot, still).", "\"aceso\" (Online: ponto no tom com halo pulsando, parado com menos movimento) · \"apagado\" (Offline: ponto cinza, parado).")],
            [<Mono>tamanho</Mono>, t("\"sm\" (24 px, lists) · \"md\" (28 px).", "\"sm\" (24 px, listas) · \"md\" (28 px).")],
          ]}
        />

        <div className="space-y-2">
          <Subtitulo>{htmlPuro}</Subtitulo>
          <Apoio>{t(
            "The status tag has no plain HTML class yet: its drawing lives in the React component (ui/chip-de-estado.tsx).",
            "A etiqueta de estado ainda não tem classe de HTML puro: o desenho dela mora no componente em React (ui/chip-de-estado.tsx).",
          )}</Apoio>
        </div>

        <Callout title={t("Accessibility", "Acessibilidade")}>
          {t(
            "The state is always in words: the icon and the dot are aria-hidden, and colour is never the only signal (the \"new\" tag is also told apart by its filled shape). The halo of the lit dot only moves when motion is allowed. Not focusable and not clickable, so there is no touch target. ",
            "O estado está sempre em palavras: o ícone e o ponto são aria-hidden, e a cor nunca é o único sinal (a etiqueta \"novo\" também se separa pela forma preenchida). O halo do ponto aceso só se move quando o movimento está liberado. Não recebe foco nem clique, então não há área de toque. ",
          )}
          {ex.contraste.estado}
        </Callout>
      </SectionBlock>

      {/* Fronteira: contador não é etiqueta */}
      <SectionBlock
        id="badge-contador"
        titulo={t("Not a tag: counters (Badge)", "Não é etiqueta: contadores (Badge)")}
        quando={t(
          "Numbers in tabs and lists (\"12\" next to \"Messages\") are counters, not tags: they stay in the Badge, neutral (variant=\"secondary\"). The exception is the panel's bell (and menu) counter, ContadorDoPainel, in the brand colour, because it calls for action, like the \"new\" status tag.",
          "Números em abas e listas (\"12\" ao lado de \"Mensagens\") são contadores, não etiquetas: ficam no Badge, neutro (variant=\"secondary\"). A exceção é o contador do sino (e do menu) do painel, o ContadorDoPainel, na cor da marca, porque chama para uma ação, como a etiqueta de estado \"novo\".",
        )}
        arquivo="ui/badge.tsx · ui/painel-shell.tsx"
        nomes={["Badge", "ContadorDoPainel"]}
        faca={[t("A count next to what it counts, in the neutral Badge.", "Uma contagem junto do que ela conta, no Badge neutro."), t("The brand colour only on the bell counter (ContadorDoPainel).", "A cor da marca só no contador do sino (ContadorDoPainel).")]}
        naoFaca={[t("Don't use a tag to show a number.", "Não use etiqueta para mostrar número."), t("Don't put a counter in the brand colour in every tab.", "Não ponha contador na cor da marca em toda aba.")]}
      >
        <ShowcaseCard rotulo={t("Counters next to what they count, and the bell", "Contadores junto do que contam, e o sino")}>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground">{t("Messages", "Mensagens")} <Badge variant="secondary">12</Badge></span>
            <span className="inline-flex items-center gap-2 text-body-sm font-medium text-foreground">{t("Archived", "Arquivadas")} <Badge variant="secondary">48</Badge></span>
            <BotaoDeNotificacoes naoLidas={3} indicador="numero" />
          </div>
        </ShowcaseCard>
      </SectionBlock>
    </div>
  );
}
