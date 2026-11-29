import React from "react";
import { useI18n } from "../../../i18n";
import { SectionBlock, ShowcaseCard, CodeBlock } from "./SectionBlock";
import { Callout, DataTable, Mono } from "./Guidance";
import { BeneficiosDosDoisLados, type LadoDosBeneficios } from "../../ui/beneficios-dos-dois-lados";

/*
 * Documentação do BeneficiosDosDoisLados (28/11/2026). Arquivo igual nos dois DS: cada página passa o próprio exemplo
 * (no Dani Moscatelli, o conteúdo real do Projeto Piloto; no FindLook, um exemplo fictício, identificado como tal).
 * Segue o padrão de documentação de componente do DS (SectionBlock, 29/11/2026).
 */

/** Subtítulo dentro de um bloco de componente (o mesmo estilo do "Como usar" do SectionBlock). */
function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="text-body-sm font-semibold text-foreground">{children}</h3>;
}

function Apoio({ children }: { children: React.ReactNode }) {
  return <p className="m-0 max-w-3xl text-body-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{children}</p>;
}

export function SecaoBeneficiosDosDoisLados({ id, lados, ficticio = false, api, html }: { id: string; lados: LadoDosBeneficios[]; ficticio?: boolean; api: string; html: string }) {
  const { t } = useI18n();
  const sufixo = ficticio ? t(" · fictitious example", " · exemplo fictício") : "";
  return (
    <SectionBlock
      id={id}
      titulo={t("Benefits for both sides", "Benefícios dos dois lados")}
      quando={t(
        "Use it to show what each side gains from a partnership, in one card. On phones, a compact switch at the top picks the side and shows its title and list. With room, the sides sit side by side in the same card, separated by a line, and the label, the title and the list start at the same height in every column. Don't use it for content that is not the same kind on both sides, for actions or for a single list (that is a plain list).",
        "Use para mostrar o que cada lado ganha numa parceria, num card só. No celular, um alternador compacto no alto escolhe o lado e mostra o título e a lista dele. Com espaço, os lados ficam lado a lado no mesmo card, separados por uma linha, e a etiqueta, o título e a lista começam na mesma altura em todas as colunas. Não use para conteúdos que não são do mesmo tipo nos dois lados, para ações nem para uma lista só (isso é uma lista simples).",
      )}
      arquivo="ui/beneficios-dos-dois-lados.tsx · styles/theme.css (.ds-beneficios-lados)"
      nomes={["BeneficiosDosDoisLados"]}
      api={api}
      faca={[
        t("Two sides with the same kind of content: a label, a short title and three or four items each.", "Dois lados com o mesmo tipo de conteúdo: etiqueta, título curto e três ou quatro itens em cada um."),
        t("Short labels that name the side (\"For your company\"); they are the switch options on phones.", "Etiquetas curtas que nomeiam o lado (\"Para sua empresa\"); elas são as opções do alternador no celular."),
        t("Give the block room: put it in a full-width row, not in a narrow column.", "Dê espaço ao bloco: numa linha de largura inteira, não numa coluna estreita."),
      ]}
      naoFaca={[
        t("Don't make the columns clickable or add buttons inside them: the block only informs (the action goes below it).", "Não torne as colunas clicáveis nem ponha botões dentro delas: o bloco só informa (a ação vem embaixo dele)."),
        t("Don't use a coloured icon base here: the block cannot be tapped, so the base is grey.", "Não use a base colorida no ícone: o bloco não se toca, então a base é cinza."),
        t("Don't invent benefits or numbers: the content comes from the product.", "Não invente benefícios nem números: o conteúdo vem do produto."),
      ]}
    >
      <ShowcaseCard rotulo={t("With room: columns side by side", "Com espaço: colunas lado a lado") + sufixo}>
        <div className="rounded-lg bg-background p-4">
          <BeneficiosDosDoisLados lados={lados} />
        </div>
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("Variations", "Variações")}</Subtitulo>
        <Apoio>{t(
          "The layout follows the width of the container, not the screen: from 40rem (56rem with three sides) the switch gives way to the columns. Two sides is the normal use; three also work. Columns: the icon is informative (coloured on the light grey base), because the block only informs; the label is uppercase in --primary-text; the list uses CircleCheckBig at 20 px in --primary-text. Alignment: each column takes the three rows of the grid (subgrid), so label, title and list line up even when one title wraps to two lines.",
          "O desenho segue a largura do contêiner, não da tela: a partir de 40rem (56rem com três lados), o alternador dá lugar às colunas. Dois lados é o uso normal; três também funcionam. Colunas: o ícone é informativo (colorido na base cinza clara), porque o bloco só informa; a etiqueta fica em maiúsculas em --primary-text; a lista usa o CircleCheckBig de 20 px em --primary-text. Alinhamento: cada coluna ocupa as três linhas da grade (subgrid), então etiqueta, título e lista se alinham mesmo quando um título quebra em duas linhas.",
        )}</Apoio>
      </div>
      <ShowcaseCard className="max-w-[390px]" rotulo={t("Phone (390 px): compact switch", "Celular (390 px): alternador compacto") + sufixo}>
        <div className="rounded-lg bg-background p-2">
          <BeneficiosDosDoisLados lados={lados} />
        </div>
      </ShowcaseCard>

      <div className="space-y-2">
        <Subtitulo>{t("States", "Estados")}</Subtitulo>
        <Apoio>{t(
          "Only the switch (narrow container) has states; the columns only inform and have no hover or click.",
          "Só o alternador (contêiner estreito) tem estados; as colunas só informam e não têm hover nem clique.",
        )}</Apoio>
      </div>
      <DataTable
        head={[t("State", "Estado"), t("What happens", "O que acontece")]}
        rows={[
          [t("Option at rest", "Opção em repouso"), t("Grey track, grey text and icon. Each option is as wide as its name, so the whole name fits even on narrow phones.", "Trilho cinza, texto e ícone cinza. Cada opção tem a largura do próprio nome, para o nome inteiro caber mesmo no celular estreito.")],
          [t("Hover", "Hover"), t("The text darkens (--foreground).", "O texto escurece (--foreground).")],
          [t("Chosen", "Escolhida"), t("White with a border and a light shadow, its icon in colour; the chosen side's title and list appear below.", "Branca com borda e sombra leve e o ícone dela colorido; o título e a lista do lado escolhido aparecem embaixo.")],
          [t("Keyboard focus", "Foco pelo teclado"), t("2 px outline in --ring around the option.", "Contorno de 2 px em --ring em volta da opção.")],
          [t("Motion", "Movimento"), t("The chosen option changes colour smoothly and the chosen side fades in; nothing moves with reduced motion.", "A opção escolhida muda de cor suavemente e o lado escolhido aparece suave; nada se move com \"menos movimento\".")],
        ]}
      />

      <DataTable
        head={[t("Prop", "Prop"), t("What it does", "O que faz")]}
        rows={[
          [<Mono>lados</Mono>, t("The sides: two (the normal use) or three. Each one: id, rotulo (the switch option and the column label), icone (Lucide), titulo and itens.", "Os lados: dois (o uso normal) ou três. Cada um: id, rotulo (a opção do alternador e a etiqueta da coluna), icone (Lucide), titulo e itens.")],
          [<Mono>ladoInicial</Mono>, t("The side chosen when the switch appears (default: the first).", "O lado escolhido quando o alternador aparece (padrão: o primeiro).")],
          [<Mono>rotulo</Mono>, t("The switch group's name for screen readers (default \"Benefícios\").", "O nome do grupo do alternador para leitores de tela (padrão \"Benefícios\").")],
          [<Mono>nivel</Mono>, t("The heading level of each side's title (default 3).", "O nível do título de cada lado (padrão 3).")],
        ]}
      />

      <div className="space-y-2">
        <Subtitulo>{t("In plain HTML pages (the same classes)", "Em páginas de HTML puro (as mesmas classes)")}</Subtitulo>
        <Apoio>{t(
          "The same classes, from theme.css (block @ds-css-puro:beneficios-dos-dois-lados), with no JavaScript: the switch works with the radio buttons. Give each block its own name in the radios; use ds-beneficios-lados--tres for three sides.",
          "As mesmas classes, do theme.css (bloco @ds-css-puro:beneficios-dos-dois-lados), sem JavaScript: o alternador funciona com os rádios. Dê um nome próprio aos rádios de cada bloco; com três lados, use ds-beneficios-lados--tres.",
        )}</Apoio>
        <CodeBlock>{html}</CodeBlock>
      </div>

      <Callout title={t("Accessibility", "Acessibilidade")}>
        {t(
          "The switch is a group of real radio buttons (role=\"radiogroup\" with a name): Tab enters the group and the arrow keys change the side; 44 px touch area. The icons are aria-hidden: the side's name is written. Each side's title is a heading (h3, or the level in nivel). Nothing moves with reduced motion.",
          "O alternador é um grupo de rádios de verdade (role=\"radiogroup\" com nome): Tab entra no grupo e as setas trocam o lado; área de toque de 44 px. Os ícones são aria-hidden: o nome do lado está escrito. O título de cada lado é um título de verdade (h3, ou o nível de nivel). Nada se move com \"menos movimento\".",
        )}
      </Callout>
    </SectionBlock>
  );
}
