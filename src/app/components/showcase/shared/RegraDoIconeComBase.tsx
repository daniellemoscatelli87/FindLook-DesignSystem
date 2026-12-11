import React from "react";
import { Mail, Sparkles } from "lucide-react";
import { useI18n } from "../../../i18n";
import { Card } from "../../ui/card";
import { GradeDeCards } from "../../ui/grade-de-cards";
import { GlassCard, GlassScene } from "../../ui/glass-card";
import { IconeComBase, type TomDaBase } from "../../ui/painel-dados";
import { SectionBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";

/**
 * Documentação do IconeComBase, com a regra dos três estados: o tom sai do
 * que o componente faz. Arquivo igual nos dois DS (Dani Moscatelli e FindLook); cada DS passa as medidas e o contraste
 * dele. Usado em Templates › Ícone com base (DM) e em Ícones › Base do ícone (FindLook). Segue o padrão de
 * documentação de componente do DS (SectionBlock): a regra é a parte "Estados".
 */

/** Subtítulo dentro de um bloco de componente (o mesmo estilo do "Como usar" do SectionBlock). */
function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground">{children}</p>;
}

export function RegraDoIconeComBase({ id, medidas, contraste }: {
  id: string;
  /** Os tamanhos da base e do ícone neste DS (sm, md, lg). */
  medidas: string;
  /** O contraste medido neste DS (da proposta 2026-11-28-icone-com-base-tres-estados). */
  contraste: string;
}) {
  const { t } = useI18n();
  const estados: { tom: TomDaBase; titulo: string; texto: string; tokens: string; exemplos: string; desabilitado?: boolean }[] = [
    {
      tom: "desabilitado",
      titulo: t("1. Disabled", "1. Desabilitado"),
      texto: t("Grey icon on a grey base. A card or item that is disabled or unavailable.", "Ícone cinza na base cinza. Card ou item desabilitado ou indisponível."),
      tokens: "--disabled + --disabled-foreground",
      exemplos: t("An unavailable option in a choice card, a feature outside the plan.", "Opção indisponível no cartão de escolha, recurso fora do plano."),
      desabilitado: true,
    },
    {
      tom: "informativo",
      titulo: t("2. Informative", "2. Informativo"),
      texto: t("Coloured icon on a grey base (halfway between --muted and --secondary, so it shows on the white of the card without weighing). A component that only informs and cannot be clicked.", "Ícone colorido na base cinza (meio a meio entre --muted e --secondary, para a base aparecer sobre o branco do card sem pesar). Componente que só informa e não é clicável."),
      tokens: "--base-do-icone + --primary-text",
      exemplos: t("Benefits block, indicator card without a link, header of a card that is not clickable, empty state.", "Bloco de benefícios, card de indicador sem link, cabeçalho de card que não se toca, estado vazio."),
    },
    {
      tom: "clicavel",
      titulo: t("3. Clickable", "3. Clicável"),
      texto: t("Coloured icon on a light coloured base. A card, list row or link that can be tapped.", "Ícone colorido na base colorida clara. Card, linha de lista ou link que se pode tocar."),
      tokens: "--primary-muted + --primary-text",
      exemplos: t("Navigation card, indicator card with a link, clickable list row, choice card.", "Card de navegação, card de indicador com link, linha de lista clicável, cartão de escolha."),
    },
  ];
  return (
    <SectionBlock
      id={id}
      titulo={t("Icon with base", "Ícone com base")}
      quando={t(
        "Use it for an icon on a base (a card's icon, a list row's icon, an empty state). It has three states, chosen by what the component does, never by taste: disabled (grey icon on a grey base), informative (coloured icon on a grey base) and clickable (coloured icon on a light coloured base). Don't use it for a small icon next to text (16 to 20 px): that one has no base and takes the colour of its context.",
        "Use para um ícone sobre uma base (o ícone de um card, de uma linha de lista, de um estado vazio). Ele tem três estados, escolhidos pelo que o componente faz, nunca por gosto: desabilitado (ícone cinza na base cinza), informativo (ícone colorido na base cinza) e clicável (ícone colorido na base colorida clara). Não use para um ícone pequeno ao lado do texto (16 a 20 px): esse fica sem base, na cor do contexto.",
      )}
      arquivo="ui/painel-dados.tsx"
      nomes={["IconeComBase", "resolverTomDoIcone", "tomSemClique"]}
      api={`import { IconeComBase } from "@/app/components/ui/painel-dados";
import { Mail, Sparkles } from "lucide-react";

<IconeComBase tom="clicavel"><Mail /></IconeComBase>       {/* card ou linha que se toca */}
<IconeComBase tom="informativo"><Mail /></IconeComBase>    {/* só informa */}
<IconeComBase tom="desabilitado"><Mail /></IconeComBase>   {/* indisponível */}
<IconeComBase tom="vidro"><Mail /></IconeComBase>          {/* só informa, dentro de um card de vidro */}
<IconeComBase tom="clicavel" tamanho="sm" redonda><Mail /></IconeComBase>  {/* linha de lista */}`}
      faca={[
        t("Pick the tone by what the component does: it can be tapped, clickable; it only informs, informative; it is unavailable, disabled.", "Escolha o tom pelo que o componente faz: se toca, clicável; só informa, informativo; está indisponível, desabilitado."),
        t("When the same card can have a link or not, the tone follows it: with a link, clickable; without, informative.", "Quando o mesmo card pode ter link ou não, o tom acompanha: com link, clicável; sem link, informativo."),
        t("The same tone for every card of a grid of equal cards that behave the same way.", "O mesmo tom em todos os cards de uma grade de cards iguais que funcionam do mesmo jeito."),
        t("Inside a glass card (GlassCard) the informative icon goes on glass: tom=\"vidro\".", "Dentro de um card de vidro (GlassCard), o ícone informativo vai no vidro: tom=\"vidro\"."),
      ]}
      naoFaca={[
        t("A coloured base on something that cannot be tapped: it promises a click that does not exist.", "Base colorida em algo que não se toca: ela promete um clique que não existe."),
        t("A grey icon on a grey base on something that works: it looks disabled.", "Ícone cinza na base cinza em algo que funciona: parece desabilitado."),
        t("Colour as the only signal: the state also goes in text (visible or for screen readers).", "Cor como único sinal: o estado vai também em texto (visível ou para leitores de tela)."),
        t("A grey base inside a glass card: the solid grey breaks the glass.", "Base cinza dentro de um card de vidro: o cinza sólido quebra o vidro."),
      ]}
    >
      <div className="space-y-2">
        <Subtitulo>{t("States: the three-state rule", "Estados: a regra dos três estados")}</Subtitulo>
        <Apoio>{t(
          "The tone comes from what the component does. The icon itself is not interactive: the card, row or link around it is.",
          "O tom vem do que o componente faz. O ícone em si não é interativo: quem se toca é o card, a linha ou o link em volta dele.",
        )}</Apoio>
      </div>
      <div data-slot="regra-do-icone-com-base">
        <GradeDeCards className="gap-4 md:grid-cols-3">
          {estados.map((e) => (
            <Card key={e.tom} data-tom={e.tom} aria-disabled={e.desabilitado || undefined} className="h-full gap-0 p-6">
              <IconeComBase tom={e.tom} tamanho="lg"><Mail /></IconeComBase>
              <p className={e.desabilitado ? "mt-4 text-body-lg font-bold text-disabled-foreground" : "mt-4 text-body-lg font-bold text-foreground"}>{e.titulo}</p>
              <p className={e.desabilitado ? "mt-1 text-body-sm leading-relaxed text-disabled-foreground" : "mt-1 text-body-sm leading-relaxed text-muted-foreground"}>{e.texto}</p>
              <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">{t("Use in: ", "Onde usar: ")}</span>{e.exemplos}
              </p>
              <p className="mt-3"><Mono>tom="{e.tom}"</Mono></p>
              <p className="mt-2 text-caption text-muted-foreground">{e.tokens}</p>
            </Card>
          ))}
        </GradeDeCards>
      </div>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          `Three sizes and a round base for list rows, in each of the three tones. ${medidas}`,
          `Três tamanhos e uma base redonda para linhas de lista, em cada um dos três tons. ${medidas}`,
        )}</Apoio>
      </div>
      {/* Tamanhos: um tom por linha (sem divisor solto no fim de uma linha quebrada). */}
      <dl className="divide-y divide-border rounded-xl border border-border bg-card">
        {estados.map((e) => (
          <div key={e.tom} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
            <dt className="w-40 text-body-sm font-semibold text-foreground">{e.titulo.replace(/^\d\. /, "")}</dt>
            <dd className="flex flex-wrap items-center gap-4">
              {(["sm", "md", "lg"] as const).map((tm) => <IconeComBase key={tm} tom={e.tom} tamanho={tm}><Mail /></IconeComBase>)}
              <IconeComBase tom={e.tom} redonda><Mail /></IconeComBase>
              <span className="text-caption text-muted-foreground">{t("sm · md · lg · round (list rows)", "sm · md · lg · redonda (linhas de lista)")}</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="space-y-2">
        <Subtitulo>{t("On glass", "Sobre vidro")}</Subtitulo>
        <Apoio>{t(
          "Inside a glass card (GlassCard), on a coloured background or in the dark theme with lights, the informative icon goes on a glass base: translucent white with blur and a light border, the icon in the brand colour (--primary-text). It is still informative: the card cannot be tapped. With reduced transparency, the base loses the blur.",
          "Dentro de um card de vidro (GlassCard), sobre um fundo com cor ou no tema escuro com luzes, o ícone informativo vai numa base de vidro: branco translúcido com desfoque e borda clara, o ícone na cor da marca (--primary-text). Continua informativo: o card não se toca. Com menos transparência, a base fica sem desfoque.",
        )}</Apoio>
      </div>
      <GlassScene dark data-slot="icone-sobre-vidro" className="grid gap-4 md:grid-cols-2">
        {[t("Your pieces found nearby", "Suas peças encontradas por perto"), t("More conversations with customers", "Mais conversas com clientes")].map((titulo) => (
          <GlassCard key={titulo} tone="escura" className="flex items-center gap-4">
            <IconeComBase tom="vidro" tamanho="lg"><Sparkles /></IconeComBase>
            <p className="m-0 text-body font-semibold">{titulo}</p>
          </GlassCard>
        ))}
      </GlassScene>
      <p className="m-0 text-caption text-muted-foreground"><Mono>tom="vidro"</Mono> · {t("sample texts", "textos de exemplo")}</p>

      <Apoio>{t(
        "A small icon next to text (16 to 20 px) has no base and takes the colour of its context. The state tones (sucesso, aviso, erro, info) stay for icons that say a state. The old names still work: marca = clicavel and neutro = informativo.",
        "Ícone pequeno ao lado do texto (16 a 20 px) fica sem base, na cor do contexto. Os tons de estado (sucesso, aviso, erro, info) continuam para o ícone que diz um estado. Os nomes antigos ainda valem: marca = clicavel e neutro = informativo.",
      )}</Apoio>

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>tom</Mono>, t("\"desabilitado\" · \"informativo\" · \"clicavel\" · \"vidro\" (informative inside a glass card); the old \"marca\" (= clicavel) and \"neutro\" (= informativo); and the state tones \"sucesso\" · \"aviso\" · \"erro\" · \"info\". data-tom shows the resolved tone.", "\"desabilitado\" · \"informativo\" · \"clicavel\" · \"vidro\" (informativo dentro de card de vidro); os antigos \"marca\" (= clicavel) e \"neutro\" (= informativo); e os tons de estado \"sucesso\" · \"aviso\" · \"erro\" · \"info\". data-tom mostra o tom já resolvido.")],
          [<Mono>tamanho · redonda</Mono>, t("\"sm\" · \"md\" (default) · \"lg\"; redonda: a round base (list rows).", "\"sm\" · \"md\" (padrão) · \"lg\"; redonda: base redonda (linhas de lista).")],
          [<Mono>children</Mono>, t("The Lucide icon.", "O ícone Lucide.")],
          [<Mono>resolverTomDoIcone · tomSemClique</Mono>, t("Helpers: the first turns the old names into the new ones; the second gives the tone of an icon in a piece that cannot be tapped (informative, unless disabled).", "Auxiliares: o primeiro troca os nomes antigos pelos novos; o segundo dá o tom de um ícone numa peça que não se toca (informativo, a não ser que esteja desabilitada).")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages", "Em páginas de HTML puro")}</Subtitulo>
        <Apoio>{t(
          "The icon with base has no plain HTML class: it only exists in React.",
          "O ícone com base não tem classe de HTML puro: ele só existe em React.",
        )}</Apoio>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        {t(
          "The base and its icon are aria-hidden: the meaning is in the text next to them (the card's title, the row's text), never in the colour alone. ",
          "A base e o ícone são aria-hidden: o sentido está no texto ao lado (o título do card, o texto da linha), nunca só na cor. ",
        )}
        {contraste}
        {t(
          " Disabled is outside the contrast requirement (unavailable), and the state is also written. Not focusable and not clickable by itself, so it has no touch target of its own.",
          " O desabilitado fica fora da exigência de contraste (indisponível), e o estado vem também escrito. Não recebe foco nem clique sozinho, então não tem área de toque própria.",
        )}
      </Callout>
    </SectionBlock>
  );
}
