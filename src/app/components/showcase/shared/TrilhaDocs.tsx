import React from "react";
import { useI18n } from "../../../i18n";
import { Trilha, type ItemDaTrilha } from "../../ui/breadcrumb";
import { SectionBlock } from "./SectionBlock";
import { DataTable, Mono } from "./Guidance";

/*
 * Documentação da Trilha (breadcrumb): ui/breadcrumb.tsx. O mesmo arquivo nos dois design systems; marca escolhe os
 * exemplos. Os exemplos são fictícios.
 */
export type Marca = "dm" | "fl";

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-caption font-semibold uppercase tracking-[0.08em] text-muted-foreground">{children}</p>;
}

export function SecaoTrilha({ marca }: { marca: Marca }) {
  const { t } = useI18n();
  const nada = () => {};
  const curta: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Peças" }]
    : [{ rotulo: t("Restricted area", "Área restrita"), onClick: nada }, { rotulo: t("Partner network", "Rede de parceiros") }];
  const longa: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Coleção de outono e inverno das lojas parceiras do bairro", onClick: nada }, { rotulo: "Vestido midi de linho" }]
    : [{ rotulo: t("Restricted area", "Área restrita"), onClick: nada }, { rotulo: t("Patient experience research in the reception of the clinics", "Pesquisa de experiência do paciente na recepção das clínicas"), onClick: nada }, { rotulo: t("Interview 12", "Entrevista 12") }];
  const textos = { voltarPara: t("Back to", "Voltar para"), niveisAnteriores: t("Earlier levels", "Níveis anteriores") };
  const comprida: ItemDaTrilha[] = marca === "fl"
    ? [{ rotulo: "Painel", onClick: nada }, { rotulo: "Coleções", onClick: nada }, { rotulo: "Outono e inverno", onClick: nada }, { rotulo: "Vestidos", onClick: nada }, { rotulo: "Vestido midi de linho" }]
    : [{ rotulo: t("Restricted area", "Área restrita"), onClick: nada }, { rotulo: t("Surveys", "Pesquisas"), onClick: nada }, { rotulo: t("Patient experience", "Experiência do paciente"), onClick: nada }, { rotulo: t("Interviews", "Entrevistas"), onClick: nada }, { rotulo: t("Interview 12", "Entrevista 12") }];

  return (
    <SectionBlock
      id="breadcrumb"
      titulo={t("Breadcrumb trail", "Trilha (breadcrumb)")}
      quando={t(
        "Shows where the page is, from the highest level to the current page, and lets the person go up one or more levels. It is the first line of the page header on the computer, and it always appears: on a first-level page (the start of a menu section), it shows the area (or home) and the page, like \"Panel › Pieces\", so the header never has an empty first line.",
        "Mostra onde a página está, do nível mais alto até a página atual, e deixa a pessoa subir um ou mais níveis. É a primeira linha do cabeçalho da página no computador e aparece sempre: numa página de primeiro nível (o início de uma seção do menu), mostra a área (ou o início) e a página, como \"Painel › Peças\", para o cabeçalho nunca ficar com a primeira linha vazia.",
      )}
      arquivo="src/app/components/ui/breadcrumb.tsx"
      nomes={["Trilha", "Breadcrumb", "BreadcrumbList", "BreadcrumbItem", "BreadcrumbLink", "BreadcrumbPage", "BreadcrumbSeparator", "BreadcrumbEllipsis"]}
      api={`import { Trilha } from "@/components/ui/breadcrumb";

<Trilha
  itens={[{ rotulo: "Painel", href: "/painel" }, { rotulo: "Peças", href: "/painel/pecas" }, { rotulo: "Vestido midi" }]}
  modo="auto"               // "auto" (padrão) | "trilha" | "voltar"
  componenteDeLink={Link}   // Link do roteador do produto
  rotulo="Trilha"           // nome para leitores de tela, único na página
/>

// No cabeçalho da página, basta a prop trilha:
<CabecalhoDaPagina trilha={[…]} titulo="Vestido midi" />`}
      faca={[
        t("Always show the trail; on a first-level page, the area (or home) and the page.", "Mostre sempre a trilha; numa página de primeiro nível, a área (ou o início) e a página."),
        t("The last item is the current page, without a link.", "O último item é a página atual, sem link."),
        t("At most 3 levels in view; the earlier ones stay in the \"…\" menu, in order.", "No máximo 3 níveis à vista; os anteriores ficam no menu do \"…\", na ordem."),
        t("Short names, the same ones used in the menu and in the page titles.", "Nomes curtos, os mesmos do menu e dos títulos das páginas."),
        t("Inside the page header, pass trilha to the header instead of placing a Trilha by hand.", "Dentro do cabeçalho da página, passe trilha para o cabeçalho em vez de pôr uma Trilha à mão."),
      ]}
      naoFaca={[
        t("Use the trail as the main navigation or as tabs.", "Usar a trilha como navegação principal ou como abas."),
        t("Leave the trail out of the page header, or show only the current page when there is an area above it.", "Deixar o cabeçalho da página sem trilha, ou mostrar só a página atual quando há uma área acima dela."),
        t("Cut the first or the last item: only the long items in the middle are cut.", "Cortar o primeiro ou o último item: só os itens longos do meio são cortados."),
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <Rotulo>{t("Computer: the whole trail", "Computador: a trilha inteira")}</Rotulo>
          <div className="space-y-4 rounded-xl border border-border bg-background p-6">
            <Trilha modo="trilha" itens={curta} rotulo={t("Trail (short example)", "Trilha (exemplo curto)")} />
            <Trilha modo="trilha" itens={longa} rotulo={t("Trail (long example)", "Trilha (exemplo longo)")} />
            <Trilha modo="trilha" itens={comprida} textos={textos} rotulo={t("Trail (five levels: three shown)", "Trilha (cinco níveis: três à vista)")} />
            <p className="text-body-sm text-muted-foreground">{t("Five levels: the first two go into the \"…\" menu.", "Cinco níveis: os dois primeiros ficam no menu do \"…\".")}</p>
          </div>
        </div>
        <div className="min-w-0">
          <Rotulo>{t("Phone and tablet: back", "Celular e tablet: voltar")}</Rotulo>
          <div className="space-y-4 rounded-xl border border-border bg-background p-6">
            <Trilha modo="voltar" itens={longa} textos={textos} rotulo={t("Trail (back example)", "Trilha (exemplo de voltar)")} />
            <Trilha modo="voltar" itens={[{ rotulo: marca === "fl" ? "Início" : t("Home", "Início") }]} textos={textos} />
            <p className="text-body-sm text-muted-foreground">{t("Without a page above: only the page name.", "Sem página de cima: só o nome da página.")}</p>
          </div>
        </div>
      </div>

      <DataTable
        head={[t("Rule", "Regra"), t("How it works", "Como funciona")]}
        rows={[
          [t("Always shown", "Aparece sempre"), t("On a first-level page, the area (or home) and the page (\"Panel › Pieces\"). Without items from the page, the page header shows only the current page, so the first line is never empty.", "Numa página de primeiro nível, a área (ou o início) e a página (\"Painel › Peças\"). Sem itens da página, o cabeçalho da página mostra só a página atual, para a primeira linha nunca ficar vazia.")],
          [t("At most 3 levels", "No máximo 3 níveis"), <>{t("With more levels, the earliest ones collapse into a \"…\" at the start (\"… › Page 1 › Page 2 › Page 3\"): a button named \"Earlier levels\", with the hint, that opens a menu with the hidden levels, in order. The limit is the", "Com mais níveis, os primeiros entram num \"…\" no começo (\"… › Página 1 › Página 2 › Página 3\"): um botão chamado \"Níveis anteriores\", com a dica, que abre um menu com os níveis escondidos, na ordem. O limite é a prop")} <Mono>maximo</Mono> {t("prop (3 by default, counting the current page; the page header lowers it to 2 and 1 when space runs short next to the actions).", "(3 por padrão, contando a página atual; o cabeçalho da página baixa para 2 e para 1 quando falta espaço ao lado das ações).")}</>],
          [t("Current page", "Página atual"), t("The last item, in the text colour, without a link and marked as the current page (aria-current).", "O último item, na cor do texto, sem link e marcado como a página atual (aria-current).")],
          [t("Same name as the page", "Mesmo nome da página"), t("The last level always has the same name as the page title. In the page header this is automatic: the title, without the highlight, replaces the name of the last item.", "O último nível tem sempre o mesmo nome do título da página. No cabeçalho da página isso é automático: o título, sem o destaque, entra no lugar do nome do último item.")],
          [t("Long names", "Nomes longos"), t("Items in the middle are cut with an ellipsis at 12rem and show the whole name on hover; the first and the last are never cut.", "Os itens do meio são cortados com reticências a 12rem e mostram o nome inteiro com o mouse em cima; o primeiro e o último nunca são cortados.")],
          [t("Below 1280 px", "Abaixo de 1280 px"), <>{t("In the auto mode (and in the page header), the trail becomes \"back\": an arrow to the page above and the name of the current page beside it; on a page without a page above, only its name.", "No modo auto (e no cabeçalho da página), a trilha vira \"voltar\": uma seta para a página de cima e o nome da página atual ao lado; numa página sem página de cima, só o nome dela.")} <Mono>modo</Mono></>],
          [t("Separator", "Separador"), t("The DS chevron, in a lighter grey, hidden from screen readers.", "O chevron do DS, num cinza mais claro, escondido dos leitores de tela.")],
          [t("Accessibility", "Acessibilidade"), t("A <nav> with a name (rotulo); links with a 44 px target on touch; the back arrow is called \"Back to\" + the page above, and the page name beside it is not repeated to screen readers.", "Uma <nav> com nome (rotulo); links com alvo de 44 px no toque; a seta de voltar se chama \"Voltar para\" + a página de cima, e o nome da página ao lado não é repetido para leitores de tela.")],
        ]}
      />
    </SectionBlock>
  );
}
